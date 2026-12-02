// ─── Une seule question par sous-question a), b), c)… ─────────────────────────
//
// Frédéric, 02/12/2026 : « les fiches sont superbes sauf un défaut : parfois il
// pose deux questions pour la question a) ou b). a) b) c) d) doivent comporter
// une seule question ». L'élève moyen répond à la première demande et oublie la
// seconde ; le champ réponse et la diapo du mode classe n'en attendent qu'une.
//
// On COMPTE les demandes d'une sous-question :
//   - une phrase finie par « ? » (sauf un simple choix : « A ou B ? », « Oui ou non ? ») ;
//   - une phrase à l'impératif qui demande un TRAVAIL (calcule, justifie, donne…) ;
//   - un second travail dans la même phrase (« calcule A, puis B », « développe et réduis »).
// Les consignes de FORME ne comptent pas : « Écris en euros », « Réponds par oui ou non »,
// « Arrondis au dixième »… Deux demandes ou plus → signalé.
//
//   node scripts/verifier-une-question-par-lettre.mjs lib/fiches-exercices [motif-de-fichier]
//
// Sortie : fichier:ligne [détail] texte ; « total N » sur stderr. Code 1 si N > 0.

import fs from "fs";
import path from "path";

const dir = process.argv[2] ?? "lib/fiches-exercices";
const filtre = process.argv[3] ? new RegExp(process.argv[3]) : /./;

const TRAVAUX = [
  "calcule", "vérifie", "justifie", "explique", "simplifie", "compare", "déduis", "précise",
  "trace", "construis", "place", "dessine", "colorie", "mesure", "résous", "développe",
  "factorise", "réduis", "exprime", "détermine", "montre", "démontre", "conclus", "interprète",
  "corrige", "propose", "donne", "dis", "cite", "nomme", "indique", "range", "complète",
  "code", "décompose", "convertis", "encadre", "estime", "trouve", "pose", "relie", "étudie",
  "dresse", "lis", "écris-le", "écris-la", "écris-les", "écris-en", "recopie",
  // Le lycée écrit ses consignes à l'INFINITIF (« Calculer … puis … »).
  "calculer", "vérifier", "justifier", "expliquer", "simplifier", "comparer", "déduire",
  "en déduire", "préciser", "tracer", "construire", "placer", "dessiner", "résoudre",
  "développer", "factoriser", "réduire", "exprimer", "déterminer", "montrer", "démontrer",
  "conclure", "interpréter", "donner", "citer", "nommer", "indiquer", "compléter",
  "décomposer", "étudier", "dresser", "lire", "écrire", "faire", "recalculer", "conjecturer",
  "interpréter", "encadrer", "estimer", "établir", "dériver", "représenter",
];
// Une consigne de forme : comment écrire la réponse, pas une demande de plus.
const FORME = /^(?:réponds|écris (?:en |ta |ton |le résultat|la réponse|seulement|oui|non|«|sa |son |a |b |vrai|faux|avant|après|le numéro|la lettre|le prénom|les jours|le mot)|écris-les (?:du|dans|séparés)|écris-le avec|écris-l[ae] en|écris-les en|donne (?:la réponse|une fraction|un décimal|le résultat|ta réponse)|donne (?:son|sa|le) (?:numéro|lettre|nom)|arrondis|arrondir|donner (?:le résultat|la réponse|une valeur approchée|la valeur exacte)|écrire (?:le résultat|la réponse)|on donnera|coche|choisis|entoure la bonne|oui ou non|vrai ou faux|un seul mot|en euros|en cm)/i;
const CHOIX = /^(?:[A-D](?: ou [A-D])+|oui ou non|vrai ou faux|plus ou moins|avant ou après|pair ou impair)\s*\?$/i;
const reTravail = new RegExp(`^(?:${TRAVAUX.join("|")})\\b`, "iu");
// Un second travail : « …, puis … » (« Écris-la en fraction, puis en décimal »), ou « … et justifie ».
// (« Compare A et B », « 8, 10 et 12 séances » : un seul travail, pas signalé.)
const reSecond = new RegExp(`(?:\\bpuis\\b|,?\\s+et\\s+(?:${TRAVAUX.join("|")})\\b)`, "iu");

const out = [];
for (const f of fs.readdirSync(dir).filter((f) => /^maths-.*\.tsx?$/.test(f) && filtre.test(f))) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  const re = /enonce:\s*("(?:[^"\\]|\\.)*"|`(?:[^`\\]|\\.)*`)/g;
  let m;
  while ((m = re.exec(src))) {
    const ligne = src.slice(0, m.index).split("\n").length;
    for (const s of m[1].slice(1, -1).split(/\\n|\n/)) {
      const t = s.trim();
      if (!/^[a-l]\)/.test(t)) continue;
      const sans = t
        .slice(2)
        .replace(/\$[^$]*\$/g, "§")
        .replace(/«[^»]*»/g, "«»")
        .replace(/\s[A-D]\)\s.*$/, " ");
      const phrases = sans.split(/(?<=[.?!])\s+/).map((p) => p.trim()).filter(Boolean);
      let n = 0;
      const det = [];
      for (const p of phrases) {
        const dernier = p.replace(/^.*[:;]\s*/, "");
        if (p.endsWith("?")) {
          if (!CHOIX.test(dernier)) { n++; det.push("?"); }
          continue;
        }
        const travail = reTravail.test(p), forme = FORME.test(p);
        if (travail && !forme) { n++; det.push("travail"); }
        if ((travail || forme) && reSecond.test(p)) { n++; det.push("+second"); }
      }
      if (n >= 2) out.push(`${f}:${ligne}\t[${det.join(",")}]\t${t}`);
    }
  }
}
console.log(out.join("\n"));
console.error("total", out.length);
process.exitCode = out.length ? 1 : 0;
