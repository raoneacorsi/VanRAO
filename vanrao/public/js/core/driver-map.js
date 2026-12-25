import {addressKey,validPoint} from './destinations.js';
import {routePoints,routeKey,validResult} from './route-map.js';
export function driverPlan(data,trip){
 const route=data.routes.find(r=>r.id===trip.routeId&&!r.deleted);const plan=route?routePoints(route,data):null;
 const saved=data.routeMaps?.[trip.routeId];const result=plan&&!plan.missing.length&&saved?.signature===routeKey(plan.points)&&validResult(saved.result)?saved.result:null;
 const points=[];for(let i=trip.log.length;i<trip.events.length;i++){const e=trip.events[i],key=addressKey(e.garage?data.issuers[0]?.garage||e.address:e.address),p=data.geo?.[key];if(!validPoint(p))continue;if(points.at(-1)?.key===key)continue;points.push({...p,key,index:i,symbol:i===trip.log.length?'➤':String(points.length+1),label:e.name,current:i===trip.log.length});}
 const next=points.find(p=>p.current)||null;
 const eventPoint=e=>data.geo?.[addressKey(e.garage?data.issuers[0]?.garage||e.address:e.address)];
 const previous=trip.log.length?eventPoint(trip.events[trip.log.length-1]):null;
 return {points,result,next,previous,planned:plan?.points||[]};
}
export function directDistance(a,b){const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlon=(b.lon-a.lon)*rad;const h=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlon/2)**2;return 6371000*2*Math.asin(Math.min(1,Math.sqrt(h)));}

// Only use an unambiguous ordered cached leg; never display the full route as a leg.
export function cachedLeg(state){const {result,previous,next,planned}=state||{};if(!result||!previous||!next||!Array.isArray(result.segments)||result.segments.length!==planned.length-1)return null;const same=(a,b)=>directDistance(a,b)<2; if(same(previous,next))return {line:[previous,next],distance:0,duration:0,steps:[]};const matches=[];for(let i=0;i<planned.length-1;i++)if(same(previous,planned[i])&&same(next,planned[i+1]))matches.push(i);if(matches.length!==1)return null;const leg=result.segments[matches[0]];return validResult(leg)?leg:null;}
