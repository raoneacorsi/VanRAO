import {financeTotals} from './payments.js';
import {planMonthly} from './monthly.js';
export function budgetYear(d,year,today){return Array.from({length:12},(_,i)=>{const month=`${year}-${String(i+1).padStart(2,'0')}`;return {month,...financeTotals(d,month,today)};});}
export function forecastMonths(d,month,count=3){const [y,m]=month.split('-').map(Number);return Array.from({length:count},(_,i)=>{const dt=new Date(y,m+i,1),key=`${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;const v=financeTotals(d,key,'');return {month:key,expected:v.net+planMonthly(d,key).reduce((n,r)=>n+r.cents,0),expenses:v.expenses};});}
export function vehicleCosts(d,month){return (d.vehicles||[]).map(v=>({name:v.name,cents:d.expenses.filter(e=>!e.cancelled&&e.vehicleId===v.id&&e.date.startsWith(month)).reduce((n,e)=>n+e.cents,0)}));}

export function sortExpenses(entries){return entries.map((e,i)=>({e,i})).sort((a,b)=>b.e.date.localeCompare(a.e.date)||String(b.e.createdAt||'').localeCompare(String(a.e.createdAt||''))||b.i-a.i).map(x=>x.e);}
