// ⭐ 11/12/2026 — Correcteur des vrai/faux sur le dessin de « probabilités
// conditionnelles » (seconde) : on relit l'arbre pondéré (sommes à 1) ou le
// tableau croisé (totaux justes) et la phrase, et on recalcule nous-mêmes.
import type { CorrecteursMaths } from "@/lib/tutor-v4/questionBank/4e/maths/correcteurs/types";
import { type Q, conclure, eg, nb } from "./vf-outils";

const N = "(-?\\d+(?:\\{,\\}\\d+)?)";
type Noeud = { label: string; proba?: string; enfants?: Noeud[] };

function corrVfPcArbre(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "arbre_proba") return ["il faut l'arbre pondéré"];
  const n1: Noeud[] = cv.racineEnfants ?? [];
  const p: string[] = [];
  const somme = (l: Noeud[]) => l.reduce((t, x) => t + nb(x.proba ?? "NaN"), 0);
  if (!eg(somme(n1), 1)) p.push("niveau 1 : la somme n'est pas 1");
  for (const a of n1) if (!eg(somme(a.enfants ?? []), 1)) p.push(`sous ${a.label} : la somme n'est pas 1`);
  const A = n1.find((x) => x.label === "A");
  const nA = n1.find((x) => x.label === "Ā");
  const br = (n: Noeud | undefined, l: string) => nb(n?.enfants?.find((x) => x.label === l)?.proba ?? "NaN");
  if (!A || !nA) return ["il faut les nœuds A et Ā"];
  const t = q.text;
  let m: RegExpMatchArray | null;
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$P_\\{(A|\\\\overline\\{A\\})\\}\\(B\\) = ${N}\\$\\.$`)))) return conclure(q, eg(nb(m[2]), br(m[1] === "A" ? A : nA, "B")), p);
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$P\\(A \\\\cap B\\) = ${N}\\$\\.$`)))) return conclure(q, eg(nb(m[1]), nb(A.proba!) * br(A, "B")), p);
  if ((m = t.match(new RegExp(`^Vrai ou faux : \\$P\\(B\\) = ${N}\\$\\.$`)))) return conclure(q, eg(nb(m[1]), nb(A.proba!) * br(A, "B") + nb(nA.proba!) * br(nA, "B")), p);
  return conclure(q, null, p);
}

function corrVfPcTableau(q: Q): string[] {
  const cv = q.canvas as any;
  if (cv?.kind !== "tableau_donnees" || cv.rows?.length !== 3) return ["il faut le tableau croisé"];
  const v: number[][] = cv.rows.map((r: any) => r.values.slice(1).map(Number));
  const p: string[] = [];
  for (let i = 0; i < 3; i++) if (v[i][0] + v[i][1] !== v[i][2]) p.push(`ligne ${i + 1} : total faux`);
  for (let j = 0; j < 3; j++) if (v[0][j] + v[1][j] !== v[2][j]) p.push(`colonne ${j + 1} : total faux`);
  if (cv.rows[0].values[0] !== "A" || cv.headers[1] !== "B") p.push("ligne A et colonne B attendues en premier");
  const m = q.text.match(new RegExp(`^Vrai ou faux : \\$P_A\\(B\\) = \\\\dfrac\\{(\\d+)\\}\\{(\\d+)\\}\\$\\.$`));
  if (!m) return conclure(q, null, p);
  return conclure(q, eg(Number(m[1]) / Number(m[2]), v[0][0] / v[0][2]), p);
}

export const CORRECTEURS: CorrecteursMaths = {
  seconde_pcond_tpl_vf_lire: corrVfPcArbre,
  seconde_pcond_tpl_vf_chemin: corrVfPcArbre,
  seconde_pcond_tpl_vf_totale: corrVfPcArbre,
  seconde_pcond_tpl_vf_tableau: corrVfPcTableau,
};
