// Identidades inteiramente fictícias, sem contas Google reais.
export const project='demo-vanrao';
export const accounts=[
 {sub:'vanrao-ficticio-a',email:'operador.a@example.test',name:'Operador Fictício A',company:'empresa-ficticia-a',recovery:'VanRAO-Ficticio-A-2026'},
 {sub:'vanrao-ficticio-b',email:'operador.b@example.test',name:'Operador Fictício B',company:'empresa-ficticia-b',recovery:'VanRAO-Ficticio-B-2026'},
 {sub:'vanrao-ficticio-revogado',email:'revogado@example.test',name:'Acesso Fictício Revogado',company:'empresa-ficticia-a',revoked:true}
];
export const claims=a=>({sub:a.sub,email:a.email,email_verified:true,name:a.name});
