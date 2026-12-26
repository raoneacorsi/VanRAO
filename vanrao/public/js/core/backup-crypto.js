const enc=new TextEncoder();
const b64=bytes=>{let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s);};
export async function encryptBackup(snapshot,password){
 if(typeof password!=='string'||password.length<12)throw Error('Use uma senha de recuperação com pelo menos 12 caracteres.');
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const header={format:'vanrao-encrypted-backup',version:1,kdf:'PBKDF2-SHA256',iterations:600000,cipher:'AES-256-GCM',salt:b64(salt),iv:b64(iv)};
 const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:header.iterations},material,{name:'AES-GCM',length:256},false,['encrypt']);
 const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(JSON.stringify(header)),tagLength:128},key,enc.encode(JSON.stringify(snapshot)));
 return {...header,ciphertext:b64(new Uint8Array(ciphertext))};
}
export async function decryptBackup(envelope,password){
 const {format,version,kdf,iterations,cipher,salt,iv,ciphertext}=envelope||{};
 if(format!=='vanrao-encrypted-backup'||version!==1||kdf!=='PBKDF2-SHA256'||iterations!==600000||cipher!=='AES-256-GCM')throw Error('Formato de backup incompatível.');
 const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 if(typeof ciphertext!=='string'||ciphertext.length>80000000||typeof salt!=='string'||salt.length!==24||typeof iv!=='string'||iv.length!==16)throw Error('Arquivo inválido.');
 const material=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:decode(salt),iterations},material,{name:'AES-GCM',length:256},false,['decrypt']);
 try{return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(iv),additionalData:enc.encode(JSON.stringify({format,version,kdf,iterations,cipher,salt,iv})),tagLength:128},key,decode(ciphertext))));}catch{throw Error('Senha incorreta ou arquivo adulterado.');}
}
