# Instruções vigentes — v0.12.2.4
- Desenvolvimento local na branch desenvolvimento/v1.0; main e produção preservadas.
- Ambiente de homologação persistente demo-vanrao e testes automatizados descartáveis demo-vanrao-test, ambos fictícios. Portas e comandos em docs/LOCAL_DEVELOPMENT.md. Rede externa bloqueada nos testes de navegador.
- Não realizar novos commits, push ou publicação sem aprovação expressa do usuário.
- Executar npm test antes de propor publicação. Publicação exige autorização expressa.
- Roadmap vigente no início de docs/ROADMAP.md; políticas abaixo conservam decisões históricas.

# Instruções permanentes
- Antes de editar, ler README, requisitos, roadmap, decisões e documentos do módulo afetado.
- Implementar somente o escopo autorizado; não remover funcionalidades, refatorar indiscriminadamente ou publicar sem autorização.
- Separar HTML, CSS, JS e serviços por módulo; evitar monólito. Regras de negócio independentes de interface e provedor.
- Preservar dados e compatibilidade; migrações versionadas e testadas. Nunca executar migração destrutiva sem aprovação e backup verificado.
- Usar fixtures fictícias; nunca inserir dados reais, segredos, chave privada ou credenciais administrativas no repositório ou frontend.
- Security Rules e isolamento de fotos obrigatórios antes de dados reais; testar acesso anônimo e cruzado.
- Não alegar testes executados sem evidência. Reportar comandos, resultados, pendências e limitações.
- Atualizar VERSION, CHANGELOG, roadmap e decisões conforme mudanças. Não marcar homologação sem aprovação do usuário.
- Entregar pacote completo na primeira versão; nas seguintes, ZIP dos arquivos alterados e manifesto de alterações/exclusões, salvo solicitação contrária.
- Não avançar versão sem homologação; não publicar em produção sem autorização.
- Em caso de conflito de requisitos, registrar dúvida e pedir decisão; não assumir regra financeira irreversível.
- Priorizar segurança física: motorista só interage parado; alerta digital não substitui inspeção física da van.

## Premissas permanentes
Privacidade: LGPD, melhor interesse das crianças, minimização e finalidade dos dados. Segurança: controle de acesso, criptografia, integridade, recuperação e testes. Economia: meta de R$ 0 recorrente, sem servidor próprio, preferir soluções simples e abertas. Privacidade e segurança prevalecem sobre economia; entre soluções igualmente seguras, escolher a mais econômica. Não usar dados reais antes da homologação de segurança e restauração.


## Revisão v0.2.0
Firebase Spark, projeto único vanrao-52c19; sem Staging, Storage, Functions ou Analytics no app. GitHub Pages ativo. Autorização local provisória apenas para demonstração; Firestore deny-all. Fotos futuras comprimidas e cifradas em documentos separados, sujeitas a limites. Região Firestore a confirmar. Nenhum dado real.


## v0.2.1 — autorização manual
A lista fixa de e-mails foi substituída por autorização por UID no Firestore, administrada exclusivamente pelo console. Ver docs/AUTHORIZATION.md (ou AUTHORIZATION.md nesta pasta). Acesso online obrigatório nesta etapa; demais coleções bloqueadas. Homologação v0.2.0 aprovada pelo operador; aviso de atualização e restrições da chave pendentes.


## v0.2.2 — cofre local experimental
V0.2.1 aprovada funcionalmente pelo operador. Cofre IndexedDB e autorização offline experimental de 12h com senha local; somente demonstração. Ver LOCAL_STORAGE.md na pasta docs. Sem alteração das regras Firestore. Homologação de navegador, isolamento remoto e recuperação pendentes.


## v0.2.3 — sessão persistente (substitui política experimental anterior)
Abertura automática online após autorização Firebase; offline por sete dias desde última validação online bem-sucedida. Chave AES-GCM não exportável armazenada com autorização cifrada no IndexedDB; sem senha local. Cofre anterior não é migrado (somente dados fictícios); primeira abertura online obrigatória. Logout remove autorização e agenda signOut se offline. Não protege contra acesso ao dispositivo desbloqueado, XSS, manipulação de relógio ou armazenamento. Testar multiabas, expiração, logout, revogação e IndexedDB real antes de dados reais. Nenhuma mudança nas regras Firebase.

Quarta premissa: simplicidade operacional, sem reduzir privacidade ou segurança. Backups locais JSON criptografado e Excel ao final, sem Google Drive.

## Padrão permanente de Clean Code (v0.12)
- DRY, KISS, YAGNI e responsabilidade única; nomes explícitos, funções coesas e constantes nomeadas. Evitar abstrações sem benefício demonstrável.
- Comentários explicam por que, invariantes, limites, decisões de segurança e regras de negócio; não repetir o código.
- Separar formatação de mudanças comportamentais; preservar contratos, visual, dados, compatibilidade e cotas. Não remover código sem evidência de ausência de consumidores (inclusive eventos, imports dinâmicos e cache).
- Centralizar regras financeiras e criptográficas somente após testes de equivalência. Não enfraquecer testes para obter aprovação. Registrar baseline, comandos, falhas e limitações.
- Refatoração incremental, sem migração destrutiva nem publicação automática; segurança e privacidade prevalecem.
