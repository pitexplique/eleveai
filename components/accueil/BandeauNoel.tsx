// LE BANDEAU DES FÊTES DE L'ACCUEIL, sous la bande des chiffres.
// 27/11/2026 : né bandeau Noël (« rajouter un onglet Noël ») qui mène au calendrier de l'Avent /noel.
// 01/12/2026, Frédéric : « ti margo aime les fêtes : fête kaf, Noël, nouvel an, 1er de l'an chinois
// et aussi pour les musulmans » ; « mes élèves ont adoré le côté fête ». Pensé pour les élèves (la
// fête), les parents (chaque famille s'y retrouve) et les profs (projetable, mène à un défi de maths).
// 01/12 soir, Frédéric : « il faut brancher les chips sur les vrais simulateurs ; enlever défi du jour
// et remplacer par voir toutes les fêtes ». Chaque pastille est donc un lien vers le simulateur de sa
// fête (Noël → le sapin à décorer) ; sans simulateur (Nouvel An), elle mène au hub /fetes.
// Le nom du fichier reste BandeauNoel pour ne pas toucher AccueilCeo / AccueilNuage.
// ⛔ Bleu nuit et or, JAMAIS de bannière rouge sur l'accueil (06/11).
// ⛔ Une pilule FINE (29/11, « correctif 4 et 5 ») : le produit et la preuve d'abord, la saison ensuite.
//    Téléphone : titre + dessins des 3 prochaines fêtes ; PC : les 3 prochaines avec leur date.
// ⛔ Gratuit : rien à vendre ici.
// Les fêtes viennent de lib/fetes/fetes.ts (le hub /fetes) ; le Nouvel An s'ajoute ici.
// Il s'éteint seul quand il ne reste plus de fête à moins de 60 jours.

import Link from "next/link";
import { FETES } from "@/lib/fetes/fetes";

type FeteBandeau = { nom: string; emoji: string; date: Date; quand: string; href: string };

const NOMS_COURTS: Record<string, string> = {
  "fet-kaf": "Fèt Kaf",
  "nouvel-an-chinois": "Nouvel An chinois",
  "aid-el-fitr": "Aïd el-Fitr",
  dipavali: "Dipavali",
};

/** Les simulateurs qui ne sont pas dans lib/fetes/fetes.ts (Noël : le sapin à décorer). */
const SIMULATEURS_EN_PLUS: Record<string, string> = {
  noel: "/simulateur-sapin",
};

// 02/12, Frédéric : « le mélange des couleurs et le mélange des pensées. Ça crée la lumière blanche. »
// Le message reste implicite : une accroche courte et lumineuse, sans discours.
const PHRASE_LUMIERE = "À La Réunion, toutes les couleurs se mélangent : ensemble, elles font la lumière blanche.";

const MOIS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

const UN_JOUR = 24 * 3600 * 1000;

function enDate(iso: string) {
  const [a, m, j] = iso.split("-").map(Number);
  return new Date(a, m - 1, j);
}

function memeJour(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function fetesDuBandeau(): FeteBandeau[] {
  const depuisLeHub = FETES.map((f) => {
    const date = enDate(f.date);
    const jour = date.getDate() === 1 ? "1er" : String(date.getDate());
    return {
      nom: NOMS_COURTS[f.slug] ?? f.nom,
      emoji: f.emoji,
      date,
      // L'Aïd dépend de la lune : « vers le ».
      quand: `${f.slug.startsWith("aid") ? "vers le " : ""}${jour} ${MOIS[date.getMonth()]}`,
      href: f.simulateur?.href ?? SIMULATEURS_EN_PLUS[f.slug] ?? "/fetes",
    };
  });
  const annee = enDate(FETES.find((f) => f.slug === "noel")?.date ?? "2026-12-25").getFullYear() + 1;
  const nouvelAn = { nom: "Nouvel An", emoji: "🎆", date: new Date(annee, 0, 1), quand: "1er janv.", href: "/fetes" };
  return [...depuisLeHub, nouvelAn].sort((x, y) => x.date.getTime() - y.date.getTime());
}

export default function BandeauNoel() {
  const maintenant = new Date();
  const t = maintenant.getTime();

  // Une fête reste affichée jusqu'au lendemain ; on ne montre que celles à moins de 60 jours.
  const prochaines = fetesDuBandeau()
    .filter((f) => f.date.getTime() + 2 * UN_JOUR > t && f.date.getTime() - t < 60 * UN_JOUR)
    .slice(0, 3);
  if (prochaines.length === 0) return null;

  return (
    <nav
      aria-label="Ti Margo aime les fêtes"
      className="mx-auto mt-4 flex w-fit max-w-full items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0f1d3a] via-[#173469] to-[#0f1d3a] px-3 py-2 text-white shadow-md ring-1 ring-amber-300/60 sm:mt-6 sm:gap-3 sm:px-5"
    >
      {/* 02/12, Frédéric : un petit cercle arc-en-ciel à la place de 🎉, qui mène au disque de Newton */}
      <Link
        href="/simulateur-lumiere-blanche"
        aria-label={PHRASE_LUMIERE}
        title={PHRASE_LUMIERE}
        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-amber-300/70 transition hover:scale-125 hover:ring-2 sm:h-5 sm:w-5"
        style={{ background: "conic-gradient(#ff3b3b, #ffd93b, #3bd46a, #2fd6d6, #4b74ff, #ff4fd8, #ff3b3b)" }}
      />
      <span className="shrink-0 text-sm font-black text-amber-300 sm:text-base">Ti Margo aime les fêtes</span>

      {/* Téléphone et tablette : les dessins seulement (les noms débordaient en 375 px) */}
      <span className="flex shrink-0 items-center gap-1 text-base lg:hidden">
        {prochaines.map((f, i) => (
          <Link
            key={f.nom}
            href={f.href}
            aria-label={`${f.nom}, ${f.quand}`}
            className={"rounded-full px-1 transition hover:bg-amber-300/40 " + (i === 0 ? "bg-amber-300/25" : "opacity-80")}
          >
            {f.emoji}
          </Link>
        ))}
      </span>

      {/* PC : les 3 prochaines fêtes, la plus proche en or ; chacune ouvre son simulateur */}
      <span className="hidden items-center gap-1.5 lg:flex">
        {prochaines.map((f, i) => (
          <Link
            key={f.nom}
            href={f.href}
            className={
              "whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-bold transition hover:-translate-y-0.5 hover:ring-2 hover:ring-amber-300 " +
              (i === 0 ? "bg-amber-300 text-[#0f1d3a]" : "bg-white/10 text-white/90 hover:bg-white/20")
            }
          >
            {f.emoji} {f.nom} · {memeJour(f.date, maintenant) ? "aujourd'hui !" : f.quand}
          </Link>
        ))}
      </span>

      <Link
        href="/fetes"
        className="group flex shrink-0 items-center gap-1 whitespace-nowrap text-sm font-black hover:text-amber-200 sm:text-base"
      >
        <span className="hidden sm:inline">Voir toutes les fêtes</span>
        <span className="sr-only sm:hidden">Voir toutes les fêtes</span>
        <span aria-hidden="true" className="text-lg font-black text-amber-300 transition group-hover:translate-x-1">→</span>
      </Link>
    </nav>
  );
}
