// lib/fetes/fetes.ts — « LES FÊTES DE L'ÎLE AVEC TI MARGO » (28/11/2026).
//
// Frédéric, 28/11 : « Ti Margo fête TOUTES les fêtes de l'île » — Noël, le
// 20 décembre, le Nouvel An chinois, l'Aïd, Dipavali…
// ⛔ LAÏCITÉ INCLUSIVE : on montre la fête CULTURELLE et festive (musique, repas,
//    lumières, cadeaux, défilés) et on en tire des défis de maths. JAMAIS de rite,
//    de prière ni de texte religieux.
// ⛔ Même gabarit pour toutes : 3 défis, chacun en 3 niveaux (Petits CP-CE2,
//    Moyens CM1-6e, Grands 5e-Tle), QCM à 3 choix, bonne réponse à des places
//    variées, division écrite « ÷ ».
// ⛔ Gratuit, rien à vendre : ça se projette en classe.
//
// 👉 AJOUTER UNE FÊTE : une entrée dans FETES. Sans défis (`defis: []`), la page
//    s'affiche quand même, avec « défis en préparation ». Noël et le 20 décembre
//    vivent dans le calendrier de l'Avent (/noel) : ici, ils ne font que renvoyer.

import type { Question, Niveau } from "@/lib/noel/calendrier";

export type { Question, Niveau };

export type DefiFete = {
  titre: string;
  emoji: string;
  questions: Record<Niveau, Question>;
};

export type Fete = {
  slug: string;
  nom: string;
  emoji: string;
  /** Date de la prochaine édition (AAAA-MM-JJ). */
  date: string;
  /** La date en clair, avec ses incertitudes (« vers le… »). */
  dateTexte: string;
  /** Deux ou trois phrases culturelles, jamais religieuses. */
  intro: string;
  /** Couleurs du bandeau de la page (dégradé Tailwind). */
  degrade: string;
  /** Une page à part existe déjà (Noël, 20 décembre) : on y renvoie. */
  lien?: string;
  defis: DefiFete[];
};

export const FETES: Fete[] = [
  {
    slug: "noel",
    nom: "Noël",
    emoji: "🎄",
    date: "2026-12-25",
    dateTexte: "Le calendrier de l'Avent, du 1er au 24 décembre",
    intro: "Un défi par jour, sous la neige ou au soleil : Noël fait le tour du monde.",
    degrade: "from-[#0b1630] to-[#173469]",
    lien: "/noel",
    defis: [],
  },
  {
    slug: "fet-kaf",
    nom: "Fèt Kaf, le 20 décembre",
    emoji: "🥁",
    date: "2026-12-20",
    dateTexte: "Le dimanche 20 décembre 2026 (jour 20 du calendrier)",
    intro: "La Réunion fête la liberté : l'abolition de l'esclavage le 20 décembre 1848, avec le maloya et des repas partagés.",
    degrade: "from-[#3b1d0f] to-[#7c3a12]",
    lien: "/noel",
    defis: [],
  },
  {
    slug: "nouvel-an-chinois",
    nom: "Le Nouvel An chinois",
    emoji: "🏮",
    date: "2027-02-06",
    dateTexte: "Le samedi 6 février 2027 : l'année de la Chèvre",
    intro:
      "Le 6 février 2027, on entre dans l'année de la Chèvre. À Saint-Denis comme dans le monde entier, on fête le Nouvel An chinois avec la danse du lion, des pétards, des lanternes, et des enveloppes rouges offertes aux enfants.",
    degrade: "from-[#5b0f14] to-[#a1121c]",
    defis: [
      {
        titre: "Les 12 animaux",
        emoji: "🐐",
        questions: {
          ecole: {
            enonce: "Le calendrier chinois a 12 animaux. Léa en a déjà colorié 5. Combien lui en reste-t-il à colorier ?",
            choix: ["7", "17", "6"],
            bonne: 0,
            solution: "12 − 5 = 7. Il reste 7 animaux à colorier.",
          },
          cm: {
            enonce: "Chaque animal revient tous les 12 ans. 2027 est l'année de la Chèvre. Quelle sera la prochaine année de la Chèvre ?",
            choix: ["2037", "2039", "2049"],
            bonne: 1,
            solution: "2027 + 12 = 2039. La Chèvre revient en 2039.",
          },
          college: {
            enonce: "2027 est l'année de la Chèvre, et le cycle dure 12 ans. Laquelle de ces années était aussi une année de la Chèvre ?",
            choix: ["2005", "2003", "2010"],
            bonne: 1,
            solution: "2027 − 2003 = 24 = 2 × 12 : c'est un multiple de 12, donc 2003 était une année de la Chèvre. (2027 − 2005 = 22 et 2027 − 2010 = 17 ne sont pas des multiples de 12.)",
          },
        },
      },
      {
        titre: "Les enveloppes rouges",
        emoji: "🧧",
        questions: {
          ecole: {
            enonce: "Mamie a 10 enveloppes rouges. Elle en donne une à chacun de ses 6 petits-enfants. Combien lui en reste-t-il ?",
            choix: ["16", "4", "5"],
            bonne: 1,
            solution: "10 − 6 = 4. Il lui reste 4 enveloppes.",
          },
          cm: {
            enonce: "Le chiffre 8 porte bonheur ! On met 8 € dans chaque enveloppe rouge, et on prépare 7 enveloppes. Combien d'euros en tout ?",
            choix: ["56 €", "54 €", "15 €"],
            bonne: 0,
            solution: "7 × 8 = 56. Il faut 56 €.",
          },
          college: {
            enonce: "On partage 88 € dans des enveloppes : une enveloppe de 22 € pour l'aîné, et 3 enveloppes identiques pour les petits. Combien dans chaque petite enveloppe ?",
            choix: ["29,33 €", "18 €", "22 €"],
            bonne: 2,
            solution: "Il reste 88 − 22 = 66 € pour les petits. 66 ÷ 3 = 22 € chacun : toutes les enveloppes sont pareilles !",
          },
        },
      },
      {
        titre: "La danse du lion et les lanternes",
        emoji: "🦁",
        questions: {
          ecole: {
            enonce: "Pour la danse du lion, il faut 2 danseurs : un à la tête, un à la queue. Il y a 4 lions. Combien de danseurs ?",
            choix: ["6", "8", "4"],
            bonne: 1,
            solution: "2 + 2 + 2 + 2 = 8. Il faut 8 danseurs.",
          },
          cm: {
            enonce: "La danse du lion commence à 10 h 45 et dure 1 h 25. À quelle heure finit-elle ?",
            choix: ["11 h 10", "12 h 20", "12 h 10"],
            bonne: 2,
            solution: "10 h 45 + 1 h = 11 h 45. Puis 11 h 45 + 25 min = 12 h 10.",
          },
          college: {
            enonce: "On accroche une lanterne tous les 1,5 m le long d'une rue de 30 m, avec une lanterne à chaque bout. Combien de lanternes faut-il ?",
            choix: ["20", "21", "19"],
            bonne: 1,
            solution: "30 ÷ 1,5 = 20 intervalles. Avec une lanterne à chaque bout, il y a une lanterne de plus que d'intervalles : 21 lanternes.",
          },
        },
      },
    ],
  },
  {
    slug: "aid-el-fitr",
    nom: "L'Aïd el-Fitr",
    emoji: "🌙",
    date: "2027-03-09",
    dateTexte: "Vers le mardi 9 mars 2027 (la date exacte dépend de la lune)",
    intro:
      "L'Aïd el-Fitr marque la fin du mois de ramadan. À La Réunion comme ailleurs, c'est une fête de partage : on rend visite à la famille, on partage des gâteaux, et les enfants reçoivent des cadeaux.",
    degrade: "from-[#06373a] to-[#0f766e]",
    defis: [],
  },
  {
    slug: "dipavali",
    nom: "Dipavali, la fête des lumières",
    emoji: "🪔",
    date: "2027-10-29",
    dateTexte: "Fin octobre ou début novembre 2027 (date à confirmer)",
    intro:
      "Dipavali, la fête des lumières, est célébrée par la communauté tamoule de La Réunion, notamment à Saint-André : un grand défilé, des petites lampes, et des kolams, ces dessins de poudre colorée tracés devant les maisons à partir d'une grille de points.",
    degrade: "from-[#4a1d05] to-[#b45309]",
    defis: [],
  },
];

export const FETE_PAR_SLUG = new Map(FETES.map((f) => [f.slug, f]));

/** Les fêtes dans l'ordre du calendrier, à partir d'aujourd'hui (les passées à la fin). */
export function fetesDansLOrdre(maintenant: Date): Fete[] {
  const auj = maintenant.toISOString().slice(0, 10);
  const a = FETES.filter((f) => f.date >= auj).sort((x, y) => x.date.localeCompare(y.date));
  const b = FETES.filter((f) => f.date < auj).sort((x, y) => x.date.localeCompare(y.date));
  return [...a, ...b];
}
