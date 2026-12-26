# v0.11.0 — Fundação da criptografia remota
Módulo isolado, sem integração com a sincronização ou persistência. Não cria chaves em produção. Não alterar regras ou dados Firebase nesta versão. Somente dados fictícios.

## Contrato experimental
Chave AES-256 aleatória por empresa, importada como CryptoKey não exportável. Envelope de recuperação autenticado com AES-GCM, PBKDF2-SHA256 600000 iterações, salt aleatório 16 bytes, IV aleatório 12 bytes, tag 128 bits. Senha separada do login, mínimo 12 caracteres (recomendar frase longa e única). Identificador de chave UUID. AAD vincula empresa e cabeçalho de recuperação; registros vinculam empresa, chave, identificador e revisão. Nunca persistir chave bruta ou senha. A limpeza de buffers é tentativa, não garantia em JavaScript.

## Próximas etapas obrigatórias
- Persistir chave não exportável em IndexedDB isolado por UID/empresa; validar sessão e revogação. Não substituir cofre local existente.
- Publicar envelope de recuperação somente após teste de recuperação e confirmação do operador; criação concorrente transacional, nunca sobrescrever chave existente. Novo dispositivo recupera mediante senha e autorização Google. Definir rotação e revogação; revogar conta não revoga cópias já obtidas.
- Migrar registryDemo com revisão e backup verificado, sem sobrescrita silenciosa. Bloquear clientes antigos antes do corte, regras com formato e limites, remover plaintext legado após verificação. Firestore não valida autenticidade criptográfica; cliente deve falhar fechado.
- Limite atual 600000 caracteres; base64 cresce aproximadamente 33%, mais envelope. Medir bytes e limites Firestore; particionar registros e fotos, evitar duplicação e listeners desnecessários. Não enviar dados reais até homologação.
- Testar recuperação em dispositivo independente, perda de senha, adulteração, concorrência, offline, revogação, regras e rollback. Backup de dados e recuperação de chave são mecanismos distintos.
- Ameaças residuais: XSS, dispositivo desbloqueado, código hospedado adulterado, senha fraca, metadados, perda da chave. Sem promessa de E2EE auditada. Sem backend adicional ou Blaze.

## v0.11.1 — Transporte criptografado experimental
Adaptador de registro com AES-GCM, contexto empresa/UID/revisão e operação autenticada, sem fallback para texto claro. Não conectado ao fluxo ativo: migração, provisionamento/recuperação da chave, regras e testes de concorrência são pré-requisitos. Limite de 600000 bytes do envelope; registros maiores são rejeitados. Metadados de revisão e operação permanecem visíveis. Não usar dados reais.
