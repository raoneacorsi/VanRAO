# Decisões vigentes — v0.12.2.4

- D21: branch local desenvolvimento/v1.0; main v0.12.2.3 preservada.
- D22: Node 22, Playwright e emuladores Auth/Firestore demo-vanrao, sem dependências de teste publicadas.
- D23: CI obrigatória antes de publicação manual explicitamente autorizada. Firebase Hosting futuro em vanrao.web.app, após migração e homologação.
- D24: preservar defeitos reproduzidos até etapa de correção aprovada; não alterar regras de negócio nem visual nesta etapa.

## Histórico de decisões

# Registro de decisões
| ID | Estado | Decisão |
|---|---|---|
| D01 | Acordado | Uso inicial exclusivo de Marcos; expansão futura não implementada agora |
| D02 | Acordado | Múltiplas vans, alunos gratuitos, irmãos e endereços compartilhados |
| D03 | Acordado | Código separado em módulos e documentação permanente |
| D04 | Direção adotada | Firebase Spark gratuito como banco remoto, IndexedDB local; adaptadores para eventual migração |
| D05 | Acordado | Backup manual local criptografado; Excel local sem criptografia |
| D06 | Direção adotada | JSON criptografado local; sem Google Drive |
| D07 | Acordado | Modo Motorista com foto, endereço, mapa, gestos e GPS |
| D08 | Proposta | Leaflet/OSM/OSRM, sujeitos a cotas, termos e testes |
| D09 | Proposta | Google OAuth, AES-GCM, recuperação e transferência de chave; protocolo pendente |
| D10 | Acordado | Desenvolver inicialmente no ChatGPT, Codex opcional |
| D11 | Acordado parcialmente | VanRAO como nome de trabalho, identidade aprovada; hospedagem, build, repositório e disponibilidade comercial pendentes |
| D12 | Pendente | Regras financeiras a validar com Marcos; ver BUSINESS_RULES |
| D13 | Pendente | Lembretes locais, restauração e exportação; automação futura |
| D14 | Pendente | Cotas atuais Firebase Spark, provedores de mapas, licenças e custo efetivo |
| D15 | Pendente | Modelo físico Firestore, protocolo sync, ameaça e metadados expostos |

| D16 | Acordado | Privacidade, segurança e economia; as duas primeiras prevalecem |
| D17 | Acordado | Azul-marinho/amarelo, cantos 6–8 px, navegação híbrida e logo original aprovado |
| D18 | Acordado | Sem backend próprio; Firebase Spark, Security Rules, transações e backup local |
| D19 | Direção adotada | Roadmap com infraestrutura antes dos cadastros; revisão documental 0.0.1 |

Decisões propostas não devem ser tratadas como homologadas. Registrar data, motivo, alternativas e impacto ao alterar.

D20 — Fundação: arquivos estáticos em public, sem build ou dependência remota; prévia HTML independente para celular. Homologação pendente.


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

## 0.3.0
Simplicidade operacional é a quarta premissa. Escola previamente cadastrada; responsável 1:N alunos; endereço herdado por referência. Cadastros locais de demonstração, sem dados reais e sem sincronização remota nesta versão. Backup JSON criptografado e Excel locais adiados para v0.9, sem Google Drive; agendamento posterior. Homologação de segurança e recuperação antes de dados reais.

### 0.3.1
Turnos com identificadores estáveis e inativação sem exclusão. Endereços estruturados com Santiago/RS como padrão inicial editável. CPF opcional para recibos. Backup adiado; dados locais fictícios apenas.

### 0.3.4.2
Separar inicialização de autenticação; manter bloqueio do painel até validação existente. Sem novas leituras ou alterações de regras.

### 0.4.2
Recibo vinculado a um recebimento positivo, com snapshot do pagador e emitente; cancelamento preserva histórico e precede estorno. PDF local sem dependências de rede; impressão pelo leitor do dispositivo. Abas fixas em uma fila. Atualizar todos os dispositivos antes de operar.


## v0.4.3
CPF obrigatório; emitente persistido; recibos automáticos para recebimentos positivos; reativação de recibos e cobranças; despesas com identificação textual da van até módulo Frota. Homologar fluxos e sincronização com dados fictícios.

## 0.4.5
Recibos acessíveis por pagamentos e mensalidades, sem aba própria. Categorias personalizadas de despesas são reutilizadas a partir do histórico, com ícone genérico. Resumo distingue competência das cobranças e caixa por data; créditos são saldo atual. Homologação integrada e segurança remota ainda pendentes.

## Rotas v0.6.0
Paradas derivadas dos cadastros, agrupadas por endereço e ação. Sentido misto usa ida por padrão, volta para alunos exclusivamente de volta. Lotação conservadora considerando todos os alunos selecionados.

## v0.6.1
Garagem configurada nos dados da empresa, partida e chegada opcionais, reordenação durante arraste com animação, sem setas visuais ou desfazer ordem. Teclado preservado no puxador. Homologação móvel pendente.


## v0.7.1
Seletores personalizados para select simples; datas e horários nativos preservados. Modo motorista: espaçamento, confirmação visual, garagem atualizada e foto opcional local cifrada (sem sincronização). Homologação pendente.

### v0.7.2
Garagem é ponto de partida/destino, não registro de aluno. Escolas agrupadas no itinerário, registro individual preservado. Menu Mais reduzido; dados e segurança em Configurações. SVG local.

### v0.7.3
Manter geração por aluno ativo. Alterar situação não cancela cobranças existentes. Pagamento conjunto é uma transação com um recibo; estorno afeta todas as alocações e cancela o recibo atomicamente. Se houver vários recibos de pagamentos parciais, oferecer seleção nos detalhes.

## v0.7.4
- Desembarques de alunos ausentes avançados automaticamente, sem visita à escola quando não há desembarques previstos. Rota original preservada; desfazer remove registros automáticos associados. Homologação móvel pendente. GPS v0.8 inicialmente limitado a Santiago–RS e arredores necessários.

## v0.7.5
Histórico de recebimentos após Despesas; filtro por data de pagamento e busca por responsável/aluno vinculado à transação; cartões compactos, SVG e estornos identificados. Entrada de pagamentos pelas mensalidades; recibos e estornos preservados. Homologação visual pendente.


## v0.7.6
Geração antecipada explícita para competências futuras, sem duplicar identificadores competência/aluno; geração automática atual preservada. Previsão não altera caixa. Filtros e pesquisa nas mensalidades; cobrança agrupada por responsável com saldo pendente e abertura manual do WhatsApp, rodapé “Mensagem gerada automaticamente.”. Cobranças emitidas não mudam automaticamente quando o aluno é inativado. Homologação móvel e sincronização pendentes.


v0.7.7 — pagamento modal, reativação com proteção de saldo, cobrança WhatsApp com cópia, ajuste de mensalidade sem pagamento ativo, campos de abastecimento. Despesas recorrentes, previsão e métricas de consumo pendentes. Homologação de navegador e Firebase pendente.

- v0.7.8: valores neutros; filtro por ícone; formulário de despesas modal; litros condicionais; previsão de receitas e evolução anual.

## v0.7.9
Ajustes de interface financeira, ordenação alfabética, busca uniforme, seletores sobrepostos, confirmação de pagamento e odômetro predefinido. Categorias existentes preservadas; criação removida. Despesas recorrentes, projeções completas, indicadores de consumo e fechamento permanecem pendentes. Homologação visual e Firebase pendentes.

- 0.7.10: despesas ordenadas pela data efetiva; registros antigos sem timestamp usam ordem de armazenamento. Motorista permite selecionar dia e abandonar preparação sem registros, sem alterar corrida iniciada.

v0.8.0: visualizador raster próprio mínimo, sem dependência externa de JavaScript (Leaflet não disponível no ambiente de preparação). Tiles online OSM com atribuição, sem pré-download ou cache offline próprio. GPS mediante consentimento explícito; tiles revelam área aproximada ao provedor. Sem persistência de posição. Uso demonstrativo; revisar provedor e privacidade antes de uso real.

## v0.8.7
Recibos numerados por mês de emissão, sequência local (unicidade entre dispositivos offline pendente); ajustes de PDF e histórico por competência com ano, preservando pagamentos distintos. Histórico operacional local, filtros e distância GPS agregada estimada em primeiro plano, salva em eventos e saída explícita; interrupção abrupta pode perder trecho desde último registro. Simulação isolada. Navegação offline não alterada. Homologação móvel pendente. Próxima etapa v0.9 frota/Drivvo, v0.10 backup, v0.11 segurança, v1.0 produção.

## v0.9.0
Abas por veículo reutilizam registros existentes, sem duplicar lançamentos. Nome da conta na autorização local cifrada, sem envio adicional. Remoção de avisos demonstrativos não autoriza dados reais. Assinatura JPEG preservada em área exclusiva; GPS offline permanece pendente.

## v0.9.3
Odômetro em diálogo exclusivo com histórico; pneus por posição, rodízio, sulco, recapagem, retirada e despesas vinculadas ou criadas atomicamente. Dados no registro existente; homologação móvel e segurança remota pendentes.


## v0.10.1
Exportação local JSON com AES-256-GCM, PBKDF2-SHA256 (600.000 iterações), salt e IV aleatórios, senha exclusiva mínima de 12 caracteres não persistida. Cabeçalho autenticado. Restauração permanece pendente. Configurações em menu vertical; diagnóstico separado.


## v0.11.4.1 — revisão após migração
Reconciliação sob bloqueio local somente quando a revisão remota cifrada e autenticada é exatamente a próxima e o conteúdo decifrado coincide byte a byte com a base local. Operação pendente preservada com nova revisão e ID; conflitos reais continuam bloqueados. Sem alteração das regras. Homologação Firebase e recuperação pendentes.


## v0.11.4.2 — diagnóstico
Diagnóstico manual somente leitura em Segurança: revisões, presença da pendência/base, resultado de leitura autenticada e comparações booleanas. Sem exposição de conteúdo, chaves ou identificadores. Nenhuma alteração na reconciliação ou nas regras. Homologação integrada pendente.


### v0.11.4.3
Comparação de envelope independente da ordem dos campos; diagnóstico de código de falha de sincronização em memória. Sem alteração das regras. Homologação Firebase pendente.

### v0.11.4.4
Mesclagem automática limitada a escolas e responsáveis sem exclusões/inativações concorrentes ou alterações nas demais coleções. Resolução manual e validação integrada pendentes.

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
Manter escopo demo e regras de acesso atuais; não ampliar criptografia a outras empresas antes da homologação. Preservar cache incremental e prazo offline.


## v0.11.7.0 — candidato de migração obrigatória
Bloqueio de entrada até chave disponível; criação cifrada e conversão transacional do registro legado; fotos para todas as empresas. Regras propostas rejeitam gravações abertas. NÃO publicar antes de backup verificado, testes de migração e regras no emulador. Dados locais não sincronizados (incluindo histórico operacional e cache GPS) permanecem no cofre local; cobertura remota integral ainda pendente.

### 0.11.7.1 — Medição antes de otimizar
Medir duração das etapas existentes sem alterar frequência de consultas, criptografia ou persistência. Métricas em memória não distinguem latência de rede de criptografia isoladamente. Manter GPS local; não sincronizar viagens ativas sem política de concorrência e migração validada.

### v0.11.7.2
Histórico encerrado imutável, união por ID sem apagar registros; divergência bloqueia. Viagens em andamento, coordenadas/cache GPS e simulação permanecem locais (distância agregada registrada no histórico pode sincronizar). Sem nova coleção ou consulta dedicada. Limite do envelope existente permanece; segmentação futura se necessário. Restauração não apaga histórico encerrado existente. Clientes antigos podem omitir o campo cifrado; atualizar todos antes da homologação. Não há garantia de exclusão/retificação remota de histórico nesta etapa.


## v0.11.7.3
Backups novos vinculados à conta e empresa dentro do conteúdo cifrado; antigos sem origem exigem conferência manual. Restauração exige selecionar a cópia de segurança recém-baixada e bloqueia alteração ou perda de pagamentos e recibos existentes, inclusive arte histórica. Valida vínculos financeiros e tamanho estimado do envelope. Não altera regras Firebase. Homologação real e restauração integrada pendentes; usar somente dados fictícios.


## v0.11.7.3.1 — correção emergencial
Compactação gzip antes de AES-GCM para snapshots grandes; envelope externo e regras inalterados. Leitura legada preservada, limite de expansão 8 MiB. Atualizar todos os dispositivos antes de sincronizar: clientes antigos não leem o novo conteúdo. Sem migração destrutiva. Limite remoto de 600000 bytes permanece; segmentação modular e homologação integrada pendentes. Não usar dados reais.


## v0.11.7.3.2 — diagnóstico de capacidade
Medição local sem gravações adicionais, tamanho bruto por grupo e estimativa de envelope. Armazenamento remoto permanece monolítico; migração modular e regras exigem homologação isolada antes de publicação. Contadores de imagens existentes não equivalem ao faturamento total.

## v0.12 — Refatoração e consolidação
0.12.0 triagem e baseline; 0.12.1 refatoração e investigação de falhas; 0.12.2 padronização e documentação; 0.12.3 arquitetura Firebase; 0.12.4 armazenamento modular cifrado; 0.12.5 migração controlada; 0.12.6 regressão. GPS offline, auditoria de segurança e homologação final continuam obrigatórios antes de v1.0. Ver CODE_AUDIT.md. Nenhuma migração ou alteração de regras em 0.12.0.

## v0.12.1 — CPF opcional
CPF do responsável não é requisito de cadastro ou recebimento; validar e impedir duplicidade quando informado. Recibos novos omitem CPF ausente; sem migração ou alteração de regras Firebase.

## v0.12.2 — Conciliação de mensalidades
Conciliação de novas mensalidades intactas por ID aluno/competência; diferenças somente de createdAt preservam a versão remota. Alterações em cobranças existentes, pagamentos, recibos e outros conflitos protegidos permanecem bloqueadas. GZIP quando reduz o conteúdo preparado, inclusive registros pequenos; leitura legada mantida. Sem alteração de regras. Testes integrados e recuperação real pendentes. Refatoração geral permanece no roadmap.

## v0.12.2.1 — Diagnóstico de conflitos
Comparação local de base, estado atual e remoto por módulo, contagens e nomes de campos permitidos, sem valores ou IDs. Indicador de conflito protegido abre Segurança. Não altera dados, regras ou política de conciliação. Recuperação real pendente.


## v0.12.2.2 — Recuperação explícita de conflito
Descarte local mediante backup criptografado atual conferido, confirmação textual e revisão remota estável. Imagens baixadas sem gravação remota. Caches locais descartados; viagem ativa bloqueia operação. Conciliação automática existente mantida; resolução financeira complexa e homologação em navegador pendentes.

## v0.12.2.3 — Exclusão financeira de despesas vinculadas
Permite cancelar e desfazer lançamento financeiro vinculado mediante confirmação explícita, preservando histórico operacional legado, pois não há snapshot anterior confiável. Não reconstrói serviços, componentes ou revisões; correção operacional integral pendente. Fluxo único no modal e lista, sem alteração de regras. Testes unitários de correção, ordenação e indicadores executados; navegador pendente.
