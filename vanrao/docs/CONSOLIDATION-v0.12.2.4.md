# Registro de consolidação e testes — v0.12.2.4

Data: 29/12/2026. Base: f3e6cdf00f0c7d19ac96d4d933be956a2bb8898f, main v0.12.2.3. Branch local desenvolvimento/v1.0. Repositório C:/Users/Marcelo/Documents/VanRAO, aplicação no subdiretório vanrao.

## Ambiente e comandos

Windows; Node 22.23.5, npm 10.9.9, Java Temurin 21.0.13.1+2, Firebase CLI 15.37.0, Firestore Emulator 1.22.0 e Chromium 159.0.8154.6 (revisão 1255) já estavam disponíveis. Playwright e playwright-core 1.65.1 foram instalados localmente pelo cache npm; package-lock.json fixa as versões. Python 3.15.2 disponível apenas para compatibilidade dos comandos antigos.

Na pasta vanrao, `npm ci`, `npx playwright install chromium` quando necessário, `npm test`. Suítes: `npm run test:unit` (inclui três testes de frota em Chromium), `npm run test:browser`, `npm run test:rules`. `npm run emulators` inicia Firestore 127.0.0.1:8085 e Auth 127.0.0.1:9099 com projeto demo-vanrao. O executor isola configuração CLI local, desconsidera credenciais de aplicação e tokens herdados, fixa o projeto de demonstração e usa apenas o arquivo firebase.test.json. O navegador usa contexto isolado e servidor HTTP local com adaptador Firebase fictício; bloqueia rede externa. Nada é instalado em public.

## Baseline final

O comando npm test executa 45 scripts no primeiro grupo, dois scripts de navegador e uma suíte de emuladores. Total 48 execuções, com reproduções explícitas de defeitos conhecidos identificadas abaixo. Nenhuma homologação de produção é atribuída ao resultado.

| Script | Resultado |
|---|---|
| `auth-policy.mjs` | Aprovado |
| `backup-format.mjs` | Aprovado |
| `backup-recovery.mjs` | Aprovado |
| `company-crypto.mjs` | Aprovado |
| `concurrent-monthly.mjs` | Aprovado |
| `conflict-diagnostics.mjs` | Aprovado |
| `driver-assist.mjs` | Aprovado |
| `driver-map.mjs` | Aprovado |
| `expense-correction.mjs` | Aprovado |
| `expense-order.mjs` | Aprovado |
| `finance-policy.mjs` | Aprovado |
| `future-billing.mjs` | Aprovado |
| `future-student-update.mjs` | Aprovado |
| `gps-map.mjs` | Aprovado |
| `joint-receipt.mjs` | Aprovado |
| `known-defects.mjs` | Reproduções conhecidas P01/P03/P17 confirmadas (pendências abertas) |
| `mandatory-migration.mjs` | Aprovado |
| `monthly-policy.mjs` | Aprovado |
| `optional-cpf.mjs` | Aprovado |
| `payment-history.mjs` | Aprovado |
| `photo-cache.mjs` | Aprovado |
| `photo-sync.mjs` | Aprovado |
| `reactivation.mjs` | Aprovado |
| `registry-merge.mjs` | Aprovado |
| `registry-revision.mjs` | Aprovado |
| `registry-sizing.mjs` | Aprovado |
| `remote-crypto.mjs` | Aprovado |
| `restore-integrity.mjs` | Aprovado |
| `route-map.mjs` | Aprovado |
| `security-hardening.mjs` | Aprovado |
| `session-display.mjs` | Aprovado |
| `session-resume.mjs` | Aprovado |
| `sync-policy.mjs` | Aprovado |
| `trip-itinerary.mjs` | Aprovado |
| `trip-sync.mjs` | Aprovado |
| `v0713.mjs` | Aprovado |
| `v0715.mjs` | Aprovado |
| `v087.mjs` | Aprovado |
| `v090.mjs` | Aprovado |
| `v091.mjs` | Aprovado |
| `v092.mjs` | Aprovado |
| `v093.mjs` | Aprovado |
| `v094.mjs` | Aprovado |
| `v0944.mjs` | Aprovado |
| `vault-policy.mjs` | Aprovado |
| `browser/smoke.mjs` | Aprovado com reprodução explícita de falha de recarga offline por fragmento |
| `browser/preview-smoke.mjs` | Aprovado, prévia histórica |
| `emulator/rules.mjs` | Aprovado, 12 casos de regras |

## Investigação dos seis scripts

| Script | Causa | Ajuste |
|---|---|---|
| session-display | Import relativo em módulo data URL no Windows e contrato de chave ausente no mock | Remoção robusta de imports na fixture, escopo e chave fictícia, cryptoStatus; seis cenários mantidos |
| session-resume | Mesmo contrato atualizado | Mock de chave e autorização; foreground, offline, reconexão e revogação mantidos |
| v090 | DOM simulado incompleto e tela de frota alterada | DOM real, entrada no detalhe, fixture de revisão; saudação, PDF e painéis preservados |
| v091 | DOM simulado incompleto | DOM real, entrada no detalhe, oito abas, placa e indicadores preservados |
| v092 | DOM simulado incompleto | DOM real, visão compacta e quilometragem preservadas |
| v094 | Fixture de despesa sem data obrigatória | Fixture válida com data, verificações originais mantidas. Defeito com registro incompleto reproduzido separadamente |

O teste backup-recovery também continha caminho Linux /tmp. A geração XLSX passou a ser verificada em memória pelo cabeçalho ZIP, mantendo as verificações de backup. Os testes Python antigos delegam aos equivalentes Node/Playwright, com servidor local e encerramento automático.

## Defeitos pendentes

- P01 (receipts.js:1): numeração local independente resulta em duplicidade entre dispositivos. Reprodução em known-defects.mjs.
- P03 (expense-correction.js:9): alteração da posição de pneu vinculado aceita pela proteção central. Reprodução em known-defects.mjs; outros campos operacionais permanecem na auditoria.
- P17 (documents.js:4): renderização de despesa administrativa sem data gera TypeError. Reprodução em known-defects.mjs.
- P22 (sw.js:5; hipótese a investigar): recarga offline da PWA autenticada com #dashboard falhou com ERR_INTERNET_DISCONNECTED no Chromium. O teste conserva a asserção da falha observada e verifica abertura offline autenticada pelo endereço canônico em nova aba. Causa ainda a investigar; não foi reproduzido em dispositivo real.
- Permanecem abertos os demais pontos da auditoria, incluindo transações financeiras, capacidade do registro, GPS offline, privacidade, responsividade integral e publicação/migração.

## CI e publicação

Workflow local proposto executa npm ci, instalação de Chromium, Java e Firebase CLI, e npm test antes de publicação. Push e pull request executam testes somente. Publicação GitHub Pages exige workflow_dispatch com publicar=true, branch main e dependência de tests; configurar proteção de ambiente e revisores no GitHub antes de eventual ativação. Firebase Hosting permanece fora deste workflow. Nenhum push, publicação, alteração de regras de produção ou dado real foi realizado.

## Limitações

Teste de navegador cobre 20 rotas reais com sessão fictícia, temas, reabertura offline, navegação desktop, gate em sete larguras e prévia histórica. Não homologa operação GPS/voz, tablet em movimento, layout de todos os módulos em todas as larguras, concorrência distribuída real, restauração em aparelho novo ou configurações publicadas. Emulador testou 12 casos de autorização/registro, sem esgotar regras nem todas as operações de imagens. CI não foi executada no GitHub. Os testes de reprodução de defeitos confirmam a presença do defeito e não indicam correção; próximos patches devem inverter a expectativa para regressão corrigida. Nenhuma funcionalidade publicada foi alterada, exceto metadados de versão/cache na branch local.
