import { tenir375 } from "@/lib/tutor-v4/questionBank/tenir-375";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { bernoulliRepetitionBank } from "./bernoulli-repetition.bank";
import { trigoFormulesEquationsBank } from "./trigo-formules-equations.bank";
import { triangleQuelconqueBank } from "./triangle-quelconque.bank";
import { pariteBank } from "./parite.bank";
import { anglesOrientesBank } from "./angles-orientes.bank";
import { tangenteReelBank } from "./tangente-reel.bank";
import { trigoEquationsFormesBank } from "./trigo-equations-formes.bank";
import { barycentreBank } from "./barycentre.bank";
import { vraiFauxDessinPremiereSpeBank } from "./vrai-faux-dessin.bank";

// --- Banques par notion (1 banque par notion, standard seconde/terminale, >=10 items/micro) ---
import { suitesBank } from "./suites.bank";
import { secondDegreBank } from "./second-degre.bank";
import { derivationBank } from "./derivation.bank";
import { variationsFonctionsBank } from "./variations-fonctions.bank";
import { analyseGraphiqueBank } from "./analyse-graphique.bank";
import { exponentielleBank } from "./exponentielle.bank";
import { trigonometrieBank } from "./trigonometrie.bank";
import { produitScalaireBank } from "./produit-scalaire.bank";
import { geometrieRepereeBank } from "./geometrie-reperee.bank";
import { probabilitesConditionnellesBank } from "./probabilites-conditionnelles.bank";
import { variablesAleatoiresBank } from "./variables-aleatoires.bank";
import { algorithmiqueBank } from "./algorithmique.bank";
import { logiqueEnsemblesBank } from "./logique-ensembles.bank";

export const mathsPremiereSpeQuestionBank: TutorBankItemV4[] = [
  // ⭐ 11/12 : vrai ou faux courts sur le dessin, en tête de chaque notion.
  ...vraiFauxDessinPremiereSpeBank,
  // === ALGÈBRE ===
  ...suitesBank,
  ...secondDegreBank,
  // === ANALYSE ===
  ...derivationBank,
  ...analyseGraphiqueBank,
  ...variationsFonctionsBank,
  ...exponentielleBank,
  ...trigonometrieBank,
  // === GÉOMÉTRIE ===
  ...produitScalaireBank,
  ...geometrieRepereeBank,
  // === PROBABILITÉS ET STATISTIQUES ===
  ...probabilitesConditionnellesBank,
  ...variablesAleatoiresBank,
  // === ALGORITHMIQUE ===
  ...algorithmiqueBank,
  // === VOCABULAIRE ENSEMBLISTE ET LOGIQUE ===
  ...logiqueEnsemblesBank,
  // === Programme : trou bouché le 05/11/2026 ===
  ...bernoulliRepetitionBank,
  ...trigoFormulesEquationsBank,
  ...triangleQuelconqueBank,
  ...pariteBank,
  ...tenir375(anglesOrientesBank),
  ...tenir375(tangenteReelBank),
  ...tenir375(trigoEquationsFormesBank),
  ...tenir375(barycentreBank),
];

export function getMathsPremiereSpeQuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = mathsPremiereSpeQuestionBank;
  if (args?.notionId) bank = bank.filter((i) => i.notionId === args.notionId);
  if (args?.microId) bank = bank.filter((i) => i.microId === args.microId);
  return bank;
}
