# Arquitetura proposta
PWA modular HTML/CSS/JavaScript (ES modules), IndexedDB local, Supabase PostgreSQL/Auth/Storage remoto, Google Drive para backup, Leaflet e fonte cartográfica compatível com uso pretendido, OSRM ou adaptador de roteamento. jsPDF e biblioteca XLSX a selecionar e fixar versões. Hospedagem estática a definir; Git privado recomendado. Sem servidor próprio como objetivo, mas jobs confiáveis podem exigir função hospedada ou scheduler externo.

## Camadas
UI → serviços de domínio → repositórios → adaptadores IndexedDB/Supabase. Serviços de criptografia, sync, backup, GPS, mapas e exportação independentes. Interface de repositório proposta: get/list/create/update/archive, transações de domínio, change feed e versões. Não fingir que todos os provedores oferecem transações equivalentes.

## Navegação
GPS do navegador via HTTPS e permissão; watchPosition apenas durante rota. Mapas e roteamento são serviços distintos. Calcular e salvar geometria e instruções antes da viagem; mapa offline depende de licença/provedor que permita cache. Distância em linha reta não equivale a distância viária. Sem promessa de GPS contínuo em segundo plano ou ETA com trânsito. Enviar somente coordenadas necessárias ao roteador, nunca nomes/fotos. Verificar cotas, termos, atribuição e privacidade antes de escolher servidor público. Google Maps externo opcional, sujeito a limites de paradas.

## Estrutura
public/ para entrada e assets; src/core, config, database, services, security, components, styles, modules; supabase/migrations e functions; scripts, tests, fixtures. A ferramenta de build/servidor e escopo do service worker serão definidos na v0.1; garantir que módulos sejam servidos corretamente. Não cachear respostas privadas indiscriminadamente.

## Operação
Separar homologação e produção quando cotas permitirem; verificar plano gratuito e pausa por inatividade. Logs sem PII, monitorar falhas e consumo. Nenhuma infraestrutura criada nesta revisão.

## Premissas permanentes
Privacidade: LGPD, melhor interesse das crianças, minimização e finalidade dos dados. Segurança: controle de acesso, criptografia, integridade, recuperação e testes. Economia: meta de R$ 0 recorrente, sem servidor próprio, preferir soluções simples e abertas. Privacidade e segurança prevalecem sobre economia; entre soluções igualmente seguras, escolher a mais econômica. Não usar dados reais antes da homologação de segurança e restauração.

## Backend gerenciado
Não desenvolver servidor de aplicação próprio. Supabase Auth/PostgreSQL/Storage e RLS; RPC SQL para operações financeiras atômicas e idempotentes, respeitando os limites da criptografia local. Job hospedado para backup diário, sem chave de dados em claro. Validar cotas, custo, hospedagem e desenho de metadados antes da integração.

## Fundação 0.1.0
ES modules servidos diretamente em public/js, módulos isolados, CSS em public/css/tokens.css (tokens e estilos iniciais reunidos), sem build obrigatório. src permanece reservado para camadas futuras. Prévia HTML independente é derivada, não fonte canônica.
