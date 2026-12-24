export function issueReceipt(d,id,issuer,uuid=crypto.randomUUID()){
 const p=d.payments.find(x=>x.id===id&&!x.voided);if(!p||p.amount<=0)throw Error('Selecione um recebimento válido.');
 if(d.receipts.some(r=>r.paymentId===id&&!r.cancelled))throw Error('Já existe recibo ativo para este pagamento.');
 const g=d.guardians.find(x=>x.id===p.guardianId);if(!g||!issuer?.name?.trim()||!issuer?.cpf||!g.cpf)throw Error('Informe o emitente e confira o responsável.');
 const r={id:uuid,paymentId:id,issuer:issuer.name.trim().slice(0,150),issuerCpf:issuer.cpf,payer:g.name,cpf:g.cpf||'',date:p.date,amount:p.amount,method:p.method,issuedAt:new Date().toISOString(),cancelled:false,items:p.allocations.map(a=>{const m=d.monthly.find(x=>x.id===a.id);return {name:m?.studentName||'Aluno',month:m?.month||'',paid:a.paid,discount:a.discount};})};d.receipts.push(r);return r;
}
export function cancelReceipt(d,id){const r=d.receipts.find(x=>x.id===id&&!x.cancelled);if(!r)throw Error('Recibo indisponível.');r.cancelled=true;r.cancelledAt=new Date().toISOString();}
// PDF 1.4, Helvetica WinAnsi, local generation, no network.
export function receiptPDF(r){
 const money=n=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n/100);
 const clean=s=>String(s).replace(/[\u0000-\u001f]/g,' ').replace(/[^\u0020-\u00ff]/g,'?').replace(/[\\()]/g,'\\$&');
 const lines=['RECIBO DE PAGAMENTO',`Identificador: ${r.id}`,`Emitente: ${r.issuer}`,`CPF do emitente: ${r.issuerCpf||"Não informado"}`,`Recebido de: ${r.payer}`,`CPF: ${r.cpf||'Não informado'}`,`Data: ${r.date.split('-').reverse().join('/')}`,`Valor recebido: ${money(r.amount)}`,`Forma: ${r.method}`,'Referências (podem incluir crédito anterior):',...r.items.map(i=>`${i.name} | ${i.month} | aplicado ${money(i.paid)} | desconto ${money(i.discount)}`), 'Emitido em: '+new Date(r.issuedAt).toLocaleString('pt-BR'),'VanRAO - Documento de demonstração'];
 const wrapped=lines.flatMap(l=>String(l).match(/.{1,80}/gu)||['']);const pages=[];for(let i=0;i<wrapped.length;i+=40)pages.push(wrapped.slice(i,i+40));
 const objs=['<< /Type /Catalog /Pages 2 0 R >>',`<< /Type /Pages /Kids [${pages.map((_,i)=>`${4+i*2} 0 R`).join(' ')}] /Count ${pages.length} >>`,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'];
 pages.forEach((p,i)=>{const stream='BT /F1 12 Tf 48 790 Td 18 TL '+p.map((l,j)=>(j?'T* ':'')+'('+clean(l)+') Tj').join('\n')+' ET';objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5+i*2} 0 R >>`,`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);});
 let out='%PDF-1.4\n';const offsets=[0];objs.forEach((o,i)=>{offsets.push(out.length);out+=`${i+1} 0 obj\n${o}\nendobj\n`;});const x=out.length;out+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;return new Uint8Array([...out].map(c=>c.charCodeAt(0)&255));
}

export function restoreReceipt(d,id){const r=d.receipts.find(x=>x.id===id&&x.cancelled);if(!r||!d.payments.some(p=>p.id===r.paymentId&&!p.voided)||d.receipts.some(x=>x.paymentId===r.paymentId&&!x.cancelled))throw Error('Não é possível reativar este recibo.');r.cancelled=false;(r.restorations??=[]).push({at:new Date().toISOString(),cancelledAt:r.cancelledAt});return r;}
