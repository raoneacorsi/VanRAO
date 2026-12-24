# Modelo lógico preliminar
IDs UUID; owner_id em registros privados; created_at, updated_at, version e archived_at quando aplicável. Datas civis locais para competência/vencimento, timestamps UTC para eventos, fuso configurável. Valores monetários em centavos inteiros; BRL. Índices e constraints serão especificados em migrações.

| Entidade | Campos/relacionamentos principais |
|---|---|
| owners | auth_user_id, configurações |
| guardians | nome, contato, CPF opcional, endereço |
| students | nome, foto_ref, status, escola, turno |
| student_guardians | aluno, responsável, papel financeiro; permite irmãos e múltiplos contatos |
| locations | endereço, lat/lon, precisão, data captura |
| student_transport | aluno, locais ida/volta, horários, sentido, vigência |
| schools | local, turnos/horários |
| vehicles | placa, modelo, capacidade, km, status |
| drivers | nome, contato opcional |
| contracts | aluno, responsável pagador, preço, vencimento, meses, vigência, descontos |
| charges | contrato, competência, valor original, ajustes, status derivado |
| payments | responsável, valor, método, data, chave idempotente, status |
| payment_allocations | pagamento, cobrança, valor aplicado |
| credits | saldo/lançamentos vinculados ao responsável |
| receipts | pagamento, número, snapshot, status, cancelamento |
| expenses | categoria, veículo opcional, valor, data, recorrência |
| fuel_logs | veículo, km, litros, custo, data |
| maintenance | veículo, tipo, data/km, próximo vencimento |
| routes | veículo padrão, turno, dias, sentido |
| route_stops | rota, ordem, local, horário, tipo |
| stop_students | parada, aluno, ação prevista |
| trips | snapshot da rota, veículo, motorista, início/fim, status |
| trip_events | viagem, aluno, parada, ação, timestamp, evento revertido opcional |
| route_geometry | rota/trecho, geometria, instruções, data, provedor |
| sync_operations | operação UUID, entidade, versão base, estado |
| backup_manifest | versão esquema, data, integridade, contagens, status |

Constraints: cobrança mensal única por contrato/competência/tipo recorrente; pagamentos idempotentes; recibo único por numeração do operador; alocações não excedem pagamento; estornos e eventos de viagem auditáveis. Evitar cascata destrutiva em histórico. Separar campos cifrados de metadados mínimos consultáveis; exposição residual deve ser documentada. Modelo não é SQL executável; revisar antes de migrar.


## v0.2.1 — autorização manual
A lista fixa de e-mails foi substituída por autorização por UID no Firestore, administrada exclusivamente pelo console. Ver docs/AUTHORIZATION.md (ou AUTHORIZATION.md nesta pasta). Acesso online obrigatório nesta etapa; demais coleções bloqueadas. Homologação v0.2.0 aprovada pelo operador; aviso de atualização e restrições da chave pendentes.


## v0.2.2 — cofre local experimental
V0.2.1 aprovada funcionalmente pelo operador. Cofre IndexedDB e autorização offline experimental de 12h com senha local; somente demonstração. Ver LOCAL_STORAGE.md na pasta docs. Sem alteração das regras Firestore. Homologação de navegador, isolamento remoto e recuperação pendentes.


## v0.2.3 — sessão persistente (substitui política experimental anterior)
Abertura automática online após autorização Firebase; offline por sete dias desde última validação online bem-sucedida. Chave AES-GCM não exportável armazenada com autorização cifrada no IndexedDB; sem senha local. Cofre anterior não é migrado (somente dados fictícios); primeira abertura online obrigatória. Logout remove autorização e agenda signOut se offline. Não protege contra acesso ao dispositivo desbloqueado, XSS, manipulação de relógio ou armazenamento. Testar multiabas, expiração, logout, revogação e IndexedDB real antes de dados reais. Nenhuma mudança nas regras Firebase.

## v0.2.4 — sincronização experimental
Somente contador fictício por empresa, recibos imutáveis por UUID, transação com revisão, fila local AES-GCM por UID/empresa (máximo 100), Web Locks, sem listeners. Conflito exige descarte explícito da fila de teste. Chave local estável não exportável; logout remove autorização, não os dados criptografados. Não usar dados reais. Testar regras no emulador, múltiplas abas, reconexão, duplicação e isolamento antes de produção.

0.4.0: `monthly` é uma lista no registro experimental existente, com id determinístico competência:aluno, month, studentId, studentName, guardianId, guardianName, cents, due, status (open/exempt), createdAt. Migração de registros antigos inicializa lista vazia. Não usar clientes antigos simultaneamente: não preservam o novo campo.
