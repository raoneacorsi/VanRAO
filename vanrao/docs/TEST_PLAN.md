# Plano vigente — v0.12.2.4

Na pasta vanrao: npm ci; npx playwright install chromium; npm test. Suítes unitária, navegador e emulador podem ser iniciadas separadamente conforme README. Cada script é executado em processo próprio com timeout. Testes de navegador em contexto isolado, HTTP local e bloqueio de rede externa; regras usam demo-vanrao e endereços loopback. As minutas históricas abaixo permanecem como requisitos de homologação.

Defeitos conhecidos P01, P03 e P17 têm reproduções explícitas em known-defects.mjs; sua aprovação confirma a reprodução, não a correção. Os testes de sessão e frota devem manter as verificações históricas com fixtures atualizadas. A prévia histórica não comprova homologação da PWA autenticada, GPS real, modo tablet ou restauração.

Registro de execução: [CONSOLIDATION-v0.12.2.4.md](CONSOLIDATION-v0.12.2.4.md).

## Ambiente local de homologação

Ver [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md). Base manual persistente demo-vanrao e testes descartáveis demo-vanrao-test usam portas, projetos e dados separados. A homologação manual da v0.12.2.4 foi aprovada em 29/12/2026.

## Histórico de cenários

# Plano de testes
Todos os cenários estão pendentes; nenhuma execução nesta revisão.
| ID | Cenário | Resultado esperado |
|---|---|---|
| T01 | Irmãos e famílias no mesmo endereço | Vínculos e cobranças independentes corretos |
| T02 | Mensalidade zero, reajuste, geração repetida | Sem duplicação; histórico intacto |
| T03 | Parcial, conjunto, adiantamento, estorno | Alocações e saldo reconciliados |
| T04 | Recibo e cancelamento | Número único, snapshot, PDF legível |
| T05 | Despesa geral e por van | Consolidado sem dupla contagem |
| T06 | Embarque/ausência/desembarque/desfazer | Estado a bordo correto, alerta final |
| T07 | Capacidade e troca de van | Aviso e histórico preservado |
| T08 | GPS negado/impreciso, perda de internet | Fallback claro; sem ETA inventada |
| T09 | Dois dispositivos editam mesmo registro | Conflito visível, sem perda silenciosa |
| T10 | Reenvio de pagamento após falha | Uma única operação efetiva |
| T11 | Anônimo e conta alheia | Security Rules bloqueiam acesso |
| T12 | Chave errada e adulteração | Falha autenticada, sem sobrescrita |
| T13 | Backup diário com falha e restauração | Último válido preservado; totais/fotos conferidos |
| T14 | Perda de dispositivo | Recuperação com chave e sessão válidas |
| T15 | Excel importado/exportado | Prévia, erros por linha, totais e texto seguro |
| T16 | Atualização PWA/migração | Dados e fila preservados |
| T17 | Mobile/PC, tema, teclado e gestos | Interface utilizável e acessível |
| T18 | Férias/inatividade e sessão expirada | Estado claro, fila preservada |

Cada versão: testes unitários de domínio, integração com banco de teste, regressão e homologação manual. Registrar ambiente, comando, resultado, evidência e pendências. Piloto com Marcos somente após segurança/backup aprovados.

## Fundação e privacidade
Validar navegação híbrida, temas, contraste, instalação PWA, logo sem deformação, ausência de dados reais e requisições privadas indevidas. Antes de produção, testar acesso restrito, exportação/exclusão de titular, bloqueio, restauração, ausência de PII em logs e envio mínimo ao roteador. Testes ainda não executados.

## Execução v0.1.0
Node --check: aprovado para todos os JS. Playwright/Chromium: navegação localhost e file bloqueada por política do ambiente (ERR_BLOCKED_BY_ADMINISTRATOR); testes de interface, instalação e offline não concluídos. Scripts em tests. Homologação em dispositivo real pendente.

### Homologação 0.1.1
Confirmar versão em Configurações, reinstalar PWA e conferir ausência de bordas brancas; abrir online, fechar e reabrir offline. Validar navegação e tema. Não usar dados reais.


## Revisão v0.2.0
Firebase Spark, projeto único vanrao-52c19; sem Staging, Storage, Functions ou Analytics no app. GitHub Pages ativo. Autorização local provisória apenas para demonstração; Firestore deny-all. Fotos futuras comprimidas e cifradas em documentos separados, sujeitas a limites. Região Firestore a confirmar. Nenhum dado real.


## v0.2.1 — autorização manual
A lista fixa de e-mails foi substituída por autorização por UID no Firestore, administrada exclusivamente pelo console. Ver docs/AUTHORIZATION.md (ou AUTHORIZATION.md nesta pasta). Acesso online obrigatório nesta etapa; demais coleções bloqueadas. Homologação v0.2.0 aprovada pelo operador; aviso de atualização e restrições da chave pendentes.


## v0.2.2 — cofre local experimental
V0.2.1 aprovada funcionalmente pelo operador. Cofre IndexedDB e autorização offline experimental de 12h com senha local; somente demonstração. Ver LOCAL_STORAGE.md na pasta docs. Sem alteração das regras Firestore. Homologação de navegador, isolamento remoto e recuperação pendentes.


## v0.2.3 — sessão persistente (substitui política experimental anterior)
Abertura automática online após autorização Firebase; offline por sete dias desde última validação online bem-sucedida. Chave AES-GCM não exportável armazenada com autorização cifrada no IndexedDB; sem senha local. Cofre anterior não é migrado (somente dados fictícios); primeira abertura online obrigatória. Logout remove autorização e agenda signOut se offline. Não protege contra acesso ao dispositivo desbloqueado, XSS, manipulação de relógio ou armazenamento. Testar multiabas, expiração, logout, revogação e IndexedDB real antes de dados reais. Nenhuma mudança nas regras Firebase.

## v0.2.4 — sincronização experimental
Somente contador fictício por empresa, recibos imutáveis por UUID, transação com revisão, fila local AES-GCM por UID/empresa (máximo 100), Web Locks, sem listeners. Conflito exige descarte explícito da fila de teste. Chave local estável não exportável; logout remove autorização, não os dados criptografados. Não usar dados reais. Testar regras no emulador, múltiplas abas, reconexão, duplicação e isolamento antes de produção.

## v0.2.4.1
Testar login autorizado com falha no cofre, rejeição de autorização remota, login offline, logout e sincronização.


## v0.2.4.2
v0.2.4.2: atualizar dispositivo com cofre v0.2.2, verificar login online, contador, reabertura offline e reconexão; confirmar preservação do registro legado e reutilização da chave válida.

0.4.2: testar abas fixas e formulários em ambos temas, emissão única, cancelamento/reemissão, bloqueio de estorno, PDF offline, compartilhamento e sincronização entre dispositivos. Homologação integrada pendente.


## v0.4.3
CPF obrigatório; emitente persistido; recibos automáticos para recebimentos positivos; reativação de recibos e cobranças; despesas com identificação textual da van até módulo Frota. Homologar fluxos e sincronização com dados fictícios.

## v0.8.7
Recibos numerados por mês de emissão, sequência local (unicidade entre dispositivos offline pendente); ajustes de PDF e histórico por competência com ano, preservando pagamentos distintos. Histórico operacional local, filtros e distância GPS agregada estimada em primeiro plano, salva em eventos e saída explícita; interrupção abrupta pode perder trecho desde último registro. Simulação isolada. Navegação offline não alterada. Homologação móvel pendente. Próxima etapa v0.9 frota/Drivvo, v0.10 backup, v0.11 segurança, v1.0 produção.

## v0.9.6.5
Rodízio gráfico com trocas sequenciais e valor opcional; consumo por odômetros de abastecimentos no período, excluindo litros do primeiro; indicadores veiculares e gráficos; expansão mensal e cabeçalhos compactos. Validar rodízio por toque e arraste, histórico e consumo com dados fictícios.

Verificação final de encerramento: npm test, 48/48 scripts e suítes aprovados, 12 cenários de regras. Defeitos conhecidos preservados e registrados no roadmap.
