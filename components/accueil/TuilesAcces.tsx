// LES 8 ACCÈS DIRECTS en tuiles pastel façon Canva (30/11/2026).
// Sur l'accueil, sous le bandeau du coach ; sur le tableau de bord élève, au-dessus de la
// moyenne (Frédéric, 30/11 : « il faut mettre ces mêmes pastels au-dessus de la moyenne
// des élèves sur le tableau de bord »). Une seule liste pour les deux pages.

import Link from "next/link";
import { Backpack, BookOpen, Brain, ClipboardList, FileText, Gift, GraduationCap, Map, PenLine, PlayCircle, Puzzle, School, Shapes, Sun, Target, Tornado, Zap } from "lucide-react";

/* Les accès directs. 29/11, Frédéric : « mes élèves vont pas retrouver toutes les
   notions du coach, les exercices interactifs, les simulateurs » → la ligne monte
   dans le haut de page, sous les deux boutons, et TOUT y est (notion du jour,
   simulateurs et dictée ajoutés). */
export const ACCES_DIRECTS = [
  { href: "/notion-du-jour", label: "La notion du jour", Icone: Sun, couleur: "text-amber-500", fond: "bg-amber-100" },
  { href: "/fiches-exercices", label: "Exercices interactifs", Icone: FileText, couleur: "text-sky-600", fond: "bg-sky-100" },
  { href: "/video", label: "Vidéos", Icone: PlayCircle, couleur: "text-rose-600", fond: "bg-rose-100" },
  { href: "/simulateurs", label: "Simulateurs", Icone: Tornado, couleur: "text-emerald-600", fond: "bg-emerald-100" },
  { href: "/enigmes-maths", label: "Énigmes", Icone: Puzzle, couleur: "text-violet-700", fond: "bg-violet-100" },
  { href: "/automatismes-maths", label: "Automatismes", Icone: Zap, couleur: "text-orange-500", fond: "bg-orange-100" },
  { href: "/parcours", label: "Évalue-toi", Icone: ClipboardList, couleur: "text-indigo-600", fond: "bg-indigo-100" },
  { href: "/dictee-du-jour", label: "La dictée", Icone: PenLine, couleur: "text-teal-700", fond: "bg-teal-100" },
];

/* 04/12/2026 — les mêmes tuiles sur le tableau de bord PROF (Frédéric : « on avait
   mis un composant sur la page d'accueil, il peut servir dans le dashboard »).
   Le coach en premier, les cartes mentales pour la synthèse, pas les énigmes. */
export const ACCES_PROF = [
  { href: "/coach-ia/maths", label: "Le coach", Icone: Brain, couleur: "text-indigo-600", fond: "bg-indigo-100" },
  { href: "/notion-du-jour", label: "La notion du jour", Icone: Sun, couleur: "text-amber-500", fond: "bg-amber-100" },
  { href: "/fiches-exercices", label: "Exercices interactifs", Icone: FileText, couleur: "text-sky-600", fond: "bg-sky-100" },
  { href: "/video", label: "Vidéos", Icone: PlayCircle, couleur: "text-rose-600", fond: "bg-rose-100" },
  { href: "/cartes-mentales", label: "Cartes mentales", Icone: Map, couleur: "text-orange-500", fond: "bg-orange-100" },
  { href: "/simulateurs", label: "Simulateurs", Icone: Tornado, couleur: "text-emerald-600", fond: "bg-emerald-100" },
  { href: "/automatismes-maths", label: "Automatismes", Icone: Zap, couleur: "text-violet-700", fond: "bg-violet-100" },
  { href: "/defis-du-jour", label: "Défis du jour", Icone: Target, couleur: "text-teal-700", fond: "bg-teal-100" },
];

/* 12/12/2026 — les CAHIERS DE VACANCES sur l'accueil (Frédéric : « 1 2 et 3 »), mêmes
   tuiles pastel, sous « Tout ce qu'il y a dans ta classe ». Tout ouvre le hub
   /cahier-vacances (ancres) : un Link vers un PDF ferait naviguer le routeur dans le vide. */
// 22/12/2026 : la tuile de Noël ne s'affiche que du 1er novembre au 6 janvier (comme le
// bandeau des fêtes) ; le reste de l'année, « Tous les cahiers » prend sa place (6 tuiles).
export const accesCahiers = (jour = new Date()) => {
  const noel = jour.getMonth() >= 10 || (jour.getMonth() === 0 && jour.getDate() <= 6);
  return [
    noel
      ? { href: "/cahier-vacances#noel", label: "Le cahier de Noël (CP-CE1)", Icone: Gift, couleur: "text-emerald-600", fond: "bg-emerald-100" }
      : { href: "/cahier-vacances", label: "Tous les cahiers", Icone: Gift, couleur: "text-emerald-600", fond: "bg-emerald-100" },
    ...ACCES_CAHIERS,
  ];
};
export const ACCES_CAHIERS = [
  // \u00a0 = espace insécable : sur téléphone, « 6ᵉ → 2ⁿᵈᵉ » et « Bac +1 » ne se coupent pas.
  // 22/12/2026 : PS, MS et GS ont leur cahier (« on a PS et GS ») ; « Maths et français » du 17/12.
  { href: "/cahier-vacances#ps-pdf", label: "Maternelle : PS, MS, GS", Icone: Shapes, couleur: "text-amber-500", fond: "bg-amber-100" },
  { href: "/cahier-vacances#ecole", label: "École : CP\u00a0→\u00a06ᵉ", Icone: Backpack, couleur: "text-rose-600", fond: "bg-rose-100" },
  { href: "/cahier-vacances#college", label: "Collège : 6ᵉ\u00a0→\u00a02ⁿᵈᵉ", Icone: School, couleur: "text-sky-600", fond: "bg-sky-100" },
  { href: "/cahier-vacances#lycee", label: "Lycée → Bac\u00a0+1", Icone: GraduationCap, couleur: "text-violet-700", fond: "bg-violet-100" },
  { href: "/cahier-vacances#titre-pdf", label: "Maths et français : PS\u00a0→\u00a03ᵉ", Icone: BookOpen, couleur: "text-teal-700", fond: "bg-teal-100" },
];

export default function TuilesAcces({
  className = "",
  acces = ACCES_DIRECTS,
  titre = "Accès directs",
}: {
  className?: string;
  acces?: typeof ACCES_DIRECTS;
  titre?: string;
}) {
  return (
    <nav aria-label={titre} className={className}>
      {/* 30/11 : façon Canva (« Explorez les modèles », capture de Frédéric) : tuile pastel,
          le nom à gauche, une grande icône sur une carte inclinée à droite. */}
      <ul className={`grid grid-cols-2 gap-2 sm:gap-3 ${acces.length % 4 !== 0 && acces.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
        {acces.map(({ href, label, Icone, couleur, fond }, i) => (
          <li key={href}>
            {/* 22/12/2026 : sur téléphone (tuile de 168 px), l'icône inclinée mordait sur
                « École : CP → 6ᵉ » : carte de 36 px au lieu de 40, 112 px pour le texte. */}
            <Link
              href={href}
              className={`group relative flex h-14 items-center overflow-hidden rounded-2xl pl-3 pr-11 text-[13px] font-black leading-tight text-slate-800 transition hover:-translate-y-0.5 hover:shadow-md sm:h-20 sm:pl-4 sm:pr-20 sm:text-base ${fond}`}
            >
              {label}
              <span
                aria-hidden
                className={`absolute -bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-md transition group-hover:rotate-0 sm:right-3 sm:h-16 sm:w-16 ${i % 2 ? "rotate-6" : "-rotate-6"}`}
              >
                <Icone className={`h-5 w-5 sm:h-9 sm:w-9 ${couleur}`} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
