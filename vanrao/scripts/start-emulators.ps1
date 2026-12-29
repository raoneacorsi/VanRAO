# Base persistente de homologação. Segue o fluxo manual do SplitRAO.
param([switch]$Check)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$project = 'demo-vanrao'
$data = Join-Path $root 'emulator-data/manual'
$local = Join-Path $root '.manual-local'
$ports = @(5200,9299,8280,4200,4402,4502,9251)
foreach ($port in $ports) {
    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$port)
    try { $listener.ExclusiveAddressUse = $true; $listener.Start() } catch { throw "Porta $port ocupada. Nenhum processo será encerrado. Verifique o projeto que a utiliza." } finally { $listener.Stop() }
}
$firebase = Get-Command firebase.cmd -CommandType Application -ErrorAction Stop | Select-Object -First 1
$node = Get-Command node.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1
$java = Get-Command java.exe -CommandType Application -ErrorAction Stop | Select-Object -First 1
$previousError = $ErrorActionPreference
$ErrorActionPreference = 'Continue'
$version = (& $java.Source -version 2>&1 | ForEach-Object { $_.ToString() }) -join "`n"
$ErrorActionPreference = $previousError
if ($version -notmatch 'version "(\d+)' -or [int]$Matches[1] -lt 21) { throw 'Java 21 ou superior necessário.' }
if (-not (Test-Path (Join-Path $root 'node_modules/firebase'))) { throw 'Execute npm.cmd ci na pasta vanrao.' }
New-Item -ItemType Directory -Force -Path $local,(Split-Path -Parent $data) | Out-Null
$argsCli = @('emulators:start','--project',$project,'--config','firebase.manual.json','--only','hosting,auth,firestore',"--export-on-exit=$data")
$imported = $false
if(Test-Path -LiteralPath $data) {
    $item=Get-Item -LiteralPath $data -Force
    if(-not $item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)){throw 'Diretório de dados inválido.'}
    if(Get-ChildItem -LiteralPath $data -Force | Select-Object -First 1){
        $meta=Get-Content -Raw -LiteralPath (Join-Path $data 'firebase-export-metadata.json') | ConvertFrom-Json
        foreach($rel in @((Join-Path $meta.auth.path 'accounts.json'),$meta.firestore.metadata_file)){
            $full=[IO.Path]::GetFullPath((Join-Path $data $rel))
            if(-not $full.StartsWith($data+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $full -PathType Leaf)){throw 'Exportação incompleta. Pasta preservada.'}
        }
        $argsCli += "--import=$data"; $imported=$true
    }
}
$oldConfig=$env:XDG_CONFIG_HOME; $oldCI=$env:CI; $oldToken=$env:FIREBASE_TOKEN; $oldCredentials=$env:GOOGLE_APPLICATION_CREDENTIALS; $oldProject=$env:GCLOUD_PROJECT; $oldCloudProject=$env:GOOGLE_CLOUD_PROJECT; $oldFirebaseConfig=$env:FIREBASE_CONFIG; $oldSeed=$env:VANRAO_MANUAL_IMPORTED
$watcher=$null
Push-Location -LiteralPath $root
try {
    $env:XDG_CONFIG_HOME=Join-Path $local 'firebase-config'; $env:CI='true'; $env:FIREBASE_TOKEN=$null; $env:GOOGLE_APPLICATION_CREDENTIALS=$null; $env:GCLOUD_PROJECT=$project; $env:GOOGLE_CLOUD_PROJECT=$project; $env:FIREBASE_CONFIG='{"projectId":"demo-vanrao"}'; $env:VANRAO_MANUAL_IMPORTED=if($imported){'1'}else{'0'}
    & $node.Source scripts/build-manual.mjs
    if($LASTEXITCODE -ne 0){throw 'Falha ao preparar Hosting isolado.'}
    if($Check){$argsCli[0]='emulators:exec';$argsCli += @('--ui','node scripts/manual-check.mjs')}
    elseif(-not $imported){$watcher=Start-Process -FilePath $node.Source -ArgumentList 'scripts/manual-seed.mjs' -WorkingDirectory $root -RedirectStandardOutput (Join-Path $local 'seed.log') -RedirectStandardError (Join-Path $local 'seed-error.log') -WindowStyle Hidden -PassThru}
    Write-Host 'Aplicativo: http://localhost:5200 | Emulator UI: http://localhost:4200'
    Write-Host "Base: $data. Importação: $imported. Encerre com Ctrl+C uma vez e aguarde a exportação."
    & $firebase.Source @argsCli
    if($LASTEXITCODE -ne 0){throw "Firebase CLI encerrou com código $LASTEXITCODE."}
} finally {
    if($watcher -and -not $watcher.HasExited){Stop-Process -InputObject $watcher -ErrorAction SilentlyContinue}
    $env:XDG_CONFIG_HOME=$oldConfig;$env:CI=$oldCI;$env:FIREBASE_TOKEN=$oldToken;$env:GOOGLE_APPLICATION_CREDENTIALS=$oldCredentials;$env:GCLOUD_PROJECT=$oldProject;$env:GOOGLE_CLOUD_PROJECT=$oldCloudProject;$env:FIREBASE_CONFIG=$oldFirebaseConfig;$env:VANRAO_MANUAL_IMPORTED=$oldSeed
    Pop-Location
}
