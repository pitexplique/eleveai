// scripts/dates-videos.mjs — la date de chaque vidéo, pour Google (22/12/2026).
// La fiche « VideoObject » de /video/<id> exige une date de mise en ligne, que
// lib/videos/videos-r2.json ne porte pas : on prend la date du fichier rendu dans
// manim/sorties (même chemin que sur R2), sinon la date de dépôt sur R2. Une date déjà écrite n'est JAMAIS changée
// (un re-rendu ne rajeunit pas la vidéo aux yeux de Google) ; on ajoute seulement.
//   node scripts/dates-videos.mjs
// À relancer après chaque lot de vidéos branché (une vidéo sans date n'a pas de fiche).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const RACINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const TABLE = path.join(RACINE, "lib/videos/videos-r2.json");
const SORTIE = path.join(RACINE, "lib/videos/dates-videos.json");

const BASE = (process.env.NEXT_PUBLIC_VIDEOS_URL || "https://pub-a5bab809c9be4ab6a33fe47c1aa68b5b.r2.dev").replace(/\/$/, "");
const videos = JSON.parse(fs.readFileSync(TABLE, "utf8"));
const dates = fs.existsSync(SORTIE) ? JSON.parse(fs.readFileSync(SORTIE, "utf8")) : {};
let ajoutees = 0;
let absentes = 0;
for (const [id, v] of Object.entries(videos)) {
  if (dates[id]) continue;
  const fichier = path.join(RACINE, "manim/sorties", v.fichier);
  if (fs.existsSync(fichier)) {
    dates[id] = fs.statSync(fichier).mtime.toISOString().slice(0, 10);
    ajoutees++;
    continue;
  }
  // Pas de fichier sur ce poste (rendu ailleurs) : la date de dépôt sur R2.
  const url = `${BASE}/${v.fichier.split("/").map(encodeURIComponent).join("/")}`;
  const modif = await fetch(url, { method: "HEAD" }).then((r) => (r.ok ? r.headers.get("last-modified") : null), () => null);
  if (modif) {
    dates[id] = new Date(modif).toISOString().slice(0, 10);
    ajoutees++;
  } else absentes++;
}
const trie = Object.fromEntries(Object.entries(dates).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(SORTIE, JSON.stringify(trie, null, 0).replace(/","/g, '",\n"') + "\n");
console.log(`${Object.keys(trie).length} dates (${ajoutees} ajoutées, ${absentes} vidéos sans fichier local ni sur R2)`);
