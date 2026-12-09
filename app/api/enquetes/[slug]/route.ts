// app/api/enquetes/[slug]/route.ts — enquêtes EleveAI (09/12/2026).
// GET  : l'enquête (titre, question, échelle) + l'histogramme public.
// POST : enregistre un vote (+ profil et conseil facultatifs). Ouvert à tous.
// Tables : supabase/enquetes.sql.

import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { createClient } from "@supabase/supabase-js";

const PROFILS = new Set(["eleve", "prof", "parent"]);
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SLUG_RE = /^[a-z0-9-]{1,60}$/;
// Une classe entière vote souvent derrière la même adresse IP : plafond large.
const MAX_PAR_IP_24H = 80;

type Enquete = {
  slug: string;
  titre: string;
  accroche: string | null;
  question: string;
  note_min: number;
  note_max: number;
  libelle_min: string | null;
  libelle_max: string | null;
  question_conseil: string | null;
  ouverte: boolean;
};

function asString(v: unknown) {
  return String(v ?? "").trim();
}

function serviceClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
}

function erreur(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

async function lireEnquete(supabase: ReturnType<typeof serviceClient>, slug: string) {
  const { data } = await supabase
    .from("enquetes")
    .select("slug, titre, accroche, question, note_min, note_max, libelle_min, libelle_max, question_conseil, ouverte")
    .eq("slug", slug)
    .maybeSingle();
  return (data as Enquete | null) ?? null;
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    if (!SLUG_RE.test(slug)) return erreur("Enquête inconnue", 404);
    const supabase = serviceClient();
    const enquete = await lireEnquete(supabase, slug);
    if (!enquete) return erreur("Enquête inconnue", 404);

    const { data, error } = await supabase.rpc("enquete_histogramme", { p_enquete: slug });
    if (error) throw error;
    // comptes[k] = nombre de votes pour la note note_min + k
    const comptes = Array(enquete.note_max - enquete.note_min + 1).fill(0);
    for (const r of (data ?? []) as { note: number; nb: number }[]) {
      const k = r.note - enquete.note_min;
      if (k >= 0 && k < comptes.length) comptes[k] = Number(r.nb);
    }
    return NextResponse.json(
      { ok: true, enquete, comptes },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
    );
  } catch (e: any) {
    return erreur(e?.message || "Erreur serveur", 500);
  }
}

export async function POST(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params;
    if (!SLUG_RE.test(slug)) return erreur("Enquête inconnue", 404);
    const body = await req.json().catch(() => ({}));
    if (asString(body.hp)) return erreur("Spam");

    const supabase = serviceClient();
    const enquete = await lireEnquete(supabase, slug);
    if (!enquete) return erreur("Enquête inconnue", 404);
    if (!enquete.ouverte) return erreur("Cette enquête est fermée.", 403);

    const note = Number(body.note);
    const profil = asString(body.profil);
    const conseil = enquete.question_conseil ? asString(body.conseil).slice(0, 300) : "";
    const page = asString(body.page).slice(0, 200);
    const authUserId = asString(body.auth_user_id);

    if (!(Number.isInteger(note) && note >= enquete.note_min && note <= enquete.note_max)) {
      return erreur(`Choisis une note de ${enquete.note_min} à ${enquete.note_max}.`);
    }
    if (profil && !PROFILS.has(profil)) return erreur("Profil invalide");
    if (authUserId && !UUID_RE.test(authUserId)) return erreur("Identifiant invalide");

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "";
    const ipHash = ip
      ? createHash("sha256").update(`enquete:${ip}`).digest("hex").slice(0, 32)
      : null;

    if (ipHash) {
      const depuis = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const { count } = await supabase
        .from("enquetes_reponses")
        .select("id", { count: "exact", head: true })
        .eq("enquete", slug)
        .eq("ip_hash", ipHash)
        .gte("created_at", depuis);
      if ((count ?? 0) >= MAX_PAR_IP_24H) {
        return erreur("Beaucoup de votes depuis ce réseau aujourd'hui. Réessaie demain.", 429);
      }
    }

    const { error } = await supabase.from("enquetes_reponses").insert({
      enquete: slug,
      note,
      profil: profil || null,
      conseil: conseil || null,
      page: page || null,
      ip_hash: ipHash,
      auth_user_id: authUserId || null,
      code_etablissement: asString(body.code_etablissement).slice(0, 50) || null,
      code_eleve: asString(body.code_eleve).slice(0, 50) || null,
    });
    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return erreur(e?.message || "Erreur serveur", 500);
  }
}
