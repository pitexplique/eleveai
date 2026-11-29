// lib/tutor-v4/questionBank/premiere/maths/automatismes-stats-renfort.ts
//
// LES SECONDS ITEMS DES INDICATEURS STATISTIQUES · premiere · maths (29/11/2026)
// Lot 3 du chantier décrit dans `scripts/REPRISE-SECONDS-ITEMS-PREMIERE.md`.
//
// ⭐⭐ POURQUOI CE FICHIER. En mode complet, le coach oppose DEUX énoncés : une
// micro-compétence qui n'a qu'un générateur ne peut pas former de paire. Les 3
// micros de `auto_indicateurs` qui n'avaient qu'un item en reçoivent ici un
// second.
//
// ⭐ CHAQUE SECOND ITEM ATTAQUE LA MICRO PAR UN AUTRE GESTE :
//
//   micro                | item 1 (banque)                   | ici, le second
//   ---------------------|-----------------------------------|-------------------------------------
//   auto_stat_moyenne    | calculer la moyenne d'une série   | la VALEUR MANQUANTE, moyenne connue
//   auto_stat_mediane    | 6 valeurs listées, effectif pair  | un TABLEAU D'EFFECTIFS : on cumule
//   auto_stat_quartiles  | $Q_1$, avec $n/4$ entier          | $Q_3$, avec $3n/4$ NON entier
//
// ⛔ Les règles de la maison :
// · un tableau dès qu'une question peut en porter un — on lit avant de
//   calculer, et une valeur relevée soi-même est une prise ;
// · sans calculatrice : les effectifs et les notes sont choisis pour que tout
//   se fasse de tête ;
// · ⚠️ les paramètres sont LIÉS : une note se tire dans $[0 ; 20]$, et la
//   valeur manquante aussi — sinon on demande « quelle note a-t-il eue ? »
//   pour un $-3$ ou un $26$ (le piège du lot 2 : juste au calcul, faux au monde).
//
// Les helpers viennent de `automatismes-proportions-stats.bank.ts`, qui les
// exporte désormais : ils ne sont PAS recopiés (une copie dérive).

import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  canvasSerie,
  exp,
  fr,
  pick,
  randomInt,
} from "./automatismes-proportions-stats.bank";

const TAGS = ["premiere", "maths", "automatisme", "statistiques", "renfort", "template"];

/** Les notes déjà connues, et la dernière laissée en « ? » : la question est DANS le tableau. */
function tableauAvecTrou(notes: readonly number[], total: number): CanvasFigure {
  return {
    kind: "tableau_donnees",
    title: "Les notes du trimestre",
    headers: ["", ...Array.from({ length: total }, (_, i) => `Devoir ${i + 1}`)],
    rows: [{ label: "Note", values: [...notes, "?"] }],
  };
}

/** Un tableau d'effectifs : la valeur en en-tête, l'effectif dessous. */
function tableauEffectifs(valeurs: readonly number[], effectifs: readonly number[]): CanvasFigure {
  return {
    kind: "tableau_donnees",
    title: "Les notes de la classe",
    headers: ["Note", ...valeurs.map(String)],
    rows: [{ label: "Nombre d'élèves", values: [...effectifs] }],
  };
}

export const automatismesStatsRenfortBank: TutorBankItemV4[] = [
  /* ═══════════════════════════════════════════════════════════════════
     auto_stat_moyenne — LA VALEUR MANQUANTE : la moyenne à l'envers
     ═══════════════════════════════════════════════════════════════════
     L'item 1 additionne et divise. Ici on connaît la moyenne et il manque une
     valeur : il faut remonter à la SOMME (moyenne × effectif), puis retirer ce
     qu'on a déjà. C'est le geste de l'élève qui calcule ce qu'il lui faut au
     dernier devoir — et ce n'est pas le même que le premier. */
  {
    kind: "template",
    id: "premiere_auto_moyenne_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_indicateurs",
    microId: "auto_stat_moyenne",
    difficulty: 3,
    theme: "neutral",
    hint: "La somme de toutes les notes vaut la moyenne multipliée par leur nombre.",
    tags: [...TAGS, "moyenne", "short"],
    generate: () => {
      const total = pick([4, 5] as const);
      const moyenne = pick([10, 11, 12, 13] as const);
      // ⚠️ LES NOTES SE TIRENT AUTOUR DE LA MOYENNE VISÉE — vu à la relecture
      // (29/11). Tirées dans $[6 ; 17]$ sans regarder la moyenne, elles
      // laissaient la dernière note absorber tout l'écart : on demandait « quelle
      // note a-t-il eue ? » et la réponse sortait à $3$ ou à $20$, un tirage sur
      // deux. Juste au calcul, invraisemblable pour un bulletin — et l'élève
      // doute alors de sa lecture, pas de son calcul (le piège du lot 2).
      let notes: number[] = [];
      let manquante = -1;
      const basse = Math.max(2, moyenne - 5);
      const haute = Math.min(20, moyenne + 5);
      for (let essai = 0; essai < 200; essai++) {
        notes = Array.from({ length: total - 1 }, () =>
          randomInt(Math.max(2, moyenne - 3), Math.min(20, moyenne + 3))
        );
        const somme = notes.reduce((s, v) => s + v, 0);
        const candidate = moyenne * total - somme;
        if (candidate >= basse && candidate <= haute) {
          manquante = candidate;
          break;
        }
      }
      // Repli déterministe : des notes toutes égales à la moyenne, qui donnent
      // toujours une dernière note valide. Jamais atteint en pratique, mais un
      // générateur ne rend JAMAIS `undefined`.
      if (manquante < 0) {
        notes = Array.from({ length: total - 1 }, () => moyenne);
        manquante = moyenne;
      }
      const sommeConnue = notes.reduce((s, v) => s + v, 0);
      return {
        text:
          `Un élève a passé $${total}$ devoirs ce trimestre. Le tableau ci-contre donne ses notes : ` +
          `celle du dernier devoir n'est pas encore inscrite. Sa moyenne du trimestre est exactement ` +
          `$${fr(moyenne)}$. Quelle note a-t-il obtenue au dernier devoir ?`,
        format: "short",
        expected: [fr(manquante)],
        comparator: "number_equal",
        canvas: tableauAvecTrou(notes, total),
        explanation: exp(
          "La moyenne est la somme des valeurs divisée par leur nombre. En la multipliant par ce nombre, on retrouve donc la SOMME de toutes les valeurs.",
          "On calcule la somme totale, puis on retire les notes connues.",
          `La somme des $${total}$ notes vaut $${fr(moyenne)} \\times ${total} = ${fr(moyenne * total)}$. ` +
            `Les $${total - 1}$ premières notes font $${notes.join(" + ")} = ${sommeConnue}$. ` +
            `Il reste donc $${fr(moyenne * total)} - ${sommeConnue} = ${fr(manquante)}$.`,
          `Il a obtenu $${fr(manquante)}$. ⚠️ On ne fait PAS la moyenne des notes connues pour la comparer à ` +
            `$${fr(moyenne)}$ : c'est par la somme totale qu'on passe.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_stat_mediane — DANS UN TABLEAU D'EFFECTIFS : on cumule
     ═══════════════════════════════════════════════════════════════════
     L'item 1 donne six valeurs en ligne : il suffit de les ranger. Ici les
     valeurs ne sont PAS listées — elles sont groupées par effectif, et il faut
     cumuler pour savoir où tombe la valeur centrale. C'est la forme sous
     laquelle la médiane arrive vraiment (un tableau de notes de classe), et le
     geste n'a rien à voir avec le premier. */
  {
    kind: "template",
    id: "premiere_auto_mediane_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_indicateurs",
    microId: "auto_stat_mediane",
    difficulty: 4,
    theme: "neutral",
    hint: "Cumule les effectifs de gauche à droite jusqu'à atteindre la moitié de l'effectif total.",
    tags: [...TAGS, "mediane", "short"],
    generate: () => {
      const valeurs = pick([
        [8, 10, 12, 14],
        [6, 9, 12, 15],
        [7, 10, 13, 16],
        [5, 8, 11, 14],
      ] as const);
      // On tire les effectifs jusqu'à ce que l'effectif total soit PAIR et que
      // les deux valeurs centrales tombent dans la MÊME colonne : la médiane
      // est alors une valeur du tableau, sans moyenne à faire — c'est ce qui
      // garde le calcul mental. La boucle est bornée, avec un repli.
      let effectifs: number[] = [];
      let mediane = -1;
      let effectifTotal = 0;
      let cumuls: number[] = [];
      // La colonne se RETIENT ici, elle ne se recherche pas après coup : avec
      // `indexOf` sur un tuple `as const`, `tsc` a refusé la comparaison (type
      // littéral contre `number`) — et il avait raison, deux colonnes pourraient
      // porter la même valeur.
      let colonne = 0;
      for (let essai = 0; essai < 300; essai++) {
        const tirage = valeurs.map(() => randomInt(2, 8));
        const n = tirage.reduce((s, v) => s + v, 0);
        if (n % 2 !== 0) continue;
        const cum: number[] = [];
        let acc = 0;
        for (const e of tirage) {
          acc += e;
          cum.push(acc);
        }
        // Les rangs n/2 et n/2 + 1 : la colonne qui contient les DEUX.
        const rangBas = n / 2;
        const rangHaut = n / 2 + 1;
        const iBas = cum.findIndex((c) => c >= rangBas);
        const iHaut = cum.findIndex((c) => c >= rangHaut);
        if (iBas !== iHaut) continue;
        effectifs = tirage;
        effectifTotal = n;
        cumuls = cum;
        mediane = valeurs[iBas];
        colonne = iBas;
        break;
      }
      if (mediane < 0) {
        effectifs = [4, 4, 4, 4];
        effectifTotal = 16;
        cumuls = [4, 8, 12, 16];
        mediane = valeurs[1];
        colonne = 1;
      }
      return {
        text:
          `Le tableau ci-contre donne les notes des $${effectifTotal}$ élèves d'une classe. ` +
          `Quelle est la MÉDIANE de cette série ?`,
        format: "short",
        expected: [fr(mediane)],
        comparator: "number_equal",
        canvas: tableauEffectifs(valeurs, effectifs),
        explanation: exp(
          "La médiane partage la série ordonnée en deux moitiés de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, et au moins la moitié supérieures ou égales.",
          "Dans un tableau d'effectifs, les valeurs sont DÉJÀ rangées : on cumule les effectifs de gauche à droite pour trouver la colonne où tombent les valeurs centrales.",
          `L'effectif total est $${effectifTotal}$ : les deux valeurs centrales sont la ` +
            `$${effectifTotal / 2}^\\text{e}$ et la $${effectifTotal / 2 + 1}^\\text{e}$. ` +
            `Les effectifs cumulés valent $${cumuls.join("$, $")}$ : ces deux rangs tombent tous les deux dans la ` +
            `colonne de la note $${fr(mediane)}$` +
            (colonne > 0 ? ` (elle couvre les rangs $${cumuls[colonne - 1] + 1}$ à $${cumuls[colonne]}$).` : "."),
          `La médiane vaut $${fr(mediane)}$. ⚠️ Ce n'est PAS la note du milieu du tableau, ` +
            `ni la moyenne des quatre notes : ce sont les EFFECTIFS qui décident.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_stat_quartiles — $Q_3$, et le cas où $\frac{3n}{4}$ n'est pas entier
     ═══════════════════════════════════════════════════════════════════
     L'item 1 traite $Q_1$ sur un effectif de $8$ : $8/4 = 2$, le rang tombe
     juste. Deux choses changent ici — c'est $Q_3$, et le rang n'est PAS entier,
     donc il faut arrondir à l'entier SUPÉRIEUR. C'est la règle qu'on applique
     mal, et elle ne s'apprend pas en refaisant l'item 1. */
  {
    kind: "template",
    id: "premiere_auto_quartiles_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_indicateurs",
    microId: "auto_stat_quartiles",
    difficulty: 4,
    theme: "neutral",
    hint: "Calcule $\\dfrac{3n}{4}$. S'il n'est pas entier, $Q_3$ est la valeur du rang juste AU-DESSUS.",
    tags: [...TAGS, "quartiles", "short"],
    generate: () => {
      // n = 6 ou 10 : dans les deux cas 3n/4 vaut 4,5 ou 7,5 — jamais entier,
      // c'est tout l'objet de l'item.
      const n = pick([6, 10] as const);
      const depart = randomInt(2, 7);
      const pas = pick([1, 2, 3] as const);
      // Valeurs STRICTEMENT croissantes : le rang désigne alors une valeur sans
      // ambiguïté. Le petit bruit évite une suite arithmétique parfaite, où
      // l'élève pourrait deviner sans compter.
      const valeurs: number[] = [];
      let courant = depart;
      for (let i = 0; i < n; i++) {
        valeurs.push(courant);
        courant += pas + (i % 3 === 0 ? 1 : 0);
      }
      const rang = (3 * n) / 4;
      const rangArrondi = Math.ceil(rang);
      const q3 = valeurs[rangArrondi - 1];
      return {
        text:
          `Une série de $${n}$ valeurs est rangée dans l'ordre croissant ci-contre. ` +
          `Quel est son troisième quartile $Q_3$ ?`,
        format: "short",
        expected: [fr(q3)],
        comparator: "number_equal",
        canvas: canvasSerie([...valeurs], "Série rangée dans l'ordre croissant"),
        explanation: exp(
          "Le troisième quartile $Q_3$ est la plus petite valeur de la série ordonnée telle qu'au moins $75\\,\\%$ des données lui soient inférieures ou égales.",
          "On calcule $\\dfrac{3n}{4}$ : si ce nombre est entier, $Q_3$ est la valeur de ce rang ; sinon, c'est celle du rang immédiatement SUPÉRIEUR.",
          `Ici $\\dfrac{3 \\times ${n}}{4} = ${fr(rang)}$, qui n'est pas entier. On arrondit donc à ` +
            `$${rangArrondi}$ : $Q_3$ est la $${rangArrondi}^\\text{e}$ valeur de la série, soit $${fr(q3)}$.`,
          `$Q_3 = ${fr(q3)}$. ⚠️ On n'arrondit jamais vers le bas, et l'on ne fait pas la moyenne de deux ` +
            `valeurs : pour un quartile, le rang non entier monte à l'entier au-dessus.`
        ),
      };
    },
  },
];
