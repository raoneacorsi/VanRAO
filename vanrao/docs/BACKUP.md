# Backups e recuperação
Decisão: backup remoto diário apenas como rotina programada, JSON criptografado no Google Drive; Excel sem criptografia para celular e PC. Retenção de 30 dias é proposta, não aprovada. Backup manual/pré-operação crítica é proteção adicional a validar, não outra periodicidade.

## Remoto
Snapshot consistente de registros já cifrados e metadados necessários, incluindo fotos cifradas ou pacote complementar referenciado. Manifesto com data UTC, versão do esquema, contagens, hashes e referências; autenticar manifesto. Rotina na primeira abertura diária, sujeita a autorização Drive e conexão; execução com app fechado não garantida. Não fornecer chave de dados ao job. Se metadados precisarem de envelope externo, usar mecanismo de criptografia de backup independente (por exemplo chave pública), a validar. Não chamar snapshot de completo se fotos ou alterações pendentes faltarem. Registrar sucesso/falha, repetir com limite, não apagar último backup válido. Provedor/scheduler, cotas e autorização Drive ainda pendentes.

## Excel
Exportação explícita em XLSX, sem criptografia, abas de alunos, responsáveis, escolas, veículos, contratos, cobranças, pagamentos, despesas, rotas, presenças e resumo. Neutralizar fórmulas vindas de texto do usuário. Não incluir chaves/tokens. Avisar sobre dados pessoais. PWA não garante gravação automática em ambos dispositivos fechados; oferecer download manual e lembrete diário ao abrir, se aprovado. Excel é legível independentemente do app, não substitui snapshot integral.

## Restauração
Validar integridade e chave; restaurar primeiro em ambiente isolado; verificar esquema, contagens, relações, totais, fotos e amostra de histórico; obter autorização antes de substituir produção. Testar perda de celular e restauração com chave de recuperação. Registrar data do último backup válido e alterações locais ainda não sincronizadas. RPO alvo 24h para dados sincronizados; RTO a medir, não garantido.


## Revisão v0.2.0
Firebase Spark, projeto único vanrao-52c19; sem Staging, Storage, Functions ou Analytics no app. GitHub Pages ativo. Autorização local provisória apenas para demonstração; Firestore deny-all. Fotos futuras comprimidas e cifradas em documentos separados, sujeitas a limites. Região Firestore a confirmar. Nenhum dado real.
