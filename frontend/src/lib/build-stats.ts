import type { WakfuClass, WakfuItem } from "@/types/wakfu";

import type { PlannerSettings } from "@/lib/planner-settings";

interface EquippedItem {
  slotIndex: number;
  item: WakfuItem;
}

export interface BuildState {
  settings: PlannerSettings;
  name: string;
  characterClass: WakfuClass;
  level: number;
  equipment: Record<string, EquippedItem | null>;
  activeSpells: number[];
  passiveSpells: number[];
}

// Stats calculees depuis les items equipes
export interface ComputedStats {
  HP: number;
  AP: number;
  MP: number;
  WP: number;
  RANGE: number;
  FEROCITY: number;
  BLOCK: number;
  INIT: number;
  DODGE: number;
  TACKLE: number;
  WISDOM: number;
  PROSPECTION: number;
  WILLPOWER: number;
  DMG_FIRE_PERCENT: number;
  DMG_WATER_PERCENT: number;
  DMG_EARTH_PERCENT: number;
  DMG_AIR_PERCENT: number;
  RES_FIRE_PERCENT: number;
  RES_WATER_PERCENT: number;
  RES_EARTH_PERCENT: number;
  RES_AIR_PERCENT: number;
  RES_IN_PERCENT: number;
  DMG_IN_PERCENT: number;
  FINAL_DMG_IN_PERCENT: number;
  FINAL_HEAL_IN_PERCENT: number;
  CRITICAL_BONUS: number;
  CRITICAL_RES: number;
  BACKSTAB_BONUS: number;
  RES_BACKSTAB: number;
  MELEE_DMG: number;
  RANGED_DMG: number;
  HEAL_IN_PERCENT: number;
  BERSERK_DMG: number;
  ARMOR_GIVEN: number;
  ARMOR_RECEIVED: number;
  INDIRECT_DMG: number;
}

const BASE_STATS: ComputedStats = {
  HP: 50, AP: 6, MP: 3, WP: 6, RANGE: 0,
  FEROCITY: 3, BLOCK: 0, INIT: 0, DODGE: 0, TACKLE: 0,
  WISDOM: 0, PROSPECTION: 0, WILLPOWER: 0,
  DMG_FIRE_PERCENT: 0, DMG_WATER_PERCENT: 0, DMG_EARTH_PERCENT: 0, DMG_AIR_PERCENT: 0,
  RES_FIRE_PERCENT: 0, RES_WATER_PERCENT: 0, RES_EARTH_PERCENT: 0, RES_AIR_PERCENT: 0,
  RES_IN_PERCENT: 0, DMG_IN_PERCENT: 0,
  FINAL_DMG_IN_PERCENT: 0, FINAL_HEAL_IN_PERCENT: 0,
  CRITICAL_BONUS: 0, CRITICAL_RES: 0, BACKSTAB_BONUS: 0, RES_BACKSTAB: 0,
  MELEE_DMG: 0, RANGED_DMG: 0, HEAL_IN_PERCENT: 0, BERSERK_DMG: 0,
  ARMOR_GIVEN: 0, ARMOR_RECEIVED: 0, INDIRECT_DMG: 0,
};

// HP de base par niveau (approximation Wakfu)
function baseHpForLevel(level: number): number {
  return 50 + (level * 10);
}

export function computeStats(build: BuildState): ComputedStats {
  const s = { ...BASE_STATS };
  s.HP = baseHpForLevel(build.level);

  for (const slot of Object.keys(build.equipment)) {
    const eq = build.equipment[slot];
    if (!eq || !eq.item) continue;
    const item = eq.item;
    for (const eff of item.effects ?? []) {
      const t = eff.type;
      const v = eff.value;
      if (t === "HP") s.HP += v;
      else if (t === "AP") s.AP += v;
      else if (t === "MP") s.MP += v;
      else if (t === "WP") s.WP += v;
      else if (t === "RANGE") s.RANGE += v;
      else if (t === "FEROCITY") s.FEROCITY += v;
      else if (t === "BLOCK") s.BLOCK += v;
      else if (t === "INIT") s.INIT += v;
      else if (t === "DODGE") s.DODGE += v;
      else if (t === "TACKLE") s.TACKLE += v;
      else if (t === "WISDOM") s.WISDOM += v;
      else if (t === "PROSPECTION") s.PROSPECTION += v;
      else if (t === "WILLPOWER") s.WILLPOWER += v;
      else if (t === "DMG_FIRE_PERCENT") s.DMG_FIRE_PERCENT += v;
      else if (t === "DMG_WATER_PERCENT") s.DMG_WATER_PERCENT += v;
      else if (t === "DMG_EARTH_PERCENT") s.DMG_EARTH_PERCENT += v;
      else if (t === "DMG_AIR_PERCENT") s.DMG_AIR_PERCENT += v;
      else if (t === "RES_FIRE_PERCENT") s.RES_FIRE_PERCENT += v;
      else if (t === "RES_WATER_PERCENT") s.RES_WATER_PERCENT += v;
      else if (t === "RES_EARTH_PERCENT") s.RES_EARTH_PERCENT += v;
      else if (t === "RES_AIR_PERCENT") s.RES_AIR_PERCENT += v;
      else if (t === "RES_IN_PERCENT") {
        s.RES_FIRE_PERCENT += v; s.RES_WATER_PERCENT += v;
        s.RES_EARTH_PERCENT += v; s.RES_AIR_PERCENT += v;
      }
      else if (t === "DMG_IN_PERCENT") s.DMG_IN_PERCENT += v;
      else if (t === "FINAL_DMG_IN_PERCENT") s.FINAL_DMG_IN_PERCENT += v;
      else if (t === "FINAL_HEAL_IN_PERCENT") s.FINAL_HEAL_IN_PERCENT += v;
      else if (t === "CRITICAL_BONUS") s.CRITICAL_BONUS += v;
      else if (t === "CRITICAL_RES") s.CRITICAL_RES += v;
      else if (t === "BACKSTAB_BONUS") s.BACKSTAB_BONUS += v;
      else if (t === "RES_BACKSTAB") s.RES_BACKSTAB += v;
      else if (t === "MELEE_DMG") s.MELEE_DMG += v;
      else if (t === "RANGED_DMG") s.RANGED_DMG += v;
      else if (t === "HEAL_IN_PERCENT") s.HEAL_IN_PERCENT += v;
      else if (t === "BERSERK_DMG") s.BERSERK_DMG += v;
      else if (t === "ARMOR_GIVEN") s.ARMOR_GIVEN += v;
      else if (t === "ARMOR_RECEIVED") s.ARMOR_RECEIVED += v;
      else if (t === "INDIRECT_DMG") s.INDIRECT_DMG += v;
    }
    // Manual net bonuses: no rune conversion or game-rule inference.
    if (build.settings.enchantEnabled) {
      const manual = build.settings.runes[slot] ?? {};
      for (const key of ["HP", "DODGE", "TACKLE", "INIT", "WILLPOWER", "WISDOM", "PROSPECTION", "DMG_IN_PERCENT"] as const) {
        s[key] += manual[key] ?? 0;
      }
    }
  }
  return s;
}
