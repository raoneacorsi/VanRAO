// Cache contains only authenticated ciphertext; persisted inside the local encrypted registry.
const cmp=(a,b)=>a.seconds-b.seconds||a.nanoseconds-b.nanoseconds;
export function mergePhotoCache(old,keyId,rows){
 const docs=Object.assign(Object.create(null),old?.docs||{});let cursor=old?.cursor||null;
 for(const [id,doc,stamp] of rows){
  if(!/^[a-f0-9]{64}$/.test(id)||!Number.isSafeInteger(doc.revision)||doc.revision<1)throw Error('Índice de imagens inválido.');
  const prev=docs[id];if(prev&&prev.revision>doc.revision)throw Error('Revisão remota de imagem inesperada.');
  docs[id]=doc;
  if(stamp&&(!cursor||cmp(stamp,cursor)>0))cursor=stamp;
 }
 return {keyId,docs,cursor};
}

// Old caches lack a trusted epoch: bootstrap once with a complete read.
export function photoReadPlan(old,epoch){
 const remote=epoch??0;
 if(!Number.isSafeInteger(remote)||remote<0)throw Error('Revisão de imagens inválida.');
 if(!old||!Number.isSafeInteger(old.epoch)||old.epoch>remote)return 'full';
 return old.epoch===remote?'skip':'delta';
}
