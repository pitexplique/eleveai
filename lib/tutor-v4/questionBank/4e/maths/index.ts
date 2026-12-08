/**
 * Question Bank 4e Maths
 *
 * Ce fichier regroupe toutes les banques de questions de 4e.
 *
 * 👉 Objectif :
 * - centraliser toutes les questions
 * - permettre au loader de récupérer facilement toutes les banks
 *
 * 👉 Convention :
 * - une bank par notion
 * - on les assemble ici
 */

import { tenir375 } from "@/lib/tutor-v4/questionBank/tenir-375";
import { pointsRemarquablesBank } from "./points-remarquables.bank";
import { arcsSecteursBank } from "./arcs-secteurs.bank";
import { distanceDroiteBank } from "./distance-droite.bank";
import { droiteMilieuxBank } from "./droite-milieux.bank";
import { tangenteCercleBank } from "./tangente-cercle.bank";
import { ordreInequationsBank } from "./ordre-inequations.bank";
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";

import { expressionsLitteralesBank } from "./expressions-litterales.bank";
import { equationsBank } from "./equations.bank";
import { distributiviteBank } from "./distributivite.bank";
import { perimetresBank } from "./perimetres.bank";
import { airesBank } from "./aires.bank";
import { parallelogrammesBank } from "./parallelogrammes.bank";
import { transformationsBank } from "./transformations.bank";
import { pythagoreBank } from "./pythagore.bank";
import { probabilitesBank } from"./probabilites.bank";
import { fractionsBank } from"./fractions.bank";
import { operationsRelatifsBank } from "./operations-relatifs.bank";
import { identitesRemarquablesBank} from "./identites-remarquables.bank"
import { factorisationBank } from "./factorisation.bank";
import { proportionnaliteBank} from "./proportionnalite.bank"
import { volumesBank } from "./volumes.bank";
import { volumesPyramideConeBank } from "./volumes-pyramide-cone.bank";
import { thalesBank } from "./thales.bank";
// 08/12/2026 : la version VISUELLE (un tableau, un graphique ou une courbe à chaque question) remplace statistiques.bank.ts au coach.
import { statistiquesVisuelBank } from "./statistiques-visuel.bank";
import { statHistogrammeBank } from "./stat-histogramme.bank";
import { algorithmiqueBank } from "./algorithmique.bank";
import { cosinusBank } from "./cosinus.bank";
import { puissancesBank } from "./puissances.bank";
import { puissancesCanvas4e } from "@/lib/tutor-v4/questionBank/puissances-canvas-items";
import { ratiosBank } from "./ratios.bank";
import { echellesBank } from "./echelles.bank";
import { frequencesBank } from "./frequences.bank";
import { grandeursBank } from "./grandeurs.bank";
import { fonctionsBank } from "./fonctions.bank";
import { trianglesBank } from "./triangles.bank";
import { ordresGrandeurBank } from "./ordres-grandeur.bank";
import { divisibiliteBank } from "./divisibilite.bank";
import { nombresPremiersBank } from "./nombres-premiers.bank";
import { reperageBank } from "./reperage.bank";
import { visionEspaceBank } from "./vision-espace.bank";
import { patronPyramideBank } from "./patron-pyramide.bank";


// =========================
// AGRÉGATION DES BANKS 4e
// =========================

export const maths4eQuestionBank: TutorBankItemV4[] = [
  ...expressionsLitteralesBank,
  ...equationsBank,
  ...distributiviteBank,
  ...perimetresBank,
  ...airesBank,
  ...parallelogrammesBank,
  ...pythagoreBank,
  ...trianglesBank,
  ...ordresGrandeurBank,
  ...divisibiliteBank,
  ...nombresPremiersBank,
  ...reperageBank,
  ...visionEspaceBank,
  ...tenir375(patronPyramideBank),
  ...transformationsBank,
  ...probabilitesBank,
  ...frequencesBank,
  ...fractionsBank,
  ...operationsRelatifsBank,
  ...puissancesBank,
  ...puissancesCanvas4e, // 04/11 : carré, cube, arbre, table des 10ⁿ
  ...identitesRemarquablesBank,
  ...factorisationBank,
  ...proportionnaliteBank,
  ...ratiosBank,
  ...echellesBank,
  ...volumesBank,
  ...volumesPyramideConeBank,
  ...pointsRemarquablesBank,
  ...arcsSecteursBank,
  ...distanceDroiteBank,
  ...tenir375(droiteMilieuxBank),
  ...tenir375(tangenteCercleBank),
  ...tenir375(ordreInequationsBank),
  ...grandeursBank,
  ...fonctionsBank,
  ...thalesBank,
  ...statistiquesVisuelBank,
  ...statHistogrammeBank,
  ...algorithmiqueBank,
  ...cosinusBank

];

export function getMaths4eQuestionBank(args?: {
  notionId?: string | null;
  microId?: string | null;
}): TutorBankItemV4[] {
  let bank = maths4eQuestionBank;

  if (args?.notionId) {
    bank = bank.filter((item) => item.notionId === args.notionId);
  }

  if (args?.microId) {
    bank = bank.filter((item) => item.microId === args.microId);
  }

  return bank;
}