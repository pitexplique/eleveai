// /api/coach/droits — l'élève connecté est-il limité aux questions offertes du jour ?
// ⭐ 05/12/2026 (Frédéric : « oui, limiter ») : un compte courriel d'élève SANS
// abonnement a les mêmes 10 questions par jour qu'un visiteur.
// ⛔ Jamais un élève de classe (code de son professeur), jamais un prof ni un AED/AESH VALIDÉ, jamais
//    un abonné ni un enfant relié par un parent abonné.
// ⛔ Rien avant l'ouverture de la vente : `limitesGratuitActives()`
//    (lib/server/droitsSuivi.ts). Toute erreur répond « pas limité ».
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { verifySessionToken } from "@/lib/server/session";
import { tableauDeBordLimite } from "@/lib/server/droitsSuivi";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const auth = req.headers.get("authorization") ?? "";
  const session = verifySessionToken(auth.startsWith("Bearer ") ? auth.slice(7) : "");
  if (!session) return NextResponse.json({ limite: false });
  try {
    const admin = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
    // Les mêmes conditions que le tableau de bord limité : même compte, même règle.
    return NextResponse.json({ limite: await tableauDeBordLimite(admin, session) });
  } catch {
    return NextResponse.json({ limite: false });
  }
}
