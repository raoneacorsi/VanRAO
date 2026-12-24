export const balance=(d,r)=>{let paid=0,discount=0;for(const p of d.payments||[])if(!p.voided)for(const a of p.allocations||[])if(a.id===r.id){paid+=a.paid||0;discount+=a.discount||0;}return {paid,discount,due:r.cancelled?0:Math.max(0,r.cents-paid-discount)};};
export const credit=(d,g)=>(d.payments||[]).filter(p=>!p.voided&&p.guardianId===g).reduce((n,p)=>n+p.amount-p.allocations.reduce((s,a)=>s+a.paid,0),0);
export function recordPayment(d,input,id=crypto.randomUUID()){
 const {guardianId,date,method,amount,discount=0,ids=[],useCredit=false}=input;
 if(!d.guardians.some(g=>g.id===guardianId)||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||!['Pix','Dinheiro','Transferência','Outros','Crédito','Ajuste'].includes(method)||![amount,discount].every(n=>Number.isSafeInteger(n)&&n>=0)||(!amount&&!discount&&!useCredit))throw Error('Confira os dados do pagamento.');
 const rows=[...new Set(ids)].map(id=>d.monthly.find(r=>r.id===id));if(rows.some(r=>!r||r.cancelled||r.guardianId!==guardianId))throw Error('Mensalidade inválida.');
 let cash=amount+(useCredit?credit(d,guardianId):0),off=discount;const allocations=[];
 for(const r of rows){let due=balance(d,r).due;const cut=Math.min(off,due);off-=cut;due-=cut;const paid=Math.min(cash,due);cash-=paid;if(paid||cut)allocations.push({id:r.id,paid,discount:cut});}
 if(off)throw Error('Desconto superior ao saldo selecionado.');if(!amount&&!allocations.length)throw Error('Nenhum saldo para aplicar.');
 const p={id,guardianId,date,method,amount,allocations,createdAt:new Date().toISOString(),voided:false};d.payments.push(p);return p;
}
export function reversePayment(d,id){const p=d.payments.find(x=>x.id===id);if(!p||p.voided)throw Error('Registro indisponível.');p.voided=true;p.voidedAt=new Date().toISOString();if(credit(d,p.guardianId)<0){p.voided=false;delete p.voidedAt;throw Error('Estorne primeiro os pagamentos que utilizaram este crédito.');}}
