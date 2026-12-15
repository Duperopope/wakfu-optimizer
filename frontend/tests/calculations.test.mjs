import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeStats } from '../src/lib/build-stats.ts';

const baseline = () => ({name:'Test',characterClass:'cra',level:100,equipment:{},activeSpells:[],passiveSpells:[]});
const equipped = effects => ({slotIndex:0,item:{effects}});

test('base health follows level and empty slots are harmless',()=>{
 const build=baseline();build.equipment.helmet=null;
 assert.equal(computeStats(build).HP,1050);
 build.level=200;assert.equal(computeStats(build).HP,2050);
 assert.equal(computeStats(build).AP,6);
});
test('equipment adds health and signed effects without mutating its input',()=>{
 const build=baseline();build.equipment.helmet=equipped([{type:'HP',value:125},{type:'AP',value:1},{type:'MP',value:-1}]);
 build.equipment.amulet=equipped([{type:'HP',value:75},{type:'UNSUPPORTED',value:999}]);
 const before=JSON.stringify(build);const result=computeStats(build);
 assert.equal(result.HP,1250);assert.equal(result.AP,7);assert.equal(result.MP,2);assert.equal(JSON.stringify(build),before);
 delete build.equipment.helmet;assert.equal(computeStats(build).HP,1125);assert.equal(computeStats(build).AP,6);
});
test('all-element resistance adds to the four elements and preserves specific bonuses',()=>{
 const build=baseline();build.equipment.helmet=equipped([{type:'RES_IN_PERCENT',value:20},{type:'RES_FIRE_PERCENT',value:7}]);
 const result=computeStats(build);assert.equal(result.RES_FIRE_PERCENT,27);
 for(const element of ['WATER','EARTH','AIR'])assert.equal(result['RES_'+element+'_PERCENT'],20);
 assert.equal(result.DMG_IN_PERCENT,0);
});
