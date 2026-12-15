import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultSettings } from '../src/lib/planner-settings.ts';
import { computeStats } from '../src/lib/build-stats.ts';

const baseline = () => ({settings:defaultSettings(),name:'Test',characterClass:'cra',level:100,equipment:{},activeSpells:[],passiveSpells:[]});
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

test('manual net bonuses apply once per equipped slot only while enabled, including items without effects',()=>{
 const build=baseline();
 build.equipment={helmet:equipped([{type:'HP',value:100}]),amulet:equipped(undefined),ring1:null};
 build.settings.runes={helmet:{HP:12,DODGE:3},amulet:{HP:4,DMG_IN_PERCENT:5},ring1:{HP:20},boots:{HP:20}};
 assert.equal(computeStats(build).HP,1150);
 build.settings.enchantEnabled=true;
 const before=JSON.stringify(build);
 assert.equal(computeStats(build).HP,1166);assert.equal(computeStats(build).DODGE,3);assert.equal(computeStats(build).DMG_IN_PERCENT,5);
 assert.equal(computeStats(build).HP,1166);assert.equal(JSON.stringify(build),before);
 build.settings.runes.helmet.HP=7;assert.equal(computeStats(build).HP,1161);
 build.equipment.helmet=null;assert.equal(computeStats(build).HP,1054);assert.equal(computeStats(build).DODGE,0);
 build.settings.enchantEnabled=false;assert.equal(computeStats(build).HP,1050);
});
