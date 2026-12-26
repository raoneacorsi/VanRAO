## CPF do responsável (v0.12.1)
CPF opcional; quando informado, validar e impedir duplicidade. Permitir recebimentos e recibos sem CPF, omitindo o campo no PDF. Preservar snapshots anteriores.

# Regras de negócio
## Financeiro
Mensalidade individual inclusive zero; irmãos podem ter valores distintos e pagamento conjunto. Endereço compartilhado não implica responsável compartilhado. Gerar cobrança por competência sem duplicação. Reajuste vale para competências futuras; histórico preservado. Pagamento parcial alocado a cobranças; antecipação/crédito contabilizado sem duplicar receita. Estorno por lançamento compensatório; recibo cancelado permanece histórico. Recibo é comprovante, não presumir equivalência a documento fiscal. Saldo de caixa = recebimentos efetivos menos despesas pagas; previsto e inadimplência separados. Rateio de despesas gerais por van não inventado: mostrar separado até regra aprovada.

## Transporte
Rota modelo gera viagem com snapshot; alterações futuras não mudam histórico. Aluno pode ter veículos diferentes na ida e volta. Parada pode agrupar famílias; confirmar cada aluno. Embarque adiciona a bordo, desembarque remove, ausência não adiciona; impedir dupla contagem e desembarque sem embarque. Desfazer gera evento compensatório. Capacidade considera passageiros a bordo. Finalização exige conferir pendências e interior fisicamente; alerta não substitui conferência. Interações manuais somente parado.

## A validar com Marcos
Cobrança em férias, proporcionalidade na entrada/saída, descontos familiares, vencimento em feriados, prioridade de alocação, adiantamentos, numeração de recibos, tratamento de despesas recorrentes, rateio por van e viagens particulares. Proposta: permitir ajuste explícito, não aplicar proporcionalidade ou desconto automaticamente sem aprovação. Ausência não altera mensalidade por padrão, a confirmar.

### 0.4.0 — Mensalidades
Geração manual somente na competência atual, valor integral cadastrado, incluindo início no decorrer do mês; proporcionalidade será tratada antes da produção. Identidade única competência/aluno. Isentos registrados com zero. Nome, responsável, valor e vencimento congelados na emissão. Vencimento 29–31 limitado ao último dia do mês. Sem exclusão ou alteração de cobranças nesta versão.

### Pagamentos 0.4.1
Valores em centavos; alocação por vencimento; excedente vira crédito do responsável. Estorno preserva registro e bloqueia saldo de crédito negativo. Atualizar todos os dispositivos antes de usar.


## v0.7.6
Geração antecipada explícita para competências futuras, sem duplicar identificadores competência/aluno; geração automática atual preservada. Previsão não altera caixa. Filtros e pesquisa nas mensalidades; cobrança agrupada por responsável com saldo pendente e abertura manual do WhatsApp, rodapé “Mensagem gerada automaticamente.”. Cobranças emitidas não mudam automaticamente quando o aluno é inativado. Homologação móvel e sincronização pendentes.

## v0.9.3
Odômetro em diálogo exclusivo com histórico; pneus por posição, rodízio, sulco, recapagem, retirada e despesas vinculadas ou criadas atomicamente. Dados no registro existente; homologação móvel e segurança remota pendentes.

### Contratos de alunos (v0.9.6.2)
Término opcional; último mês inclusive. Após o mês final, inativar no processamento mensal local. Cancelar cobranças posteriores sem pagamentos vinculados; preservar as demais para conferência. Renovação permite reativação.

### Importação e exclusão de frota
Registros importados seguem as mesmas regras dos manuais; origem serve à rastreabilidade. Conflitos cronológicos são informados e não importados. Veículos com histórico ou vínculos não podem ser excluídos; inativar é preferível.

### Pneus e alertas
Instalação reinicia a distância; rodízio troca posições preservando distância; outros não alteram distância. Alertas ativos a 30 dias ou 1000 km, sem duplicar componente vinculado a revisão.

## v0.9.6.5
Rodízio gráfico com trocas sequenciais e valor opcional; consumo por odômetros de abastecimentos no período, excluindo litros do primeiro; indicadores veiculares e gráficos; expansão mensal e cabeçalhos compactos. Validar rodízio por toque e arraste, histórico e consumo com dados fictícios.

## v0.12.2 — Conciliação de mensalidades
Conciliação de novas mensalidades intactas por ID aluno/competência; diferenças somente de createdAt preservam a versão remota. Alterações em cobranças existentes, pagamentos, recibos e outros conflitos protegidos permanecem bloqueadas. GZIP quando reduz o conteúdo preparado, inclusive registros pequenos; leitura legada mantida. Sem alteração de regras. Testes integrados e recuperação real pendentes. Refatoração geral permanece no roadmap.

## v0.12.2.3 — Exclusão financeira de despesas vinculadas
Permite cancelar e desfazer lançamento financeiro vinculado mediante confirmação explícita, preservando histórico operacional legado, pois não há snapshot anterior confiável. Não reconstrói serviços, componentes ou revisões; correção operacional integral pendente. Fluxo único no modal e lista, sem alteração de regras. Testes unitários de correção, ordenação e indicadores executados; navegador pendente.
