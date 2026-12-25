import assert from 'node:assert/strict';
import {project,mapMarkup} from '../public/js/core/gps-map.js';
assert.deepEqual(project(0,0,0),{x:128,y:128});
assert.equal(project(0,180,2).x,1024);
assert.ok(project(-29.191,-54.867,14).y>project(0,0,14).y);
assert.ok(Number.isFinite(project(90,0,18).y));
assert.match(mapMarkup(),/Ativar GPS/);assert.match(mapMarkup(),/OpenStreetMap/);
console.log('6 verificações de mapa aprovadas');
