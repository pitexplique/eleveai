// LE BANDEAU NOËL DE L'ACCUEIL (27/11/2026), sous le nuage de Ti Margo.
// Frédéric, 27/11 : « rajouter un onglet Noël ». Le nuage a six places fixes :
// une septième bulle l'aurait cassé, d'où ce bandeau qui mène à /noel.
// ⛔ Bleu nuit et or, JAMAIS de bannière rouge sur l'accueil (06/11).
// ⛔ Gratuit : rien à vendre ici.
// 29/11 : COMPACT sur téléphone (une ligne, sans sous-titre) : il était plus grand que les
// dessins animés de l'accueil et attirait l'œil avant le produit.
// 29/11 soir, Frédéric (« applique le correctif 4 et 5 ») : il dominait les chiffres et les
// encarts → une pilule fine d'une ligne aussi sur PC, sans sous-titre, et placée SOUS la
// bande des chiffres (le produit et la preuve d'abord, la saison ensuite).
// Il disparaît seul après le 6 janvier 2027 (l'accueil se régénère toutes les heures).

import Link from "next/link";
import { dernierJourOuvert, noelEnCours } from "@/lib/noel/calendrier";

export default function BandeauNoel() {
  const maintenant = new Date();
  if (!noelEnCours(maintenant)) return null;
  const jour = dernierJourOuvert(maintenant);
  const accroche =
    jour === 0
      ? "Le calendrier de l'Avent des maths ouvre le 1er décembre"
      : jour < 24
        ? "Le défi du jour t'attend dans le calendrier de l'Avent"
        : "Les 24 défis de Noël sont ouverts";
  return (
    <Link
      href="/noel"
      className="group mx-auto mt-4 flex w-fit max-w-full items-center gap-2.5 rounded-full bg-gradient-to-r from-[#0f1d3a] via-[#173469] to-[#0f1d3a] px-4 py-2 text-white shadow-md ring-1 ring-amber-300/60 transition hover:-translate-y-0.5 hover:ring-amber-300 sm:mt-6 sm:gap-3 sm:px-5"
    >
      <span aria-hidden="true" className="text-lg sm:text-xl">🎄</span>
      <span className="min-w-0 flex-1 text-sm font-black leading-snug lg:flex-none sm:text-base">
        <span className="hidden text-amber-300 sm:inline">Noël avec Ti Margo · </span>
        {accroche}
      </span>
      <span aria-hidden="true" className="shrink-0 text-lg font-black text-amber-300 transition group-hover:translate-x-1">→</span>
    </Link>
  );
}
