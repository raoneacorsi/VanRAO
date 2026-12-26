# Segurança e privacidade
Google OAuth via Firebase Authentication (popup); domínio autorizado. Security Rules em todos os documentos; testar get/list/create/update/delete e isolamento. Chave pública do cliente não é segredo; credenciais administrativas nunca no frontend. Sessão, CSP, sanitização, dependências fixadas, logs sem dados pessoais. Fotos privadas, acesso mínimo e consentimento/base legal a avaliar com operador; LGPD aplicável à atividade econômica.

## Criptografia proposta
AES-256-GCM via Web Crypto, IV aleatório único por chave/operação, autenticar contexto (entidade/id/versão), envelope versionado. Chave de dados gerada localmente, nunca enviada em claro ao servidor; transferência entre dispositivos via mecanismo autenticado a definir (arquivo protegido ou QR em sessão segura). Derivação de chave de senha com parâmetros versionados e salt; revisar algoritmo e custo. Recuperação independente do dispositivo; perda de todas as cópias da chave pode tornar dados irrecuperáveis. Não prometer proteção contra dispositivo desbloqueado ou XSS. Criptografar fotos e campos sensíveis; metadados relacionais mínimos podem ficar visíveis ao provedor, documentar ameaça e tradeoff. Não afirmar E2EE integral até implementação auditada.

Excel exportado sem criptografia por decisão do usuário; aviso e armazenamento privado. Sem links públicos de fotos. Revogação de sessão não apaga cópias offline; planejar bloqueio e rotação. Regras deny-all configuradas pelo operador; auditoria pendente.

## Requisitos LGPD
Ver LGPD.md e documentos associados. Acesso a dados restrito; Google Auth pode criar contas desconhecidas, sem acesso a dados, acesso autorizado, MFA e bloqueio por inatividade a validar, direitos dos titulares, registro de autorizações quando aplicável, histórico de alterações, GPS somente durante operação. Não usar dados reais em homologação técnica. Revisar transferência internacional e contratos dos provedores.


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
Acesso online exige autorização remota válida. Falha do cofre desabilita acesso offline e sincronização, sem liberar dados reais. Chave por escopo criada em transação IndexedDB; sincronização ainda exige Web Locks.


## v0.2.4.2
Migração v0.2.4.2: o cofre legado protegido por senha é arquivado sem exclusão; não há migração de conteúdo cifrado com a senha antiga. Chaves desconhecidas não são substituídas. Somente dados fictícios.


### v0.3.4 — experimental
Sincronização de snapshot por conta e empresa, somente dados fictícios. AES-GCM local; Firestore recebe JSON legível sob regras restritas e TLS, não criptografia ponta a ponta. Revisão transacional, conflito bloqueia envio e preserva dados locais. Limite 600 KB; sem resolução automática. Indicador no logo. Testes reais de regras, concorrência e recuperação pendentes.

v0.9.1: fotos dos veículos em `vehiclePhotos` no cofre local AES-GCM, excluídas da lista de coleções sincronizadas. Não usar dados reais até homologação.

## v0.11.0
Fundação experimental de criptografia por empresa, isolada da sincronização. Ver COMPANY_CRYPTO.md. Sem mudança de regras ou dados remotos.

## v0.11.6 — reforço parcial e homologação pendente
Validação estrita dos campos dos envelopes, parâmetros PBKDF2 e chaves locais não exportáveis; sessão não abre sem cofre válido e descarta autorização criada durante troca de sessão. Regras reforçam formato do envelope de recuperação, sem ampliar acesso nem alterar photoEpoch. A criptografia remota continua restrita à empresa demo; não inserir dados reais em outras empresas. A autorização offline continua por sete dias; revogação imediata offline não é possível. Chaves persistentes não protegem contra XSS ou acesso ao dispositivo desbloqueado. Regras não autenticam ciphertext; cliente verifica AES-GCM. Antes de liberar: emulador com contas anônima, revogada, outro UID/empresa, alteração de envelope, rollback, gravação de foto sem marcador e marcador sem foto; testes integrados de concorrência, restauração e integridade financeira. Não foi executado emulador nesta entrega.


## v0.11.7.0 — candidato de migração obrigatória
Bloqueio de entrada até chave disponível; criação cifrada e conversão transacional do registro legado; fotos para todas as empresas. Regras propostas rejeitam gravações abertas. NÃO publicar antes de backup verificado, testes de migração e regras no emulador. Dados locais não sincronizados (incluindo histórico operacional e cache GPS) permanecem no cofre local; cobertura remota integral ainda pendente.
