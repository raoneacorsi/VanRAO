# Segurança e privacidade
Google OAuth via Supabase Auth; configurar redirect URLs e PKCE conforme SDK. RLS em todas tabelas privadas e políticas de Storage por proprietário; testar SELECT/INSERT/UPDATE/DELETE e objetos. Chave pública do cliente não é segredo; service_role nunca no frontend. Sessão, CSP, sanitização, dependências fixadas, logs sem dados pessoais. Fotos privadas, acesso mínimo e consentimento/base legal a avaliar com operador; LGPD aplicável à atividade econômica.

## Criptografia proposta
AES-256-GCM via Web Crypto, IV aleatório único por chave/operação, autenticar contexto (entidade/id/versão), envelope versionado. Chave de dados gerada localmente, nunca enviada em claro ao servidor; transferência entre dispositivos via mecanismo autenticado a definir (arquivo protegido ou QR em sessão segura). Derivação de chave de senha com parâmetros versionados e salt; revisar algoritmo e custo. Recuperação independente do dispositivo; perda de todas as cópias da chave pode tornar dados irrecuperáveis. Não prometer proteção contra dispositivo desbloqueado ou XSS. Criptografar fotos e campos sensíveis; metadados relacionais mínimos podem ficar visíveis ao provedor, documentar ameaça e tradeoff. Não afirmar E2EE integral até implementação auditada.

Excel exportado sem criptografia por decisão do usuário; aviso e armazenamento privado. Sem links públicos de fotos. Revogação de sessão não apaga cópias offline; planejar bloqueio e rotação. Nenhuma configuração ou auditoria realizada ainda.

## Requisitos LGPD
Ver LGPD.md e documentos associados. Cadastro público desabilitado, acesso autorizado, MFA e bloqueio por inatividade a validar, direitos dos titulares, registro de autorizações quando aplicável, histórico de alterações, GPS somente durante operação. Não usar dados reais em homologação técnica. Revisar transferência internacional e contratos dos provedores.
