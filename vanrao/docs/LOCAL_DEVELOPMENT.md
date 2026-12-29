# Desenvolvimento local e homologação — v0.12.2.4

## Inicialização no Windows

No PowerShell, na pasta `vanrao` (subdiretório da raiz do repositório na Área de Trabalho), execute `npm.cmd ci` se as dependências ainda não estiverem instaladas. Node 22, Java 21 e Firebase CLI 15.37.0 são os requisitos da bancada atual. Playwright 1.65.1, Firebase SDK 11.10.0 e esbuild 0.25.5 são dependências somente de desenvolvimento. Se o Chromium de Playwright estiver ausente, execute `npx.cmd playwright install chromium`.

```powershell
Set-Location (Join-Path ([Environment]::GetFolderPath('Desktop')) 'vanrao\vanrao')
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/start-emulators.ps1
```

`npm.cmd run emulators` é o atalho equivalente. Aguarde a mensagem `All emulators ready!`. Abra http://localhost:5200 para usar a aplicação e http://localhost:4200 para inspecionar os emuladores. Encerre pressionando Ctrl+C **uma única vez** no terminal de inicialização e aguarde `Export complete` e o desligamento dos emuladores. Fechar o terminal abruptamente pode interromper a exportação. Ao iniciar novamente, o launcher valida e importa `emulator-data/manual` automaticamente. Não encerre processos alheios para liberar portas.

| Serviço | Homologação manual | Testes descartáveis |
|---|---:|---:|
| Projeto | demo-vanrao | demo-vanrao-test |
| Hosting | 5200 | servidor HTTP efêmero de Playwright |
| Authentication | 9299 | 9399 |
| Firestore | 8280 | 8281 |
| Emulator UI | 4200 | desativado |
| Hub | 4402 | 4403 |
| Logging | 4502 | 4503 |
| Firestore WebSocket | 9251 | 9252 |

As portas dos dois ambientes são verificadas antes da inicialização. Ambos usam loopback, configuração CLI segregada e projetos demo. Se uma porta estiver ocupada, o launcher aborta. A porta 9299 pode coincidir com Eventarc de outro projeto, inclusive SplitRAO; nesse caso o projeto alheio deve ser preservado e a homologação manual aguardará a disponibilização da porta.

## Contas fictícias

Na página local clique **Entrar com Google**. O adaptador exclusivo de homologação abre uma caixa de entrada com a escolha do e-mail de teste e autentica uma identidade Google simulada no Authentication Emulator. Não informe e-mail verdadeiro, senha Google ou credencial de produção.

| Conta | Senha de recuperação criptográfica | Acesso |
|---|---|---|
| operador.a@example.test | VanRAO-Ficticio-A-2026 | Empresa fictícia A |
| operador.b@example.test | VanRAO-Ficticio-B-2026 | Empresa fictícia B |
| revogado@example.test | Não se aplica | Autorização revogada |

Na primeira abertura de uma conta autorizada, informe a senha de recuperação da tabela quando o aplicativo solicitar. Aguarde a sincronização do indicador no cabeçalho antes de abrir os módulos. Para outra conta, use Sair/trocar conta, ou outro perfil de navegador. Para simular dispositivo novo, use um novo perfil/uma janela anônima, entre com a mesma conta e recupere a chave. O acesso revogado deve permanecer bloqueado.

Cada empresa fictícia possui 5 alunos, 3 responsáveis, 2 escolas, 4 turnos, 2 veículos, 10 mensalidades (competência atual e anterior), 2 pagamentos com recibos, 4 despesas, 2 registros de manutenção e 2 rotas com paradas agrupadas. Sete imagens de identificação sintéticas por empresa são geradas por desenho no Canvas e armazenadas cifradas, sem rostos reais. Endereços e números são fictícios. Para testes GPS/mapa, marque pontos fictícios manualmente; a geocodificação de endereços inventados pode não retornar resultados.

## Isolamento

`scripts/build-manual.mjs` gera a cópia descartável em `.manual-local/hosting`, sem copiar o adaptador Firebase de produção. Empacota localmente o SDK e conecta Auth e Firestore exclusivamente aos emuladores antes da primeira operação. O adaptador exige hostname loopback e porta 5200; a CSP de Hosting restringe conexões a loopback e, para funcionalidades cartográficas, aos provedores OSM/OSRM/Nominatim já utilizados pelo app. Nenhum recurso é baixado de Firebase CDN no navegador de homologação. Mapas e roteamento online podem usar seus respectivos provedores externos; utilize somente dados fictícios. O `public/` canônico, regras Firestore e identidade visual não são alterados. A configuração de Hosting é exclusivamente local e não é utilizada para publicação.

`emulator-data/manual`, `.manual-local`, `.test-local`, logs e exportações temporárias são ignorados pelo Git. A primeira inicialização sem exportação gera as contas e o registro cifrado automaticamente; em base importada o script normal não executa a semeadura. O teste padrão `npm.cmd test` usa o projeto demo-vanrao-test sem importação ou exportação e não modifica a base manual. A prova de persistência da fixture inicial fica em `.manual-local/persistence-proof.json` (ignorada). `npm.cmd run emulators:check` é a verificação específica e temporária da fixture inicial: inicia, compara os hashes e contas com a referência, verifica a UI e autenticação, exporta e encerra. Se o operador já modificou a base de homologação, hashes diferentes são esperados; use o launcher normal para as sessões manuais.

## Evidência de execução

- Inicialização efetiva das portas 5200, 9299, 8280, 4200, hub 4402, logging 4502 e WebSocket 9251, sem encerrar processos de outros projetos.
- Login e recuperação criptográfica no navegador com a conta A, carregamento de cadastros, imagens e frota pelo Firestore real do emulador. A verificação bloqueou toda rede externa e conferiu requisições somente aos endpoints locais.
- Exportação de Auth e Firestore, desligamento, reinicialização e comparação de UIDs, revisões, hashes SHA-256, contagens e descriptografia das 14 imagens. Também foi verificado o encerramento interativo por Ctrl+C com a mensagem `Export complete`.
- Nova execução do comando `npm.cmd test` apresentou 48 scripts/suítes aprovados, incluindo os 12 casos de regras no projeto descartável. Permanecem os defeitos conhecidos reproduzidos da etapa anterior, inclusive recarga offline com fragmento de rota.

A v0.12.2.4 recebeu homologação manual final em 29/12/2026. A próxima versão aguarda autorização expressa. Nenhuma publicação, alteração da branch main, mudança de regras de produção, operação com dados reais foi realizada durante a preparação.

## Repositório na Área de Trabalho
O repositório ativo foi transferido para a pasta vanrao da Área de Trabalho. A origem anterior permanece como cópia de segurança. OneDrive pode gerar bloqueios, arquivos sob demanda e conflitos em .git, node_modules e emulator-data. Mantenha os arquivos disponíveis localmente, evite sincronização concorrente entre computadores e pause a sincronização durante operações Git ou emuladores se houver bloqueios. O backup sincronizado não substitui a exportação consistente após desligamento.
## Complemento da homologação: GPS e aviso local

A base inicial não continha coordenadas. `registryPayload()` em `public/js/core/trip-sync.js:8` enumera os grupos remotos e omite `geo` e `routeMaps`; `createRegistry().saveGeo()` em `public/js/core/registry.js:24` grava apenas no IndexedDB cifrado local. O backup inclui esses campos (`backup-format.js:5`), mas a sincronização não os recupera em outro dispositivo. A ausência relatada no computador de produção é compatível com essa causa; nenhum dado real foi consultado.

Na cópia de Hosting exclusiva de homologação, o botão **GPS fictício** aplica seis coordenadas sintéticas de Santiago/RS aos endereços de teste (três residências compartilhadas, duas escolas, garagem). Preserva coordenadas já cadastradas. Como o defeito permanece aberto, execute o botão em cada perfil fictício que precisar testar navegação. Não há carga automática na abertura, para permitir a reprodução da ausência em novo perfil.

`node scripts/manual-geo-check.mjs` usa dois contextos Playwright independentes, com rede externa bloqueada. Primeiro perfil: inicialmente zero pontos; após carga, seis coordenadas, duas rotas de três paradas localizadas (6 e 4 eventos), cálculo com resposta OSRM simulada e persistência após recarga. Segundo perfil: zero coordenadas, ambas as rotas com três paradas ausentes. O cálculo viário real não foi consultado. O aviso padrão do SDK foi desabilitado exclusivamente no adaptador local (`disableWarnings:true`); o cabeçalho exibe LOCAL. Testes de layout aprovados em 320×568, 390×844, 768×1024, 1024×768 e 1366×768, sem sobreposição do menu inferior. O cache local ganhou sufixo de revisão, sem mudar a versão da aplicação.

Pendência v0.12.2.5: sincronizar coordenadas cifradas por empresa/UID com validação, compatibilidade de snapshots antigos, resolução de conflitos e preservação do conteúdo local; tratar `routeMaps` separadamente conforme política de cache. Testar gravação em A, recuperação em B, alteração concorrente, exclusão, offline e restauração. Não corrigido nesta versão.

Verificação final de encerramento: npm test, 48/48 scripts e suítes aprovados, 12 cenários de regras. Defeitos conhecidos preservados e registrados no roadmap.
