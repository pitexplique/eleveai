/**
 * relire-seconds-items.ts
 *
 * ⭐⭐ L'ÉTAPE QUE NUL AUTRE SCRIPT NE REMPLACE : LIRE LES ÉNONCÉS.
 *
 * Les cinq vérificateurs de banque disent qu'un item est bien rangé, qu'il
 * tire sans planter, qu'il n'a pas deux fois la même proposition et que son
 * LaTeX se rend. Aucun ne dit si l'énoncé est JUSTE, ni s'il veut dire quelque
 * chose. Sur les deux lots du 28 et 29/11/2026, les deux seuls vrais défauts
 * sont sortis de cette lecture, pas des scripts :
 *   · un leurre `(x-2)(1)`, qu'on écarte d'un coup d'œil — donc qui ne mesure
 *     rien ;
 *   · « un ballon de 20 kg », parce que la masse était tirée indépendamment du
 *     mobile. Juste au calcul, faux au monde.
 *
 * ⛔ CE SCRIPT A EXISTÉ DEUX FOIS EN `.tmp-` AVANT D'ÊTRE ÉCRIT ICI. Un outil
 * hors du dépôt meurt avec la session qui l'a écrit, et la session suivante
 * repart de zéro — ou saute l'étape. Il est donc dans `scripts/`.
 *
 * Deux usages, et le second est obligatoire avant de committer un lot :
 *
 *   npx tsx scripts/relire-seconds-items.ts <fichier> [--exemples=3]
 *       → tire des exemples de CHAQUE item et les affiche pour relecture
 *
 *   npx tsx scripts/relire-seconds-items.ts <fichier> --controle [--tirages=400]
 *       → des centaines de tirages par item, et signale ce que les
 *         vérificateurs de banque ne voient pas (voir plus bas)
 *
 * `<fichier>` est un chemin de banque de renfort, par exemple
 *   lib/tutor-v4/questionBank/premiere/maths/automatismes-algebre-renfort.ts
 * Le script prend le PREMIER export qui est un tableau d'items.
 *
 * Ce que `--controle` attrape, et qu'aucun autre instrument ne voit :
 *   1. un QCM passé silencieusement à 3 choix — `makeChoices` dédoublonne, et
 *      si un leurre calculé tombe sur un autre il DISPARAÎT sans un mot ;
 *   2. `NaN`, `undefined`, `Infinity` dans un énoncé, un choix ou une
 *      explication ;
 *   3. une bonne réponse absente de ses propres choix ;
 *   4. un facteur dégénéré : `(x - 0)`, `(…)(1)`, `× 1`, `+ 0` ;
 *   5. une réponse attendue vide.
 *
 * Lecture seule. N'écrit rien, n'appelle aucun réseau.
 */

import path from "node:path";
import { pathToFileURL } from "node:url";

type Genere = {
  text?: unknown;
  choices?: unknown;
  expected?: unknown;
  explanation?: unknown;
  format?: unknown;
};
type Item = {
  id?: string;
  microId?: string;
  notionId?: string;
  generate?: () => Genere;
};

const CIBLE = process.argv[2];
const CONTROLE = process.argv.includes("--controle");
const nombre = (nom: string, defaut: number) => {
  const v = process.argv.find((a) => a.startsWith(`--${nom}=`))?.split("=")[1];
  const n = v ? Number(v) : NaN;
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : defaut;
};
const EXEMPLES = nombre("exemples", 3);
const TIRAGES = nombre("tirages", 400);

if (!CIBLE) {
  console.error(
    "Usage : npx tsx scripts/relire-seconds-items.ts <fichier de banque> [--exemples=3] [--controle] [--tirages=400]",
  );
  process.exit(1);
}

/** Met un texte sur une ligne, pour le lire sans se perdre. */
const nu = (s: unknown) => String(s ?? "").replace(/\s+/g, " ").trim();

async function charger(cible: string): Promise<Item[]> {
  const abs = path.resolve(process.cwd(), cible);
  /* ⛔ Sous Windows, `import("C:\\…")` échoue : « Only URLs with a scheme in:
     file, data, and node are supported … Received protocol 'c:' ». Un chemin
     absolu doit passer par une URL `file://`. */
  const mod = (await import(pathToFileURL(abs).href)) as Record<string, unknown>;

  for (const [nom, valeur] of Object.entries(mod)) {
    if (
      Array.isArray(valeur) &&
      valeur.length > 0 &&
      typeof (valeur[0] as Item)?.generate === "function"
    ) {
      console.log(`Banque lue : ${nom} — ${valeur.length} item(s)\n`);
      return valeur as Item[];
    }
  }
  throw new Error(
    `Aucun export de ${cible} n'est un tableau d'items avec un \`generate\`.`,
  );
}

function lire(items: Item[]) {
  for (const it of items) {
    console.log(`\n═══ ${it.microId ?? "?"}   (${it.id ?? "?"})`);
    for (let i = 0; i < EXEMPLES; i++) {
      const q = it.generate?.();
      if (!q) continue;
      console.log(`  Q : ${nu(q.text)}`);
      if (Array.isArray(q.choices)) {
        console.log(`      choix : ${q.choices.map(nu).join("  |  ")}`);
      }
      const att = Array.isArray(q.expected) ? q.expected.map(nu) : [nu(q.expected)];
      console.log(`      → ${att.join(" / ")}`);
    }
  }
  console.log(
    `\n⭐ Rien n'est vérifié ici : c'est À TOI de lire. Chaque énoncé dit-il ` +
      `quelque chose de vrai, et de vraisemblable ? Chaque leurre est-il une ` +
      `erreur qu'un élève COMMET vraiment ?`,
  );
}

function controler(items: Item[]) {
  let enDefaut = 0;
  let tires = 0;

  for (const it of items) {
    const soucis = new Set<string>();

    for (let i = 0; i < TIRAGES; i++) {
      tires += 1;
      const q = it.generate?.();
      if (!q) {
        soucis.add("generate() ne rend rien");
        break;
      }

      const att = (Array.isArray(q.expected) ? q.expected : [q.expected]).map((v) =>
        String(v ?? ""),
      );
      const choix = Array.isArray(q.choices) ? (q.choices as unknown[]).map(String) : null;
      const tout = [nu(q.text), ...att, ...(choix ?? []), nu(q.explanation)].join(" ");

      if (/NaN|undefined|Infinity/.test(tout)) soucis.add("NaN / undefined / Infinity dans un texte");
      if (!att.length || att.some((a) => !a.trim())) soucis.add("réponse attendue vide");

      /* Facteurs dégénérés : justes au calcul, absurdes à l'œil. */
      if (/\(x\s*[-+]\s*0\)/.test(tout)) soucis.add("facteur « (x - 0) »");
      if (/\)\(1\)|\(1\)\$/.test(tout)) soucis.add("facteur « (1) » — leurre qu'on écarte d'un coup d'œil");
      if (/\\times\s*1\b(?!\d)/.test(tout)) soucis.add("« × 1 » inutile");

      if (choix) {
        if (choix.length !== 4) soucis.add(`${choix.length} choix au lieu de 4`);
        if (new Set(choix).size !== choix.length)
          soucis.add("DEUX CHOIX IDENTIQUES — makeChoices a dédoublonné en silence");
        if (!choix.includes(att[0])) soucis.add("la bonne réponse n'est pas dans ses propres choix");
        if (choix.some((c) => !c.trim())) soucis.add("un choix vide");
      }
    }

    if (soucis.size) {
      enDefaut += 1;
      console.log(`⛔ ${it.microId ?? it.id} : ${[...soucis].join(" ; ")}`);
    } else {
      console.log(`✅ ${it.microId ?? it.id}`);
    }
  }

  console.log(`\n${tires} tirages · ${enDefaut} item(s) en défaut`);
  if (enDefaut) process.exitCode = 1;
  else
    console.log(
      "⚠️ La FORME est saine. Ça ne dit rien de la justesse des maths : " +
        "relancer sans --controle, et LIRE.",
    );
}

async function main() {
  const items = await charger(CIBLE);
  if (CONTROLE) controler(items);
  else lire(items);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
