/**
 * coach-silences-demarrage.ts — MESURE, N'ÉCRIT RIEN.
 *
 * Répond à : « un élève qui arrive sur une paire classe×matière obtient-il une
 * PREMIÈRE question, et est-ce la question de la micro qu'il a demandée ? »
 *
 * ⭐ L'instrument dit toujours COMBIEN il a regardé : chaque ligne porte son
 * dénominateur. Aucun repli ne fabrique une bonne nouvelle : si un chargement
 * tombe, la paire est comptée EN ÉCHEC, jamais ignorée.
 *
 * ⛔ Périmètre : maths + français SEULEMENT (ordre du chef, 02/12/2026).
 *
 * Usage :
 *   npx tsx scripts/coach-silences-demarrage.ts
 *   npx tsx scripts/coach-silences-demarrage.ts --faux=micro-vide   (étalonnage)
 *   npx tsx scripts/coach-silences-demarrage.ts --faux=notion-vide  (étalonnage)
 */

import { CLASSES_PAR_MATIERE } from "@/lib/tutor-v4/combinaisons";
import { loadKnowledgeV4 } from "@/lib/tutor-v4/loaders/loadKnowledgeV4";
import { loadQuestionBankV4 } from "@/lib/tutor-v4/loaders/loadQuestionBankV4";
import { startTutorSessionV4 } from "@/lib/tutor-v4/tutorEngineV4";
import { appliquerMasquage } from "@/lib/tutor-v4/micros-masquees";
import { getKnowledgePack } from "@/lib/tutor-v4/catalog";
import type { Classe, Matiere } from "@/lib/tutor-v4/catalog";
import type { KnowledgePack, TutorBankItemV4 } from "@/lib/tutor-v4/types";

type Mode = "simple" | "complete";
const MODES: Mode[] = ["simple", "complete"];
const MATIERES_EN_PERIMETRE: Matiere[] = ["maths", "francais"];

/** Le faux injecté pour étalonner les gardes. Vide par défaut. */
const FAUX = (process.argv.find((a) => a.startsWith("--faux=")) ?? "").slice(7);

type EchecNotion = { paire: string; notionId: string; mode: Mode; message: string };
type EchecMicro = { paire: string; notionId: string; microId: string; mode: Mode; message: string };
type NotionDeviee = {
  paire: string; notionId: string; mode: Mode;
  notionServie: string; microServi: string;
};
type MicroDevie = {
  paire: string; notionId: string; microDemande: string;
  microServi: string; notionServie: string; mode: Mode;
};
type DivergenceRegistre = {
  paire: string; quoi: string;
  seulementCatalogue: string[]; seulementLoader: string[];
};
type LigneP = {
  paire: string;
  notionsDeclarees: number; notionsVisibles: number;
  microsDeclarees: number; microsVisibles: number;
  itemsBanque: number; microsSansItem: number; microsUnSeulFige: number;
  itemsOrphelins: number;
  notionsTestees: number; notionsEnEchec: number; notionsDeviees: number;
  microsTestees: number; microsEnEchec: number; microsDevies: number;
};

function msg(e: unknown): string {
  return e instanceof Error ? e.message : String(e);
}

async function main() {
  const echecsNotion: EchecNotion[] = [];
  const echecsMicro: EchecMicro[] = [];
  const devies: MicroDevie[] = [];
  const deviesNotion: NotionDeviee[] = [];
  const divergences: DivergenceRegistre[] = [];
  const orphelins: string[] = [];
  const vides: string[] = [];
  const unSeulFige: string[] = [];
  const lignes: LigneP[] = [];

  // Les paires à mesurer, LUES AU REGISTRE, jamais recopiées à la main.
  const paires: Array<{ classe: Classe; matiere: Matiere }> = [];
  for (const matiere of MATIERES_EN_PERIMETRE) {
    const classes = CLASSES_PAR_MATIERE[matiere];
    if (!classes || classes.length === 0) {
      throw new Error(
        "Registre vide pour la matiere " + matiere + " : l'instrument refuse de rendre 0 paire."
      );
    }
    for (const classe of classes) paires.push({ classe, matiere });
  }

  console.log("# Paires en perimetre, lues au registre : " + paires.length);
  console.log("  (maths " + CLASSES_PAR_MATIERE.maths.length + " + francais " + CLASSES_PAR_MATIERE.francais.length + ")");
  if (FAUX) console.log("\n[ETALONNAGE ACTIF] faux injecte : " + FAUX + "\n");

  let pairesChargees = 0;

  for (const { classe, matiere } of paires) {
    const paire = classe + "/" + matiere;

    let packLoader: KnowledgePack;
    let packCatalogue: KnowledgePack;
    let bank: TutorBankItemV4[];
    try {
      packLoader = await loadKnowledgeV4(classe, matiere);
      /* `{ tout: true }` : on compare les DEUX registres BRUTS. Comparer un
         catalogue masque a un loader non masque fabriquerait des divergences
         imaginaires, egales a la liste des micros masquees. */
      packCatalogue = getKnowledgePack(classe, matiere, { tout: true }) as unknown as KnowledgePack;
      bank = await loadQuestionBankV4(classe, matiere);
    } catch (e) {
      // PAS DE REPLI : une paire qui ne charge pas est un ECHEC comptabilise.
      lignes.push({
        paire,
        notionsDeclarees: -1, notionsVisibles: -1, microsDeclarees: -1,
        microsVisibles: -1, itemsBanque: -1, microsSansItem: -1,
        microsUnSeulFige: -1, itemsOrphelins: -1,
        notionsTestees: 0, notionsEnEchec: 1, notionsDeviees: 0, microsTestees: 0,
        microsEnEchec: 0, microsDevies: 0,
      });
      echecsNotion.push({ paire, notionId: "(chargement)", mode: "complete", message: msg(e) });
      console.log(paire.padEnd(22) + " [CHARGEMENT IMPOSSIBLE] " + msg(e));
      continue;
    }
    pairesChargees++;

    const idsLoaderN = new Set(packLoader.notions.map((n) => n.id));
    const idsCatalN = new Set(packCatalogue.notions.map((n) => n.id));
    const idsLoaderM = new Set(packLoader.microSkills.map((m) => m.id));
    const idsCatalM = new Set(packCatalogue.microSkills.map((m) => m.id));

    const notionsSeulesCatal = [...idsCatalN].filter((i) => !idsLoaderN.has(i));
    const notionsSeulesLoader = [...idsLoaderN].filter((i) => !idsCatalN.has(i));
    const microsSeulsCatal = [...idsCatalM].filter((i) => !idsLoaderM.has(i));
    const microsSeulsLoader = [...idsLoaderM].filter((i) => !idsCatalM.has(i));

    if (notionsSeulesCatal.length || notionsSeulesLoader.length) {
      divergences.push({
        paire, quoi: "notions",
        seulementCatalogue: notionsSeulesCatal, seulementLoader: notionsSeulesLoader,
      });
    }
    if (microsSeulsCatal.length || microsSeulsLoader.length) {
      divergences.push({
        paire, quoi: "micros",
        seulementCatalogue: microsSeulsCatal, seulementLoader: microsSeulsLoader,
      });
    }

    // Ce que le COACH PROPOSE : le pack du moteur, masquage applique.
    const visible = appliquerMasquage(packLoader) as KnowledgePack;
    let notionsVisibles = visible.notions.slice();
    let microsVisibles = visible.microSkills.slice();

    // Items par micro.
    const parMicro = new Map<string, TutorBankItemV4[]>();
    for (const it of bank) {
      const cle = it.notionId + "::" + it.microId;
      const l = parMicro.get(cle);
      if (l) l.push(it);
      else parMicro.set(cle, [it]);
    }

    // Items ranges sous une notion/micro que le pack du moteur ne connait pas :
    // ils n'atteignent JAMAIS l'eleve.
    let nOrph = 0;
    for (const it of bank) {
      if (!idsLoaderM.has(it.microId) || !idsLoaderN.has(it.notionId)) {
        nOrph++;
        if (orphelins.length < 400) {
          orphelins.push(paire + " · " + it.notionId + "/" + it.microId + " · " + it.id);
        }
      }
    }

    /* ETALONNAGE : on injecte le faux AVANT de compter, sinon le compteur de
       micros vides n'est jamais mis a l'epreuve et son zero ne vaut rien.
       (Premier jet du 02/12 : l'injection venait apres le comptage, et le
       compteur `vides` rendait 0 avec une micro sans question sous les yeux.) */
    if (FAUX === "micro-vide" && notionsVisibles.length > 0) {
      const faux = {
        id: "__faux_micro_sans_question__", label: "FAUX",
        notionId: notionsVisibles[0].id, boId: "x", prerequis: [] as string[],
      };
      /* On n'ajoute QU'A la liste testee : `appliquerMasquage` peut rendre le
         pack du loader lui-meme, et le muter contaminerait les paires suivantes. */
      microsVisibles.push(faux);
    }
    if (FAUX === "notion-vide") {
      notionsVisibles.push({
        id: "__fausse_notion__", label: "FAUX", boId: "x",
        prerequis: [] as string[], microTargets: [] as string[], levels: [1],
      });
    }
    /* ETALONNAGE : une micro dont le seul item est FIGE (kind !== template).
       On en fabrique une en retirant tous les items sauf un, choisi fige. */
    if (FAUX === "un-seul-fige") {
      const cible = microsVisibles.find((m) => {
        const its = parMicro.get(m.notionId + "::" + m.id) ?? [];
        return its.length > 1 && its.some((i) => i.kind !== "template");
      });
      if (cible) {
        const its = parMicro.get(cible.notionId + "::" + cible.id) ?? [];
        const unFige = its.find((i) => i.kind !== "template")!;
        parMicro.set(cible.notionId + "::" + cible.id, [unFige]);
      }
    }

    let nVides = 0;
    let nUnFige = 0;
    for (const m of microsVisibles) {
      const items = parMicro.get(m.notionId + "::" + m.id) ?? [];
      if (items.length === 0) {
        nVides++;
        if (vides.length < 900) {
          vides.push(paire + " · " + m.notionId + "/" + m.id + " · « " + m.label + " »");
        }
      } else if (items.length === 1 && items[0].kind !== "template") {
        nUnFige++;
        if (unSeulFige.length < 400) {
          unSeulFige.push(paire + " · " + m.notionId + "/" + m.id + " · kind=" + items[0].kind);
        }
      }
    }

    // LE MOTEUR, pour de vrai : chaque notion visible, chaque mode.
    let nTestN = 0;
    let nEchN = 0;
    let nDevN = 0;
    for (const n of notionsVisibles) {
      for (const mode of MODES) {
        nTestN++;
        try {
          const r = await startTutorSessionV4({
            classe, matiere, notion: n.id, displayMode: mode,
          });
          if (!r || !r.pair || !r.pair.optionA || !r.pair.optionA.text) {
            throw new Error("paire rendue sans enonce");
          }
          /* ⭐⭐ LA GARDE QUI MANQUAIT AU PREMIER JET (02/12/2026).
             `findNotion` finit par `?? pack.notions[0]` : une notion inconnue
             ne leve RIEN, elle sert la premiere notion de la classe. Un
             instrument qui ne regarde que « ca n'a pas plante » rend 0 en
             n'ayant rien regarde. On compare donc la notion SERVIE a la notion
             DEMANDEE. */
          if (r.pair.notionId !== n.id) {
            nDevN++;
            deviesNotion.push({
              paire, notionId: n.id, mode,
              notionServie: r.pair.notionId, microServi: r.pair.microId,
            });
          }
        } catch (e) {
          nEchN++;
          echecsNotion.push({ paire, notionId: n.id, mode, message: msg(e) });
        }
      }
    }

    // Chaque micro visible, nommee dans l'adresse, chaque mode.
    let nTestM = 0;
    let nEchM = 0;
    let nDev = 0;
    for (const m of microsVisibles) {
      for (const mode of MODES) {
        nTestM++;
        try {
          const r = await startTutorSessionV4({
            classe, matiere, notion: m.notionId, microId: m.id, displayMode: mode,
          });
          if (!r || !r.pair || !r.pair.optionA || !r.pair.optionA.text) {
            throw new Error("paire rendue sans enonce");
          }
          if (r.pair.microId !== m.id) {
            nDev++;
            devies.push({
              paire, notionId: m.notionId, microDemande: m.id,
              microServi: r.pair.microId, notionServie: r.pair.notionId, mode,
            });
          }
        } catch (e) {
          nEchM++;
          echecsMicro.push({ paire, notionId: m.notionId, microId: m.id, mode, message: msg(e) });
        }
      }
    }

    lignes.push({
      paire,
      notionsDeclarees: packLoader.notions.length,
      notionsVisibles: visible.notions.length,
      microsDeclarees: packLoader.microSkills.length,
      microsVisibles: visible.microSkills.length,
      itemsBanque: bank.length,
      microsSansItem: nVides,
      microsUnSeulFige: nUnFige,
      itemsOrphelins: nOrph,
      notionsTestees: nTestN,
      notionsEnEchec: nEchN,
      notionsDeviees: nDevN,
      microsTestees: nTestM,
      microsEnEchec: nEchM,
      microsDevies: nDev,
    });

    console.log(
      paire.padEnd(22) +
      " notions " + String(visible.notions.length).padStart(3) + "/" + String(packLoader.notions.length).padStart(3) +
      " · micros " + String(visible.microSkills.length).padStart(4) + "/" + String(packLoader.microSkills.length).padStart(4) +
      " · items " + String(bank.length).padStart(5) +
      " · vides " + String(nVides).padStart(3) +
      " · 1fige " + String(nUnFige).padStart(3) +
      " · orph " + String(nOrph).padStart(3) +
      " · echN " + nEchN + "/" + nTestN +
      " · devN " + nDevN +
      " · echM " + nEchM + "/" + nTestM +
      " · devies " + nDev
    );
  }

  const tot = (f: (l: LigneP) => number) =>
    lignes.reduce((s, l) => s + Math.max(0, f(l)), 0);

  console.log("\n======== SYNTHESE ========");
  console.log("paires en perimetre declarees au registre : " + paires.length);
  console.log("paires effectivement chargees            : " + pairesChargees + "/" + paires.length);
  console.log("notions visibles                         : " + tot((l) => l.notionsVisibles) + " (declarees " + tot((l) => l.notionsDeclarees) + ")");
  console.log("micros visibles                          : " + tot((l) => l.microsVisibles) + " (declarees " + tot((l) => l.microsDeclarees) + ")");
  console.log("items de banque                          : " + tot((l) => l.itemsBanque));
  console.log("--- famille 1, le demarrage ---");
  console.log("departs de NOTION testes (x2 modes)      : " + tot((l) => l.notionsTestees));
  console.log("  en echec                               : " + tot((l) => l.notionsEnEchec));
  console.log("  NOTION demandee / AUTRE notion servie  : " + tot((l) => l.notionsDeviees));
  console.log("--- famille 4, le vide ---");
  console.log("micros visibles sans AUCUN item          : " + tot((l) => l.microsSansItem) + " / " + tot((l) => l.microsVisibles));
  console.log("micros visibles a UN SEUL item fige      : " + tot((l) => l.microsUnSeulFige) + " / " + tot((l) => l.microsVisibles));
  console.log("departs de MICRO testes (x2 modes)       : " + tot((l) => l.microsTestees));
  console.log("  en echec                               : " + tot((l) => l.microsEnEchec));
  console.log("items ranges hors du pack du moteur      : " + tot((l) => l.itemsOrphelins) + " / " + tot((l) => l.itemsBanque));
  console.log("--- famille 3, les replis ---");
  console.log("micro demandee / AUTRE micro servie      : " + tot((l) => l.microsDevies) + " / " + tot((l) => l.microsTestees));
  console.log("divergences catalogue vs loader          : " + divergences.length + " / " + (pairesChargees * 2) + " comparaisons");

  const dump = (titre: string, l: string[], max: number) => {
    if (l.length === 0) return;
    console.log("\n--- " + titre + " (" + l.length + ") ---");
    l.slice(0, max).forEach((x) => console.log("  " + x));
    if (l.length > max) console.log("  ... " + (l.length - max) + " de plus");
  };

  dump("micros visibles SANS AUCUNE QUESTION", vides, 250);
  dump("micros a un seul item fige", unSeulFige, 80);
  dump("items ranges hors du pack du moteur", orphelins, 80);
  dump(
    "departs de NOTION en echec",
    echecsNotion.map((e) => e.paire + " · " + e.notionId + " · " + e.mode + " · " + e.message),
    120
  );
  dump(
    "departs de MICRO en echec",
    echecsMicro.map((e) => e.paire + " · " + e.notionId + "/" + e.microId + " · " + e.mode + " · " + e.message),
    250
  );
  dump(
    "NOTION DEMANDEE, AUTRE NOTION SERVIE",
    deviesNotion.map((d) =>
      d.paire + " · demande " + d.notionId + " -> servi " + d.notionServie +
      "/" + d.microServi + " (" + d.mode + ")"
    ),
    250
  );
  dump(
    "MICRO DEMANDEE, AUTRE MICRO SERVIE",
    devies.map((d) =>
      d.paire + " · " + d.notionId + " · demande " + d.microDemande +
      " -> servi " + d.notionServie + "/" + d.microServi + " (" + d.mode + ")"
    ),
    250
  );

  if (divergences.length) {
    console.log("\n--- divergences entre les DEUX registres de connaissance (" + divergences.length + ") ---");
    for (const d of divergences) {
      console.log("  " + d.paire + " · " + d.quoi);
      if (d.seulementCatalogue.length) {
        console.log("     seulement au CATALOGUE (ce que la page propose) : " +
          d.seulementCatalogue.slice(0, 15).join(", ") +
          (d.seulementCatalogue.length > 15 ? " ... +" + (d.seulementCatalogue.length - 15) : ""));
      }
      if (d.seulementLoader.length) {
        console.log("     seulement au LOADER (ce que le moteur sert)     : " +
          d.seulementLoader.slice(0, 15).join(", ") +
          (d.seulementLoader.length > 15 ? " ... +" + (d.seulementLoader.length - 15) : ""));
      }
    }
  }

  if (pairesChargees !== paires.length) {
    console.log("\n[ALERTE] " + (paires.length - pairesChargees) +
      " paire(s) n'ont pas charge : les chiffres ci-dessus ne les couvrent pas.");
  }
}

main().catch((e) => {
  console.error("[L'INSTRUMENT EST TOMBE] aucun chiffre de cette execution ne vaut :");
  console.error(e);
  process.exit(1);
});
