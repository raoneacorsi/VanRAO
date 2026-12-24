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
