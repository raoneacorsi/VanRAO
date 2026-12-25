import assert from 'node:assert/strict';
import {driverPlan,directDistance} from '../public/js/core/driver-map.js';
const a={lat:-29.19,lon:-54.86},b={lat:-29.2,lon:-54.87};
const data={routes:[],issuers:[{garage:'Garagem'}],geo:{garagem:a,casa:b}};
const trip={events:[{garage:'start',name:'Garagem'},{name:'Aluno',address:'Casa'},{garage:'end',name:'Garagem'}],log:[]};
assert.equal(driverPlan(data,trip).next.name,undefined);assert.equal(driverPlan(data,trip).next.label,'Garagem');assert.equal(driverPlan(data,{...trip,log:[{}]}).next.label,'Aluno');assert.equal(driverPlan(data,{...trip,log:[{},{},{}]}).points.length,0);assert.equal(directDistance(a,a),0);assert.ok(directDistance(a,b)>1000);console.log('Driver map tests passed');
