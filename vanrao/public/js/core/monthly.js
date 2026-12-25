export function competence(now=new Date()){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;}
export function planMonthly(data,month,now=new Date()){
 if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)||month<competence(now))throw Error('Gere cobranças somente para o mês atual ou futuro.');
 const [y,m]=month.split('-').map(Number),last=new Date(y,m,0).getDate(),end=`${month}-${last}`;
 const existing=new Set((data.monthly||[]).map(x=>x.id));
 return data.students.filter(s=>s.active&&!s.deleted&&s.start&&s.start<=end&&!existing.has(`${month}:${s.id}`)).map(s=>{
 const g=data.guardians.find(x=>x.id===s.guardian&&x.active&&!x.deleted);if(!g)throw Error('Responsável inválido: '+s.name);
 if(!Number.isSafeInteger(s.cents)||s.cents<0||!Number.isInteger(s.due)||s.due<1||s.due>31)throw Error('Confira valor e vencimento: '+s.name);
 const cents=s.free?0:s.cents;return {id:`${month}:${s.id}`,month,studentId:s.id,studentName:s.name,guardianId:g.id,guardianName:g.name,cents,due:`${month}-${String(Math.min(s.due,last)).padStart(2,'0')}`,status:cents===0?'exempt':'open',createdAt:now.toISOString()};});
}

export function monthlyStatus(d,r,today,balance){const b=balance(d,r);return r.cancelled?'cancelled':r.status==='exempt'?'exempt':b.due===0?'paid':r.due<today?'late':b.paid||b.discount?'partial':'pending';}
export function monthlyMatches(d,r,query,filter,today,balance){const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();const b=balance(d,r),status=monthlyStatus(d,r,today,balance);return norm(r.guardianName+' '+r.studentName).includes(norm(query.trim()))&&(filter==='all'||filter===status||filter==='partial'&&!r.cancelled&&b.due>0&&(b.paid>0||b.discount>0));}
export function billingText(d,rows,balance){const issuer=d.issuers[0]||{},money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n/100);const rs=rows.filter(r=>balance(d,r).due>0);if(!rs.length)throw Error('Nenhum saldo pendente.');if(!issuer.pix&&!issuer.bank)throw Error('Cadastre a chave Pix ou os dados bancários em Configurações → Empresa.');const [y,m]=rs[0].month.split('-').map(Number),label=new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric'}).format(new Date(y,m-1,1));return ['Olá, '+rs[0].guardianName+'!','','Seguem as informações da mensalidade do transporte escolar referente a '+label+'.','',...rs.map(r=>r.studentName+': '+money(balance(d,r).due)+' · Vencimento: '+r.due.split('-').reverse().join('/')),'','Total: '+money(rs.reduce((n,r)=>n+balance(d,r).due,0)),'','Dados para pagamento',issuer.pix?'Chave Pix: '+issuer.pix:null,issuer.bank?'Transferência: '+issuer.bank:null,'','Agradecemos pela preferência!','',issuer.business||issuer.name||'Transporte Escolar','','Mensagem gerada automaticamente.'].filter(x=>x!==null).join('\n');}
export function whatsappNumber(phone){const n=String(phone??'').replace(/\D/g,'');return n.length===10||n.length===11?'55'+n:/^55\d{10,11}$/.test(n)?n:'';}
