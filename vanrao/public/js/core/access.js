// Demonstration UI only. Never use this as database authorization.
export function allowed(user) { return !!user && user.emailVerified === true && user.email?.toLowerCase() === 'raoneacorsi@gmail.com' && user.providerData?.some(p=>p.providerId==='google.com'); }
