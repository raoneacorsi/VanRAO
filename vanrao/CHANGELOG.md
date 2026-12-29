# v0.12.2.4 — Consolidação técnica
- Ambiente local de testes, projeto fictício demo-vanrao, documentação e publicação manual condicionada a testes.
- Defeitos funcionais conhecidos preservados para correção posterior.
- Verificação final: 48/48 scripts e suítes aprovados, incluindo 12 cenários de regras. Ambiente manual persistente na Área de Trabalho, GPS fictício e indicação LOCAL sem sobreposição.
- Pendências v0.12.2.5: recibos concorrentes, proteção de despesas vinculadas, despesa sem data, recarga offline com fragmento e sincronização de coordenadas GPS entre dispositivos.
- Complemento de homologação local: Hosting 5200, Auth 9299, Firestore 8280, UI 4200, dados fictícios persistentes com importação/exportação e projeto descartável de testes separado. Versão mantida. Homologação manual aprovada em 29/12/2026; encerramento autorizado.

# v0.12.1
- CPF opcional para responsáveis, inclusive aluno responsável por si; validação e unicidade quando informado. Pagamento e recibo sem CPF; snapshots anteriores preservados. Refatoração geral pendente.

# v0.12.0
- Triagem estática, baseline de testes e padrão Clean Code; sem mudanças funcionais ou regras.
- Auditoria detalhada e homologação pendentes.

# v0.11.0.1
- Importador Drivvo: campos de pneus exclusivos da categoria, grupos recolhidos, busca e diagnóstico de pendências antes da gravação.
- Sem alterações na criptografia ou Firebase.

# v0.10.0
- Fundação de backup local: contrato versionado em memória e inventário somente leitura.
- Exportação, criptografia portátil e restauração ainda indisponíveis.
- Documentação alinhada à decisão sem Google Drive.

# v0.9.6.4
- Pneus: instalação, rodízio por pares e outros; classificação explícita na importação.
- Alertas de documentos, revisões e componentes (30 dias / 1000 km).

## v0.9.6.3
- Remove botão de irmão; validação cronológica de odômetro; exclusão protegida de veículo sem vínculos; leitura de posições de pneus.

## v0.9.5
- Frota: listas compactas, datas brasileiras, documentos e pneus padronizados.
- Indicadores de custos reais e receita atribuída por competência estimada pelas rotas atuais.

## v0.9.4.5
- Consumo estimado por litros abastecidos e distância.
- Programação de revisão no registro de despesa, sem classificação preventiva/corretiva.
- Ajustes de apresentação de componentes e vencimentos.

## v0.9.4.4
- Monitoramento opcional de componentes, vínculo de revisão recorrente e bloqueio de cadastro duplicado.
- Documentos clicáveis e revisão dos indicadores de frota.

## 0.9.4.3
- Manutenção na própria aba, modais compartilhados, histórico clicável e odômetro compacto.

# v0.9.4.2
- Revisões com campos condicionais e recorrência; reprogramação por componente substituído.
- Modais e botões de manutenção padronizados; Frota no rodapé e Rotas e navegação no menu Mais.
- Sem despesas previstas.

## v0.9.4
- Pneus: formulário financeiro compartilhado e diagrama de quilometragem.
- Documentação por veículo, renovações, pagamentos vinculados e alertas.
- Anexos e parcelamento estruturado pendentes.

## 0.9.2
- Frota: lista compacta e tela individual, sem sobreposição.
- Despesas: veículo padrão, Diesel S10 e seleção de postos existentes.
- Manutenção: despesas vinculadas exibidas diretamente, classificação preventiva/corretiva e oficina; lembretes existentes preservados.

## 0.9.0
- Frota organizada por veículo e sete abas; reutiliza despesas, abastecimentos, manutenção e indicadores existentes. Pneus ainda sem cadastro.
- Saudação pelo nome autenticado, inclusive na autorização offline renovada; remoção dos avisos demonstrativos gerais.
- Área reservada à assinatura no PDF, sem sobreposição com referências.
- Dados reais proibidos até homologação de segurança e recuperação. GPS offline inalterado.

## 0.8.6.1
- Trechos OSRM por parada, indicador offline e aviso de desvio; cache antigo requer novo cálculo online.

## 0.8.6
- Simulador GPS isolado em memória, acessível em Configurações > Dados.
- Confirmações próprias e correção do cabeçalho.
- Preparação de percurso e aproveitamento local da geometria quando disponível.
- Homologação Android e offline pendente.

## 0.8.5
- Visão motorista orientada pelo GPS, projeção inclinada simplificada, marcador van e alternância norte.
- Voltar no cabeçalho da seleção.

## 0.8.4
- Assistência GPS: alertas, instruções OSRM, distância restante, direção do marcador e Wake Lock. Mapa permanece norte acima.

## 0.8.3
- Mapa do motorista com GPS automático, zoom inicial 18 e máximo 19, destinos restantes e percurso previamente calculado. Distância direta ao próximo destino; ETA e recálculo ainda pendentes.

## 0.8.2.1
- Revalidação de sessão sem reconstruir a interface quando o escopo permanece autorizado.
- Reconexão sem recarga, sincronização silenciosa e atualização explícita.
- Recuperação de rascunhos após encerramento do processo Android ainda pendente.

# v0.8.1.1
- Localização integrada aos formulários, confirmação vinculada ao salvamento do cadastro.
- Navegação simplificada, GPS automático, gestos de mapa independentes da rolagem.
- Coordenadas permanecem locais; testes em dispositivo pendentes.

## 0.7.14.1
- Frota: detalhes expansíveis, despesas vinculadas e edição no detalhe.
- Mensalidades: remove indicação de crédito do cabeçalho, preservando saldo.

## v0.7.14
- Saldo parcial e detalhes por pagamento; crédito compartilhado por responsável.
- Atualização de cobranças futuras após edição do cadastro, preservando ajustes manuais e recibos. Reduções abaixo do valor já liquidado exigem regularização prévia.

## 0.6.2
- Captura de ponteiro na lista estável durante reordenação.
- Cobrança conjunta por responsável e compartilhamento Pix/transferência.

## 0.5.1
- Atalho para prévia do modo motorista no Início.
- Detalhes de mensalidades com textos e largura distribuída.
- Correção de largura de observações e espaçamento dos formulários; cabeçalho financeiro em fluxo normal.
- Configurações em quatro abas, mantendo os controles existentes.

## 0.4.5
- Resumo financeiro, estados coloridos, pagamento direto, recibos vinculados e categorias visuais.
- Testes de cálculo locais; homologação de navegador e Firebase pendente.

## 0.4.4
- Resumo por competência, histórico geral, preenchimento monetário e estados de cobrança.
- Validação funcional e sincronização pendentes.

## 0.3.4.1
- Verificação automática com tentativas limitadas após falhas transitórias; bloqueio de autorização preservado.
- Início exclusivamente operacional; controle de visibilidade financeira persistido localmente.
- Sem alteração das regras Firebase. Homologação Android pendente.

## 0.3.2
- Abas de alunos e responsáveis, seleção inicial, exclusão com desfazer e painel local.

# Histórico
## 0.0.0 — 2026-12-24
- Consolidação documental do escopo discutido.
- Arquitetura e regras propostas; nenhuma implementação, integração ou teste de execução realizado.

## 0.0.1 — 24/12/2026
Revisão documental: premissas, arquitetura sem backend próprio, LGPD, identidade VanRAO, logo aprovado e roadmap reorganizado. Nenhum código funcional, infraestrutura ou publicação. Revisão aguardando aceite.

## 0.1.0 — Fundação
Interface demonstrativa, 19 telas (18 requisitos e relatórios), temas, navegação híbrida, manifesto e service worker. Sem dados reais. Homologação pendente.

## 0.1.1 — Correção PWA
Ícones opacos sem moldura, máscara Android dedicada, URLs versionadas e renovação do cache. Visual da v0.1 aprovado provisoriamente pelo usuário; nenhuma funcionalidade de gestão adicionada. Instalação e offline no Android aguardam homologação.

## 0.2.0
Fundação 0.1.1 homologada pelo operador (ícone e offline). Firebase Auth Google, sessão persistente, bloqueio demonstrativo por conta, atualização PWA, regras deny-all e revisão documental. Login real e atualização aguardam homologação. Offline frio pode exigir internet; nenhum dado real.

## 0.2.1
Autorização manual por UID, empresa ativa, regras mínimas e verificação online. Homologação pendente.


## v0.2.2 — cofre local experimental
V0.2.1 aprovada funcionalmente pelo operador. Cofre IndexedDB e autorização offline experimental de 12h com senha local; somente demonstração. Ver LOCAL_STORAGE.md na pasta docs. Sem alteração das regras Firestore. Homologação de navegador, isolamento remoto e recuperação pendentes.


## v0.2.3 — sessão persistente (substitui política experimental anterior)
Abertura automática online após autorização Firebase; offline por sete dias desde última validação online bem-sucedida. Chave AES-GCM não exportável armazenada com autorização cifrada no IndexedDB; sem senha local. Cofre anterior não é migrado (somente dados fictícios); primeira abertura online obrigatória. Logout remove autorização e agenda signOut se offline. Não protege contra acesso ao dispositivo desbloqueado, XSS, manipulação de relógio ou armazenamento. Testar multiabas, expiração, logout, revogação e IndexedDB real antes de dados reais. Nenhuma mudança nas regras Firebase.

## 0.2.4
Sincronização experimental do contador fictício e espera de artefato no workflow.

## v0.2.4.1
- Separa autorização online do cofre e da sincronização; diagnóstico por etapa.


## v0.2.4.2
Correção da migração do cofre v0.2.2: preserva registro legado sob chave separada e cria CryptoKey AES-GCM não exportável. Chaves válidas são reutilizadas; formatos desconhecidos bloqueiam o cofre.

## 0.3.0
- Cadastros experimentais locais criptografados de escolas, responsáveis e alunos, busca, edição e inativação.
- Endereço herdado e cadastro de irmãos; sem sincronização dos cadastros ainda.
- Backups locais adiados para v0.9; simplicidade operacional como quarta premissa.

## 0.3.1
- Cadastros simplificados; CPF opcional validado, endereço estruturado, orientação de pré-requisitos e turnos locais configuráveis.
- Endereços antigos em texto são preservados até edição; cadastros continuam locais e fictícios.

## 0.3.3
- Exclusão lógica de responsáveis e escolas com bloqueio de vínculos ativos e desfazer.
- Cadastro de passageiro como próprio pagador em gravação local única.
- Menu de escolha e ajustes responsivos; resumo financeiro estimado local.
- Homologação no navegador pendente.


### v0.3.4 — experimental
Sincronização de snapshot por conta e empresa, somente dados fictícios. AES-GCM local; Firestore recebe JSON legível sob regras restritas e TLS, não criptografia ponta a ponta. Revisão transacional, conflito bloqueia envio e preserva dados locais. Limite 600 KB; sem resolução automática. Indicador no logo. Testes reais de regras, concorrência e recuperação pendentes.

## 0.3.4.2
- Tela neutra de inicialização durante recuperação e validação da sessão; login somente quando necessário. Sem alteração de regras, dados ou política offline.

## 0.4.0
- Geração manual idempotente de mensalidades do mês atual, agrupamento por responsável, isenções, vencimento limitado ao último dia do mês e histórico de valores. Integração ao cofre e sincronização experimental existentes. Sem pagamentos ou dados reais.

## 0.4.1
- Pagamentos, descontos, crédito e estornos; homologação integrada pendente.

## 0.4.2
- Abas fixas, formulários financeiros responsivos, recibos locais em PDF com histórico e cancelamento. Compartilhamento nativo quando suportado; impressão pelo leitor PDF. Recibos por recebimento, inclusive conjunto. Emitente informado manualmente. Dados fictícios somente.


## v0.4.3
CPF obrigatório; emitente persistido; recibos automáticos para recebimentos positivos; reativação de recibos e cobranças; despesas com identificação textual da van até módulo Frota. Homologar fluxos e sincronização com dados fictícios.

## 0.5.0
- Frota, manutenção, edição e exclusão reversível de despesas, observações, competência compartilhada e geração automática do mês atual.
- Receita individual por veículo pendente de vínculo operacional; sem geração retroativa automática.

## v0.6.0
- Rotas persistentes, seleção de alunos, agrupamento por endereço, ordenação por arraste e setas, validação de lotação e duplicação.
- GPS, execução e exceções temporárias permanecem pendentes.

## v0.6.1
Garagem configurada nos dados da empresa, partida e chegada opcionais, reordenação durante arraste com animação, sem setas visuais ou desfazer ordem. Teclado preservado no puxador. Homologação móvel pendente.

## 0.7.0
- Modo motorista: execução local criptografada, presença, lotação, recuperação e histórico. Voz opcional e gestos de embarque. Fotos e sincronização de viagens pendentes; GPS posterior.


## v0.7.1
Seletores personalizados para select simples; datas e horários nativos preservados. Modo motorista: espaçamento, confirmação visual, garagem atualizada e foto opcional local cifrada (sem sincronização). Homologação pendente.

## v0.7.2
- Modo motorista: garagem fora do contador de alunos, início explícito, itinerário agrupado por escola e desembarques previstos atualizados; conferência física preservada.
- Navegação SVG local, menu Mais sem atalhos duplicados, seleção de responsáveis e controles compactos.
- Testes Node: itinerário, financeiro e mensalidades aprovados. Navegador local bloqueado pelo ambiente; homologação visual pendente.

## 0.7.3
- Lista de alunos com edição pela linha e interruptor ativo/inativo; preserva cobranças existentes.
- Mensalidades com cabeçalhos de família, totais destacados e pagamento conjunto com total em aberto.
- Recibo abre PDF diretamente quando há um único recibo ativo; múltiplos recibos ficam disponíveis nos detalhes.
- Estorno integral de pagamento e cancelamento de recibos na mesma gravação local, inclusive pagamentos conjuntos.

## v0.7.4
- Desembarques de alunos ausentes avançados automaticamente, sem visita à escola quando não há desembarques previstos. Rota original preservada; desfazer remove registros automáticos associados. Homologação móvel pendente. GPS v0.8 inicialmente limitado a Santiago–RS e arredores necessários.

## v0.7.5
Histórico de recebimentos após Despesas; filtro por data de pagamento e busca por responsável/aluno vinculado à transação; cartões compactos, SVG e estornos identificados. Entrada de pagamentos pelas mensalidades; recibos e estornos preservados. Homologação visual pendente.


## v0.7.6
Geração antecipada explícita para competências futuras, sem duplicar identificadores competência/aluno; geração automática atual preservada. Previsão não altera caixa. Filtros e pesquisa nas mensalidades; cobrança agrupada por responsável com saldo pendente e abertura manual do WhatsApp, rodapé “Mensagem gerada automaticamente.”. Cobranças emitidas não mudam automaticamente quando o aluno é inativado. Homologação móvel e sincronização pendentes.


v0.7.7 — pagamento modal, reativação com proteção de saldo, cobrança WhatsApp com cópia, ajuste de mensalidade sem pagamento ativo, campos de abastecimento. Despesas recorrentes, previsão e métricas de consumo pendentes. Homologação de navegador e Firebase pendente.

## 0.7.8
- Filtros compactos, valores neutros e despesas em modal.
- Evolução anual, previsão de receitas e despesas por veículo.
- Despesas recorrentes, previsão de custos, consumo e fechamento formal pendentes.

## v0.7.9
Ajustes de interface financeira, ordenação alfabética, busca uniforme, seletores sobrepostos, confirmação de pagamento e odômetro predefinido. Categorias existentes preservadas; criação removida. Despesas recorrentes, projeções completas, indicadores de consumo e fechamento permanecem pendentes. Homologação visual e Firebase pendentes.

## 0.7.10
- Histórico de despesas por data decrescente, desempate por cadastro.
- Motorista: seleção de dia, leitura atualizada antes de preparar corrida e retorno à seleção antes de registrar paradas. Corridas iniciadas preservadas.
- Pendentes: despesas recorrentes, previsão de despesas, indicadores de consumo, resultado por veículo, inadimplência e fechamento.

## 0.7.11
- Despesas mensais recorrentes, registro de pagamento por competência e encerramento.
- Resumo expansível, previsão, inadimplência, fechamento consultivo e indicadores estimados da frota.
- Receita por veículo permanece pendente de regra de atribuição.

## 0.7.12
- Ajuste mensal ou futuro; antecipação de múltiplas competências; auditoria de créditos; virada mensal; despesas por veículo e indicadores na Frota.

## 0.7.13
- Créditos mensais e aplicação automática, janela compacta, previsão mensal, recorrências e categorias ampliadas.

## 0.7.13.1
- Corrige contraste de excedentes, contenção da janela de despesas, categorias agrupadas e visibilidade de despesas previstas.
- Confirma persistência local antes de fechar o formulário e seleciona a competência gravada.

## 0.7.15
- Antecipações recebidas por competência no caixa.
- Engrenagem no cabeçalho, tema e saída em Geral. Empresa e Operação no menu Mais.

## v0.8.0
Mapa raster OpenStreetMap e GPS opcional no modo motorista e em Navegação. Sem armazenamento de coordenadas, roteamento ou alterações Firebase. Homologação em dispositivo pendente.

## 0.8.1
- Geocodificação manual, confirmação de destinos e coordenadas no cofre local; contagem no planejamento.

## 0.8.2
- Prévia de rotas OSRM em Navegação, paradas numeradas, distância e duração estimadas. Cache local criptografado por rota e coordenadas. Sem recálculo automático ou alterações no modo motorista.

## v0.8.3.1
- Modo motorista compacto em tela inteira, saída confirmada e percurso automático por destino. Reconsulta limitada por tempo e deslocamento. Homologação móvel pendente.

## 0.8.3.2
- Seleção sem GPS, retomada e abandono confirmado; cabeçalho compacto, ações maiores e transições.

## v0.8.6.2
- Recibo A4 baseado no modelo fornecido; CNPJ, dados da empresa, logotipo e assinatura locais criptografados.
- Recorte da linha de navegação pela projeção do GPS no percurso salvo.
- Imagens não sincronizadas; homologação visual e em movimento pendente.

## v0.8.7
Recibos numerados por mês de emissão, sequência local (unicidade entre dispositivos offline pendente); ajustes de PDF e histórico por competência com ano, preservando pagamentos distintos. Histórico operacional local, filtros e distância GPS agregada estimada em primeiro plano, salva em eventos e saída explícita; interrupção abrupta pode perder trecho desde último registro. Simulação isolada. Navegação offline não alterada. Homologação móvel pendente. Próxima etapa v0.9 frota/Drivvo, v0.10 backup, v0.11 segurança, v1.0 produção.

## 0.9.1
- Frota: cabeçalho com foto local criptografada e placa responsiva; oito atalhos em grade.
- Despesas: filtro por categoria e competência, total pago separado de previsões.
- Abastecimento: acesso direto ao lançamento financeiro, combustível, posto e preço por litro.
- Quilometragem: registros de despesas e distância GPS agregada por período; histórico manual dedicado ainda pendente.

## v0.9.3
Odômetro em diálogo exclusivo com histórico; pneus por posição, rodízio, sulco, recapagem, retirada e despesas vinculadas ou criadas atomicamente. Dados no registro existente; homologação móvel e segurança remota pendentes.

## 0.9.4.1
- Revisões programadas e componentes personalizados; integração de novos serviços com despesas.
- Despesas vinculadas têm alterações operacionais bloqueadas até existir fluxo de correção.

## v0.9.6
- Importador Drivvo CSV em Configurações > Dados; prévia, classificação editável, deduplicação por ocorrência e gravação em lote. Corrige compressPhoto. Homologação de interface e segurança pendentes.

## v0.9.6.1
- Corrige aditivos importados, odômetro, histórico de pneus, gráficos de despesas e identificação de vans inativas.

## v0.9.6.2
- Cadastros em seções, ordenação visual ativos/inativos.
- Término opcional de contrato por competência; preserva pagamentos e histórico.
- Controle visual de pneus com posições confirmadas e odômetro histórico.

## v0.9.6.5
Rodízio gráfico com trocas sequenciais e valor opcional; consumo por odômetros de abastecimentos no período, excluindo litros do primeiro; indicadores veiculares e gráficos; expansão mensal e cabeçalhos compactos. Validar rodízio por toque e arraste, histórico e consumo com dados fictícios.


## v0.10.1
Exportação local JSON com AES-256-GCM, PBKDF2-SHA256 (600.000 iterações), salt e IV aleatórios, senha exclusiva mínima de 12 caracteres não persistida. Cabeçalho autenticado. Restauração permanece pendente. Configurações em menu vertical; diagnóstico separado.

## 0.10.5
Restauração local com prévia, cópia de segurança anterior e confirmação; exportação XLSX local; histórico e lembretes na tela de backups. Homologação em dispositivos pendente.

## v0.11.0
- Primitivas de chave por empresa e recuperação autenticada, testes sintéticos e documentação. Sem ativação remota.

## 0.11.1
- Adaptador experimental de transporte criptografado, isolado da sincronização ativa; testes locais.

## 0.11.4 — integração experimental da criptografia de cadastros
- Ativação manual restrita a demo; migração transacional do documento existente, chave recuperável e persistência local não exportável.
- Regras propostas bloqueiam retorno ao formato antigo; publicar e testar em emulador antes de ativar.
- Fotos e histórico local ainda não sincronizados; homologação integrada pendente.


## v0.11.4.1 — revisão após migração
Reconciliação sob bloqueio local somente quando a revisão remota cifrada e autenticada é exatamente a próxima e o conteúdo decifrado coincide byte a byte com a base local. Operação pendente preservada com nova revisão e ID; conflitos reais continuam bloqueados. Sem alteração das regras. Homologação Firebase e recuperação pendentes.


## v0.11.4.2 — diagnóstico
Diagnóstico manual somente leitura em Segurança: revisões, presença da pendência/base, resultado de leitura autenticada e comparações booleanas. Sem exposição de conteúdo, chaves ou identificadores. Nenhuma alteração na reconciliação ou nas regras. Homologação integrada pendente.


### v0.11.4.3
Comparação de envelope independente da ordem dos campos; diagnóstico de código de falha de sincronização em memória. Sem alteração das regras. Homologação Firebase pendente.

## v0.11.4.4
- Mesclagem conservadora de escolas e responsáveis independentes; conflitos restantes preservados.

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
Validação de envelope e chave local, sessão fail-closed sem cofre, regras de formato reforçadas. Inclui arquivo de contrato de backup ausente no ZIP-base, recuperado do patch v0.11.5.1.


## v0.11.7.0 — candidato de migração obrigatória
Bloqueio de entrada até chave disponível; criação cifrada e conversão transacional do registro legado; fotos para todas as empresas. Regras propostas rejeitam gravações abertas. NÃO publicar antes de backup verificado, testes de migração e regras no emulador. Dados locais não sincronizados (incluindo histórico operacional e cache GPS) permanecem no cofre local; cobertura remota integral ainda pendente.

## 0.11.7.1 — Instrumentação de desempenho
- Diagnóstico do último ciclo online: duração total, etapa de cadastro e etapa de imagens, em milissegundos. Métricas voláteis, sem consultas adicionais ou dados pessoais.
- Testes locais de finanças, backup, conflitos, migração simulada e imagens executados com Node 22.
- Histórico remoto de viagens adiado: exige migração compatível entre dispositivos e política de conflitos para viagens ativas. GPS permanece local. Sem alteração das regras.

## v0.11.7.2
Histórico encerrado no snapshot remoto cifrado existente, união por ID e bloqueio de divergências; viagens ativas e cache GPS locais. Restauração preserva histórico encerrado existente. Testes unitários de histórico, merge, fotos, cache, revisão, backup e métricas executados; homologação real pendente.


## v0.11.7.3
Backups novos vinculados à conta e empresa dentro do conteúdo cifrado; antigos sem origem exigem conferência manual. Restauração exige selecionar a cópia de segurança recém-baixada e bloqueia alteração ou perda de pagamentos e recibos existentes, inclusive arte histórica. Valida vínculos financeiros e tamanho estimado do envelope. Não altera regras Firebase. Homologação real e restauração integrada pendentes; usar somente dados fictícios.


## v0.11.7.3.1 — correção emergencial
Compactação gzip antes de AES-GCM para snapshots grandes; envelope externo e regras inalterados. Leitura legada preservada, limite de expansão 8 MiB. Atualizar todos os dispositivos antes de sincronizar: clientes antigos não leem o novo conteúdo. Sem migração destrutiva. Limite remoto de 600000 bytes permanece; segmentação modular e homologação integrada pendentes. Não usar dados reais.


## v0.11.7.3.2 — diagnóstico de capacidade
Medição local sem gravações adicionais, tamanho bruto por grupo e estimativa de envelope. Armazenamento remoto permanece monolítico; migração modular e regras exigem homologação isolada antes de publicação. Contadores de imagens existentes não equivalem ao faturamento total.

## v0.12.2 — Conciliação de mensalidades
Conciliação de novas mensalidades intactas por ID aluno/competência; diferenças somente de createdAt preservam a versão remota. Alterações em cobranças existentes, pagamentos, recibos e outros conflitos protegidos permanecem bloqueadas. GZIP quando reduz o conteúdo preparado, inclusive registros pequenos; leitura legada mantida. Sem alteração de regras. Testes integrados e recuperação real pendentes. Refatoração geral permanece no roadmap.

## v0.12.2.1 — Diagnóstico de conflitos
Comparação local de base, estado atual e remoto por módulo, contagens e nomes de campos permitidos, sem valores ou IDs. Indicador de conflito protegido abre Segurança. Não altera dados, regras ou política de conciliação. Recuperação real pendente.


## v0.12.2.2 — Recuperação explícita de conflito
Descarte local mediante backup criptografado atual conferido, confirmação textual e revisão remota estável. Imagens baixadas sem gravação remota. Caches locais descartados; viagem ativa bloqueia operação. Conciliação automática existente mantida; resolução financeira complexa e homologação em navegador pendentes.

## v0.12.2.3 — Exclusão financeira de despesas vinculadas
Permite cancelar e desfazer lançamento financeiro vinculado mediante confirmação explícita, preservando histórico operacional legado, pois não há snapshot anterior confiável. Não reconstrói serviços, componentes ou revisões; correção operacional integral pendente. Fluxo único no modal e lista, sem alteração de regras. Testes unitários de correção, ordenação e indicadores executados; navegador pendente.
