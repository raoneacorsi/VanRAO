import {addressKey,validPoint} from './destinations.js';
import {routePoints,routeKey,validResult} from './route-map.js';
export function driverPlan(data,trip){
 const route=data.routes.find(r=>r.id===trip.routeId&&!r.deleted);const plan=route?routePoints(route,data):null;
 const saved=data.routeMaps?.[trip.routeId];const result=plan&&!plan.missing.length&&saved?.signature===routeKey(plan.points)&&validResult(saved.result)?saved.result:null;
 const points=[];for(let i=trip.log.length;i<trip.events.length;i++){const e=trip.events[i],key=addressKey(e.garage?data.issuers[0]?.garage||e.address:e.address),p=data.geo?.[key];if(!validPoint(p))continue;if(points.at(-1)?.key===key)continue;points.push({...p,key,index:i,symbol:i===trip.log.length?'➤':String(points.length+1),label:e.name,current:i===trip.log.length});}
 return {points,result,next:points.find(p=>p.current)||null};
}
export function directDistance(a,b){const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlon=(b.lon-a.lon)*rad;const h=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlon/2)**2;return 6371000*2*Math.asin(Math.min(1,Math.sqrt(h)));}
