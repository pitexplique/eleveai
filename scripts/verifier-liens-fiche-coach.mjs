// Vérifie que chaque fiche d'exercices de maths mène à une notion que le coach
// connaît (sinon le coach replie en silence sur une autre notion).
// Lancer : node scripts/verifier-liens-fiche-coach.mjs
import { readFileSync } from "node:fs";

const gen = readFileSync("lib/matrice/notions.generated.ts", "utf8");
const debut = gen.indexOf("= {", gen.indexOf("NOTIONS_COACH")) + 2;
const corps = gen.slice(debut).trim();
const notions = JSON.parse(corps.slice(0, corps.lastIndexOf("}") + 1));

const registre = readFileSync("lib/fiches-exercices/registre.ts", "utf8");
const cles = [...registre.matchAll(/^\s*"(maths\/[^"]+)":/gm)].map((m) => m[1]);

const lien = readFileSync("lib/fiches-exercices/lienCoach.ts", "utf8");
const exceptions = new Map(
  [...lien.matchAll(/^\s*"([a-z0-9-]+\/[a-z0-9-]+)":\s*(null|"[a-z0-9_]+")/gm)].map((m) => [
    m[1],
    m[2] === "null" ? null : m[2].slice(1, -1),
  ]),
);
const classesLien = new Set(
  [...lien.slice(lien.indexOf("CLASSES_COACH_MATHS"), lien.indexOf("]);")).matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]),
);

let fautes = 0;
for (const cle of cles) {
  const [, classe, slug] = cle.split("/");
  const liste = notions.maths?.[classe] ?? [];
  const court = `${classe}/${slug}`;
  if (!classesLien.has(classe)) {
    if (liste.length) { console.log(`CLASSE absente de CLASSES_COACH_MATHS : ${classe}`); fautes++; }
    continue;
  }
  const id = exceptions.has(court) ? exceptions.get(court) : slug.replace(/-/g, "_");
  if (id === null) continue;
  if (!liste.some((n) => n.id === id)) {
    console.log(`NOTION inconnue du coach : ${cle} → ${id} (à ranger dans EXCEPTIONS)`);
    fautes++;
  }
}
for (const [court, id] of exceptions) {
  const [classe, slug] = court.split("/");
  if (id === null && (notions.maths?.[classe] ?? []).some((n) => n.id === slug.replace(/-/g, "_"))) {
    console.log(`EXCEPTION devenue inutile : ${court} (le coach a maintenant cette notion)`);
    fautes++;
  }
}
console.log(`${cles.length} fiches de maths, ${fautes} faute(s).`);
process.exit(fautes ? 1 : 0);
