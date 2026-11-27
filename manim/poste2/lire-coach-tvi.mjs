// manim/poste2/lire-coach-tvi.mjs
//
//   node manim/poste2/lire-coach-tvi.mjs
//
// ⭐ LECTURE SEULE. Il n'écrit rien, et c'est le but : avant de brancher cinq vidéos au
// coach, on regarde ce que la table contient DÉJÀ pour cette notion. Les cinq micros
// ont leur short depuis longtemps ; c'est leur format d'URL, leur `type` et leur
// `titre` qu'il faut copier, pas inventer.
//
// ⚠️ Il doit vivre dans le dépôt : hors de lui, Node ne résout pas `@supabase/supabase-js`.

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

for (const l of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,
                        process.env.SUPABASE_SERVICE_ROLE_KEY);

const { data, error } = await db.from("notion_ressources")
  .select("id, classe, matiere, type, notion_id, micro_id, url, titre")
  .eq("notion_id", "continuite_tvi")
  .order("micro_id");
if (error) { console.error("ERREUR :", error.message); process.exit(1); }

console.log(`${data.length} ligne(s) pour continuite_tvi :\n`);
for (const r of data) console.log(JSON.stringify(r));

const { count } = await db.from("notion_ressources")
  .select("*", { count: "exact", head: true });
console.log(`\nTOTAL notion_ressources : ${count}`);
