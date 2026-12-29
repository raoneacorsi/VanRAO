# Arquitetura vigente — v0.12.2.4

A aplicação estática reside em public/js, com UI em modules, domínio/persistência em core e Firebase em services. IndexedDB guarda snapshots cifrados por UID/empresa. Firestore usa access, companies, syncDemo, syncOps e registryDemo/{uid}/photos. GZIP antecede AES-256-GCM; histórico encerrado integra o snapshot; viagens ativas e cache GPS são locais. SDK Firebase 11.10.0, OSM/OSRM/Nominatim externos, PDF e XLSX próprios. src e supabase são estruturas reservadas.

Testes e emuladores vivem fora de public, projeto demo-vanrao localhost. Futuro esquema modular por empresa requer migração criptográfica, equivalência e recuperação.

## Histórico arquitetural

# Arquitetura proposta
PWA modular HTML/CSS/JavaScript (ES modules), IndexedDB local, Firebase Spark (Authentication/Firestore) remoto, arquivos locais criptografados para backup, Leaflet e fonte cartográfica compatível com uso pretendido, OSRM ou adaptador de roteamento. jsPDF e biblioteca XLSX a selecionar e fixar versões. GitHub Pages via Actions; repositório atualmente público. Sem servidor próprio como objetivo, mas jobs confiáveis podem exigir função hospedada ou scheduler externo.

## Camadas
UI → serviços de domínio → repositórios → adaptadores IndexedDB/Firestore. Serviços de criptografia, sync, backup, GPS, mapas e exportação independentes. Interface de repositório proposta: get/list/create/update/archive, transações de domínio, change feed e versões. Não fingir que todos os provedores oferecem transações equivalentes.

## Navegação
GPS do navegador via HTTPS e permissão; watchPosition apenas durante rota. Mapas e roteamento são serviços distintos. Calcular e salvar geometria e instruções antes da viagem; mapa offline depende de licença/provedor que permita cache. Distância em linha reta não equivale a distância viária. Sem promessa de GPS contínuo em segundo plano ou ETA com trânsito. Enviar somente coordenadas necessárias ao roteador, nunca nomes/fotos. Verificar cotas, termos, atribuição e privacidade antes de escolher servidor público. Google Maps externo opcional, sujeito a limites de paradas.

## Estrutura
public/ para entrada e assets; src/core, config, database, services, security, components, styles, modules; firebase/firestore.rules; scripts, tests, fixtures. A ferramenta de build/servidor e escopo do service worker serão definidos na v0.1; garantir que módulos sejam servidos corretamente. Não cachear respostas privadas indiscriminadamente.

## Operação
Projeto único vanrao-52c19, Spark; somente dados fictícios até homologação. Logs sem PII, monitorar falhas e consumo. Firebase e GitHub Pages criados pelo operador.

## Premissas permanentes
Privacidade: LGPD, melhor interesse das crianças, minimização e finalidade dos dados. Segurança: controle de acesso, criptografia, integridade, recuperação e testes. Economia: meta de R$ 0 recorrente, sem servidor próprio, preferir soluções simples e abertas. Privacidade e segurança prevalecem sobre economia; entre soluções igualmente seguras, escolher a mais econômica. Não usar dados reais antes da homologação de segurança e restauração.

## Backend gerenciado
Não desenvolver servidor de aplicação próprio. Firebase Authentication/Firestore e Security Rules; transações Firestore para operações financeiras atômicas e idempotentes, respeitando os limites da criptografia local. Backup diário ao abrir o app, sem garantia com app fechado. Validar cotas, custo, hospedagem e desenho de metadados antes da integração.

## Fundação 0.1.0
ES modules servidos diretamente em public/js, módulos isolados, CSS em public/css/tokens.css (tokens e estilos iniciais reunidos), sem build obrigatório. src permanece reservado para camadas futuras. Prévia HTML independente é derivada, não fonte canônica.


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
