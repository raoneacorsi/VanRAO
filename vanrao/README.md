# VanRAO — v0.12.2.4 (desenvolvimento)

PWA de transporte escolar, versão operacional preservada em main (0.12.2.3). Aplicação estática em public; Firebase Auth/Firestore, IndexedDB e Web Crypto.

## Testes no Windows
Instale Node 22, Java 21 e Firebase CLI 15.37.0 se ausentes. Na pasta vanrao execute `npm ci`, `npx playwright install chromium`, `npm test`. `npm run test:unit`, `npm run test:browser`, `npm run test:rules` executam suítes separadas. `npm run emulators` inicia Hosting, Auth, Firestore e UI na base manual persistente demo-vanrao. Consulte [Desenvolvimento local](docs/LOCAL_DEVELOPMENT.md) para portas, contas e encerramento. Os testes automatizados usam demo-vanrao-test descartável. Não abrir produção para testar. Consulte docs/TEST_PLAN.md.

Registro desta etapa: [CONSOLIDATION-v0.12.2.4.md](docs/CONSOLIDATION-v0.12.2.4.md).

## Histórico

# VanRAO — v0.1.1
Sistema privado para Marcos, inicialmente um operador com múltiplas vans. Fundação demonstrativa; nenhum serviço remoto provisionado.

Leia AGENTS.md, docs/REQUIREMENTS.md e docs/ROADMAP.md. Os demais documentos especificam contratos técnicos preliminares. Nome de trabalho VanRAO; disponibilidade comercial não verificada. Idioma pt-BR, moeda BRL. Meta de custo recorrente zero, sujeita às cotas e políticas dos provedores.

Execute `python -m http.server 8000 --directory public` na raiz e abra http://localhost:8000. A prévia HTML independente é histórica; homologar exclusivamente a versão modular via HTTPS. Não inserir dados reais até homologação de segurança e restauração.

## Premissas permanentes
Privacidade: LGPD, melhor interesse das crianças, minimização e finalidade dos dados. Segurança: controle de acesso, criptografia, integridade, recuperação e testes. Economia: meta de R$ 0 recorrente, sem servidor próprio, preferir soluções simples e abertas. Privacidade e segurança prevalecem sobre economia; entre soluções igualmente seguras, escolher a mais econômica. Não usar dados reais antes da homologação de segurança e restauração.

## v0.2.0
Firebase Spark / Google Auth, projeto único vanrao-52c19. GitHub Pages publica public/. Sem Analytics, Firestore bloqueado. Prévia HTML antiga e testes v0.1 são históricos.


## v0.2.1 — autorização manual
A lista fixa de e-mails foi substituída por autorização por UID no Firestore, administrada exclusivamente pelo console. Ver docs/AUTHORIZATION.md (ou AUTHORIZATION.md nesta pasta). Acesso online obrigatório nesta etapa; demais coleções bloqueadas. Homologação v0.2.0 aprovada pelo operador; aviso de atualização e restrições da chave pendentes.


## v0.2.2 — cofre local experimental
V0.2.1 aprovada funcionalmente pelo operador. Cofre IndexedDB e autorização offline experimental de 12h com senha local; somente demonstração. Ver LOCAL_STORAGE.md na pasta docs. Sem alteração das regras Firestore. Homologação de navegador, isolamento remoto e recuperação pendentes.


## v0.2.3 — sessão persistente (substitui política experimental anterior)
Abertura automática online após autorização Firebase; offline por sete dias desde última validação online bem-sucedida. Chave AES-GCM não exportável armazenada com autorização cifrada no IndexedDB; sem senha local. Cofre anterior não é migrado (somente dados fictícios); primeira abertura online obrigatória. Logout remove autorização e agenda signOut se offline. Não protege contra acesso ao dispositivo desbloqueado, XSS, manipulação de relógio ou armazenamento. Testar multiabas, expiração, logout, revogação e IndexedDB real antes de dados reais. Nenhuma mudança nas regras Firebase.
