import { NextRequest, NextResponse } from "next/server";
import { startTutorSessionV4 } from "@/lib/tutor-v4/tutorEngineV4";
import {
  LIBELLE_CLASSE,
  LIBELLE_MATIERE,
  combinaisonServie,
  estClasse,
  estMatiere,
} from "@/lib/tutor-v4/combinaisons";

function lireNiveaux(brut: unknown): Record<string, number> | undefined {
  if (!brut || typeof brut !== "object" || Array.isArray(brut)) return undefined;
  const propre: Record<string, number> = {};
  for (const [micro, niveau] of Object.entries(brut as Record<string, unknown>).slice(0, 300)) {
    if (typeof niveau === "number" && niveau >= 1 && niveau <= 5) propre[micro] = niveau;
  }
  return propre;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { classe, matiere, notion, microId, displayMode, seenQuestionIds, micros } = body;

    if (
      typeof classe !== "string" ||
      typeof matiere !== "string" ||
      typeof notion !== "string"
    ) {
      return NextResponse.json(
        { error: "classe, matiere ou notion invalide" },
        { status: 400 }
      );
    }

    /* ⭐⭐ 27/11/2026 — UNE COMBINAISON SANS PAQUET N'EST PAS UNE PANNE.
       Avant, `terminale-spe/francais` traversait tout le moteur jusqu'à
       `loadKnowledgeV4`, qui levait « Knowledge V4 introuvable pour
       terminale-spe/francais ». Le `catch` d'en dessous rendait ce texte
       technique en 500, et le coach n'affichait RIEN : bouton inerte, élève
       qui s'en va. Le cas est connu et nommable — on le dit en 404, avec une
       phrase que l'élève peut lire. Le 500 reste pour ce qu'on n'a pas prévu.
       Voir `lib/tutor-v4/combinaisons.ts`. */
    if (!combinaisonServie(classe, matiere)) {
      const classeLisible = estClasse(classe) ? LIBELLE_CLASSE[classe] : classe;
      const matiereLisible = estMatiere(matiere) ? LIBELLE_MATIERE[matiere] : matiere;

      return NextResponse.json(
        {
          error: `Le coach n’a pas encore d’exercices de ${matiereLisible} pour ${classeLisible}.`,
          code: "combinaison-non-servie",
          classe,
          matiere,
        },
        { status: 404 }
      );
    }

    const result = await startTutorSessionV4({
      classe,
      matiere,
      notion,
      microId: typeof microId === "string" ? microId : undefined,
      displayMode:
        displayMode === "simple" || displayMode === "complete"
          ? displayMode
          : undefined,
      /* Les questions déjà vues, gardées par le navigateur. On ne fait pas
         confiance à ce qui arrive du réseau : que des chaînes, et le moteur
         borne la longueur de son côté. */
      seenQuestionIds: Array.isArray(seenQuestionIds)
        ? seenQuestionIds.filter((v: unknown): v is string => typeof v === "string")
        : undefined,
      /* Les micros cochées par le prof : le moteur ne garde que celles de la
         notion. */
      microsAutorisees: Array.isArray(micros)
        ? micros.filter((v: unknown): v is string => typeof v === "string").slice(0, 50)
        : undefined,
      /* Le dernier niveau atteint par série (25/11/2026) : que des nombres. */
      niveauxParMicro: lireNiveaux(body.niveauxParMicro),
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Tutor V4 start error:", error);

    /* ⛔ LE MESSAGE TECHNIQUE NE VA PAS À L'ÉLÈVE. Il part dans la console du
       serveur (juste au-dessus) ; l'élève reçoit une phrase qui lui dit quoi
       faire. Le détail reste dans `detail` pour qui ouvre l'onglet réseau. */
    return NextResponse.json(
      {
        error:
          "Le coach n’a pas réussi à préparer la question. Réessaie dans un instant.",
        code: "panne-demarrage",
        detail: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
