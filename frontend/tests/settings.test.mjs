import {test} from 'node:test';
import assert from 'node:assert/strict';
import {defaultSettings,validateSettings,readSavedSettings} from '../src/lib/planner-settings.ts';
const slots=['helmet','amulet'];
test('v2 settings round-trip without retaining references to imported values',()=>{
 const input={...defaultSettings(),bonusIds:[1,3],enchantEnabled:true,elementPriority:['water','fire','air','earth'],runes:{helmet:{HP:20,DODGE:10},amulet:{HP:3}},favorite:true,visibility:'link-only'};
 const result=readSavedSettings(2,input,slots);assert.deepEqual(result,input);
 input.runes.helmet.HP=0;input.bonusIds.pop();assert.equal(result.runes.helmet.HP,20);assert.deepEqual(result.bonusIds,[1,3]);
});
test('v1 receives independent defaults and rejects ambiguous extra settings',()=>{
 const result=readSavedSettings(1,undefined,slots);assert.deepEqual(result,defaultSettings());
 result.elementPriority.reverse();assert.deepEqual(readSavedSettings(1,undefined,slots),defaultSettings());
 assert.throws(()=>readSavedSettings(1,defaultSettings(),slots));assert.throws(()=>readSavedSettings(3,undefined,slots));
});
test('reject invalid bounds, unexpected properties, duplicates and incompatible types',()=>{
 for(const patch of [
  {bonusIds:[1,1]}, {bonusIds:[4]}, {bonusIds:['1']}, {enchantEnabled:1}, {favorite:'true'},
  {elementPriority:['fire','fire','earth','air']}, {elementPriority:['fire']},
  {visibility:['private']}, {visibility:'unknown'}, {unknown:true},
  {runes:{helmet:{HP:21}}}, {runes:{helmet:{DODGE:11}}}, {runes:{helmet:{HP:-1}}},
  {runes:{helmet:{HP:0.5}}}, {runes:{helmet:{HP:'2'}}}, {runes:{helmet:{HP:Infinity}}},
  {runes:{unknown:{HP:2}}}, {runes:{helmet:{unknown:2}}}, {runes:[]}
 ])assert.throws(()=>validateSettings({...defaultSettings(),...patch},slots),JSON.stringify(patch));
});
