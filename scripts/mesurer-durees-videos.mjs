// Mesure la DURÉE de chaque vidéo R2 pour l'accueil (29/11/2026).
//   node scripts/mesurer-durees-videos.mjs
// Frédéric, 29/11, devant la page d'un site chinois : « le site chinois n'affiche
// pas le nombre de vidéos mais la durée de visionnage » → la bande des chiffres dit
// « X heures de vidéos » au lieu d'un nombre de fichiers.
// ⛔ Mesuré le 29/11 : 82 h (62 h de paysages, 20 h de shorts). Frédéric : « Garde le
// nombre » → l'accueil garde « 2 291 vidéos » (81 h ferait petit face aux ≈ 1 450 h de
// Yangcong). Les durées restent ici pour plus tard (temps regardé, bilans, catalogue).
// ⭐ À relancer CHAQUE SEMAINE avec le comptage des exercices
// (lib/accueil/chiffres-semaine.ts) : seules les vidéos NOUVELLES sont lues (cache).
// Écrit lib/accueil/durees-videos.json : { "dossier/fichier.mp4": secondes }.
// ffprobe lit seulement l'en-tête de chaque MP4 sur R2 : peu de RAM, peu de réseau.
import fs from "node:fs";
import { execFile } from "node:child_process";

const BASE = (process.env.NEXT_PUBLIC_VIDEOS_URL || "https://pub-a5bab809c9be4ab6a33fe47c1aa68b5b.r2.dev").replace(/\/$/, "");
const SORTIE = "lib/accueil/durees-videos.json";
const table = JSON.parse(fs.readFileSync("lib/videos/videos-r2.json", "utf8"));
const cache = fs.existsSync(SORTIE) ? JSON.parse(fs.readFileSync(SORTIE, "utf8")) : {};

const url = (rel) => `${BASE}/${rel.split("/").map(encodeURIComponent).join("/")}`;
const sonde = (rel) =>
  new Promise((ok) =>
    execFile(
      "ffprobe",
      ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", url(rel)],
      { timeout: 60_000 },
      (err, out) => ok(err ? null : Math.round(parseFloat(out) * 10) / 10 || null),
    ),
  );

const aLire = [...new Set(Object.values(table).map((v) => v.fichier))].filter((f) => !(f in cache));
console.log(`${aLire.length} vidéos à mesurer (${Object.keys(cache).length} déjà en cache)`);

let fait = 0;
const echecs = [];
async function ouvrier() {
  while (aLire.length) {
    const f = aLire.shift();
    const d = await sonde(f);
    if (d) cache[f] = d;
    else echecs.push(f);
    if (++fait % 100 === 0) {
      console.log(`${fait} mesurées`);
      fs.writeFileSync(SORTIE, JSON.stringify(cache, null, 1) + "\n");
    }
  }
}
await Promise.all(Array.from({ length: 8 }, ouvrier));

const trie = Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(SORTIE, JSON.stringify(trie, null, 1) + "\n");
const total = Object.values(trie).reduce((s, x) => s + x, 0);
console.log(`Fini : ${Object.keys(trie).length} vidéos, ${Math.round(total / 3600)} h en tout ; ${echecs.length} échecs`);
if (echecs.length) console.log(echecs.slice(0, 20).join("\n"));
