// app/coach/page.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import TutorV4Client from "./TutorV4Client";
import ChargementCoach from "./ChargementCoach";

/* ⭐ 05/12/2026 — LE COACH A SON TITRE D'ONGLET. La page héritait du titre de
   l'accueil (« …exercices, coach et cahiers gratuits… ») : « gratuit » est faux
   depuis les 10 questions offertes. ⚠️ Titre FIXE, exprès : le lire dans
   l'adresse (classe, notion) rendrait la page dynamique, donc plus lente à
   chaque ouverture, pour un simple nom d'onglet. */
export const metadata: Metadata = { title: "Le Coach : s'entraîner question par question" };

export default function CoachPage() {
  return (
    <Suspense fallback={<ChargementCoach />}>
      {/* « Demande à l’IA » retiré du coach le 12/11 (Ti Margo aide à la place). */}
      <TutorV4Client />
    </Suspense>
  );
}