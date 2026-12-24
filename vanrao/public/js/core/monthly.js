export function competence(now=new Date()){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;}
export function planMonthly(data,month,now=new Date()){
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||month!==competence(now))throw Error('Gere cobranças somente para o mês atual.');
 const [y,m]=month.split('-').map(Number),last=new Date(y,m,0).getDate(),end=`${month}-${last}`;
 const existing=new Set((data.monthly||[]).map(x=>x.id));
 return data.students.filter(s=>s.active&&!s.deleted&&s.start&&s.start<=end&&!existing.has(`${month}:${s.id}`)).map(s=>{
 const g=data.guardians.find(x=>x.id===s.guardian&&x.active&&!x.deleted);if(!g)throw Error('Responsável inválido: '+s.name);
 if(!Number.isSafeInteger(s.cents)||s.cents<0||!Number.isInteger(s.due)||s.due<1||s.due>31)throw Error('Confira valor e vencimento: '+s.name);
 const cents=s.free?0:s.cents;return {id:`${month}:${s.id}`,month,studentId:s.id,studentName:s.name,guardianId:g.id,guardianName:g.name,cents,due:`${month}-${String(Math.min(s.due,last)).padStart(2,'0')}`,status:cents===0?'exempt':'open',createdAt:now.toISOString()};});
}
