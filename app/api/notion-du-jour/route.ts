// GET /api/notion-du-jour?classe=cm1&jour=2026-11-29
//
// La notion du jour d'UNE classe, pour le tableau de bord de l'élève (29/11/2026).
// Le registre R2 (~160 Ko) reste ici, côté serveur : le navigateur ne reçoit que
// la notion calculée, avec la même règle que la page /notion-du-jour
// (lib/notion-du-jour-regle.ts).
//
// `jour` = la date LUE SUR L'APPAREIL de l'élève (comme la page), pour que le
// tableau de bord et la page annoncent la même notion. Sans `jour`, la date de
// La Réunion.
import { NextResponse } from "next/server";
import { aujourdhuiALaReunion, dateDeLaCle, estClasseDuJour, libelleClasseDuJour } from "@/lib/notion-du-jour-regle";
import { notionDuJour } from "@/lib/notion-du-jour";

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const classe = q.get("classe");
  if (!estClasseDuJour(classe)) {
    return NextResponse.json({ ok: false, error: "Classe inconnue." }, { status: 400 });
  }
  const jour = dateDeLaCle(q.get("jour")) ?? aujourdhuiALaReunion();
  const n = notionDuJour(classe, jour);
  return NextResponse.json(
    {
      ok: true,
      classe,
      libelleClasse: libelleClasseDuJour(classe),
      notion: n
        ? { microId: n.microId, accroche: n.accroche, theme: n.theme, vignette: n.vignette, dessinAnime: n.dessinAnime }
        : null,
    },
    // La réponse ne dépend que de l'adresse : le CDN peut la garder une heure.
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
  );
}
