// « À SURVEILLER CETTE SEMAINE » (04/12/2026) : pour chaque classe du prof,
// les élèves qui n'ont rien fait depuis 7 jours et les micros les plus ratées
// au coach sur 14 jours. Le cœur du SUIVI façon IXL, lu en une seule requête
// par le tableau de bord prof (/dashboard-prof).

import { NextResponse } from "next/server";
import { profDuJeton, supabaseAdmin } from "@/lib/server/classesProf";
import { pseudosDeLaClasse } from "@/lib/server/pseudos";
import { getMicroLabelMap } from "@/lib/tutor-v4/catalog";

export const dynamic = "force-dynamic";

const JOUR = 86_400_000;
const MIN_REPONSES = 6; // en dessous, un taux ne veut rien dire
const SEUIL = 0.6; // une micro réussie à moins de 60 % est « à reprendre »

type Score = { attempts?: number; success?: number };

export async function GET(req: Request) {
  const admin = supabaseAdmin();
  const p = await profDuJeton(admin, req);
  if (!p.ok) return NextResponse.json({ ok: false, error: p.error }, { status: p.status });

  const { data: classes } = await admin
    .from("classes_prof")
    .select("nom_classe, niveau, code_etablissement")
    .eq("prof_id", p.prof.id)
    .eq("archivee", false)
    .order("created_at", { ascending: false })
    .limit(6);

  const depuis7 = new Date(Date.now() - 7 * JOUR).toISOString();
  const depuis14 = new Date(Date.now() - 14 * JOUR).toISOString();

  const resultat = await Promise.all(
    (classes ?? []).map(async (c) => {
      const code = c.code_etablissement as string;
      const [eleves, gestes, seances, pseudos] = await Promise.all([
        admin
          .from("acces_etablissement")
          .select("code_utilisateur, nom")
          .eq("code_etablissement", code)
          .eq("type_utilisateur", "eleve")
          .eq("actif", true)
          .order("code_utilisateur"),
        admin
          .from("activite_eleve")
          .select("code_utilisateur, created_at, type, libelle, juste")
          .eq("code_etablissement", code)
          .gte("created_at", depuis7)
          // ⭐ 04/12 — penser 10 000 inscrits : le plafond garde les gestes les
          // PLUS RÉCENTS (index activite_eleve_classe_idx, created_at desc).
          .order("created_at", { ascending: false })
          .limit(5000),
        admin
          .from("resultats_tutor")
          .select("code_utilisateur, classe, matiere, details, created_at")
          .eq("code_etablissement", code)
          .gte("created_at", depuis14)
          .limit(3000),
        pseudosDeLaClasse(admin, code),
      ]);

      // Actifs : un geste (coach, vidéo) ou une séance coach dans les 7 jours.
      const actifs = new Set<string>((gestes.data ?? []).map((g) => g.code_utilisateur));
      for (const s of seances.data ?? []) {
        if (s.created_at >= depuis7) actifs.add(s.code_utilisateur);
      }
      const liste = eleves.data ?? [];
      const inactifs = liste
        .filter((e) => !actifs.has(e.code_utilisateur))
        .map((e) => ({
          code: e.code_utilisateur,
          nom: pseudos.get(e.code_utilisateur) ?? e.nom ?? e.code_utilisateur,
        }));

      // Micros cumulées sur la classe (14 jours).
      const cumul = new Map<string, { classe: string; matiere: string; j: number; t: number }>();
      for (const s of seances.data ?? []) {
        const parMicro = ((s.details as any)?.microScores ?? {}) as Record<string, Score>;
        for (const [micro, sc] of Object.entries(parMicro)) {
          const t = Number(sc?.attempts) || 0;
          if (!t) continue;
          const cle = `${s.classe}|${s.matiere ?? "maths"}|${micro}`;
          const m = cumul.get(cle) ?? { classe: s.classe, matiere: s.matiere ?? "maths", j: 0, t: 0 };
          m.t += t;
          m.j += Number(sc?.success) || 0;
          cumul.set(cle, m);
        }
      }
      const microsFaibles = [...cumul.entries()]
        .filter(([, m]) => m.t >= MIN_REPONSES && m.j / m.t < SEUIL)
        .sort((a, b) => a[1].j / a[1].t - b[1].j / b[1].t)
        .slice(0, 3)
        .map(([cle, m]) => {
          const id = cle.split("|")[2];
          let libelle = id;
          try {
            libelle = getMicroLabelMap(m.classe as any, m.matiere as any)[id] ?? id;
          } catch {
            /* classe ou matière inconnue du catalogue : on garde l'identifiant */
          }
          return { id, libelle, taux: Math.round((m.j / m.t) * 100), reponses: m.t };
        });

      const nomDe = new Map(liste.map((e) => [e.code_utilisateur, pseudos.get(e.code_utilisateur) ?? e.nom ?? e.code_utilisateur]));
      const maison = travailALaMaison((gestes.data ?? []) as Geste[], nomDe);

      return {
        code_etablissement: code,
        nom_classe: c.nom_classe as string,
        niveau: c.niveau as string,
        nb_eleves: liste.length,
        nb_actifs: liste.length - inactifs.length,
        inactifs,
        microsFaibles,
        seancesCoach: (seances.data ?? []).length,
        maison,
      };
    })
  );

  // Une minute de cache dans le navigateur : un prof qui passe d'onglet en
  // onglet ne relance pas 4 requêtes par classe à chaque fois.
  return NextResponse.json(
    { ok: true, classes: resultat },
    { headers: { "Cache-Control": "private, max-age=60" } }
  );
}

// ---------------------------------------------------------------------------
// 🏠 TRAVAIL À LA MAISON (04/12/2026) — Frédéric : « il est important que le
// prof sache le temps de connexion le soir et ce qu'a fait l'élève ».
// Hors temps de classe, heure de La Réunion (UTC+4, pas d'heure d'été) :
// après 16 h 30 en semaine, le mercredi après 12 h, le week-end, et avant 7 h 30.
// Temps estimé : somme des écarts entre deux gestes, une pause de plus de
// 5 minutes ne compte pas, et chaque reprise compte 1 minute.

type Geste = { code_utilisateur: string; created_at: string; type: string; libelle: string | null; juste: boolean | null };

const DECALAGE_REUNION_MS = 4 * 3_600_000;
const PAUSE_MAX_MS = 5 * 60_000;
const JOURS = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];

function heureReunion(iso: string) {
  const d = new Date(new Date(iso).getTime() + DECALAGE_REUNION_MS);
  return { jour: d.getUTCDay(), minutes: d.getUTCHours() * 60 + d.getUTCMinutes(), date: d.toISOString().slice(0, 10) };
}

function horsClasse(iso: string): boolean {
  const { jour, minutes } = heureReunion(iso);
  if (jour === 0 || jour === 6) return true;
  if (minutes < 7 * 60 + 30) return true;
  if (jour === 3 && minutes >= 12 * 60) return true;
  return minutes >= 16 * 60 + 30;
}

function moment(iso: string): string {
  const { jour, minutes } = heureReunion(iso);
  if (jour === 0 || jour === 6) return JOURS[jour];
  if (jour === 3 && minutes >= 12 * 60 && minutes < 16 * 60 + 30) return "mer. après-midi";
  return `${JOURS[jour]} ${minutes >= 16 * 60 + 30 ? "soir" : "matin"}`;
}

function travailALaMaison(gestes: Geste[], nomDe: Map<string, string>) {
  const parEleve = new Map<string, Geste[]>();
  for (const g of gestes) {
    if (!nomDe.has(g.code_utilisateur) || !horsClasse(g.created_at)) continue;
    const l = parEleve.get(g.code_utilisateur) ?? [];
    l.push(g);
    parEleve.set(g.code_utilisateur, l);
  }
  return [...parEleve.entries()]
    .map(([code, l]) => {
      l.sort((a, b) => a.created_at.localeCompare(b.created_at));
      let ms = 0;
      let reprises = 0;
      for (let i = 0; i < l.length; i++) {
        const ecart = i ? new Date(l[i].created_at).getTime() - new Date(l[i - 1].created_at).getTime() : Infinity;
        if (ecart <= PAUSE_MAX_MS) ms += ecart;
        else reprises += 1;
      }
      // Les moments, dans l'ordre, sans doublon (« mar. soir, jeu. soir »).
      const vus = new Set<string>();
      const moments: string[] = [];
      for (const g of l) {
        const cle = `${heureReunion(g.created_at).date}|${moment(g.created_at)}`;
        if (vus.has(cle)) continue;
        vus.add(cle);
        if (!moments.includes(moment(g.created_at))) moments.push(moment(g.created_at));
      }
      const coach = new Map<string, { j: number; t: number }>();
      const videos: string[] = [];
      for (const g of l) {
        if (g.type === "coach") {
          const c = coach.get(g.libelle ?? "Coach") ?? { j: 0, t: 0 };
          c.t += 1;
          if (g.juste) c.j += 1;
          coach.set(g.libelle ?? "Coach", c);
        } else if (g.libelle && !videos.includes(g.libelle)) {
          videos.push(g.libelle);
        }
      }
      return {
        code,
        nom: nomDe.get(code) ?? code,
        minutes: Math.max(1, Math.round(ms / 60_000) + reprises),
        moments,
        coach: [...coach.entries()]
          .sort((a, b) => b[1].t - a[1].t)
          .map(([libelle, c]) => ({ libelle, j: c.j, t: c.t })),
        videos,
      };
    })
    .sort((a, b) => b.minutes - a.minutes);
}
