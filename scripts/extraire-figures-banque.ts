/**
 * extraire-figures-banque.ts
 *
 * ⭐⭐ UN DESSIN SE VÉRIFIE EN LE RENDANT, PAS EN LISANT SON CODE.
 * `scripts/apercu-canvas.mjs` rend un tableau de `CanvasFigure` dans un HTML
 * autonome ; encore faut-il le lui donner. Ce script tire les figures d'une
 * banque et écrit ce JSON. Les deux commandes s'enchaînent :
 *
 *   npx tsx scripts/extraire-figures-banque.ts <banque.ts> figures.json [--tirages=2]
 *   node scripts/apercu-canvas.mjs figures.json apercu.html
 *
 * Écrit AUSSI, sur la sortie standard, un contrôle de CADRE : pour chaque
 * figure `fonctionGraphique`, il calcule la courbe sur tout l'intervalle et dit
 * ce qui sort du cadre. ⛔ Un SVG coupe ce qui dépasse SANS un mot — une courbe
 * tronquée se lit comme une courbe, et l'élève répond sur ce qu'il voit.
 * Un dépassement n'est pas forcément un défaut (une parabole qui s'échappe par
 * le haut reste lisible), mais il doit être VU et décidé, pas subi.
 *
 * ⚠️ `scripts/verifier-canvas.mjs premiere maths` ne peut pas servir ici : il
 * s'arrête sur « Cannot find package '@/lib' » dès qu'une banque de la classe
 * importe par l'alias `@/` — ce que fait `automatismes-probabilites.bank.ts`.
 * Ce script-ci passe par `tsx`, qui lit le `tsconfig`.
 *
 * Lecture seule. N'écrit que le JSON demandé, n'appelle aucun réseau.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

type Courbe = { type?: string; a?: number; b?: number; c?: number };
type Figure = {
  kind?: string;
  titre?: string;
  xmin?: number;
  xmax?: number;
  ymin?: number;
  ymax?: number;
  courbes?: Courbe[];
  points?: { x: number; y: number; label?: string }[];
  misesEnEvidence?: { horizontale?: { y: number } }[];
};
type Item = { id?: string; microId?: string; generate?: () => { canvas?: Figure } };

const CIBLE = process.argv[2];
const SORTIE = process.argv[3] ?? "figures.json";
const TIRAGES = (() => {
  const v = process.argv.find((a) => a.startsWith("--tirages="))?.split("=")[1];
  const n = v ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
})();

if (!CIBLE) {
  console.error(
    "Usage : npx tsx scripts/extraire-figures-banque.ts <banque.ts> [sortie.json] [--tirages=1]",
  );
  process.exit(1);
}

async function charger(cible: string): Promise<Item[]> {
  const abs = path.resolve(process.cwd(), cible);
  // ⛔ Sous Windows, `import("C:\\…")` échoue sur « Received protocol 'c:' » :
  // un chemin absolu doit passer par une URL `file://`.
  const mod = (await import(pathToFileURL(abs).href)) as Record<string, unknown>;
  for (const valeur of Object.values(mod)) {
    if (
      Array.isArray(valeur) &&
      valeur.length > 0 &&
      typeof (valeur[0] as Item)?.generate === "function"
    ) {
      return valeur as Item[];
    }
  }
  throw new Error(`Aucun export de ${cible} n'est un tableau d'items avec un \`generate\`.`);
}

/** Ce que la courbe vaut en $x$, selon son type. */
function valeur(c: Courbe, x: number): number | null {
  const a = c.a ?? 0;
  const b = c.b ?? 0;
  const k = c.c ?? 0;
  if (c.type === "affine" || c.type === "lineaire") return a * x + b;
  if (c.type === "quadratique") return a * x * x + b * x + k;
  return null;
}

/** Ce qui sort du cadre, mesuré sur 200 points de l'intervalle. */
function horsCadre(f: Figure): string[] {
  if (f.kind !== "fonctionGraphique") return [];
  const { xmin = 0, xmax = 0, ymin = 0, ymax = 0 } = f;
  const soucis: string[] = [];
  for (const c of f.courbes ?? []) {
    let bas = Infinity;
    let haut = -Infinity;
    for (let i = 0; i <= 200; i++) {
      const y = valeur(c, xmin + ((xmax - xmin) * i) / 200);
      if (y === null) continue;
      bas = Math.min(bas, y);
      haut = Math.max(haut, y);
    }
    if (haut > ymax) soucis.push(`la courbe monte à ${haut.toFixed(1)} pour un cadre à ${ymax}`);
    if (bas < ymin) soucis.push(`la courbe descend à ${bas.toFixed(1)} pour un cadre à ${ymin}`);
  }
  for (const p of f.points ?? []) {
    if (p.x < xmin || p.x > xmax || p.y < ymin || p.y > ymax) {
      soucis.push(`le point ${p.label ?? ""}(${p.x} ; ${p.y}) est hors du cadre`);
    }
  }
  for (const m of f.misesEnEvidence ?? []) {
    const y = m.horizontale?.y;
    if (y !== undefined && (y < ymin || y > ymax)) {
      soucis.push(`l'horizontale y = ${y} est hors du cadre`);
    }
  }
  return soucis;
}

// ⛔ Pas de `await` au premier niveau : `tsx` compile ce dossier en CJS et
// s'arrête sur « Top-level await is currently not supported with the "cjs"
// output format ». Tout passe donc par un `main()`.
async function main() {
  const items = await charger(CIBLE);
  const figures: { titre: string; largeurCarte: number; figure: Figure }[] = [];
  let sansFigure = 0;
  let alertes = 0;

  for (const item of items) {
    let eu = false;
    for (let t = 0; t < TIRAGES; t++) {
      const fig = item.generate?.()?.canvas;
      if (!fig) continue;
      eu = true;
      const titre = `${item.microId ?? "?"} · ${item.id ?? "?"}${TIRAGES > 1 ? ` (tirage ${t + 1})` : ""}`;
      figures.push({ titre, largeurCarte: 400, figure: fig });
      for (const s of horsCadre(fig)) {
        alertes++;
        console.log(`⚠️  ${titre}\n     ${s}`);
      }
    }
    if (!eu) sansFigure++;
  }

  fs.writeFileSync(path.resolve(process.cwd(), SORTIE), JSON.stringify(figures, null, 2), "utf8");

  console.log(
    `\n${figures.length} figure(s) écrite(s) dans ${SORTIE}` +
      (sansFigure ? ` · ${sansFigure} item(s) sans figure` : "") +
      `\n${alertes === 0 ? "✅ aucun dépassement de cadre mesuré" : `⚠️ ${alertes} dépassement(s) — à VOIR au rendu, puis à décider`}`,
  );
  console.log(`\nPour les regarder :\n  node scripts/apercu-canvas.mjs ${SORTIE} apercu.html`);
}

void main();
