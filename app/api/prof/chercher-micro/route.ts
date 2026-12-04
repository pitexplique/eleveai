// 🔎 CHERCHER UNE MICRO DU COACH (04/12/2026) — Frédéric : « je veux qu'il
// travaille sur une micro et le bouton génère le message Pronote » (exemple :
// « introduction à la statistique en 4e »). On rapproche les mots du prof des
// libellés du catalogue (micro + notion) et on rend les 5 meilleures micros,
// chacune avec son lien direct vers le coach (même format que « 🔗 Lien élèves »).
// Le catalogue est public : pas de jeton. Rien n'est écrit en base.

import { NextResponse } from "next/server";
import { getMicroLabelMap, getNotionMicroMap, notionLabel } from "@/lib/tutor-v4/catalog";

export const dynamic = "force-dynamic";

// Les mots qui ne disent rien de la notion.
const VIDES = new Set(
  "le la les l de des du d un une et a au aux en sur pour par avec dans ce cette ces son sa ses ton ta tes vos votre nos notre faire fais faites travailler travaillez travaille revoir revoyez micro micros seance coach video videos exercice exercices interactifs simulateur simulateurs carte mentale notion jour pour demain lundi mardi mercredi jeudi vendredi samedi dimanche prochaine prochain min minutes minute heure classe eleve eleves maison devoir".split(
    " "
  )
);

const simplifier = (t: string) =>
  t
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Racine courte : « statistiques » et « statistique » se rejoignent. */
const racine = (m: string) => m.slice(0, Math.min(m.length, 6));

export async function GET(req: Request) {
  const u = new URL(req.url);
  const classe = (u.searchParams.get("classe") ?? "").trim();
  const q = (u.searchParams.get("q") ?? "").slice(0, 300);
  const mots = [...new Set(simplifier(q).split(" ").filter((m) => m.length > 2 && !VIDES.has(m) && !/^\d+$/.test(m)))].map(racine);
  if (!classe || mots.length === 0) return NextResponse.json({ ok: true, micros: [] });

  let notions: Record<string, string[]> = {};
  let libelles: Record<string, string> = {};
  try {
    notions = getNotionMicroMap(classe as any, "maths" as any);
    libelles = getMicroLabelMap(classe as any, "maths" as any);
  } catch {
    return NextResponse.json({ ok: true, micros: [] });
  }

  const trouves: { score: number; ordre: number; notion: string; notionTitre: string; micro: string; libelle: string }[] = [];
  let ordre = 0;
  for (const [notion, micros] of Object.entries(notions)) {
    const titre = notionLabel(notion, classe as any, "maths" as any);
    const motsNotion = simplifier(`${titre} ${notion.replace(/_/g, " ")}`).split(" ").map(racine);
    for (const micro of micros) {
      ordre += 1;
      const libelle = libelles[micro] ?? micro;
      const motsMicro = simplifier(`${libelle} ${micro.replace(/_/g, " ")}`).split(" ").map(racine);
      // Un mot trouvé dans le libellé de la micro vaut 2, dans la notion 1.
      let score = 0;
      for (const m of mots) {
        if (motsMicro.includes(m)) score += 2;
        else if (motsNotion.includes(m)) score += 1;
      }
      if (score > 0) trouves.push({ score, ordre, notion, notionTitre: titre, micro, libelle });
    }
  }
  trouves.sort((a, b) => b.score - a.score || a.ordre - b.ordre);

  // Seulement les micros proches de la meilleure : « calculer une moyenne » ne
  // doit pas remonter « calculer une puissance ».
  const meilleur = trouves[0]?.score ?? 0;
  const micros = trouves.filter((t) => t.score * 2 > meilleur).slice(0, 5).map((t) => {
    const p = new URLSearchParams({ matiere: "maths", classe, notion: t.notion, micros: t.micro, display: "simple" });
    return { micro: t.micro, libelle: t.libelle, notion: t.notionTitre, chemin: `/coach/serie?${p.toString()}` };
  });
  return NextResponse.json({ ok: true, micros }, { headers: { "Cache-Control": "public, max-age=300" } });
}
