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
          .select("code_utilisateur")
          .eq("code_etablissement", code)
          .gte("created_at", depuis7)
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

      return {
        code_etablissement: code,
        nom_classe: c.nom_classe as string,
        niveau: c.niveau as string,
        nb_eleves: liste.length,
        nb_actifs: liste.length - inactifs.length,
        inactifs,
        microsFaibles,
        seancesCoach: (seances.data ?? []).length,
      };
    })
  );

  return NextResponse.json({ ok: true, classes: resultat });
}
