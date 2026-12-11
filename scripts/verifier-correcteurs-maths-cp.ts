// LES VRAI OU FAUX DU CP SUR 500 TIRAGES (11/12/2026), comme
// scripts/verifier-correcteurs-maths-6e.ts : pour chaque gabarit « _vf_ » du CP,
// règles communes (réponse acceptée par son comparateur, une seule proposition
// juste, pas de NaN / undefined) puis le correcteur PROPRE au gabarit, qui relit
// la phrase et le dessin. Un gabarit « _vf_ » sans correcteur est en défaut.
//
// Usage : npx --yes tsx@4 scripts/verifier-correcteurs-maths-cp.ts [notionId|microId|préfixe d'id …]

import { mathsCpQuestionBank } from "@/lib/tutor-v4/questionBank/cp/maths/index";
import { CORRECTEURS_CP } from "@/lib/tutor-v4/questionBank/cp/maths/correcteurs";
import { compareAnswer } from "@/lib/tutor/evaluation/comparators";
import type { TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";

const TIRAGES = 500;
const filtres = process.argv.slice(2);
const gabarits = (mathsCpQuestionBank as any[]).filter(
  (i) =>
    i.kind === "template" &&
    /_vf_/.test(i.id) &&
    (!filtres.length || filtres.some((f) => i.notionId === f || i.microId === f || i.id.startsWith(f))),
);

function reglesCommunes(q: TutorGeneratedQuestionV4): string[] {
  const p: string[] = [];
  if (!q.text?.trim()) p.push("texte vide");
  if (!q.expected?.length || !String(q.expected[0]).trim()) p.push("réponse attendue vide");
  else if (!compareAnswer({ comparator: q.comparator, answer: String(q.expected[0]), expected: q.expected }))
    p.push(`la réponse attendue « ${q.expected[0]} » est refusée par son comparateur`);
  const c = q.choices ?? [];
  const justes = c.filter((x) => compareAnswer({ comparator: q.comparator, answer: x, expected: q.expected }));
  if (justes.length !== 1) p.push(`${justes.length} propositions acceptées`);
  for (const s of [q.text, ...c, ...(q.expected ?? []), q.explanation ?? ""].map(String))
    if (/undefined|NaN|Infinity|\[object|\$\{/.test(s)) p.push(`écriture suspecte : « ${s} »`);
  return p;
}

let fautes = 0;
for (const g of gabarits) {
  const corriger = CORRECTEURS_CP[g.id];
  const distinctes = new Set<string>();
  let vrais = 0;
  let probleme: string | null = corriger ? null : "aucun correcteur pour ce gabarit";
  for (let k = 0; k < TIRAGES && !probleme; k++) {
    let q: TutorGeneratedQuestionV4;
    try {
      q = g.generate();
    } catch (e) {
      probleme = `le gabarit plante : ${(e as Error).message}`;
      break;
    }
    const p = [...reglesCommunes(q), ...corriger!(q)];
    // La réponse INVERSÉE doit toujours être refusée : sinon le correcteur accepte tout.
    const inverse = { ...q, expected: [q.expected[0] === "vrai" ? "faux" : "vrai"] };
    if (!p.length && !corriger!(inverse).length) p.push("la réponse inversée est acceptée par le correcteur");
    if (p.length) probleme = `${p.join(" ; ")}\n     ${q.text}\n     ✔ ${q.expected.join(" / ")}`;
    if (q.expected[0] === "vrai") vrais++;
    distinctes.add(`${q.text}||${JSON.stringify(q.canvas)}`);
  }
  if (!probleme && (vrais < TIRAGES * 0.35 || vrais > TIRAGES * 0.65)) probleme = `« vrai » ${vrais} fois sur ${TIRAGES} : déséquilibré`;
  if (probleme) fautes++;
  console.log(`${probleme ? "❌" : "✅"} ${g.microId.padEnd(30)} ★${g.difficulty} ${g.id.padEnd(46)} ${String(distinctes.size).padStart(4)} distinctes${probleme ? `\n   → ${probleme}` : ""}`);
}
console.log(`\n${fautes ? `❌ ${fautes} gabarit(s) en défaut` : `✅ ${gabarits.length} gabarit(s) justes`} (correcteur sur ${TIRAGES} tirages).`);
process.exit(fautes ? 1 : 0);
