"use client";

// Page d'une enquête : la fenêtre s'ouvre directement.
// Fermer ramène à la page précédente (ou à l'accueil).
// Utilisée par /avis (enquête « avis-eleveai ») et /enquetes/[slug].

import { useRouter } from "next/navigation";
import ModaleEnquete from "@/components/enquetes/ModaleEnquete";

export default function AvisClient({ slug = "avis-eleveai" }: { slug?: string }) {
  const router = useRouter();
  function fermer() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }
  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50">
      <ModaleEnquete slug={slug} onClose={fermer} />
    </main>
  );
}
