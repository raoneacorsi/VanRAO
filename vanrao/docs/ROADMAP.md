# Roadmap vigente — v0.12.2.4

| Versão proposta | Escopo | Critério de saída |
|---|---|---|
| 0.12.2.4 | Consolidação técnica e ambiente de testes | Homologação manual aprovada em 29/12/2026; 48/48 scripts e suítes |
| 0.12.2.5 | Integridade financeira e operacional | Defeitos reproduzidos, alertas de contratos e correção operacional de manutenção avaliados; regressão aprovada |
| 0.12.2.6 | Refatoração incremental | Contratos e visual preservados |
| 0.12.3 | Arquitetura Firebase | Esquema, isolamento e migração aprovados |
| 0.12.4 | Armazenamento modular cifrado | Regras e transações aprovadas no emulador |
| 0.12.5 | Migração e concorrência financeira | Preservação integral, idempotência e recibos únicos |
| 0.12.6 | Regressão, backups e recuperação | Restauração integral comprovada |
| 0.13.0 | GPS offline e voz | Perda de conexão, retomada e GPS real homologados |
| 0.14.0 | Responsividade e acessibilidade | Celular, tablet vertical/horizontal, desktop e temas; prioridade Modo Motorista |
| 0.15.0 | Segurança e LGPD | Isolamento, chaves, revogação e documentação homologados |
| 1.0.0-rc.1 | Homologação operacional e ensaio de domínio | Aceite do operador, backup e migração de origem verificados |
| 1.0.0 | Produção em vanrao.web.app | Autorização expressa e todos os critérios satisfeitos |

**Estado vigente:** v0.12.2.4 encerrada; v0.12.2.5 aguarda autorização expressa. Main e produção permanecem na v0.12.2.3. Pendências reproduzidas: recibos concorrentes, despesas vinculadas, despesa sem data, recarga offline com fragmento e coordenadas GPS ausentes em outro dispositivo.

Cada avanço depende de aprovação. Preservar dados do operador, exclusão financeira vinculada aprovada e identidade visual. Migração inclui IndexedDB, chaves, sessões, pendências, cache e Service Worker. Nenhuma publicação nesta etapa.

## Histórico e decisões anteriores

# Roadmap
| Versão | Escopo | Critério de saída |
|---|---|---|
| 0.0 / 0.0.1 | Documentação e identidade | Aceite documental |
| 0.1 | Fundação, PWA, interface fictícia | Navegação mobile/PC, temas, módulos isolados, instalação e execução documentadas |
| 0.2 | Infraestrutura: IndexedDB, Firebase Spark, Auth, Security Rules, criptografia, sync e backup | Isolamento, conflitos, recuperação, restauração e falhas testados |
| 0.3 | Alunos, responsáveis, escolas | CRUD, relações e persistência |
| 0.4 | Financeiro, recibos, despesas e exportação | Cobranças, estornos, PDF e XLSX validados |
| 0.5 | Frota e manutenção | Indicadores e lembretes validados |
| 0.6 | Rotas | Paradas, capacidade, trajetos e mudanças temporárias |
| 0.7 | Modo Motorista | Embarque, ausência, desembarque, desfazer e inspeção física |
| 0.8 | Navegação GPS e mapas | Teste em dispositivo real, perda de sinal e rota offline |
| 0.9 | Homologação Marcos | Segurança, LGPD, regressão, importação e aceite |
| 1.0 | Produção | Autorização explícita e recuperação comprovada |

Estado: v0.1.1 homologada; v0.2.0 autenticação em homologação; sem dados reais. Dividir 0.2 em incrementos testáveis se necessário. Não usar dados reais antes da homologação de segurança, privacidade e restauração.

Estado atualizado: v0.1.0 implementada, aguardando homologação; não avançar para 0.2.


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

Atualização: v0.3 cadastros; v0.4 financeiro; v0.5 frota; v0.6 rotas; v0.7 motorista; v0.8 GPS; v0.9 backups locais e Excel; v0.10 homologação geral; v1.0 produção. Sincronização dos cadastros pendente após v0.3.0.

- v0.3.4.2: refinamento de inicialização da sessão; homologação no celular pendente.

## v0.6.0
Cadastro e ordenação de rotas implementados; homologação pendente. Exceções temporárias e execução ficam para a próxima etapa.

## v0.6.1
Garagem configurada nos dados da empresa, partida e chegada opcionais, reordenação durante arraste com animação, sem setas visuais ou desfazer ordem. Teclado preservado no puxador. Homologação móvel pendente.


## v0.7.1
Seletores personalizados para select simples; datas e horários nativos preservados. Modo motorista: espaçamento, confirmação visual, garagem atualizada e foto opcional local cifrada (sem sincronização). Homologação pendente.

- v0.7.2: refinamento de motorista e navegação; aguardando homologação visual e integrada.

## v0.7.4
- Desembarques de alunos ausentes avançados automaticamente, sem visita à escola quando não há desembarques previstos. Rota original preservada; desfazer remove registros automáticos associados. Homologação móvel pendente. GPS v0.8 inicialmente limitado a Santiago–RS e arredores necessários.

## v0.7.5
Histórico de recebimentos após Despesas; filtro por data de pagamento e busca por responsável/aluno vinculado à transação; cartões compactos, SVG e estornos identificados. Entrada de pagamentos pelas mensalidades; recibos e estornos preservados. Homologação visual pendente.


## v0.7.6
Geração antecipada explícita para competências futuras, sem duplicar identificadores competência/aluno; geração automática atual preservada. Previsão não altera caixa. Filtros e pesquisa nas mensalidades; cobrança agrupada por responsável com saldo pendente e abertura manual do WhatsApp, rodapé “Mensagem gerada automaticamente.”. Cobranças emitidas não mudam automaticamente quando o aluno é inativado. Homologação móvel e sincronização pendentes.


v0.7.7 — pagamento modal, reativação com proteção de saldo, cobrança WhatsApp com cópia, ajuste de mensalidade sem pagamento ativo, campos de abastecimento. Despesas recorrentes, previsão e métricas de consumo pendentes. Homologação de navegador e Firebase pendente.

- v0.7.8 parcial: concluir despesas recorrentes, previsão de custos, consumo, inadimplência e fechamento antes do GPS.

## v0.7.9
Ajustes de interface financeira, ordenação alfabética, busca uniforme, seletores sobrepostos, confirmação de pagamento e odômetro predefinido. Categorias existentes preservadas; criação removida. Despesas recorrentes, projeções completas, indicadores de consumo e fechamento permanecem pendentes. Homologação visual e Firebase pendentes.

v0.8.0: mapa e localização em primeiro plano; homologação pendente. Coordenadas de destinos e roteamento nas próximas versões.

## v0.8.7
Recibos numerados por mês de emissão, sequência local (unicidade entre dispositivos offline pendente); ajustes de PDF e histórico por competência com ano, preservando pagamentos distintos. Histórico operacional local, filtros e distância GPS agregada estimada em primeiro plano, salva em eventos e saída explícita; interrupção abrupta pode perder trecho desde último registro. Simulação isolada. Navegação offline não alterada. Homologação móvel pendente. Próxima etapa v0.9 frota/Drivvo, v0.10 backup, v0.11 segurança, v1.0 produção.

## Roadmap vigente v0.9.0
0.9.0 estrutura da frota; 0.9.1 abastecimentos; 0.9.2 manutenção; 0.9.3 pneus; 0.9.4 documentação; 0.9.5 indicadores; 0.9.6 Drivvo; 0.9.7 homologação da frota; 0.10 backup local e Excel; 0.11 segurança e homologação geral; 1.0 produção.

### v0.9.1
Grade da frota, fotos locais, filtro de despesas, abastecimento integrado e consulta inicial de quilometragem. Homologar no celular; ampliar histórico manual e indicadores em etapas posteriores.

## v0.9.3
Odômetro em diálogo exclusivo com histórico; pneus por posição, rodízio, sulco, recapagem, retirada e despesas vinculadas ou criadas atomicamente. Dados no registro existente; homologação móvel e segurança remota pendentes.

### v0.9.4
Documentação administrativa, alertas, renovação e pagamentos vinculados; pneus via despesa única. Anexos e parcelamento estruturado pendentes.

## Roadmap vigente a partir de 0.10.0
0.9.6.5 aprovada visualmente; homologação funcional da frota permanece pendente. 0.10.0 contrato e inventário; 0.10.1 exportação cifrada; 0.10.2 restauração; 0.10.3 Excel; 0.10.4 lembretes; 0.10.5 recuperação; 0.11 segurança e homologação; 1.0 produção autorizada.


## v0.10.1
Exportação local JSON com AES-256-GCM, PBKDF2-SHA256 (600.000 iterações), salt e IV aleatórios, senha exclusiva mínima de 12 caracteres não persistida. Cabeçalho autenticado. Restauração permanece pendente. Configurações em menu vertical; diagnóstico separado.


## v0.11.4.1 — revisão após migração
Reconciliação sob bloqueio local somente quando a revisão remota cifrada e autenticada é exatamente a próxima e o conteúdo decifrado coincide byte a byte com a base local. Operação pendente preservada com nova revisão e ID; conflitos reais continuam bloqueados. Sem alteração das regras. Homologação Firebase e recuperação pendentes.


## v0.11.4.2 — diagnóstico
Diagnóstico manual somente leitura em Segurança: revisões, presença da pendência/base, resultado de leitura autenticada e comparações booleanas. Sem exposição de conteúdo, chaves ou identificadores. Nenhuma alteração na reconciliação ou nas regras. Homologação integrada pendente.


### v0.11.4.3
Comparação de envelope independente da ordem dos campos; diagnóstico de código de falha de sincronização em memória. Sem alteração das regras. Homologação Firebase pendente.

## v0.11.4.5
Resolução manual experimental de edições concorrentes de escolas/responsáveis, com revalidação da base e indicador amarelo. Exclusões, alterações financeiras e demais módulos continuam bloqueados. Homologação pendente.

## v0.11.4.6
Janela de conflito sem JSON, com campos divergentes. Mesclagem conservadora de novos alunos, turnos e veículos e edições simples independentes; validação de referências, nomes de turnos e placas. Alterações financeiras, rotas, exclusões, inativações e conflitos manuais fora de escolas/responsáveis continuam bloqueados. Homologação integrada pendente.


## v0.11.5 — imagens criptografadas (experimental)
Sincronização por documento, restrita a demo e conta autorizada, AES-GCM com contexto por imagem e revisão. Fotos de alunos e veículos, logo, assinatura e arte histórica dos recibos. Exclusão lógica cifrada; conflito de imagem bloqueado, sem resolução manual. Leitura integral da coleção por sincronização: avaliar custo e limites antes de produção. Regras novas requerem homologação em emulador e publicação manual. Não usar dados reais.


## v0.11.5.1 — leitura incremental de imagens
Primeira leitura integral inclui documentos legados; depois consulta por updatedAt de servidor, com fronteira inclusiva para não perder empates. Cache de envelopes no cofre local, sem novo listener. Regras exigem updatedAt em toda gravação nova; versões antigas não podem gravar fotos. Publicar regras antes do patch. Diagnóstico conta documentos retornados e gravações confirmadas, não faturamento (consulta vazia, regras e transações também podem custar leituras). Conflitos continuam bloqueados; resolução manual pendente. Backup exclui metadados internos de sincronização. Homologação integrada e restauração pendentes; somente demo.

## v0.11.5.2
Marcador photoEpoch no registro principal, atualizado atomicamente com cada imagem; cache legado faz leitura integral uma vez. Sem alteração do marcador, não consulta a coleção. Regras exigem atualização conjunta. Homologação Firebase pendente.

## v0.11.6
Reforço parcial de sessão, chaves e envelopes; testes locais executados; homologação Firebase e liberação real pendentes. Próxima v0.11.7: testes integrados e restauração.


## v0.11.7.0 — candidato de migração obrigatória
Bloqueio de entrada até chave disponível; criação cifrada e conversão transacional do registro legado; fotos para todas as empresas. Regras propostas rejeitam gravações abertas. NÃO publicar antes de backup verificado, testes de migração e regras no emulador. Dados locais não sincronizados (incluindo histórico operacional e cache GPS) permanecem no cofre local; cobertura remota integral ainda pendente.

### 0.11.7.1
Instrumentação de desempenho entregue; homologação no navegador pendente. Sincronização de histórico operacional, restauração integrada, migração Marcos e regras definitivas continuam pendentes.

### v0.11.7.2
Sincronização de viagens encerradas implementada; validar dois dispositivos, viagens simultâneas, interrupção offline, fotos e recuperação. Atualizar todos os clientes antes de testar: versões antigas podem omitir o campo de histórico. Migração Marcos, regras definitivas, restauração integrada e segurança continuam pendentes.


## v0.11.7.3
Backups novos vinculados à conta e empresa dentro do conteúdo cifrado; antigos sem origem exigem conferência manual. Restauração exige selecionar a cópia de segurança recém-baixada e bloqueia alteração ou perda de pagamentos e recibos existentes, inclusive arte histórica. Valida vínculos financeiros e tamanho estimado do envelope. Não altera regras Firebase. Homologação real e restauração integrada pendentes; usar somente dados fictícios.


## v0.11.7.3.1 — correção emergencial
Compactação gzip antes de AES-GCM para snapshots grandes; envelope externo e regras inalterados. Leitura legada preservada, limite de expansão 8 MiB. Atualizar todos os dispositivos antes de sincronizar: clientes antigos não leem o novo conteúdo. Sem migração destrutiva. Limite remoto de 600000 bytes permanece; segmentação modular e homologação integrada pendentes. Não usar dados reais.


## v0.11.7.3.2 — diagnóstico de capacidade
Medição local sem gravações adicionais, tamanho bruto por grupo e estimativa de envelope. Armazenamento remoto permanece monolítico; migração modular e regras exigem homologação isolada antes de publicação. Contadores de imagens existentes não equivalem ao faturamento total.

## v0.12 — Refatoração e consolidação
0.12.0 triagem e baseline; 0.12.1 CPF opcional (ajuste pontual); refatoração e investigação de falhas ainda pendentes; 0.12.2 padronização e documentação; 0.12.3 arquitetura Firebase; 0.12.4 armazenamento modular cifrado; 0.12.5 migração controlada; 0.12.6 regressão. GPS offline, auditoria de segurança e homologação final continuam obrigatórios antes de v1.0. Ver CODE_AUDIT.md. Nenhuma migração ou alteração de regras em 0.12.0.

## v0.12.2 — Conciliação de mensalidades
Conciliação de novas mensalidades intactas por ID aluno/competência; diferenças somente de createdAt preservam a versão remota. Alterações em cobranças existentes, pagamentos, recibos e outros conflitos protegidos permanecem bloqueadas. GZIP quando reduz o conteúdo preparado, inclusive registros pequenos; leitura legada mantida. Sem alteração de regras. Testes integrados e recuperação real pendentes. Refatoração geral permanece no roadmap.

## v0.12.2.1 — Diagnóstico de conflitos
Comparação local de base, estado atual e remoto por módulo, contagens e nomes de campos permitidos, sem valores ou IDs. Indicador de conflito protegido abre Segurança. Não altera dados, regras ou política de conciliação. Recuperação real pendente.


## v0.12.2.2 — Recuperação explícita de conflito
Descarte local mediante backup criptografado atual conferido, confirmação textual e revisão remota estável. Imagens baixadas sem gravação remota. Caches locais descartados; viagem ativa bloqueia operação. Conciliação automática existente mantida; resolução financeira complexa e homologação em navegador pendentes.

## v0.12.2.3 — Exclusão financeira de despesas vinculadas
Permite cancelar e desfazer lançamento financeiro vinculado mediante confirmação explícita, preservando histórico operacional legado, pois não há snapshot anterior confiável. Não reconstrói serviços, componentes ou revisões; correção operacional integral pendente. Fluxo único no modal e lista, sem alteração de regras. Testes unitários de correção, ordenação e indicadores executados; navegador pendente.

### Pendência confirmada na homologação v0.12.2.4
GPS entre dispositivos: `geo` e `routeMaps` não integram `registryPayload`; coordenadas persistem apenas no IndexedDB. Corrigir sincronização cifrada e validar migração, conflitos e recuperação em perfil limpo na v0.12.2.5. Ver LOCAL_DEVELOPMENT.md. O relato de produção é compatível com o defeito reproduzido, sem acesso a dados reais.
