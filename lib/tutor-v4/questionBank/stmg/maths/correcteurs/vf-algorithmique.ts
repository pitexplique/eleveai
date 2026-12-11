// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de la banque
// algorithmique (stmg), partie tableur : on relit la feuille de calcul (colonnes
// A, B ; lignes numérotées) et la phrase, et on évalue la formule nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "../../../seconde/maths/correcteurs/vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";

function corrVfTableur(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_donnees" || cv.headers?.[1] !== "A") return ["il faut la feuille de calcul"];
  const cellule = (ref: string): number | undefined => {
    const m = ref.match(/^([A-Z])(\d+)$/);
    if (!m) return undefined;
    const ligne = cv.rows.find((r: any) => r.label === m[2]);
    const c = m[1].charCodeAt(0) - 65;
    const v = ligne?.values?.[c];
    return v === undefined || Number.isNaN(Number(v)) ? undefined : Number(v);
  };
  /** « =B3+4 », « =B3*2 » évaluée dans la cellule `ici` (une formule qui se cite elle-même est fausse). */
  const evaluer = (f: string, ici: string): number | undefined => {
    const m = f.match(/^=([A-Z]\d+)([+*])(\d+)$/);
    if (!m || m[1] === ici) return undefined;
    const a = cellule(m[1]);
    if (a === undefined) return undefined;
    return m[2] === "+" ? a + Number(m[3]) : a * Number(m[3]);
  };
  const t = q.text;
  let m: RegExpMatchArray | null;
  let vrai: boolean | null = null;
  if ((m = t.match(new RegExp(`la cellule ([A-Z]\\d+) contient \\$${N}\\$`)))) {
    const v = cellule(m[1]);
    if (v === undefined) return ["cellule vide ou absente"];
    vrai = eg(v, nb(m[2]));
  } else if ((m = t.match(new RegExp(`la valeur \\$${N}\\$ est dans la cellule ([A-Z]\\d+)`)))) {
    const v = cellule(m[2]);
    vrai = v !== undefined && eg(v, nb(m[1]));
  } else if ((m = t.match(/en ([A-Z]\d+), on peut écrire « (=\S+) »/))) {
    const v = evaluer(m[2], m[1]);
    vrai = v !== undefined && eg(v, cellule(m[1]) ?? NaN);
  } else if ((m = t.match(/« (=B2\S+) » en B3, recopiée vers le bas, donne la colonne B/))) {
    const op = m[1].match(/^=B2([+*])(\d+)$/);
    if (!op) return conclure(q, null, ["formule illisible"]);
    vrai = true;
    for (let l = 3; cellule(`B${l}`) !== undefined; l++) if (!eg(evaluer(`=B${l - 1}${op[1]}${op[2]}`, `B${l}`) ?? NaN, cellule(`B${l}`)!)) vrai = false;
  } else if ((m = t.match(new RegExp(`« =SOMME\\(B(\\d+):B(\\d+)\\) » affiche \\$${N}\\$`)))) {
    let s = 0;
    for (let l = Number(m[1]); l <= Number(m[2]); l++) {
      const v = cellule(`B${l}`);
      if (v === undefined) return ["plage hors de la feuille"];
      s += v;
    }
    vrai = eg(s, nb(m[3]));
  }
  return conclure(q, vrai);
}

export const CORRECTEURS: CorrecteursMaths = {
  stmg_tab_lire_tpl_vf_cellule: corrVfTableur,
  stmg_tab_ecrire_tpl_vf_formule: corrVfTableur,
  stmg_tab_comprendre_tpl_vf_recopie: corrVfTableur,
  stmg_tab_adressage_tpl_vf_adresse: corrVfTableur,
  stmg_tab_exploiter_tpl_vf_somme: corrVfTableur,
};
