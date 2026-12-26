# Backups e recuperação — v0.10.0
Decisão vigente: somente arquivos locais, sem Google Drive, sem backend adicional. Backup manual inicialmente; lembretes em etapa posterior. Nenhum dado real antes da homologação de segurança e recuperação.

## Contrato de formato
O snapshot interno usa `format: vanrao-backup`, `schema: 1`, `createdAt` UTC e `data`. A lista explícita de coleções e objetos está em `public/js/core/backup-format.js`. Inclui cadastros, financeiro, recibos, frota (incluindo estruturas internas dos veículos), viagens, rotas, fotos, arte e geolocalização. A leitura é do registro local autorizado, inclusive alterações ainda não sincronizadas. Campos de negócio desconhecidos bloqueiam a preparação em vez de serem descartados. `_sync`, credenciais, chaves, sessões, filas fictícias e preferências do dispositivo não integram o snapshot. O inventário conta registros, não comprova integridade nem completude entre dispositivos.

## Próximas etapas
- 0.10.1: envelope JSON cifrado AES-256-GCM com chave derivada de senha de recuperação independente, salt e IV aleatórios, parâmetros versionados, autenticação dos metadados e testes de adulteração. Nunca exportar snapshot em claro.
- 0.10.2: validar versão, estrutura, vínculos, totais e imagens; prévia e confirmação; restauração atômica, estratégia de conflitos e sincronização antes de substituir dados. Não restaurar metadados de sincronização antigos.
- 0.10.3: Excel local não criptografado, aviso explícito, neutralização de fórmulas; não serve como backup integral.
- 0.10.4: histórico e lembretes locais; não prometer execução com PWA fechada.
- 0.10.5: teste de recuperação em outro dispositivo, offline, senha incorreta, corrupção, perda de aparelho e dados pendentes. RPO/RTO a medir.

Nesta versão somente inventário e contrato em memória; não há geração, download, restauração ou alteração de dados. Criptografia remota do Firebase permanece na v0.11.


## v0.10.1
Exportação local JSON com AES-256-GCM, PBKDF2-SHA256 (600.000 iterações), salt e IV aleatórios, senha exclusiva mínima de 12 caracteres não persistida. Cabeçalho autenticado. Restauração permanece pendente. Configurações em menu vertical; diagnóstico separado.

### 0.10.5
Restauração substitui o registro local em uma transação sob bloqueio e preserva metadados de sincronização atuais; conflitos remotos seguem a política existente. Conferir empresa de origem e download da cópia anterior antes de confirmar. Excel não criptografado, sem imagens/mapas, não restaurável. Histórico e lembretes são locais ao navegador, não confirmam download e aparecem na tela de backups. Testar apenas dados fictícios até homologação integrada.


## v0.11.7.3
Backups novos vinculados à conta e empresa dentro do conteúdo cifrado; antigos sem origem exigem conferência manual. Restauração exige selecionar a cópia de segurança recém-baixada e bloqueia alteração ou perda de pagamentos e recibos existentes, inclusive arte histórica. Valida vínculos financeiros e tamanho estimado do envelope. Não altera regras Firebase. Homologação real e restauração integrada pendentes; usar somente dados fictícios.


## v0.11.7.3.1 — correção emergencial
Compactação gzip antes de AES-GCM para snapshots grandes; envelope externo e regras inalterados. Leitura legada preservada, limite de expansão 8 MiB. Atualizar todos os dispositivos antes de sincronizar: clientes antigos não leem o novo conteúdo. Sem migração destrutiva. Limite remoto de 600000 bytes permanece; segmentação modular e homologação integrada pendentes. Não usar dados reais.
