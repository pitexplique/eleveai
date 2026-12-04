// 🌍 LE PAYS DU PROF (04/12/2026) — Frédéric : « dans le dashboard prof le pays
// apparaît », « il est par défaut France », « mais ils peuvent le changer ».
// GET : le pays du compte (France si vide). POST { pays } : le change.
// Colonne users_email.pays : supabase/users_email_pays.sql (sans elle, on
// répond France et on ne peut pas enregistrer).

import { NextResponse } from "next/server";
import { profDuJeton, supabaseAdmin } from "@/lib/server/classesProf";
import { PAYS_VALEURS } from "@/lib/pays-inscription";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const admin = supabaseAdmin();
  const p = await profDuJeton(admin, req);
  if (!p.ok) return NextResponse.json({ ok: false, error: p.error }, { status: p.status });
  const { data, error } = await admin.from("users_email").select("pays").eq("id", p.prof.id).maybeSingle();
  return NextResponse.json({ ok: true, pays: (!error && data?.pays) || "france", enregistrable: !error });
}

export async function POST(req: Request) {
  const admin = supabaseAdmin();
  const p = await profDuJeton(admin, req);
  if (!p.ok) return NextResponse.json({ ok: false, error: p.error }, { status: p.status });
  const body = await req.json().catch(() => ({}));
  const pays = String(body?.pays ?? "");
  if (!PAYS_VALEURS.has(pays)) return NextResponse.json({ ok: false, error: "Pays inconnu." }, { status: 400 });
  const { error } = await admin.from("users_email").update({ pays }).eq("id", p.prof.id);
  if (error) {
    return NextResponse.json(
      { ok: false, error: "Colonne pays absente : exécuter supabase/users_email_pays.sql." },
      { status: 500 }
    );
  }
  return NextResponse.json({ ok: true, pays });
}
