# Requisitos funcionais
Todos os módulos abaixo compõem o escopo pretendido, não funcionalidades implementadas. IDs estáveis para rastreabilidade.

| ID | Módulo | Requisitos |
|---|---|---|
| RF01 | Responsáveis | Nome, CPF quando necessário, telefone/WhatsApp, endereço, observações, vários alunos, histórico financeiro familiar. |
| RF02 | Alunos | Nome, foto opcional, escola, turno, horários, endereços e GPS de ida/volta, irmãos, famílias distintas no mesmo endereço, mensalidade variável ou zero, ativo/inativo, histórico. |
| RF03 | Escolas | Nome, endereço, coordenadas, turnos, horários e alunos vinculados. |
| RF04 | Frota | Múltiplas vans, placa, modelo, marca, ano, capacidade de passageiros, motorista responsável, km, situação, rotas e ocupação. |
| RF05 | Mensalidades | Geração mensal idempotente, valor individual, descontos, isenções, meses contratados, vencimentos, reajustes futuros, cobrança avulsa. |
| RF06 | Pagamentos | Parcial, antecipado, conjunto, formas de pagamento, crédito, histórico, inadimplência e estorno. |
| RF07 | Recibos | Geração após pagamento, número único, PDF, individual/familiar, impressão, compartilhamento, segunda via e cancelamento. |
| RF08 | Despesas | Combustível, manutenção, pneus, seguros, documentos, impostos, limpeza, administração, categorias próprias, recorrência, por van ou geral. |
| RF09 | Manutenção | Abastecimentos, km, consumo, custo/km, óleo, pneus, manutenção preventiva/corretiva, lembretes por data/km, documentos e seguro. |
| RF10 | Rotas | Por van, turno, dia e sentido; sequência manual; agrupamento por endereço; horários; mudanças temporárias; troca de van; gravação de paradas; capacidade. |
| RF11 | Motorista | Tela cheia, foto/nome/endereço/escola, direita embarcou, esquerda ausente, botões equivalentes, confirmação individual de irmãos, avanço, horário, desfazer, desembarque, alunos a bordo, alerta final e conferência física. |
| RF12 | Navegação | GPS, captura de coordenadas e precisão, mapa integrado, posição, centralização/rotação, traçado viário, distância/ETA, recálculo, voz, proximidade, Google Maps opcional, rota local, distância percorrida. |
| RF13 | Histórico | Viagens, presenças/ausências, horários, duração, distância, médias por parada, utilização de vans, relatório diário. |
| RF14 | Painel | Previsto, recebido, pendente, atrasado, despesas, saldo de caixa, resultados mensal/anual por van e consolidado, gráficos e comparações. |
| RF15 | Importação/exportação | Excel existente mediante mapeamento e prévia, exportação de cadastros e finanças, PDF, XLSX, exportação integral. |
| RF16 | Backups | Diário remoto criptografado, integridade, versões, restauração, falhas visíveis, Excel local sem criptografia. Retenção proposta de 30 dias; backup manual e pré-operação crítica a validar. |
| RF17 | Segurança | Login Google, Firebase Spark gratuito, IndexedDB, criptografia local de dados sensíveis, chaves nos dispositivos, recuperação, Security Rules, offline, conflitos, estado da sincronização, adaptador de armazenamento. |
| RF18 | Configurações | Dados do transportador, logo, recibos, voz, proximidade, backups, tema, dispositivos, navegação. |

## Não funcionais
RNF01 PWA mobile-first e desktop, pt-BR, BRL. RNF02 código modular, testes e migrações. RNF03 meta custo zero sem garantia. RNF04 dados fictícios até homologação. RNF05 sem dependência de Firebase na arquitetura inicial. RNF06 dados exportáveis e recuperáveis. RNF07 acessibilidade, botões grandes, confirmação de ações críticas. RNF08 minimização de dados pessoais, especialmente de crianças; acesso privado não dispensa LGPD.

## Fora do escopo inicial
Portal de pais, cobrança bancária automática, rastreamento público, trânsito/radares em tempo real, comercialização e múltiplos operadores independentes. Motoristas podem ser cadastrados sem contas próprias inicialmente.

## Premissas permanentes
Privacidade: LGPD, melhor interesse das crianças, minimização e finalidade dos dados. Segurança: controle de acesso, criptografia, integridade, recuperação e testes. Economia: meta de R$ 0 recorrente, sem servidor próprio, preferir soluções simples e abertas. Privacidade e segurança prevalecem sobre economia; entre soluções igualmente seguras, escolher a mais econômica. Não usar dados reais antes da homologação de segurança e restauração.


## Revisão v0.2.0
Firebase Spark, projeto único vanrao-52c19; sem Staging, Storage, Functions ou Analytics no app. GitHub Pages ativo. Autorização local provisória apenas para demonstração; Firestore deny-all. Fotos futuras comprimidas e cifradas em documentos separados, sujeitas a limites. Região Firestore a confirmar. Nenhum dado real.


## v0.2.1 — autorização manual
A lista fixa de e-mails foi substituída por autorização por UID no Firestore, administrada exclusivamente pelo console. Ver docs/AUTHORIZATION.md (ou AUTHORIZATION.md nesta pasta). Acesso online obrigatório nesta etapa; demais coleções bloqueadas. Homologação v0.2.0 aprovada pelo operador; aviso de atualização e restrições da chave pendentes.
