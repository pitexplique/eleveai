// Les cartes mentales dessinées de maternelle, par « classe/notion ».
import type { BulleMaternelle } from "./outils";
import { GS } from "./gs";
import { MS } from "./ms";
import { PS } from "./ps";

export const CARTES_MATERNELLE: Record<string, BulleMaternelle[]> = { ...PS, ...MS, ...GS };

/** La carte, si elle existe ET suit encore les micros du coach (mêmes titres, même ordre). */
export function carteMaternelle(cle: string, micros: string[]): BulleMaternelle[] | null {
  const c = CARTES_MATERNELLE[cle];
  return c && c.length === micros.length && c.every((bulle, i) => bulle.titre === micros[i]) ? c : null;
}
