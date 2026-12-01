// AUDIT DE ROBUSTESSE DU COACH DE TERMINALE SPÉ (01/12/2026).
//   NODE_OPTIONS=--max-old-space-size=3072 npx --yes tsx@4 scripts/verifier-robustesse-coach-tle.ts [tirages=60] [--lire micro N] [--demarrage]
// Mesure ce qui est SERVI : choix rognés et dédoublonnés comme shuffleChoices ; réponse affichée comme l écran. Détail dans .tmp-audit-tle-spe.txt.
import { compareAnswer } from "@/lib/tutor/evaluation/comparators";
import { mathsTerminaleSpeQuestionBank as BANQUE } from "@/lib/tutor-v4/questionBank/terminale-spe/maths/index";
import { CORRECTEURS_TLE } from "@/lib/tutor-v4/questionBank/terminale-spe/maths/correcteurs";
import { loadKnowledgeV4 } from "@/lib/tutor-v4/loaders/loadKnowledgeV4";
import { startTutorSessionV4 } from "@/lib/tutor-v4/tutorEngineV4";
import { writeFileSync } from "fs";

const args = process.argv.slice(2);
const TIRAGES = Number(args.find((a) => /^\d+$/.test(a)) ?? 60);
const iLire = args.indexOf("--lire");
const DEMARRAGE = args.includes("--demarrage");

// Graines reproductibles : Math.random remplacé par mulberry32(graine).
const rnd0 = Math.random;
function semer(s: number) {
  let a = s >>> 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Relus un par un le 01/12/2026 : la réponse décimale est EXACTE (0,75 ; 1,25…),
   aucune précision à demander. */
const EXACTES = new Set<string>([
  "tle_suites_renfort__chaine4__suite_defi_4", "terminale_spe_derivation_renfort_derivation_composee_4_3", "terminale_spe_derivation_renfort_derivation_composee_5_2",
  "terminale_spe_derivation_renfort_derivation_defi_4_3", "terminale_spe_convexite_renfort_convexite_tangente_5_1", "terminale_spe_va_somme_tpl_4", "terminale_spe_va_somme_tpl_11",
  "terminale_spe_binom_ev_tpl_1", "terminale_spe_binom_ev_gen_2", "terminale_spe_binom_ev_gen_4", "terminale_spe_binom_ev_gen_5", "terminale_spe_conc_moy_tpl_variance",
  "terminale_spe_conc_moy_tpl_ecart_type", "terminale_spe_conc_moy_tpl_e2", "terminale_spe_conc_moy_tpl_e3", "terminale_spe_conc_bien_tpl_majorant", "terminale_spe_conc_bien_tpl_e2",
  "terminale_spe_conc_bien_tpl_e3", "terminale_spe_conc_bien_tpl_e4", "terminale_spe_conc_bien_tpl_e5", "terminale_spe_conc_conc_tpl_majorant", "terminale_spe_conc_conc_tpl_e4",
  "terminale_spe_conc_conc_tpl_e5", "terminale_spe_conc_fluc_tpl_majorant", "terminale_spe_conc_fluc_tpl_e2", "terminale_spe_conc_fluc_tpl_e4", "terminale_spe_conc_defi_tpl_e4",
  "terminale_spe_conc_defi_tpl_e5", "tle_expo_ratio_calcul_tpl_5", "tle_expo_ratio_calcul_tpl_7", "tle_approximation_affine_tpl_3",
]);
/* « 0x + 0y + 1z = 0 » : coefficients écrits exprès pour lire le vecteur normal.
   Les deux autres : faux positifs du détecteur (« \nobreak » retiré). */
const COEF_UN_VOULU = new Set<string>(["terminale_spe_esp_plan_fixed_6", "terminale_spe_ps_normal_fixed_9", "tle_cx_conjugue_quotient_tpl_10", "tle_approximation_affine_tpl_5"]);

type Gravite ="GRAVE" | "MOYEN" | "MINEUR";
type Defaut = { g: Gravite; code: string; item: string; micro: string; graine: number; detail: string; texte: string };
const defauts: Defaut[] = [];
const vus = new Set<string>();
function noter(g: Gravite, code: string, item: any, graine: number, detail: string, q: any) {
  const cle = `${code}|${item.id}`;
  if (vus.has(cle)) return; // un défaut par code et par item suffit
  vus.add(cle);
  defauts.push({ g, code, item: item.id, micro: item.microId, graine, detail, texte: `${q?.text ?? ""}\n      ✔ ${(q?.expected ?? []).join(" / ")}${q?.choices ? `   choix : ${q.choices.join(" | ")}` : ""}` });
}

const horsMaths = (s: string) => s.replace(/`[^`]*`/g, " ").replace(/\$[^$]*\$/g, " ");
const dansMaths = (s: string) => (s.match(/\$[^$]*\$/g) ?? []).join(" ");
const norm = (s: string) => s.replace(/\$/g, "").replace(/\\[,;!: ]|\s|\{,\}/g, (m) => (m === "{,}" ? "," : "")).replace(/\\dfrac|\\tfrac/g, "\\frac").replace(/\.(?=\d)/g, ",");

const MOTS_SANS_ACCENT = /(?<!\p{L})(derivee|derivees|definie|definition|egale?s?|resous|resoudre|reel|reels|reelle|ecris|ecrire|repere|etudie|evenements?|esperance|tres|apres|systeme|equations?|integrale|interieur|periode|methode|deduis|determine|determiner|ecart|reponse|resultat|precedent|frequence|probabilites?|independants?|geometrique|arithmetique|numero|premiere|derniere|negatif|negative|superieur|inferieure?|verifie|deja|cote|cotes|differentielle|elements?)(?!\p{L})/iu;

function reponseAffichee(expected: string[]): string {
  const vues = new Set<string>();
  const paveEnMath = (t: string) => (t.includes("$") || !/e\^\(/.test(t) ? t : `$${t.replace(/e\^\(([^()]*)\)/g, "e^{$1}").replace(/,/g, "{,}")}$`);
  return expected.filter((e) => { const c = String(e).replace(/\s*(°|degrés?)\s*$/, "").trim(); if (vues.has(c)) return false; vues.add(c); return true; }).map((e) => paveEnMath(String(e))).join(" ou ");
}
function verifier(item: any, q: any, graine: number) {
  const affiche = q.format === "qcm" ? String(q.expected?.[0] ?? "") : reponseAffichee(q.expected ?? []);
  const python = /python|algo/.test(item.microId);
  const champs = [q.text, q.hint, q.explanation, ...(q.choices ?? []), affiche].filter((x) => x != null).map(String);
  if (!q.text || !String(q.text).trim()) noter("GRAVE", "texte-vide", item, graine, "énoncé vide", q);
  if (!q.expected?.length || !String(q.expected[0]).trim()) { noter("GRAVE", "attendu-vide", item, graine, "réponse attendue vide", q); return; }
  for (const s of champs) {
    if (/\bundefined\b|\bNaN\b|(?<!\\)\bInfinity\b|\[object|\$\{|\bnull\b/.test(s)) noter("GRAVE", "valeur-cassee", item, graine, `« ${s.slice(0, 120)} »`, q);
  }
  if (q.canvas && /NaN|undefined|Infinity|null/.test(JSON.stringify(q.canvas))) noter("GRAVE", "canvas-casse", item, graine, JSON.stringify(q.canvas).slice(0, 160), q);
  // La bonne réponse doit passer son propre comparateur.
  let okAttendu = true;
  try { okAttendu = compareAnswer({ comparator: q.comparator, answer: String(q.expected[0]), expected: q.expected }); } catch (e) { okAttendu = false; }
  if (!okAttendu) noter("GRAVE", "attendu-refuse", item, graine, `« ${q.expected[0]} » refusée par ${q.comparator}`, q);
  if (q.format === "qcm") {
    const brut: string[] = (q.choices ?? []).map(String);
    const servis = [...new Set(brut.map((c) => c.trim()))];
    if (servis.length < 2) noter("GRAVE", "qcm-un-choix", item, graine, `${servis.length} proposition(s) servie(s)`, q);
    if (servis.length < brut.length) noter("MOYEN", "qcm-doublon-exact", item, graine, "deux propositions identiques au texte exact (le filet en retire une)", q);
    const justes = servis.filter((c) => { try { return compareAnswer({ comparator: q.comparator, answer: c, expected: q.expected }); } catch { return false; } });
    if (justes.length === 0) noter("GRAVE", "qcm-sans-bonne", item, graine, "aucune proposition n'est acceptée", q);
    if (justes.length > 1) noter("GRAVE", "qcm-deux-bonnes", item, graine, `${justes.length} propositions acceptées`, q);
    const vis = servis.map(norm);
    if (new Set(vis).size < vis.length) {
      const attN = norm(String(q.expected[0]));
      const g = vis.filter((v) => v === attN).length > 1 ? "GRAVE" : "MOYEN";
      noter(g, "qcm-doublon-visuel", item, graine, "deux propositions s'affichent pareil (écriture différente, même valeur à l'écran)", q);
    }
    if (q.comparator !== "mcq_exact") noter("MOYEN", "qcm-comparateur", item, graine, `QCM corrigé par ${q.comparator}, pas au texte exact`, q);
  } else {
    if (q.comparator === "number_equal" && !/^-?[\d\s]+([,.]\d+)?(\/\d+)?$/.test(String(q.expected[0]).replace(/\$/g, "").trim()))
      noter("GRAVE", "nombre-non-numerique", item, graine, `number_equal attend « ${q.expected[0]} »`, q);
    const att = String(q.expected[0]).replace(/\s/g, "");
    const t = String(q.text);
    // Une valeur approchée doit être annoncée (arrondi, précision).
    if (/^-?\d+[,.]\d{2,}$/.test(att) && /\ln|e\^|\sqrt|\pi|\exp|\cos|\sin|ln\(|\dfrac\{\d+\}\{(3|6|7|9|11|13)\}/.test(t) && !/arrondi|près|approch|décimale|centième|millième|dixième|10\^\{?-|exacte|décimal|virgule|forme/i.test(t + (q.hint ?? "")))
      if (!EXACTES.has(item.id)) noter("MOYEN", "precision-absente", item, graine, `réponse ${att} sans précision demandée`, q);
    if (q.format === "open") noter("MOYEN", "question-open", item, graine, `question ouverte (${q.comparator}) — à relire`, q);
    if (q.comparator === "contains_keyword") noter("MOYEN", "mots-cles", item, graine, "corrigée par mots-clés : précision à vérifier", q);
  }
  if (!q.explanation || !String(q.explanation).trim()) noter("MINEUR", "sans-explication", item, graine, "pas d'explication", q);
  for (const s of champs) {
    if (/Ã[©¨ª®´¹»§ ]|â€|�|Â /.test(s)) noter("GRAVE", "encodage", item, graine, `« ${s.slice(0, 100)} »`, q);
    const h = horsMaths(s), m = dansMaths(s);
    if ((s.replace(/\\\$/g, "").match(/\$/g) ?? []).length % 2) noter("MOYEN", "dollars-impairs", item, graine, `« ${s.slice(0, 120)} »`, q);
    if (/\^/.test(h)) noter("MOYEN", "chapeau-hors-formule", item, graine, `« ${s.slice(0, 120)} »`, q);
    if (/\\(frac|dfrac|infty|sqrt|ln|times|vec|overline|mathbb|leq|geq|int|lim)\b/.test(h)) noter("MOYEN", "latex-hors-formule", item, graine, `« ${s.slice(0, 120)} »`, q);
    if (/\^(-|\d{2,}|[a-zA-Z]{2,})/.test(m)) noter("MOYEN", "exposant-sans-accolades", item, graine, `« ${m.slice(0, 120)} »`, q);
    if (/(?<![\\a-zA-Z])(ln|exp|sin|cos|tan|lim)\s*[(\\{_ ]/.test(m)) noter("MOYEN", "fonction-sans-antislash", item, graine, `« ${m.slice(0, 120)} »`, q);
    if (!python && (/\d\.\d/.test(h) || /\d\.\d/.test(m.replace(/\\text\{[^}]*\}/g, "")))) noter("MOYEN", "point-decimal", item, graine, `« ${s.slice(0, 120)} »`, q);
    if (/(\d,\d)/.test(m) && !/\{,\}/.test(m) && /\d,\d/.test(m.replace(/\{,\}/g, ""))) noter("MINEUR", "virgule-sans-accolades", item, graine, `« ${m.slice(0, 120)} »`, q);
    if (MOTS_SANS_ACCENT.test(h)) noter("MINEUR", "accent-manquant", item, graine, `« ${h.match(MOTS_SANS_ACCENT)![0]} » dans « ${s.slice(0, 100)} »`, q);
    if (/\+\s*-(?!\s*\\infty)|-\s*-|\+\s*\+/.test(m) && !/[(\[]\s*[+-]/.test(m)) noter("MINEUR", "signes-accoles", item, graine, `« ${m.slice(0, 120)} »`, q);
    if (/(^|[^\d.,{])1\s?[a-z](?![a-z])/.test(m.replace(/\\[a-z]+/gi, "")) && /[+\-=(]\s*1[a-z]\b|^\$1[a-z]\b/.test(m) && !COEF_UN_VOULU.has(item.id)) noter("MINEUR", "coef-un", item, graine, `« ${m.slice(0, 120)} »`, q);
    if (!/```/.test(s) && s.split("\n").some((l) => / {2,}/.test(l.trim()))) noter("MINEUR", "double-espace", item, graine, `« ${s.slice(0, 120)} »`, q);
    if (/(?<![a-zA-Z\\])exp\s*\(/.test(h)) {/* exp(x) en toutes lettres : accepté */ }
  }
  const corriger = (CORRECTEURS_TLE as any)[item.id];
  if (corriger) {
    try {
      const p = corriger(q) as string[];
      if (p.length) noter("GRAVE", "correcteur", item, graine, p.join(" ; ").slice(0, 240), q);
    } catch (e) { noter("GRAVE", "correcteur-plante", item, graine, (e as Error).message, q); }
  }
}

async function main() {
  const k = await loadKnowledgeV4("terminale-spe", "maths");
  const parMicro = new Map<string, any[]>();
  for (const it of BANQUE as any[]) parMicro.set(it.microId, [...(parMicro.get(it.microId) ?? []), it]);
  const stats = new Map<string, { n: number; err: number; distinct: Set<string>; pos: number[]; qcm: number; stars: Set<number> }>();
  let total = 0;
  for (const micro of k.microSkills as any[]) {
    const items = parMicro.get(micro.id) ?? [];
    const st = { n: 0, err: 0, distinct: new Set<string>(), pos: [0, 0, 0, 0, 0, 0], qcm: 0, stars: new Set<number>() };
    stats.set(micro.id, st);
    if (!items.length) { noter("GRAVE", "micro-vide", { id: micro.id, microId: micro.id }, 0, "aucune question dans la banque", null); continue; }
    for (const it of items) {
      st.stars.add(it.difficulty);
      const n = it.kind === "template" ? TIRAGES : 1;
      for (let g = 1; g <= n; g++) {
        semer(g * 7919 + it.id.length);
        let q: any;
        try { q = it.kind === "template" ? it.generate({}) : it; }
        catch (e) { st.err++; noter("GRAVE", "erreur-js", it, g, (e as Error).message, null); continue; }
        finally { /* rien */ }
        st.n++; total++;
        st.distinct.add(q.text + "|" + q.expected?.[0]);
        if (q.format === "qcm" && q.choices) { st.qcm++; const i = q.choices.indexOf(q.expected?.[0]); st.pos[i < 0 ? 5 : Math.min(i, 4)]++; }
        try { verifier(it, q, g); } catch (e) { noter("GRAVE", "audit-plante", it, g, (e as Error).message, q); }
      }
    }
    Math.random = rnd0;
    if (st.n === 0) noter("GRAVE", "micro-plante", { id: micro.id, microId: micro.id }, 0, "aucune question ne se génère", null);
  }
  Math.random = rnd0;

  // Démarrage réel de chaque micro dans les deux modes (le geste de l'élève).
  const demarrage: string[] = [];
  if (DEMARRAGE) {
    for (const mode of ["simple", "complete"] as const) {
      for (const micro of k.microSkills as any[]) {
        try {
          const r = await startTutorSessionV4({ classe: "terminale-spe" as never, matiere: "maths" as never, notion: micro.notionId, microId: micro.id, displayMode: mode });
          const servi = r.pair?.optionA?.microId;
          if (!r.pair?.optionA?.text) noter("GRAVE", "demarrage-vide", { id: micro.id, microId: micro.id }, 0, `mode ${mode} : paire vide`, null);
          else if (servi !== micro.id) noter("GRAVE", "demarrage-detourne", { id: `${micro.id}@${mode}`, microId: micro.id }, 0, `mode ${mode} : sert ${servi}`, null);
        } catch (e) {
          noter("GRAVE", "demarrage-leve", { id: `${micro.id}@${mode}`, microId: micro.id }, 0, `mode ${mode} : ${(e as Error).message.split("\n")[0]}`, null);
        }
      }
      demarrage.push(`${mode} : ${k.microSkills.length} micros essayées`);
    }
  }

  if (iLire >= 0) {
    const m = args[iLire + 1], N = Number(args[iLire + 2] ?? 5);
    for (const it of (parMicro.get(m) ?? [])) {
      for (let g = 1; g <= (it.kind === "template" ? N : 1); g++) {
        semer(g * 7919 + it.id.length);
        const q = it.kind === "template" ? it.generate({}) : it;
        console.log(`· [${it.id} ★${it.difficulty} g${g}] ${q.text}\n    ✔ ${q.expected.join(" / ")}${q.choices ? `\n    ✗ ${q.choices.filter((c: string) => c !== q.expected[0]).join("  |  ")}` : ""}`);
      }
    }
    Math.random = rnd0;
  }

  const ordre: Gravite[] = ["GRAVE", "MOYEN", "MINEUR"];
  const lignes: string[] = [];
  for (const g of ordre) {
    const d = defauts.filter((x) => x.g === g);
    const parCode = new Map<string, Defaut[]>();
    for (const x of d) parCode.set(x.code, [...(parCode.get(x.code) ?? []), x]);
    lignes.push(`\n######## ${g} : ${d.length} item(s) en défaut`);
    for (const [c, l] of parCode) {
      lignes.push(`\n== ${c} (${l.length})`);
      for (const x of l) lignes.push(`  · ${x.item} [g${x.graine}] — ${x.detail}\n      ${x.texte.replace(/\n/g, " ").slice(0, 400)}`);
    }
  }
  writeFileSync(".tmp-audit-tle-spe.txt", lignes.join("\n"));
  // Position de la bonne réponse AVANT le mélange du moteur (le moteur remélange ensuite).
  const posTot = [0, 0, 0, 0, 0, 0];
  for (const s of stats.values()) s.pos.forEach((v, i) => (posTot[i] += v));
  const pauvres = [...stats].filter(([, s]) => s.distinct.size < 12).map(([m, s]) => `${m}(${s.distinct.size})`);
  console.log(`Tle spé : ${k.notions.length} notions, ${k.microSkills.length} micros, ${BANQUE.length} items, ${total} questions générées (${TIRAGES} tirages par gabarit).`);
  console.log(`Position de la bonne réponse avant mélange (A,B,C,D,E+,absente) : ${posTot.join(" / ")} — le moteur remélange au service.`);
  console.log(`Micros à moins de 12 énoncés distincts : ${pauvres.length ? pauvres.join(", ") : "aucune"}`);
  if (demarrage.length) console.log(`Démarrage : ${demarrage.join(" ; ")}`);
  for (const g of ordre) {
    const d = defauts.filter((x) => x.g === g);
    const c = new Map<string, number>();
    for (const x of d) c.set(x.code, (c.get(x.code) ?? 0) + 1);
    console.log(`${g} : ${d.length}  ${[...c].map(([a, b]) => `${a}=${b}`).join(", ")}`);
  }
  process.exit(defauts.some((x) => x.g === "GRAVE") ? 1 : 0);
}
main();
