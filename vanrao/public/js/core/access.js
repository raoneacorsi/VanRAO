export function allowed(user, grant, company) {
 return !!user && user.emailVerified === true && user.providerData?.some(p=>p.providerId==='google.com') === true && grant?.active === true && typeof grant.companyId==='string' && /^[A-Za-z0-9_-]{1,80}$/.test(grant.companyId) && company?.active === true;
}
