# Sincronização offline-first
IndexedDB guarda dados locais e fila persistente. Operações recebem UUID idempotente, versão base e timestamp; gravação local e fila na mesma transação. Exibir offline, pendente, sincronizando, sincronizado ou conflito. Retentar com backoff e limite; não descartar fila em falha de autenticação.

Servidor valida proprietário, constraints e versão esperada atomicamente; operações financeiras compostas precisam de transação Firestore. Repetição da mesma operação não duplica pagamento ou recibo. Pull incremental por cursor confiável do servidor, não relógio do cliente; tombstones para exclusões. Realtime é sinal de atualização, não garantia de entrega. Reconciliar após reconexão e recarga.

Conflitos: não usar last-write-wins silencioso para dinheiro, contratos ou eventos de viagem. Mostrar diferenças e exigir decisão quando necessário; alterações independentes podem ser mescladas apenas com regra testada. Preservar ambas versões até resolução. Um dispositivo ativo por viagem é proposta para reduzir conflitos. Numeração offline de recibos requer estratégia de reserva ou número definitivo após sync, a decidir. Testar dois dispositivos, relógios divergentes, perda de rede, sessão expirada e migrações. Chaves e caches privados exigem política de logout e recuperação.


## Revisão v0.2.0
Firebase Spark, projeto único vanrao-52c19; sem Staging, Storage, Functions ou Analytics no app. GitHub Pages ativo. Autorização local provisória apenas para demonstração; Firestore deny-all. Fotos futuras comprimidas e cifradas em documentos separados, sujeitas a limites. Região Firestore a confirmar. Nenhum dado real.

## v0.2.4 — sincronização experimental
Somente contador fictício por empresa, recibos imutáveis por UUID, transação com revisão, fila local AES-GCM por UID/empresa (máximo 100), Web Locks, sem listeners. Conflito exige descarte explícito da fila de teste. Chave local estável não exportável; logout remove autorização, não os dados criptografados. Não usar dados reais. Testar regras no emulador, múltiplas abas, reconexão, duplicação e isolamento antes de produção.


### v0.3.4 — experimental
Sincronização de snapshot por conta e empresa, somente dados fictícios. AES-GCM local; Firestore recebe JSON legível sob regras restritas e TLS, não criptografia ponta a ponta. Revisão transacional, conflito bloqueia envio e preserva dados locais. Limite 600 KB; sem resolução automática. Indicador no logo. Testes reais de regras, concorrência e recuperação pendentes.

## v0.11.4.6
Janela de conflito sem JSON, com campos divergentes. Mesclagem conservadora de novos alunos, turnos e veículos e edições simples independentes; validação de referências, nomes de turnos e placas. Alterações financeiras, rotas, exclusões, inativações e conflitos manuais fora de escolas/responsáveis continuam bloqueados. Homologação integrada pendente.


## v0.11.5 — imagens criptografadas (experimental)
Sincronização por documento, restrita a demo e conta autorizada, AES-GCM com contexto por imagem e revisão. Fotos de alunos e veículos, logo, assinatura e arte histórica dos recibos. Exclusão lógica cifrada; conflito de imagem bloqueado, sem resolução manual. Leitura integral da coleção por sincronização: avaliar custo e limites antes de produção. Regras novas requerem homologação em emulador e publicação manual. Não usar dados reais.

### v0.11.7.2
Campo opcional trips no snapshot cifrado, somente viagens encerradas; ausência em snapshots legados não apaga histórico local. União por ID, divergência bloqueia, corrida ativa com mesmo ID bloqueia. Não sincroniza corrida ativa nem cache GPS. Nenhuma alteração de regras. Limite de 600000 bytes do envelope permanece. Atualizar todos os clientes; versões anteriores podem omitir histórico. Testar restauração e conflitos em Firebase antes de dados reais.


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
