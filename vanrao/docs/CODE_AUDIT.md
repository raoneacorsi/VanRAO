# Auditoria inicial v0.12.0
Base reconstruída: 0.11.7.3.2, 99 ZIPs em ordem de versão, excluindo documentação inicial e candidato. Não comparada ao HEAD do GitHub; exclusões históricas não foram reproduzidas automaticamente. Nenhum dado real usado. Esta é uma triagem estática e baseline de testes, não auditoria integral concluída.

## Evidências
- 63 arquivos JS em public, 392656 bytes, 158 linhas acima de 500 caracteres. `node --experimental-default-type=module --check` aprovado em todos. Verificação textual de imports relativos não encontrou destinos ausentes; todos os JS exceto SW aparecem na lista de cache. Não prova execução offline.
- Prioridades: expenses.js (34746 B), registry.js (34107 B), payments.js (25945 B), vehicles.js (22467 B), registry-ui.js (18694 B), driver.js (18454 B). Maior linha: vehicles.js, 18517 caracteres.
- README ainda inicia com v0.1.1 e afirma ausência de serviço remoto; AGENTS acumula políticas históricas. Consolidar sem apagar decisões históricas.
- Funções com nomes repetidos (render, paint, db etc.) não são necessariamente duplicadas. Comparar semântica e dependências antes de extrair utilitários. Não há código morto comprovado nesta etapa.
- Firestore ainda contém registryDemo, syncDemo e syncOps; inventariar consumidores e regras antes de remover. Não modificar regras nesta versão.

## Baseline de testes
Node v22.16.0: `node --experimental-default-type=module tests/<arquivo>.mjs`: 33/39 scripts com saída 0. Falhas: session-display (authorized false), session-resume (0 vs 1), v090/v091/v092 (mock DOM sem after), v094 (split em undefined no documentsPanel). Investigar contrato e reproduzir em navegador antes de corrigir. Não mascarar falhas. Python smoke e preview_smoke bloqueados por ERR_BLOCKED_BY_ADMINISTRATOR no navegador; não homologados. Logs anexos em audit-baseline.txt. Sem emuladores Firebase ou testes integrados nesta execução.

## Plano
1. Consolidar documentação, criar baseline reprodutível e investigar falhas. Formatar em mudanças isoladas sem alterar semântica; evitar formatação de strings HTML/CSS que altere saída.
2. Extrair utilitários somente após comparar contratos; separar UI, domínio e persistência; testes antes de remoção. Inventariar imports dinâmicos, eventos, HTML, SW e compatibilidade de dados.
3. Projetar armazenamento por empresa com autorização, chave, revisão, manifesto, segmentos limitados, transações e migração reversível; validar no emulador antes de ativar. GZIP e AES-GCM obrigatórios; nenhuma alteração manual no banco.
4. Regressão financeira, offline, backup, fotos, GPS, isolamento e desempenho. Não usar dados reais antes de homologação.
