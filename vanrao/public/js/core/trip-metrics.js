import {directDistance} from './driver-map.js';
// No location history persisted; only aggregate accepted GPS increments.
export function trackFix(state,fix,now=Date.now()){
 if(!fix||!Number.isFinite(fix.lat)||!Number.isFinite(fix.lon)||!Number.isFinite(fix.accuracy)||fix.accuracy>30){state.last=null;return;}
 const prev=state.last;if(!prev){state.last={...fix,now};return;}
 const dt=(now-prev.now)/1000;if(dt<=0)return;if(dt>30){state.last={...fix,now};return;}
 const d=directDistance(prev,fix);if(d<Math.max(8,prev.accuracy,fix.accuracy))return;
 state.last={...fix,now};if(d/dt>45)return;state.meters+=d;state.samples++;
}
export function tripStats(t){return {minutes:Math.max(0,(Date.parse(t.finished||new Date().toISOString())-Date.parse(t.started))/60000),board:t.log.filter(e=>e.result==='board').length,absent:t.log.filter(e=>e.result==='absent').length,drop:t.log.filter(e=>e.result==='drop').length,meters:Number.isFinite(t.gpsMeters)?t.gpsMeters:null};}
