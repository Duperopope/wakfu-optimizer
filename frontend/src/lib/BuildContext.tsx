"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { WakfuClass, WakfuItem } from "@/types/wakfu";
import { computeStats, type BuildState, type ComputedStats } from "@/lib/build-stats";
import { CLASSES, SLOT_ORDER, POSITION_TO_SLOT } from "@/types/wakfu";

import { defaultSettings, readSavedSettings, type PlannerSettings } from "@/lib/planner-settings";

interface BuildContextType {
  build: BuildState;
  stats: ComputedStats;
  setSettings: Dispatch<SetStateAction<PlannerSettings>>;
  restoreBuild: (text: string) => Promise<number>;
  setName: (name: string) => void;
  setClass: (cls: WakfuClass) => void;
  setLevel: (level: number) => void;
  equipItem: (slot: string, item: Record<string, unknown>) => void;
  unequipItem: (slot: string) => void;
  pendingRingItem: WakfuItem | null;
  setPendingRingItem: (item: WakfuItem | null) => void;
}

const defaultBuild: BuildState = {
  name: "Mon Build",
  settings: defaultSettings(),
  characterClass: "huppermage",
  level: 200,
  equipment: {},
  activeSpells: [],
  passiveSpells: [],
};

const BuildContext = createContext<BuildContextType | null>(null);

export function BuildProvider({ children }: { children: ReactNode }) {
  const [build, setBuild] = useState<BuildState>(defaultBuild);
  const [pendingRingItem, setPendingRingItem] = useState<WakfuItem | null>(null);

  const stats = useMemo(() => computeStats(build), [build]);

  const setSettings = useCallback((update: SetStateAction<PlannerSettings>) => {
    setBuild(previous => ({...previous, settings:typeof update === "function" ? update(previous.settings) : update}));
  }, []);

  const setName = useCallback((name: string) => {
    setBuild((prev) => ({ ...prev, name }));
  }, []);

  const setClass = useCallback((characterClass: WakfuClass) => {
    setBuild((prev) => ({ ...prev, characterClass }));
  }, []);

  const setLevel = useCallback((level: number) => {
    const clamped = Math.min(Math.max(level, 1), 230);
    setBuild((prev) => ({ ...prev, level: clamped }));
  }, []);

  const equipItem = useCallback((slot: string, item: Record<string, unknown>) => {
    setBuild((prev) => ({
      ...prev,
      equipment: {
        ...prev.equipment,
        [slot]: { slotIndex: 0, item: item as unknown as WakfuItem },
      },
    }));
  }, []);

  const unequipItem = useCallback((slot: string) => {
    setBuild((prev) => ({
      ...prev,
      equipment: { ...prev.equipment, [slot]: null },
    }));
  }, []);

  const restoreBuild = useCallback(async (text: string) => {
    if (text.length > 20000) throw new Error("Fichier trop volumineux.");
    const saved = JSON.parse(text);
    if (!saved || ![1,2].includes(saved.version) || typeof saved.name !== "string" || saved.name.length > 120 || !CLASSES.includes(saved.characterClass) || !Number.isInteger(saved.level) || saved.level < 1 || saved.level > 230 || !saved.equipment || typeof saved.equipment !== "object" || Array.isArray(saved.equipment)) throw new Error("Format de build invalide.");
    const settings = readSavedSettings(saved.version,saved.settings,SLOT_ORDER);
    const entries = Object.entries(saved.equipment);
    if (entries.length > SLOT_ORDER.length) throw new Error("Trop d’emplacements.");
    const response = await fetch("/api/data?file=all_items.json");
    if (!response.ok) throw new Error("Données des objets indisponibles.");
    const items: WakfuItem[] = await response.json();
    const equipment: BuildState["equipment"] = {};
    for (const [slot, id] of entries) {
      if (!SLOT_ORDER.some(value => value === slot) || !Number.isInteger(id)) throw new Error("Emplacement invalide.");
      const item = items.find(value => value.id === id);
      if (!item || !item.equipment_position.some(position => POSITION_TO_SLOT[position] === slot)) throw new Error("Objet incompatible ou absent des données.");
      equipment[slot] = { slotIndex: 0, item };
    }
    setBuild({ settings, name: saved.name, characterClass: saved.characterClass, level: saved.level, equipment, activeSpells: [], passiveSpells: [] });
    setPendingRingItem(null);
    return saved.version;
  }, []);

  return (
    <BuildContext.Provider
      value={{ build, stats, setSettings, restoreBuild, setName, setClass, setLevel, equipItem, unequipItem, pendingRingItem, setPendingRingItem }}
    >
      {children}
    </BuildContext.Provider>
  );
}

export function useBuild() {
  const ctx = useContext(BuildContext);
  if (!ctx) throw new Error("useBuild must be used within BuildProvider");
  return ctx;
}

export { CLASSES };
