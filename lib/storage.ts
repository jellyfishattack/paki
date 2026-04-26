import type { Lizard } from "./types";

const STORAGE_KEY = "paki:lizards:v1";

export const seedLizards: Lizard[] = [
  {
    id: "leo-01",
    name: "레오",
    species: "레오파드 게코",
    accent: "amber",
    feedings: [],
    sheddings: [],
  },
  {
    id: "crested-01",
    name: "모찌",
    species: "크레스티드 게코",
    accent: "moss",
    feedings: [],
    sheddings: [],
  },
  {
    id: "bluetongue-01",
    name: "블루",
    species: "블루텅 스킨크",
    accent: "stone",
    feedings: [],
    sheddings: [],
  },
];

export function loadLizards(): Lizard[] {
  if (typeof window === "undefined") return seedLizards;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedLizards;
    const parsed = JSON.parse(raw) as Lizard[];
    if (!Array.isArray(parsed) || parsed.length === 0) return seedLizards;
    return parsed;
  } catch {
    return seedLizards;
  }
}

export function saveLizards(lizards: Lizard[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lizards));
}
