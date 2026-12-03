#!/usr/bin/env node
// IndexNow — prévient Bing (et Yandex, Seznam, Naver… qui partagent les
// soumissions) que des pages d'eleveai.fr ont changé. Bing alimente aussi
// Yahoo, DuckDuckGo, Ecosia, Qwant et Lilo : 80 % des visiteurs venus des
// moteurs au 03/12/2026.
//
// À lancer APRÈS un push, une fois le déploiement Vercel prêt (la clé
// public/da901b80bb022389a0dff077e181c293.txt doit être en ligne) :
//   node scripts/indexnow.mjs                 → toutes les URL du sitemap en ligne
//   node scripts/indexnow.mjs --depuis HEAD~3 → seulement les pages touchées
//                                              par ces commits (fiches, etc.)
//   node scripts/indexnow.mjs /coach/serie /fiches-exercices   → ces adresses
//   ajouter --essai pour afficher sans envoyer.
// Google n'utilise pas IndexNow : il relit le sitemap tout seul.

import { execSync } from "node:child_process";

const HOTE = "www.eleveai.fr";
const CLE = "da901b80bb022389a0dff077e181c293";
const BASE = `https://${HOTE}`;
const args = process.argv.slice(2);
const essai = args.includes("--essai");
const iDepuis = args.indexOf("--depuis");

async function urlsDuSitemap() {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
}

// Fichier modifié → adresse publique (app/x/y/page.tsx → /x/y ; on ignore les
// segments dynamiques et les groupes). ⚠️ Les fiches et notions vivent dans
// des registres, pas dans des page.tsx : pour elles, passer les adresses à la
// main ou envoyer tout le sitemap (sans argument), ce qui ne coûte rien.
function urlsDepuis(ref) {
  const fichiers = execSync(`git diff --name-only ${ref} HEAD`, { encoding: "utf8" })
    .split("\n").filter(Boolean);
  const chemins = new Set();
  for (const f of fichiers) {
    const m = f.match(/^app\/(.*)\/?page\.tsx$/) ?? f.match(/^app\/(.*)\/(?:layout|metadata)\.tsx?$/);
    if (!m) continue;
    const segs = (m[1] ?? "").replace(/\/$/, "").split("/")
      .filter((s) => s && !s.startsWith("("));
    if (segs.some((s) => s.startsWith("["))) continue;
    chemins.add("/" + segs.join("/"));
  }
  return [...chemins].map((c) => (c === "/" ? BASE : BASE + c));
}

let urls;
if (iDepuis >= 0) urls = urlsDepuis(args[iDepuis + 1]);
else {
  const chemins = args.filter((a) => !a.startsWith("--"));
  urls = chemins.length
    ? chemins.map((c) => (c.startsWith("http") ? c : BASE + "/" + c.replace(/^\/+/, "")))
    : await urlsDuSitemap();
}
urls = [...new Set(urls)];
if (!urls.length) { console.log("Aucune URL à envoyer."); process.exit(0); }
console.log(`${urls.length} URL${essai ? " (essai, rien n'est envoyé)" : ""}`);
if (essai) { console.log(urls.slice(0, 20).join("\n")); process.exit(0); }

// La clé doit être en ligne, sinon Bing refuse (403).
const cle = await fetch(`${BASE}/${CLE}.txt`);
if (!cle.ok || (await cle.text()).trim() !== CLE) {
  console.error("La clé n'est pas encore en ligne : attendre la fin du déploiement Vercel.");
  process.exit(1);
}

// 10 000 URL au plus par envoi.
for (let i = 0; i < urls.length; i += 10000) {
  const lot = urls.slice(i, i + 10000);
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOTE, key: CLE, keyLocation: `${BASE}/${CLE}.txt`, urlList: lot }),
  });
  console.log(`Lot ${i / 10000 + 1} : ${lot.length} URL → HTTP ${r.status} ${r.status === 200 || r.status === 202 ? "(reçu)" : await r.text()}`);
}
