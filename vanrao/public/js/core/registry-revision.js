// Only advance over an authenticated encrypted head with identical baseline.
// Never discard pending edits or bypass a real content conflict.
export function reconcileEncryptedRevision(meta,remote,newId){
 if(!remote?.keyEnvelope||!Number.isSafeInteger(meta.revision)||meta.revision<1||remote.revision!==meta.revision+1||typeof meta.baseline!=='string'||remote.payload!==meta.baseline)return false;
 if(meta.pending&&(meta.pending.base!==meta.revision||remote.lastOp===meta.pending.id))return false;
 if(meta.pending)meta.pending={...meta.pending,base:remote.revision,id:newId()};
 meta.revision=remote.revision;
 return true;
}
