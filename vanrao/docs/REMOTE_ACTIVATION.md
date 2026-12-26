# Ativação experimental 0.11.4
Não ativar em produção antes de homologar as regras no emulador. A migração é por UID dentro da empresa, conforme o armazenamento atual, não uma chave compartilhada entre usuários distintos. Somente demo pode ativar pela interface. Fazer backup, sincronizar, publicar regras revisadas, abrir Segurança, informar senha de recuperação e confirmar. A migração verifica descriptografia antes de substituir atomicamente o documento e incrementa a revisão. Outro dispositivo com mesmo UID deve recuperar a chave antes de sincronizar. Não há retorno automático a texto legível. Regras verificam formato, não autenticidade criptográfica (verificada pelo cliente). Chaves locais persistem no IndexedDB; limpeza do navegador exige senha. Fotos, arte, histórico local e mapas não incluídos no transporte atual. Limite de 600 KB inclui expansão base64. Não usar dados reais. Testar conflito, recuperação, versão antiga, isolamento, regras e perda do dispositivo antes da liberação.


## v0.11.4.1 — revisão após migração
Reconciliação sob bloqueio local somente quando a revisão remota cifrada e autenticada é exatamente a próxima e o conteúdo decifrado coincide byte a byte com a base local. Operação pendente preservada com nova revisão e ID; conflitos reais continuam bloqueados. Sem alteração das regras. Homologação Firebase e recuperação pendentes.


## v0.11.4.2 — diagnóstico
Diagnóstico manual somente leitura em Segurança: revisões, presença da pendência/base, resultado de leitura autenticada e comparações booleanas. Sem exposição de conteúdo, chaves ou identificadores. Nenhuma alteração na reconciliação ou nas regras. Homologação integrada pendente.


### v0.11.4.3
Comparação de envelope independente da ordem dos campos; diagnóstico de código de falha de sincronização em memória. Sem alteração das regras. Homologação Firebase pendente.
