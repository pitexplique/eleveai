// lib/tutor-v4/questionBank/premiere/maths/lecture-graphique-renfort.ts
//
// LES SECONDS ITEMS DE LA LECTURE GRAPHIQUE · premiere · maths (29/11/2026)
// Lot 3 du chantier décrit dans `scripts/REPRISE-SECONDS-ITEMS-PREMIERE.md`.
//
// ⭐⭐ POURQUOI CE FICHIER. En mode complet, le coach oppose DEUX énoncés : une
// micro-compétence qui n'a qu'un générateur ne peut pas former de paire. Les 9
// micros de `lecture-graphique.bank.ts` qui n'avaient qu'un item en reçoivent
// ici un second.
//
// ⭐ CHAQUE SECOND ITEM ATTAQUE LA MICRO PAR UN AUTRE GESTE :
//
//   micro                          | item 1 (banque)                 | ici, le second
//   -------------------------------|---------------------------------|------------------------------------
//   auto_fct_reperer_graphique     | que mesure une graduation       | LIRE les coordonnées d'un point
//   auto_fct_appartenance_courbe   | l'ordonnée du point d'abscisse x| TESTER quatre points
//   auto_fct_estimer_seuil         | un seuil franchi vers le HAUT   | vers le BAS, le sens s'inverse
//   auto_fct_signe_graphique       | une DROITE, un intervalle       | une PARABOLE, entre les racines
//   auto_fct_variations_graphique  | sur quel intervalle décroissante| tout le TABLEAU de variations
//   auto_fct_lire_croissance       | comment ça AUGMENTE             | comment ça DIMINUE (3 allures)
//   auto_fct_lineaire_affine       | laquelle est une droite         | linéaire ou affine : proportionnel ?
//   auto_fct_tracer_droite         | le second point, en avançant de 1| avancer de $k$ : la pente comme DÉPLACEMENT
//   auto_fct_lire_equation_reduite | $y = ax + b$ à lire             | les CAS LIMITES : $a = 0$, $b = 0$
//
// ⛔ Les règles de la maison :
// · ici TOUT porte une figure — on ne peut pas lire un graphique sans
//   graphique, et la figure naît DANS le `generate()`, jamais à côté ;
// · les quatre choix doivent S'EXCLURE : exactement une proposition est vraie ;
// · la bonne réponse n'est ni la plus longue ni la plus courte ;
// · ⛔ jamais un « soit f(x) = … » nu : ces élèves lisent avant de calculer.
//
// Les helpers et les deux constructeurs de figure viennent de
// `lecture-graphique.bank.ts`, qui les exporte désormais : ils ne sont PAS
// recopiés (une copie dérive). `graphe` est en plus : les figures de cette
// banque-ci ont besoin d'un cadre choisi (un stock de 30 boîtes ne tient pas
// dans un repère qui s'arrête à $6$) et d'une horizontale de seuil.

import type { CanvasFigure, TutorBankItemV4 } from "@/lib/tutor-v4/types";
import {
  canvasDroite,
  exp,
  fr,
  makeChoices,
  pick,
} from "./lecture-graphique.bank";

const TAGS = ["premiere", "maths", "graphique", "renfort", "template"];

/** Un repère au cadre choisi, avec au besoin une horizontale de seuil. */
function graphe(opts: {
  titre?: string;
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  courbes: { id: string; type: "affine" | "quadratique"; a?: number; b?: number; c?: number }[];
  points?: { x: number; y: number; label?: string }[];
  seuil?: number;
}): CanvasFigure {
  return {
    kind: "fonctionGraphique",
    titre: opts.titre,
    xmin: opts.xmin,
    xmax: opts.xmax,
    ymin: opts.ymin,
    ymax: opts.ymax,
    grille: true,
    courbes: opts.courbes.map((c) => ({ ...c, couleur: "#0284c7" })),
    points: opts.points,
    ...(opts.seuil === undefined
      ? {}
      : { misesEnEvidence: [{ horizontale: { y: opts.seuil, couleur: "#e11d48" } }] }),
  };
}

/** « $2x$ », « $x$ », « $-x$ » : le coefficient $1$ ne s'écrit pas. */
function coefX(a: number): string {
  if (a === 1) return "x";
  if (a === -1) return "-x";
  return `${fr(a)}x`;
}

/** « $+ 3$ » ou « $- 3$ », pour la fin d'une équation réduite. */
function constante(b: number): string {
  return `${b >= 0 ? "+" : "-"} ${Math.abs(b)}`;
}

/** Le terme en $x$ d'un trinôme de coefficient dominant $1$ : « $+ x$ », « $- 2x$ ». */
function termeX(b: number): string {
  if (b === 1) return "+ x";
  if (b === -1) return "- x";
  return `${b >= 0 ? "+" : "-"} ${Math.abs(b)}x`;
}

function point(x: number, y: number): string {
  return `$(${fr(x)} \\, ; \\, ${fr(y)})$`;
}

export const lectureGraphiqueRenfortBank: TutorBankItemV4[] = [
  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_reperer_graphique — LIRE DES COORDONNÉES
     ═══════════════════════════════════════════════════════════════════
     L'item 1 demande ce que mesure une graduation : c'est le repérage AVANT
     toute lecture. Celui-ci fait la lecture elle-même, et les trois leurres
     sont les trois façons de la rater : intervertir les deux axes, ou n'en
     lire qu'un seul. */
  {
    kind: "template",
    id: "premiere_fct_reperer_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_lecture_graphique",
    microId: "auto_fct_reperer_graphique",
    difficulty: 2,
    theme: "neutral",
    hint: "L'abscisse se lit en premier, sur l'axe HORIZONTAL ; l'ordonnée ensuite, sur l'axe vertical.",
    tags: [...TAGS, "reperage", "qcm"],
    generate: () => {
      const a = pick([-2, -1, 1, 2] as const);
      const b = pick([-2, -1, 1, 2] as const);
      // ⛔ x ≠ 0 et y ≠ 0 : sinon deux leurres se confondent avec la bonne
      // réponse et le QCM tombe à trois lignes sans un mot.
      // ⛔ x ≠ y : sinon le leurre « coordonnées interverties » EST la bonne
      // réponse — le défaut le plus grave possible ici.
      const x = pick(
        ([-3, -2, -1, 1, 2, 3] as const).filter((v) => {
          const img = a * v + b;
          return img !== 0 && img !== v && Math.abs(img) <= 6;
        })
      );
      const y = a * x + b;
      return {
        text:
          `Dans le repère ci-contre, un point $A$ a été marqué. ` +
          `Quelles sont ses coordonnées ?`,
        format: "qcm",
        choices: makeChoices(point(x, y), [point(y, x), point(0, y), point(x, 0)]),
        expected: [point(x, y)],
        comparator: "mcq_exact",
        canvas: canvasDroite(a, b, {
          titre: "Repère orthogonal",
          points: [{ x, y, label: "A" }],
        }),
        explanation: exp(
          "Les coordonnées d'un point s'écrivent toujours dans le même ordre : l'abscisse (sur l'axe horizontal), puis l'ordonnée (sur l'axe vertical).",
          "On descend du point jusqu'à l'axe horizontal pour lire l'abscisse, puis on va jusqu'à l'axe vertical pour l'ordonnée.",
          `En descendant de $A$ sur l'axe horizontal, on lit $${fr(x)}$ : c'est l'abscisse. ` +
            `En allant de $A$ vers l'axe vertical, on lit $${fr(y)}$ : c'est l'ordonnée.`,
          `Le point $A$ a pour coordonnées ${point(x, y)}. ⚠️ Intervertir les deux nombres donne ` +
            `${point(y, x)}, un point tout à fait différent.`
        ),
        choiceDiagnostics: [
          { choice: point(y, x), cause: "a interverti abscisse et ordonnée" },
          { choice: point(0, y), cause: "n'a lu que l'axe vertical" },
          { choice: point(x, 0), cause: "n'a lu que l'axe horizontal" },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_appartenance_courbe — TESTER QUATRE POINTS
     ═══════════════════════════════════════════════════════════════════
     L'item 1 fournit l'abscisse et fait calculer l'ordonnée : un seul calcul,
     dans un seul sens. Ici il faut éprouver quatre points, donc savoir ce que
     « appartenir à la courbe » veut dire — et c'est le geste de l'épreuve
     (« le point A appartient-il à la courbe ? »). La figure permet aussi de
     vérifier à l'œil : les deux routes mènent au but. */
  {
    kind: "template",
    id: "premiere_fct_appartenance_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_lecture_graphique",
    microId: "auto_fct_appartenance_courbe",
    difficulty: 3,
    theme: "neutral",
    hint: "Un point appartient à la courbe si, en remplaçant $x$ par son abscisse, on retrouve son ordonnée.",
    tags: [...TAGS, "courbe", "qcm"],
    generate: () => {
      const b = pick([-2, -1, 1, 2] as const);
      const c = pick([-2, -1, 1, 2] as const);
      // ⛔⛔ x ≠ 0 — MESURÉ, pas deviné (29/11, `--controle`, 600 tirages).
      // En $x = 0$, trois des quatre leurres d'erreur s'effondrent d'un coup :
      // « le carré oublié » et « l'erreur de signe sur le terme en x » donnent
      // la bonne réponse, et « l'opposé de l'abscisse » aussi. Avec $c = -1$ le
      // leurre de secours tombait en plus sur celui de la constante, et
      // `makeChoices` dédoublonnait : le QCM sortait à TROIS choix, sans un mot.
      const x = pick([-2, -1, 1, 2] as const);
      const f = (t: number) => t * t + b * t + c;
      const y = f(x);
      // Les trois leurres portent des erreurs réelles, et chacun est VÉRIFIÉ
      // hors de la courbe : un leurre qui tomberait dessus ferait deux bonnes
      // réponses — et `makeChoices` dédoublonne en silence s'il tombe sur un
      // autre (piège payé au lot 1).
      const leurres: string[] = [];
      const candidats = [
        { x, y: x + b * x + c }, // le carré oublié
        { x, y: x * x + b * x - c }, // erreur de signe sur la constante
        { x, y: x * x - b * x + c }, // erreur de signe sur le terme en x
        { x: -x, y }, // a lu l'opposé de l'abscisse
        { x, y: y + 2 },
        { x, y: y - 3 },
        { x, y: y + 5 },
        { x, y: y - 4 },
      ];
      for (const p of candidats) {
        if (p.y === f(p.x)) continue;
        const s = point(p.x, p.y);
        if (s !== point(x, y) && !leurres.includes(s)) leurres.push(s);
        if (leurres.length === 3) break;
      }
      return {
        text:
          `La courbe ci-contre a pour équation $y = x^2 ${termeX(b)} ${constante(c)}$. ` +
          `Parmi ces quatre points, lequel appartient à la courbe ?`,
        format: "qcm",
        choices: makeChoices(point(x, y), leurres),
        expected: [point(x, y)],
        comparator: "mcq_exact",
        canvas: graphe({
          titre: "La courbe de f",
          xmin: -5,
          xmax: 5,
          ymin: -8,
          ymax: 12,
          courbes: [{ id: "f", type: "quadratique", a: 1, b, c }],
        }),
        explanation: exp(
          "Un point appartient à une courbe lorsque ses coordonnées VÉRIFIENT son équation.",
          "Pour chaque point proposé, on remplace $x$ par son abscisse et l'on regarde si le calcul redonne son ordonnée.",
          `Pour l'abscisse $${fr(x)}$ : $(${fr(x)})^2 ${termeX(b)} ${constante(c)}$, ` +
            `c'est-à-dire $${fr(x * x)} ${b * x >= 0 ? "+" : "-"} ${Math.abs(b * x)} ${constante(c)} = ${fr(y)}$. ` +
            `L'ordonnée doit donc valoir $${fr(y)}$.`,
          `Seul ${point(x, y)} appartient à la courbe. Sur le graphique, c'est le seul des quatre points ` +
            `qui tombe exactement sur le tracé.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_estimer_seuil — LE SEUIL FRANCHI VERS LE BAS
     ═══════════════════════════════════════════════════════════════════
     L'item 1 fait monter une droite jusqu'à un seuil. Ici elle DESCEND, et le
     sens s'inverse : il ne s'agit plus de « à partir de quand est-ce assez »
     mais de « à partir de quand n'est-ce plus assez ». Le seuil est tracé sur
     la figure, et le franchissement ne tombe JAMAIS sur un jour entier — sinon
     « le jour où l'on est exactement au seuil » rendrait la réponse ambiguë. */
  {
    kind: "template",
    id: "premiere_fct_seuil_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_lecture_graphique",
    microId: "auto_fct_estimer_seuil",
    difficulty: 3,
    theme: "neutral",
    hint: "Repère la droite horizontale du seuil, puis cherche le premier jour entier où le stock est EN DESSOUS.",
    tags: [...TAGS, "seuil", "short"],
    generate: () => {
      // Le stock de départ, la consommation et le seuil vont ENSEMBLE : tirés
      // séparément, ils donnaient des infirmeries qui consomment plus qu'elles
      // ne possèdent (le piège « ballon de 20 kg » du lot 2).
      const cas = pick([
        { stock: 30, parJour: 4, seuil: 12 },
        { stock: 24, parJour: 3, seuil: 10 },
        { stock: 40, parJour: 6, seuil: 15 },
        { stock: 36, parJour: 7, seuil: 10 },
        { stock: 28, parJour: 5, seuil: 9 },
        { stock: 45, parJour: 8, seuil: 12 },
      ] as const);
      const jour = Math.ceil((cas.stock - cas.seuil) / cas.parJour);
      const veille = cas.stock - cas.parJour * (jour - 1);
      const leJour = cas.stock - cas.parJour * jour;
      return {
        text:
          `Le graphique ci-contre donne le stock de boîtes de masques d'une infirmerie, jour après jour. ` +
          `La droite horizontale marque le seuil de $${cas.seuil}$ boîtes : en dessous, l'infirmière doit ` +
          `repasser commande. À partir de quel JOUR le stock passe-t-il sous ce seuil ?`,
        format: "short",
        expected: [String(jour)],
        comparator: "number_equal",
        canvas: graphe({
          titre: "Stock de boîtes de masques",
          xmin: 0,
          // ⛔ Le cadre s'arrête AVANT que la droite ne passe sous zéro — mesuré
          // par `scripts/extraire-figures-banque.ts` (29/11) : avec
          // `ceil(stock/parJour) + 1`, elle descendait jusqu'à $-13$ boîtes. Un
          // SVG coupe ce qui dépasse sans un mot, mais un stock NÉGATIF n'a pas
          // de sens — et c'est l'élève qui lit la figure.
          xmax: Math.floor(cas.stock / cas.parJour),
          ymin: 0,
          ymax: cas.stock + 5,
          courbes: [{ id: "stock", type: "affine", a: -cas.parJour, b: cas.stock }],
          seuil: cas.seuil,
        }),
        explanation: exp(
          "Franchir un seuil vers le bas, c'est passer SOUS une ordonnée donnée : on cherche l'abscisse à partir de laquelle la courbe est en dessous de l'horizontale.",
          "On lit le stock jour après jour et l'on s'arrête au premier qui passe sous la ligne.",
          `Le stock part de $${cas.stock}$ boîtes et perd $${cas.parJour}$ boîtes par jour. ` +
            `Au jour $${jour - 1}$ il reste $${veille}$ boîtes, encore au-dessus de $${cas.seuil}$ ; ` +
            `au jour $${jour}$ il n'en reste que $${leJour}$, en dessous du seuil.`,
          `C'est à partir du jour $${jour}$ que le stock passe sous le seuil. ⚠️ Ici la droite DESCEND : ` +
            `la zone des solutions est à DROITE du croisement, pas à gauche comme pour une droite qui monte.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_signe_graphique — UNE PARABOLE : négatif ENTRE les racines
     ═══════════════════════════════════════════════════════════════════
     L'item 1 lit le signe d'une DROITE : une seule frontière, un seul côté.
     Une parabole en a deux, et c'est là que tout se joue — « entre les
     racines » ou « de part et d'autre » selon le sens de la question. Le leurre
     le plus long est justement l'intervalle complémentaire, celui où la
     fonction est POSITIVE. */
  {
    kind: "template",
    id: "premiere_fct_signe_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_resolution_graphique",
    microId: "auto_fct_signe_graphique",
    difficulty: 4,
    theme: "neutral",
    hint: "Repère les deux points où la courbe coupe l'axe horizontal : entre eux, est-elle au-dessus ou en dessous ?",
    tags: [...TAGS, "signe", "qcm"],
    generate: () => {
      const r1 = pick([-3, -2, -1, 0, 1] as const);
      const ecart = pick([2, 3, 4] as const);
      const r2 = r1 + ecart;
      // f(x) = (x − r1)(x − r2), développée : x² − (r1+r2)x + r1·r2. Tournée
      // vers le haut, elle est donc NÉGATIVE entre ses deux racines.
      const correct = `$[${fr(r1)} \\, ; \\, ${fr(r2)}]$`;
      return {
        text: `La courbe ci-contre représente une fonction $f$. Sur quel intervalle $f$ est-elle NÉGATIVE ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          `$]-\\infty \\, ; \\, ${fr(r1)}]$`,
          `$[${fr(r2)} \\, ; \\, +\\infty[$`,
          `$]-\\infty \\, ; \\, ${fr(r1)}] \\cup [${fr(r2)} \\, ; \\, +\\infty[$`,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: graphe({
          titre: "La courbe de f",
          xmin: r1 - 2,
          xmax: r2 + 2,
          ymin: -5,
          ymax: 2 * (2 + ecart) + 2,
          courbes: [{ id: "f", type: "quadratique", a: 1, b: -(r1 + r2), c: r1 * r2 }],
        }),
        explanation: exp(
          "$f(x) \\leq 0$ signifie que le point de la courbe est EN DESSOUS de l'axe des abscisses.",
          "On repère les deux points où la courbe coupe cet axe, puis on regarde de quel côté elle plonge.",
          `La courbe coupe l'axe en $x = ${fr(r1)}$ et en $x = ${fr(r2)}$. Entre ces deux valeurs, elle passe ` +
            `sous l'axe (son point le plus bas est entre les deux) ; à l'extérieur, elle remonte au-dessus.`,
          `$f$ est négative sur $[${fr(r1)} \\, ; \\, ${fr(r2)}]$. ⚠️ L'autre intervalle, ` +
            `$]-\\infty \\, ; \\, ${fr(r1)}] \\cup [${fr(r2)} \\, ; \\, +\\infty[$, est celui où elle est POSITIVE.`
        ),
        choiceDiagnostics: [
          {
            choice: `$]-\\infty \\, ; \\, ${fr(r1)}] \\cup [${fr(r2)} \\, ; \\, +\\infty[$`,
            cause: "a donné l'intervalle où la fonction est positive, l'exact contraire",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_variations_graphique — TOUT LE TABLEAU, d'un coup
     ═══════════════════════════════════════════════════════════════════
     L'item 1 demande UN intervalle, celui où la fonction décroît. Ici il faut
     décrire la courbe entière, donc lire l'abscisse du sommet ET les deux sens
     dans le bon ordre. Le leurre central place le changement en $0$ : c'est
     l'élève qui a vu le creux sans lire son abscisse. */
  {
    kind: "template",
    id: "premiere_fct_variations_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_resolution_graphique",
    microId: "auto_fct_variations_graphique",
    difficulty: 3,
    theme: "neutral",
    hint: "Parcours la courbe de GAUCHE à DROITE, et note où elle change de sens.",
    tags: [...TAGS, "variations", "qcm"],
    generate: () => {
      const versLeHaut = Math.random() < 0.5;
      const a = versLeHaut ? 0.5 : -0.5;
      // ⛔ sommet ≠ 0 : sinon le leurre « changement en 0 » serait juste.
      const sommet = pick([-1, 1] as const);
      // Le sommet vaut 0 vers le haut, 8 vers le bas : la courbe reste dans le
      // cadre sur [-3 ; 3] dans les deux cas.
      const k = versLeHaut ? 0 : 8;
      const sens = (premier: string, second: string, borne: number | string) =>
        `$f$ est ${premier} sur $[-3 \\, ; \\, ${borne}]$, puis ${second} sur $[${borne} \\, ; \\, 3]$`;
      const correct = versLeHaut
        ? sens("décroissante", "croissante", fr(sommet))
        : sens("croissante", "décroissante", fr(sommet));
      return {
        text:
          `La courbe ci-contre représente une fonction $f$ sur l'intervalle $[-3 \\, ; \\, 3]$. ` +
          `Comment varie-t-elle ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          versLeHaut
            ? sens("croissante", "décroissante", fr(sommet))
            : sens("décroissante", "croissante", fr(sommet)),
          versLeHaut
            ? sens("décroissante", "croissante", 0)
            : sens("croissante", "décroissante", 0),
          versLeHaut
            ? "$f$ est croissante sur tout l'intervalle $[-3 \\, ; \\, 3]$"
            : "$f$ est décroissante sur tout l'intervalle $[-3 \\, ; \\, 3]$",
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: graphe({
          titre: "La courbe de f",
          xmin: -3,
          xmax: 3,
          ymin: versLeHaut ? -1 : -1,
          ymax: 9,
          // a(x − sommet)² + k, développé : ax² − 2a·sommet·x + a·sommet² + k.
          courbes: [
            {
              id: "f",
              type: "quadratique",
              a,
              b: -2 * a * sommet,
              c: a * sommet * sommet + k,
            },
          ],
        }),
        explanation: exp(
          "Lire un tableau de variations sur une courbe, c'est la parcourir de gauche à droite et noter les intervalles où elle monte et ceux où elle descend.",
          "On cherche d'abord l'abscisse du point où le sens change — le sommet —, puis on dit le sens de chaque côté.",
          `Le sommet de la courbe a pour abscisse $${fr(sommet)}$ (et non $0$ : il est décalé). ` +
            `À gauche de $${fr(sommet)}$ la courbe ${versLeHaut ? "descend" : "monte"}, à droite elle ${versLeHaut ? "monte" : "descend"}.`,
          `${correct}. ⚠️ Le sommet ne tombe presque jamais sur l'axe vertical : il faut LIRE son abscisse, ` +
            `pas la supposer nulle.`
        ),
        choiceDiagnostics: [
          {
            choice: versLeHaut
              ? sens("décroissante", "croissante", 0)
              : sens("croissante", "décroissante", 0),
            cause: "a bien vu les deux sens, mais placé le changement en 0 sans lire l'abscisse du sommet",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_lire_croissance — COMMENT ÇA DIMINUE (trois allures)
     ═══════════════════════════════════════════════════════════════════
     L'item 1 fait dire comment une grandeur AUGMENTE. Une baisse se lit à
     l'envers, et c'est là qu'on se trompe : une courbe qui descend de moins en
     moins vite « a l'air de s'arrêter », une courbe qui descend de plus en plus
     vite « a l'air de tomber ». Trois allures tirées au sort, un même
     contexte — le réservoir ne trahit pas la réponse. */
  {
    kind: "template",
    id: "premiere_fct_lire_croissance_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_resolution_graphique",
    microId: "auto_fct_lire_croissance",
    difficulty: 4,
    theme: "neutral",
    hint: "Compare la baisse de la première heure à celle de la dernière : est-elle plus forte, plus faible, ou la même ?",
    tags: [...TAGS, "croissance", "qcm"],
    generate: () => {
      const allure = pick(["constante", "ralentit", "accelere"] as const);
      const REPONSES = {
        constante: "elle diminue à vitesse constante",
        ralentit: "elle diminue de moins en moins vite",
        accelere: "elle diminue de plus en plus vite",
      } as const;
      // Les trois courbes descendent de $9$ m à environ $1$ m sur $[0 ; 5]$ :
      // seule leur COURBURE distingue les trois réponses.
      //   ralentit : sommet à droite de la fenêtre (x = 6), branche descendante
      //              qui s'aplatit ;  accelere : sommet à gauche (x = -1),
      //              branche qui plonge.
      const courbe =
        allure === "constante"
          ? { id: "h", type: "affine" as const, a: -1.5, b: 9 }
          : allure === "ralentit"
            ? { id: "h", type: "quadratique" as const, a: 0.2, b: -2.4, c: 8.2 }
            : { id: "h", type: "quadratique" as const, a: -0.25, b: -0.5, c: 8.75 };
      return {
        text:
          `Le graphique ci-contre donne la hauteur d'eau d'un réservoir qui se vide, ` +
          `heure après heure (en mètres). Comment cette hauteur DIMINUE-t-elle ?`,
        format: "qcm",
        choices: makeChoices(REPONSES[allure], [
          REPONSES.constante,
          REPONSES.ralentit,
          REPONSES.accelere,
          "elle diminue puis se met à augmenter",
        ]),
        expected: [REPONSES[allure]],
        comparator: "mcq_exact",
        canvas: graphe({
          titre: "Hauteur d'eau du réservoir (en m)",
          xmin: 0,
          xmax: 5,
          ymin: 0,
          ymax: 10,
          courbes: [courbe],
        }),
        explanation: exp(
          "Dire qu'une grandeur diminue ne suffit pas : il faut dire COMMENT, c'est-à-dire si la baisse est régulière, de plus en plus forte, ou de plus en plus faible.",
          "On compare la baisse sur la première heure à la baisse sur la dernière, en lisant deux écarts sur le graphique.",
          allure === "constante"
            ? "La courbe est une droite : chaque heure fait baisser la hauteur de la même quantité, du début à la fin."
            : allure === "ralentit"
              ? "La courbe s'aplatit vers la droite : la baisse de la dernière heure est beaucoup plus petite que celle de la première."
              : "La courbe plonge de plus en plus : la baisse de la dernière heure est beaucoup plus grande que celle de la première.",
          `${REPONSES[allure].charAt(0).toUpperCase()}${REPONSES[allure].slice(1)}. ` +
            `⚠️ Une courbe qui descend peut le faire de trois façons : c'est sa COURBURE qu'on lit, pas son sens.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_lineaire_affine — PROPORTIONNEL, ou pas ?
     ═══════════════════════════════════════════════════════════════════
     L'item 1 distingue une droite d'une courbe. Mais le micro dit « linéaire
     ET affine » : la vraie difficulté est entre les deux, et elle tient à un
     seul point — l'origine. « C'est une droite, donc c'est proportionnel » est
     l'erreur la plus répandue du collège au lycée, et elle est ici un leurre. */
  {
    kind: "template",
    id: "premiere_fct_affine_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_droites",
    microId: "auto_fct_lineaire_affine",
    difficulty: 3,
    theme: "neutral",
    hint: "Une situation est proportionnelle si « zéro article » coûte « zéro euro » : regarde où la droite part.",
    tags: [...TAGS, "affine", "qcm"],
    generate: () => {
      const a = pick([2, 3] as const);
      const fraisFixes = pick([0, 2, 3] as const);
      const proportionnel = fraisFixes === 0;
      const PROPORTIONNEL = "Le prix est proportionnel au nombre d'articles";
      const PAS_CROISSANTE = "Le prix n'est pas proportionnel car la droite est croissante";
      const INCONNU = "On ne peut pas savoir : il faudrait connaître l'équation réduite de la droite";
      const correct = proportionnel
        ? PROPORTIONNEL
        : `Le prix n'est pas proportionnel : il y a $${fraisFixes}$ € de frais fixes`;
      return {
        text:
          `Le graphique ci-contre donne le prix payé (en euros) en fonction du nombre d'articles achetés. ` +
          `Que peut-on dire de cette situation ?`,
        format: "qcm",
        choices: makeChoices(correct, [
          proportionnel
            ? "Le prix n'est pas proportionnel : la droite ne passe pas par l'origine"
            : PROPORTIONNEL,
          PAS_CROISSANTE,
          INCONNU,
        ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: graphe({
          titre: "Prix payé (en euros)",
          xmin: 0,
          xmax: 5,
          ymin: 0,
          ymax: 5 * a + fraisFixes + 2,
          courbes: [{ id: "p", type: "affine", a, b: fraisFixes }],
        }),
        explanation: exp(
          "Une fonction LINÉAIRE ($x \\mapsto ax$) traduit une proportionnalité : sa droite passe par l'origine. Une fonction AFFINE ($x \\mapsto ax + b$ avec $b \\neq 0$) ne traduit pas une proportionnalité, même si sa représentation est aussi une droite.",
          "On regarde l'ordonnée de la droite pour $0$ article : c'est elle qui tranche.",
          proportionnel
            ? `Pour $0$ article, on lit $0$ € : la droite part de l'origine. Le prix est donc $${a}$ € par article, sans supplément.`
            : `Pour $0$ article, on lit déjà $${fraisFixes}$ € : la droite ne part pas de l'origine. ` +
              `Le prix s'écrit $${a}x + ${fraisFixes}$, avec $${fraisFixes}$ € à payer dans tous les cas.`,
          proportionnel
            ? `Le prix est bien proportionnel au nombre d'articles. ⚠️ Mais une droite ne suffit pas à l'affirmer : il faut qu'elle passe par l'origine.`
            : `Le prix n'est PAS proportionnel, malgré la droite. ⚠️ « C'est une droite donc c'est proportionnel » est faux : ` +
              `avec des frais fixes, doubler le nombre d'articles ne double pas le prix.`
        ),
        choiceDiagnostics: [
          {
            choice: PAS_CROISSANTE,
            cause: "une situation proportionnelle est croissante elle aussi : ce n'est pas le critère",
          },
          {
            choice: INCONNU,
            cause: "le graphique suffit : il montre l'ordonnée pour 0 article",
          },
        ],
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_tracer_droite — LA PENTE COMME DÉPLACEMENT
     ═══════════════════════════════════════════════════════════════════
     L'item 1 calcule l'image de $1$ pour placer un second point. Ici on avance
     de PLUSIEURS unités : le coefficient directeur n'est plus un nombre à
     calculer, c'est une consigne de déplacement — et c'est ce geste-là qui sert
     quand on trace la droite sur sa copie, où avancer de $1$ donne un segment
     trop court pour tracer. */
  {
    kind: "template",
    id: "premiere_fct_tracer_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_droites",
    microId: "auto_fct_tracer_droite",
    difficulty: 3,
    theme: "neutral",
    hint: "Le coefficient directeur donne la variation pour UNE unité : pour $k$ unités, elle est $k$ fois plus grande.",
    tags: [...TAGS, "droite", "short"],
    generate: () => {
      const a = pick([-2, -1, 1, 2] as const);
      const b = pick([-2, -1, 1, 2] as const);
      const pas = pick([2, 3, 4] as const);
      const variation = a * pas;
      return {
        text:
          `On a tracé ci-contre la droite d'équation $y = ${coefX(a)} ${constante(b)}$. ` +
          `On part d'un point de cette droite et l'on avance de $${pas}$ unités vers la droite. ` +
          `De combien l'ordonnée varie-t-elle ? (un nombre, négatif si elle diminue)`,
        format: "short",
        expected: [fr(variation)],
        comparator: "number_equal",
        canvas: canvasDroite(a, b, { titre: "La droite (d)" }),
        explanation: exp(
          "Le coefficient directeur d'une droite est la variation de l'ordonnée quand l'abscisse augmente de $1$. Cette variation est PROPORTIONNELLE au déplacement horizontal.",
          "On multiplie le coefficient directeur par le nombre d'unités parcourues.",
          `Le coefficient directeur vaut $${fr(a)}$ : pour $1$ unité, l'ordonnée ${a > 0 ? "monte" : "descend"} de $${fr(Math.abs(a))}$. ` +
            `Pour $${pas}$ unités, elle ${variation > 0 ? "monte" : "descend"} de $${fr(a)} \\times ${pas} = ${fr(variation)}$.`,
          `L'ordonnée varie de $${fr(variation)}$. ⚠️ L'ordonnée à l'origine $${fr(b)}$ ne sert à RIEN ici : ` +
            `un déplacement ne dépend que de la pente, pas du point de départ.`
        ),
      };
    },
  },

  /* ═══════════════════════════════════════════════════════════════════
     auto_fct_lire_equation_reduite — LES DEUX CAS LIMITES
     ═══════════════════════════════════════════════════════════════════
     L'item 1 écarte expressément $a = 0$ et $b = 0$, pour que ses quatre
     leurres restent distincts. Ce sont justement les deux cas où l'on se
     trompe : une droite horizontale, dont on écrit « $x = 3$ » au lieu de
     « $y = 3$ », et une droite par l'origine, dont on oublie qu'elle n'a pas
     de terme constant. */
  {
    kind: "template",
    id: "premiere_fct_equation_reduite_tpl_2",
    niveau: "premiere",
    matiere: "maths",
    notionId: "auto_droites",
    microId: "auto_fct_lire_equation_reduite",
    difficulty: 3,
    theme: "neutral",
    hint: "Dans $y = ax + b$, $a$ est ce qu'on monte en avançant de $1$, et $b$ l'ordonnée du point d'abscisse $0$. L'un des deux peut être nul.",
    tags: [...TAGS, "droite", "qcm"],
    generate: () => {
      const horizontale = Math.random() < 0.5;
      const k = pick([-3, -2, 2, 3] as const);
      const correct = horizontale ? `$y = ${fr(k)}$` : `$y = ${fr(k)}x$`;
      return {
        text: `Quelle est l'équation réduite de la droite tracée ci-contre ?`,
        format: "qcm",
        // ⚠️ `constante(k)` et jamais `+ ${k}` : avec $k$ négatif, on écrivait
        // « $y = x + -2$ » (vu à la relecture, 29/11 — aucun vérificateur ne
        // lit une notation).
        choices: horizontale
          ? makeChoices(correct, [
              `$x = ${fr(k)}$`,
              `$y = ${fr(k)}x$`,
              `$y = x ${constante(k)}$`,
            ])
          : makeChoices(correct, [
              `$y = ${fr(k)}$`,
              `$y = x ${constante(k)}$`,
              `$y = ${fr(k)}x ${constante(k)}$`,
            ]),
        expected: [correct],
        comparator: "mcq_exact",
        canvas: horizontale
          ? canvasDroite(0, k, { titre: "La droite (d)" })
          : canvasDroite(k, 0, { titre: "La droite (d)" }),
        explanation: exp(
          "Toute droite non verticale a une équation réduite de la forme $y = ax + b$. Le coefficient $a$ ou le nombre $b$ peut être NUL : le terme correspondant disparaît alors de l'écriture.",
          "On lit l'ordonnée à l'origine, puis la montée pour une unité d'avance.",
          horizontale
            ? `La droite est horizontale : en avançant de $1$, on ne monte pas du tout, donc $a = 0$. ` +
              `Elle coupe l'axe vertical en $${fr(k)}$, donc $b = ${fr(k)}$. L'équation est $y = 0 \\times x ${constante(k)}$, ` +
              `que l'on écrit simplement $y = ${fr(k)}$.`
            : `La droite passe par l'origine : pour $x = 0$ on lit $y = 0$, donc $b = 0$. ` +
              `En avançant de $1$, on ${k > 0 ? "monte" : "descend"} de $${fr(Math.abs(k))}$, donc $a = ${fr(k)}$. ` +
              `L'équation est $y = ${fr(k)}x + 0$, que l'on écrit $y = ${fr(k)}x$.`,
          horizontale
            ? `Son équation réduite est $y = ${fr(k)}$. ⚠️ $x = ${fr(k)}$ désignerait une droite VERTICALE, ` +
              `qui n'est d'ailleurs la représentation d'aucune fonction.`
            : `Son équation réduite est $y = ${fr(k)}x$. C'est une fonction LINÉAIRE : la droite d'une proportionnalité.`
        ),
        choiceDiagnostics: horizontale
          ? [
              {
                choice: `$x = ${fr(k)}$`,
                cause: "a nommé la droite horizontale comme une verticale : c'est $y$ qui est constant",
              },
            ]
          : [
              {
                choice: `$y = ${fr(k)}x ${constante(k)}$`,
                cause: "a ajouté un terme constant alors que la droite passe par l'origine",
              },
            ],
      };
    },
  },
];
