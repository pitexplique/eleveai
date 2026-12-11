// Correcteurs des vrai ou faux « fractions et grandeurs » du CE2 (11/12/2026) :
// on relit le dessin (parts, pièces, aiguilles, balance, carreaux) ; pour l'unité
// qui va, une table propre au correcteur.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { verdict } from "../vrai-faux/outils-vf-ce2";

const N = Number;
const VAL: Record<string, number> = { "1c": 1, "2c": 2, "5c": 5, "10c": 10, "20c": 20, "50c": 50, "1e": 100, "2e": 200, "5e": 500, "10e": 1000, "20e": 2000, "50e": 5000 };
const NOMS: Record<string, number> = { moitié: 2, tiers: 3, quart: 4, cinquième: 5, sixième: 6, huitième: 8 };
const UNITE_MASSE: Record<string, [number, string]> = { pomme: [150, "g"], fraise: [20, "g"], pastèque: [3, "kg"], chat: [4, "kg"], cartable: [2, "kg"], ananas: [1, "kg"], banane: [120, "g"] };
const UNITE_CONT: Record<string, [number, string]> = { seau: [10, "L"], baignoire: [150, "L"], verre: [20, "cL"], tasse: [25, "cL"], biberon: [25, "cL"], théière: [1, "L"] };
const UNITE_LONG: Record<string, [number, string]> = { livre: [25, "cm"], voiture: [4, "m"], maison: [10, "m"], cle: [6, "cm"], bateau: [8, "m"], cartable: [40, "cm"], tasse: [10, "cm"], arbre: [12, "m"] };
const NOM_LONG: Record<string, string> = { cle: "clé" };

function perimetre(cells: [number, number][]) {
  const k = new Set(cells.map(([r, c]) => `${r},${c}`));
  return cells.reduce((p, [r, c]) => p + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([x, y]) => !k.has(`${r + x},${c + y}`)).length, 0);
}
/** Les figures d'un quadrillage, séparées par au moins une colonne vide. */
function figures(cells: [number, number][]) {
  const cols = [...new Set(cells.map((k) => k[1]))].sort((a, b) => a - b);
  const blocs: number[][] = [];
  cols.forEach((c, i) => (i && c === cols[i - 1] + 1 ? blocs[blocs.length - 1].push(c) : blocs.push([c])));
  return blocs.map((b) => cells.filter((k) => b.includes(k[1])));
}
function heureDe(t: string): [number, number] | null {
  const m = t.match(/(\d+) h(?: (\d\d))?\.$/);
  return m ? [N(m[1]), N(m[2] ?? 0)] : null;
}

function corr(q: any): string[] {
  const t: string = q.text, c = q.canvas;
  let m: RegExpMatchArray | null;
  switch (c?.kind) {
    case "fraction": {
      if (c.display?.showFraction !== false || c.display?.showLabel !== false) return verdict(q, "la fraction est écrite sur le dessin");
      if (c.model === "compare") {
        const [a, b] = c.fractions;
        if ((m = t.match(/1\/(\d+) est plus grand que 1\/(\d+)\./)) && a.numerator === 1 && b.numerator === 1 && N(m[1]) === a.denominator && N(m[2]) === b.denominator)
          return verdict(q, 1 / a.denominator > 1 / b.denominator);
        return verdict(q, "comparaison ≠ dessin");
      }
      const { numerator: n, denominator: d } = c.fraction;
      if ((m = t.match(/on a colorié (\d+)\/(\d+)\./))) return verdict(q, N(m[1]) === n && N(m[2]) === d);
      if ((m = t.match(/la part coloriée est une? (\S+)\./))) return verdict(q, n === 1 ? NOMS[m[1]] === d : "plusieurs parts coloriées");
      break;
    }
    case "monnaie": {
      const cts = c.elements.reduce((s: number, e: any) => s + VAL[e.valeur] * (e.nombre ?? 1), 0);
      if (c.elements.some((e: any) => e.cache)) return verdict(q, "pièce cachée");
      if ((m = t.match(/il y a (\d+) € en tout\./))) return verdict(q, N(m[1]) * 100 === cts);
      if ((m = t.match(/il y a (\d+),(\d\d) €\./))) return verdict(q, N(m[1]) * 100 + N(m[2]) === cts);
      if ((m = t.match(/il y a (\d+) €\./))) return verdict(q, N(m[1]) * 100 === cts);
      break;
    }
    case "duree": {
      if (c.display?.showDigital) return verdict(q, "heure écrite sur le dessin");
      if (c.variant === "horloge") { const h = heureDe(t); if (h) return verdict(q, h[0] === c.time.hour && h[1] === c.time.minute); }
      if (c.variant === "double_horloge" && (m = t.match(/il s'est passé (\d+) heures\./)))
        return verdict(q, N(m[1]) * 60 === (c.end.hour * 60 + c.end.minute) - (c.start.hour * 60 + c.start.minute));
      break;
    }
    case "masse": {
      if (c.display?.showMasses !== false) return verdict(q, "masses écrites");
      if (c.variant === "balance" && (m = t.match(/: (?:la |le |l')(.+) est plus lourde? que (?:la |le |l')(.+)\.$/))) {
        const { gauche: g, droite: d } = c;
        const x = [g, d].find((o) => o.label === m![1]), y = [g, d].find((o) => o.label === m![2]);
        if (!x || !y || x === y) return verdict(q, "objets ≠ balance");
        return verdict(q, x.grammes > y.grammes);
      }
      if (c.variant === "objets" && (m = t.match(/: (?:la |le |l')(.+) pèse (\d+) (g|kg)\./))) {
        const ref = UNITE_MASSE[m[1]];
        if (!ref || c.objets[0].label !== m[1]) return verdict(q, "objet inconnu");
        return verdict(q, N(m[2]) === ref[0] ? m[3] === ref[1] : "valeur inattendue");
      }
      break;
    }
    case "contenance": {
      if ((m = t.match(/: (?:la |le |l')(.+) contient (\d+) (L|cL)\./))) {
        const ref = UNITE_CONT[m[1]];
        if (!ref || c.objets[0].label !== m[1] || c.display?.showContenances !== false) return verdict(q, "objet inconnu");
        return verdict(q, N(m[2]) === ref[0] ? m[3] === ref[1] : "valeur inattendue");
      }
      break;
    }
    case "objets": {
      const o = c.elements?.[0];
      if ((m = t.match(/: (?:la |le |l')(.+) mesure (\d+) (cm|m|km)\./)) && o) {
        const ref = UNITE_LONG[o.quoi];
        if (!ref || (NOM_LONG[o.quoi] ?? o.quoi) !== m[1]) return verdict(q, "objet ≠ dessin");
        return verdict(q, N(m[2]) === ref[0] ? m[3] === ref[1] : "valeur inattendue");
      }
      break;
    }
    case "figure_libre": {
      const cells: [number, number][] = c.grid.filledCells;
      if ((m = t.match(/la bande du (haut|bas) est plus longue\./))) {
        const rows = [...new Set(cells.map((k) => k[0]))].sort((a, b) => a - b);
        if (rows.length !== 2) return verdict(q, "deux bandes attendues");
        const [h, b] = rows.map((r) => cells.filter((k) => k[0] === r).length);
        return verdict(q, m[1] === "haut" ? h > b : b > h);
      }
      const figs = figures(cells);
      if ((m = t.match(/le périmètre fait (\d+) côtés de carreau\./))) return verdict(q, figs.length === 1 ? N(m[1]) === perimetre(cells) : "une figure attendue");
      if (/les deux figures ont le même périmètre/.test(t)) return verdict(q, figs.length === 2 ? perimetre(figs[0]) === perimetre(figs[1]) : "deux figures attendues");
      break;
    }
  }
  return verdict(q, `phrase non lue : ${t}`);
}
export const CORRECTEURS: CorrecteursMaths = Object.fromEntries(
  ["ce2_fraction_lire_tpl_vf_coloriee", "ce2_fraction_unite_tpl_vf_nom", "ce2_fraction_comparer_tpl_vf_bandes",
   "ce2_monnaie_additionner_tpl_vf_euros", "ce2_monnaie_ecriture_virgule_tpl_vf_centimes",
   "ce2_duree_lire_heure_tpl_vf_horloge", "ce2_duree_positionner_aiguilles_tpl_vf_minutes", "ce2_duree_calculer_tpl_vf_deux_horloges",
   "ce2_masse_comparer_tpl_vf_balance", "ce2_masse_choisir_unite_tpl_vf_unite", "ce2_contenance_unites_tpl_vf_unite",
   "ce2_longueur_choisir_unite_tpl_vf_unite", "ce2_longueur_comparer_tpl_vf_bandes",
   "ce2_perimetre_rectangle_tpl_vf_tour", "ce2_perimetre_polygone_tpl_vf_coin", "ce2_perimetre_comparer_tpl_vf_deux"].map((id) => [id, corr]),
);
