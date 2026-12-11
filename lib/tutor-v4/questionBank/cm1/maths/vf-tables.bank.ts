// ⭐ 11/12/2026 — TABLES DE MULTIPLICATION CM1 : vrai ou faux courts sur le dessin
// (voir vf-outils.ts). Un rectangle de k rangées : combien de carreaux ?
// Pièges : k + n, une rangée de trop ou de moins. Correcteur : correcteurs/vf-tables.ts.
import type { TutorBankItemV4 } from "@/lib/tutor-v4/types";
import { type QVf, gabVf, hasard, pile, piege, rectangle, un, vf } from "./vf-outils";

function genTable(k: number | null): () => QVf {
  return () => {
    const a = k ?? hasard(2, 9), b = hasard(2, 9);
    const [r, c] = pile() ? [a, b] : [b, a];
    const n = a * b;
    const vrai = pile();
    const dit = vrai ? n : piege(n, [a + b, n + a, n - a, n + b, n - b], (x) => x > 0);
    return vf(un([`ce rectangle a ${dit} carreaux.`, `il y a ${dit} carreaux en tout.`, `${a} × ${b} = ${dit}.`]), vrai,
      `Méthode : ${r} rangées de ${c} carreaux.\n\nCalcul : ${r} × ${c} = ${n} carreaux.`, rectangle(r, c));
  };
}
const g = (id: string, micro: string, hint: string, gen: () => QVf) => gabVf("tables_multiplication", id, micro, 1, hint, gen);
export const vfTablesBank: TutorBankItemV4[] = [
  ...[2, 3, 4, 5, 6, 7, 8, 9].map((k) => g(`table_${k}`, `table_${k}`, `Compte les rangées, puis les carreaux d’une rangée : table de ${k}.`, genTable(k))),
  g("tables_melangees", "tables_melangees", "Rangées × carreaux par rangée.", genTable(null)),
];
