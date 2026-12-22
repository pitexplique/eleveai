import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { microSkills } from "@/lib/tutor-v4/knowledge/maths/gs/microSkills";
import { applyMathsKeyboardFree } from "../../mathsKeyboardFreeTransform";

import { quantiteGsBank } from "./quantite.bank";
import { comptineGsBank } from "./comptine.bank";
import { compositionGsBank } from "./composition.bank";
import { rangGsBank } from "./rang.bank";
import { problemeGsBank } from "./probleme.bank";
import { partageGsBank } from "./partage.bank";
import { formesGsBank } from "./formes.bank";
import { grandeursGsBank } from "./grandeurs.bank";
import { motifsGsBank } from "./motifs.bank";
import { reperesGsBank } from "./reperes.bank";
import { tempsGsBank } from "./temps.bank";
import { complementsGsBank } from "./complements.bank";

// ⭐ 15/12/2026 — LA GRANDE SECTION, le pilote (manim/PLAN-grande-section.md).
// Toutes les banques sont écrites à la main, dès le départ : PAS de constructeur
// commun en repli (celui du cycle 2 servirait des énoncés de CP à des enfants
// qui ne lisent pas). Une micro sans banque n'a donc AUCUNE question :
// `microsGsSansBanque` la nomme.
// Pas de clavier : l'enfant touche un nombre ou un dessin.

// ⭐ 15/12 : une banque par notion, chacune dans son fichier (plusieurs sessions
// les écrivent en même temps sans toucher ce fichier). Une banque vide cache
// sa notion (knowledge/maths/gs/actives.ts).
const BANQUES_ECRITES: TutorBankItemV4[] = [
  ...quantiteGsBank,
  ...comptineGsBank,
  ...compositionGsBank,
  ...rangGsBank,
  ...problemeGsBank,
  ...partageGsBank,
  ...formesGsBank,
  ...grandeursGsBank,
  ...motifsGsBank,
  ...reperesGsBank,
  ...tempsGsBank,
  ...complementsGsBank,
];

const MICROS_COUVERTES = new Set(BANQUES_ECRITES.map((item) => item.microId));

export const mathsGsQuestionBank: TutorBankItemV4[] = applyMathsKeyboardFree(BANQUES_ECRITES);

/** Micro-compétences qui attendent encore leur banque. */
export const microsGsSansBanque: string[] = microSkills
  .map((m) => m.id)
  .filter((id) => !MICROS_COUVERTES.has(id));

export function getMathGsQuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = mathsGsQuestionBank;
  if (args?.notionId) bank = bank.filter((item) => item.notionId === args.notionId);
  if (args?.microId) bank = bank.filter((item) => item.microId === args.microId);
  return bank;
}
