// app/api/admin/enquetes/route.ts — admin seulement.
// GET              -> liste des enquêtes
// GET ?slug=xxx    -> les réponses d'une enquête (note, profil, connecté, classe, proposition, page, date)
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";
import { verifyAdminCookieValue } from "@/lib/server/adminAuth";

export async function GET(req: Request) {
  const cookieStore = await cookies();
  if (!verifyAdminCookieValue(cookieStore.get("admin-auth")?.value)) {
    return NextResponse.json({ ok: false, error: "Accès réservé à l'administration." }, { status: 401 });
  }
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  const slug = new URL(req.url).searchParams.get("slug");

  if (!slug) {
    const { data, error } = await supabase
      .from("enquetes")
      .select("numero, slug, titre, question, note_min, note_max, ouverte, created_at")
      .order("numero", { ascending: false });
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, enquetes: data ?? [] });
  }

  const { data, error } = await supabase
    .from("enquetes_reponses")
    .select("id, note, profil, connecte, classe, proposition, page, created_at")
    .eq("enquete", slug)
    .order("created_at", { ascending: false })
    .limit(1000);
  if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, reponses: data ?? [] });
}
