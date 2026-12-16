// « LE COACH : CHOISIS TA CLASSE » — le bandeau vert, CP → Tle, un clic = le coach
// maths de CETTE classe. Né dans le nuage de l'accueil (25/11, cbac9d74a : « le cœur
// est quand même le coach »), remis sur l'accueil CEO le 29/11 soir : Frédéric,
// capture à l'appui, « avant on avait ça et ça envoyait direct au coach ».
// Il remplace les deux boutons « Accéder au coach » et « Choisir ma classe » :
// « Toutes les notions › » mène au coach, « Tout ce qu'il y a dans ma classe ↓ » à #classes.
// 29/11 soir, Frédéric : « le coach n'affiche pas toutes les classes » → les 15 classes
// du coach (1re tronc commun, STMG et Adultes en plus), sur deux lignes sur PC.
// 02/12, Frédéric : « mettre toutes les classes sur une seule ligne, comme ça fera
// apparaître les chips en dessous » → UNE ligne dès 1024 px (largeur au texte, flex-auto),
// le bandeau perd une rangée et les tuiles remontent. Téléphone : rangées inchangées.
// (« enlève STMG et adulte », puis aussitôt « garde STMG et adulte » : les 15 restent.)
// 06/12, Frédéric : « enlève le chip adulte sur la page accueil » → 14 classes, CP → STMG.
// Le coach garde sa classe « adulte » (/coach-ia/maths?classe=adulte), seul le chip part.
// 15/12, Frédéric : « ajoute GS dans le composant de la page d'accueil » → 15 chips, GS → STMG.
// ⛔ 25/11 : envoyer au coach maths avec la classe choisie, jamais au tuteur directement.

import Link from "next/link";

export const CLASSES_COACH: { slug: string; label: string }[] = [
  { slug: "ps", label: "PS" }, // 16/12, Frédéric : « rajoute PS et MS sur l'accueil »
  { slug: "ms", label: "MS" },
  { slug: "gs", label: "GS" }, // 15/12 : grande section, pilote « quantités »
  { slug: "cp", label: "CP" },
  { slug: "ce1", label: "CE1" },
  { slug: "ce2", label: "CE2" },
  { slug: "cm1", label: "CM1" },
  { slug: "cm2", label: "CM2" },
  { slug: "6e", label: "6e" },
  { slug: "5e", label: "5e" },
  { slug: "4e", label: "4e" },
  { slug: "3e", label: "3e" },
  { slug: "seconde", label: "2de" },
  { slug: "premiere", label: "1re" },
  { slug: "premiere-spe", label: "1re spé" },
  { slug: "terminale-spe", label: "Tle spé" },
  { slug: "stmg", label: "STMG" },
];

// `from=accueil` : le coach cache alors sa colonne de classes sur ordinateur (26/11).
export const lienCoachClasse = (classe: string) => `/coach-ia/maths?classe=${encodeURIComponent(classe)}&from=accueil`;

export default function CoachChoisisTaClasse({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-3xl bg-emerald-600 p-4 text-white shadow-lg ring-4 ring-emerald-200 sm:p-5 ${className}`}>
      <p className="text-center text-2xl font-black leading-tight sm:text-3xl">
        <span aria-hidden>🎯 </span>Le coach : choisis ta classe
      </p>
      <ul className="mt-3 flex flex-wrap justify-center gap-2 lg:flex-nowrap lg:gap-1.5">
        {CLASSES_COACH.map((c) => (
          <li key={c.slug} className="w-[4.4rem] sm:w-24 lg:w-auto lg:flex-auto">
            <Link
              href={lienCoachClasse(c.slug)}
              className="block whitespace-nowrap rounded-2xl bg-white py-2.5 text-center text-base font-black sm:text-lg lg:px-2 lg:text-base text-emerald-800 shadow transition hover:scale-105 hover:bg-emerald-50"
            >
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1 text-sm font-bold">
        <Link href="/coach-ia/maths" className="text-white underline underline-offset-2 hover:text-emerald-100">
          Toutes les notions ›
        </Link>
        <Link href="/maternelle" className="text-white underline underline-offset-2 hover:text-emerald-100">
          Maternelle : 3, 4 et 5 ans ›
        </Link>
        <a href="#classes" className="text-white underline underline-offset-2 hover:text-emerald-100">
          Tout ce qu&apos;il y a dans ma classe ↓
        </a>
      </p>
    </div>
  );
}
