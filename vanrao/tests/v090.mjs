import assert from 'node:assert/strict';
import {render as dashboard} from '../public/js/modules/dashboard.js';
import {receiptPDF} from '../public/js/core/receipts.js';
import {bindVehicles} from '../public/js/modules/vehicles.js';
assert.match(dashboard('Marcos Silva'),/Olá, Marcos!/);assert.match(dashboard(),/Olá!/);assert.match(dashboard('<img>'),/&lt;img&gt;/);
const r={layout:2,issuer:'Teste',issuerCnpj:'12345678000100',payer:'Teste',cpf:'12345678901',date:'2026-12-25',amount:10000,items:[{month:'2026-12'}],city:'Santiago',art:{signature:'data:image/jpeg;base64,AA=='}};
const pdf=Buffer.from(receiptPDF(r)).toString('latin1');assert.match(pdf,/140 0 0 42 350 400 cm \/signature Do/);assert.match(pdf,/270 452 Td/);assert.match(pdf,/283 397 m 558 397 l/);
const nodes={};globalThis.document={querySelector(id){return nodes[id]??={isConnected:true,querySelectorAll:()=>[],innerHTML:''};}};
const d={vehicles:[{id:'v',name:'Van teste',plate:'ABC1234',model:'Modelo',year:2020,capacity:15,odometer:100,active:true}],expenses:[{id:'e',vehicleId:'v',category:'Combustível',name:'Teste',date:'2026-12-01',cents:10000,liters:20,odometer:100}],maintenance:[{vehicleId:'v',name:'Revisão teste',date:'2026-12-01'}]};bindVehicles({read:async()=>d});await new Promise(r=>setTimeout(r,0));const html=nodes['#fleetData'].innerHTML;for(const tab of ['summary','fuel','maintenance','tires','documents','expenses','metrics'])assert(html.includes(`data-fleet-panel="${tab}"`));assert(html.includes('Revisão teste'));assert(html.includes('20 L'));assert.equal(d.expenses.length,1);console.log('v0.9.0: saudação, área PDF e estrutura de frota aprovadas');
