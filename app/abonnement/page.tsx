// /abonnement — choisir sa formule et payer (05/11/2026). noindex : on y arrive depuis /tarifs.
import type { Metadata } from "next";
import { headers } from "next/headers";
import { abonnementDisponible } from "@/lib/stripe/serveur";
import { ENFANT_EN_PLUS, FORMULES_FAMILLE, PRIX_LANCEMENT, montant, prixDeLancementEnCours, prixZone, zoneDuPays } from "@/lib/tarifs";
import ChoixAbonnement from "./ChoixAbonnement";

export const metadata: Metadata = { title: "S'abonner", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ offre?: string }> }) {
  const offreDemandee = (await searchParams).offre === "eleve" ? "eleve" : "famille";
  const zone = zoneDuPays((await headers()).get("x-vercel-ip-country"));
  // 19/11/2026 : en France, le prix de lancement (4,95 € / 49 €) tant qu'il court.
  const lancement = zone === "europe" && prixDeLancementEnCours();
  return (
    <ChoixAbonnement
      ouvert={abonnementDisponible()}
      mensuel={lancement ? montant(PRIX_LANCEMENT.mensuel) : prixZone(zone, "mensuel")}
      annee={lancement ? montant(PRIX_LANCEMENT.annuel) : prixZone(zone, "annee")}
      normal={lancement ? { mensuel: prixZone(zone, "mensuel"), annee: prixZone(zone, "annee") } : null}
      // ⭐ 05/12/2026 — la grille du 27/11 (Élève / Famille / enfant en plus), en
      // zone europe seulement et hors prix de lancement. Ailleurs : un seul tarif.
      grille={
        zone === "europe" && !lancement
          ? {
              offreDemandee,
              eleve: { mensuel: FORMULES_FAMILLE.eleve.mensuel, annee: FORMULES_FAMILLE.eleve.annuel },
              famille: { mensuel: FORMULES_FAMILLE.famille.mensuel, annee: FORMULES_FAMILLE.famille.annuel, enfants: FORMULES_FAMILLE.famille.enfants },
              enfantEnPlus: { mensuel: ENFANT_EN_PLUS.mensuel, annee: ENFANT_EN_PLUS.annuel },
            }
          : null
      }
    />
  );
}
