export const ELEMENT_KEYS = ['fire', 'water', 'earth', 'air'] as const;
export const RUNE_LIMITS: Record<string, number> = { HP:20, DODGE:10, TACKLE:10, INIT:10, WILLPOWER:10, WISDOM:10, PROSPECTION:10, DMG_IN_PERCENT:20 };
export interface PlannerSettings {
  bonusIds: number[];
  enchantEnabled: boolean;
  elementPriority: string[];
  runes: Record<string, Record<string, number>>;
  visibility: 'public' | 'link-only' | 'private';
  favorite: boolean;
}
export function defaultSettings(): PlannerSettings {
  return { bonusIds:[], enchantEnabled:false, elementPriority:[...ELEMENT_KEYS], runes:{}, visibility:'private', favorite:false };
}
function record(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
export function validateSettings(value: unknown, slots: readonly string[]): PlannerSettings {
  const invalid = () => { throw new Error('Réglages du build invalides.'); };
  if (!record(value)) return invalid();
  const keys=['bonusIds','enchantEnabled','elementPriority','runes','visibility','favorite'];
  if(Object.keys(value).length !== keys.length || Object.keys(value).some(key=>!keys.includes(key))) return invalid();
  const {bonusIds,enchantEnabled,elementPriority,runes,visibility,favorite}=value;
  if(!Array.isArray(bonusIds)||bonusIds.length>3||bonusIds.some(id=>![1,2,3].includes(id))||new Set(bonusIds).size!==bonusIds.length) return invalid();
  if(typeof enchantEnabled!=='boolean'||typeof favorite!=='boolean'||typeof visibility!=='string'||!['public','link-only','private'].includes(visibility)) return invalid();
  if(!Array.isArray(elementPriority)||elementPriority.length!==4||new Set(elementPriority).size!==4||elementPriority.some(key=>!ELEMENT_KEYS.some(element=>element===key))) return invalid();
  if(!record(runes)||Object.keys(runes).length>slots.length) return invalid();
  const cleanRunes: PlannerSettings['runes']={};
  for(const [slot,values] of Object.entries(runes)) {
    if(!slots.includes(slot)||!record(values)||Object.keys(values).length>Object.keys(RUNE_LIMITS).length) return invalid();
    const clean: Record<string,number>={};
    for(const [key,amount] of Object.entries(values)) {
      if(!Object.hasOwn(RUNE_LIMITS,key)||typeof amount!=='number'||!Number.isInteger(amount)||amount<0||amount>RUNE_LIMITS[key]) return invalid();
      clean[key]=amount;
    }
    cleanRunes[slot]=clean;
  }
  return {bonusIds:[...bonusIds], enchantEnabled, elementPriority:[...elementPriority], runes:cleanRunes, visibility:visibility as PlannerSettings['visibility'], favorite};
}
export function readSavedSettings(version: unknown, settings: unknown, slots: readonly string[]): PlannerSettings {
  if(version===1) {
    if(settings!==undefined) throw new Error('Réglages inattendus dans un fichier v1.');
    return defaultSettings();
  }
  if(version===2) return validateSettings(settings,slots);
  throw new Error('Version de build non prise en charge.');
}
