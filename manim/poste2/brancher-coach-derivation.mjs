// manim/poste2/brancher-coach-derivation.mjs
//
//   node manim/poste2/brancher-coach-derivation.mjs            → essai à blanc (n'écrit RIEN)
//   node manim/poste2/brancher-coach-derivation.mjs --ecrire   → écrit en PRODUCTION
//
// Branche les 16 vidéos de `derivation_fonction` au coach : DEUX lignes
// `notion_ressources` par micro-compétence — son cours (paysage) et son accroche
// (short). Après ce script, chacun des 8 micros doit avoir EXACTEMENT DEUX lignes.
//
// ⭐ COPIE DE `brancher-coach-trigo.mjs`, et la convention terminale est de RECOPIER :
// cet outil-la a servi la serie sinus, QUI EST EN PRODUCTION. Le modifier pour une autre
// serie, c'est changer sans un mot ce qui a branche huit videos vivantes.
//
// ⭐ Le 01/12, la regle « on ecrit apres le 200 » a servi dans l'AUTRE sens : l'ordre
// d'ecrire est arrive quand les douze URL etaient encore en 404, et c'est la mesure, pas
// la consigne, qui a dit qu'elles etaient passees en 200 entre-temps.
//
// ⚠️ L'AVERTISSEMENT D'ORIGINE, garde pour memoire : pour la serie
// continuité, les 5 shorts étaient DÉJÀ dans la table et le script n'écrivait que les
// 5 paysages. Ici **aucune des 8 n'y est** : le script écrit les deux moitiés, et sa
// garde de format doit donc vérifier les deux sens (`short: false` pour un cours,
// `short: true` pour une accroche) au lieu d'un seul.
//
// ⛔⛔ POURQUOI UN SCRIPT ET PAS SEIZE INSERT À LA MAIN. Le 24/11, douze lignes de coach
// ont été écrites avant le déploiement : douze boutons morts, et rien ne l'a signalé.
// La règle « on écrit après le 200 » existait déjà ce jour-là. Un contrôle qui vit dans
// une consigne s'oublie ; un contrôle qui vit dans le script tient.
//
// ── LES TROIS GARDES ────────────────────────────────────────────────────────────────
// 1. ⭐⭐ LES SEIZE URL SONT APPELÉES ICI, et une seule réponse non-200 arrête TOUT.
//    Pas « j'ai vérifié tout à l'heure », pas « le chef l'a mesuré » : au moment
//    d'écrire, dans le même processus. ⚠️ Tant que la branche n'est pas déployée, ce
//    script DOIT refuser de s'exécuter — et c'est la preuve qu'il fonctionne.
// 2. ⭐⭐ ANTI-DOUBLON PAR IDENTIFIANT DE REGISTRE, jamais par chaîne d'URL.
//    `/video/x` et `/video/x?format=short` sont deux ÉCRITURES de la même vidéo : une
//    comparaison de chaînes les croit différentes et crée un doublon. On compare le
//    segment après `/video/`, requête enlevée.
//    ⚠️ Et `terminale-…-equation-cos` et `terminale-…-equation-cos-short` sont, eux,
//    deux vidéos DIFFÉRENTES : le `-short` fait partie de l'identifiant de registre,
//    il n'est pas un marqueur de format. ⛔⛔ Le format d'une vidéo n'est JAMAIS dans
//    son URL : la vérité est le champ `short` de `videos-r2.json`, et c'est lui que la
//    garde relit — 42 micros ont déjà servi un short à la place du cours pour avoir
//    cru l'URL.
// 3. ⭐ Le micro doit être CONNU du coach (`lib/tutor-v4/knowledge/maths/<classe>/`) :
//    un identifiant mal tapé donnerait une ligne que personne n'atteint jamais.
//
// ⭐ Et le compte final est RECOMPTÉ sur la table, pas déduit du nombre d'insertions :
// un delta se calcule, un état se mesure.

import { createClient } from "@supabase/supabase-js";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ECRIRE = process.argv.includes("--ecrire");

for (const l of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,
                        process.env.SUPABASE_SERVICE_ROLE_KEY);

const CLASSE = "terminale-spe";
const NOTION = "derivation_fonction";
const BASE = "https://www.eleveai.fr/video/";

// micro_id → [identifiant du COURS, identifiant de l'ACCROCHE]. Les titres viennent du
// registre lui-même : on ne les retape pas, sinon la vignette et le coach finiraient
// par dire deux choses.
const EP = [
  ["derivation_formules", "terminale-der-formules"],
  ["derivation_somme_produit_quotient", "terminale-der-somme-produit-quotient"],
  ["composee_ecrire", "terminale-der-composee-ecrire"],
  ["derivation_composee", "terminale-der-composee"],
  ["derivation_variation", "terminale-der-variation"],
  ["derivation_tangente", "terminale-der-tangente"],
  ["derivation_optimisation", "terminale-der-optimisation"],
  ["derivation_defi", "terminale-der-defi"],
];
// (micro, id, attendu_short) — les seize, cours puis accroche
const TOUT = EP.flatMap(([m, id]) => [[m, id, false], [m, `${id}-short`, true]]);

const registre = JSON.parse(readFileSync("lib/videos/videos-r2.json", "utf8"));

// ── garde 3 : le coach connaît-il ces micros ? ───────────────────────────────────────
const dossier = join("lib/tutor-v4/knowledge/maths", CLASSE);
const savoir = readdirSync(dossier)
  .filter((f) => /\.(ts|json)$/.test(f))
  .map((f) => readFileSync(join(dossier, f), "utf8"))
  .join("\n");
const connait = (id) => new RegExp(`["'\`]${id}["'\`]`).test(savoir);

// ── garde 2 : l'identifiant de registre que porte une URL ────────────────────────────
const idDeLUrl = (u) => {
  try { return new URL(u).pathname.replace(/^\/video\//, ""); }
  catch { return (u || "").split("?")[0].split("/video/").pop(); }
};

let stop = false;
const dire = (s) => console.log(s);

// ── garde 1 : les huit URL, appelées MAINTENANT ──────────────────────────────────────
dire("— Garde 1 : les seize URL de production, appelees maintenant —");
for (const [micro, id, estCourt] of TOUT) {
  const u = BASE + id;
  let code = 0;
  try {
    const r = await fetch(u, { method: "GET", redirect: "follow" });
    code = r.status;
  } catch (e) { code = 0; dire(`  ⛔ ${id} : ${e.message}`); }
  dire(`  ${code === 200 ? "200 OK " : "⛔ " + code} ${u}`);
  if (code !== 200) stop = true;
  if (!registre[id]) { dire(`  ⛔ ${id} absent de videos-r2.json`); stop = true; }
  else if (registre[id].short !== estCourt) {
    dire(`  ⛔ ${id} : short vaut ${registre[id].short}, attendu ${estCourt}`); stop = true;
  }
  if (!connait(micro)) { dire(`  ⛔ micro inconnu du coach : ${micro}`); stop = true; }
}
if (stop) { console.error("\n⛔ ARRÊT : une condition n'est pas remplie. Rien n'est écrit."); process.exit(1); }

// ── l'état actuel ────────────────────────────────────────────────────────────────────
const { data: dejaLa, error: e1 } = await db.from("notion_ressources")
  .select("id, micro_id, url, titre").eq("classe", CLASSE).eq("matiere", "maths")
  .eq("type", "video").eq("notion_id", NOTION);
if (e1) { console.error("ERREUR lecture :", e1.message); process.exit(1); }

const { count: avant } = await db.from("notion_ressources")
  .select("*", { count: "exact", head: true });
dire(`\n— État actuel — ${dejaLa.length} ligne(s) sur ${NOTION}, ${avant} dans la table —`);

// ── garde 2 appliquée ────────────────────────────────────────────────────────────────
const presents = new Set(dejaLa.map((r) => idDeLUrl(r.url)));
const nouvelles = [];
for (const [micro, id] of TOUT) {
  if (presents.has(id)) { dire(`  = ${micro} : ${id} déjà branché, ignoré`); continue; }
  nouvelles.push({
    matiere: "maths", type: "video", classe: CLASSE,
    notion_id: NOTION, micro_id: micro,
    url: BASE + id, titre: registre[id].titre,
  });
}

dire(`\n— ${nouvelles.length} ligne(s) à écrire —`);
for (const l of nouvelles) dire(`  + ${l.micro_id.padEnd(24)} ${l.url}`);

if (!ECRIRE) {
  dire(`\nEssai à blanc : RIEN n'a été écrit.`);
  dire(`Attendu après écriture : ${avant} → ${avant + nouvelles.length} dans la table.`);
  dire(`Pour écrire : node manim/poste2/brancher-coach-derivation.mjs --ecrire`);
  process.exit(0);
}

if (nouvelles.length === 0) { dire("\nRien à écrire."); process.exit(0); }
const { error: e2 } = await db.from("notion_ressources").insert(nouvelles).select("id");
if (e2) { console.error("ERREUR écriture :", e2.message); process.exit(1); }

// ── le contrôle final : on RECOMPTE l'état, on ne déduit pas le delta ────────────────
const { count: apres } = await db.from("notion_ressources")
  .select("*", { count: "exact", head: true });
const { data: fin } = await db.from("notion_ressources")
  .select("micro_id, url").eq("classe", CLASSE).eq("matiere", "maths")
  .eq("type", "video").eq("notion_id", NOTION);

dire(`\n— Recompté sur l'état final —`);
dire(`  table : ${avant} → ${apres}  (attendu ${avant + nouvelles.length})`);
const parMicro = {};
for (const r of fin) (parMicro[r.micro_id || "(notion)"] ??= []).push(r.url);
let ennui = apres !== avant + nouvelles.length;
for (const [micro, urls] of Object.entries(parMicro)) {
  const n = urls.length;
  const bon = micro === "(notion)" ? n === 1 : n === 2;
  if (!bon) ennui = true;
  dire(`  ${bon ? "OK" : "⛔"} ${micro.padEnd(24)} ${n} ligne(s)`);
}
dire(ennui ? "\n⛔ Le compte final ne tombe pas juste — à regarder."
           : "\n✅ Chaque micro a exactement deux lignes : son cours et son accroche.");
process.exit(ennui ? 1 : 0);
