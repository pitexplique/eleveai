// lib/tutor-v4/types_canvas.ts

export type TriangleCanvasPointLabel = "A" | "B" | "C";
export type TriangleCanvasSideLabel = "AB" | "BC" | "CA";

export type QuadrilatereCanvasPointLabel = "A" | "B" | "C" | "D";
export type QuadrilatereCanvasSideLabel =
  | "AB" | "BA"
  | "BC" | "CB"
  | "CD" | "DC"
  | "DA" | "AD"
  | "AC" | "CA"
  | "BD" | "DB";

export type FigureLibreCanvasGridCell = [row: number, col: number];
export type FigureLibreCanvasGridPoint = [row: number, col: number];

export type TriangleCanvasData = {
  kind: "triangle";
  size?: { width?: number; height?: number };
  points: {
    A: { x: number; y: number };
    B: { x: number; y: number };
    C: { x: number; y: number };
  };
  display?: {
    showPoints?: boolean;
    showLabels?: boolean;
    showSides?: boolean;
    showAngles?: boolean;
    /** Noms et longueurs hors du triangle, angles sur la bissectrice, sans cache blanc sur les côtés. */
    legendesDehors?: boolean;
  };
  labels?: Partial<Record<TriangleCanvasPointLabel, string>>;
  angleLabels?: Partial<Record<TriangleCanvasPointLabel, string>>;
  sideLabels?: Partial<Record<TriangleCanvasSideLabel, string>>;
  marks?: {
    rightAngleAt?: TriangleCanvasPointLabel;
    equalSides?: Array<[TriangleCanvasSideLabel, TriangleCanvasSideLabel]>;
    equalAngles?: Array<[TriangleCanvasPointLabel, TriangleCanvasPointLabel]>;
  };
  /**
   * LA HAUTEUR, tracée depuis un sommet jusqu'à son pied sur le côté opposé
   * (projection orthogonale), en pointillés, avec la marque d'angle droit.
   *
   * ⛔ Sans elle, « la hauteur est perpendiculaire à la base » restait du texte
   * sous un triangle qui n'en montrait aucune — alors que c'est LA difficulté
   * de l'aire au collège : l'élève prend le côté oblique. Le pied peut tomber
   * hors du segment (triangle obtusangle) : le côté est alors prolongé en
   * pointillés, ce qui est justement le cas que personne ne dessine.
   */
  height?: {
    fromVertex: TriangleCanvasPointLabel;
    label?: string;
    baseLabel?: string;
  };
};

export type ThalesCanvasPointLabel = "A" | "B" | "C" | "M" | "N";

export type ThalesCanvasData = {
  kind: "thales";
  variant: "triangle" | "papillon";
  size?: { width?: number; height?: number };
  points?: Partial<Record<ThalesCanvasPointLabel, { x: number; y: number }>>;
  labels?: Partial<Record<ThalesCanvasPointLabel, string>>;
  sideLabels?: Partial<
    Record<"AB" | "AC" | "BC" | "AM" | "AN" | "MN" | "BM" | "CN", string>
  >;
  formula?: string;
  display?: {
    showPoints?: boolean;
    showLabels?: boolean;
    showSideLabels?: boolean;
    showParallelMarks?: boolean;
    highlightParallel?: boolean;
    highlightRatios?: boolean;
    showFormula?: boolean;
  };
  colors?: {
    triangleStroke?: string;
    parallelStroke?: string;
    pointFill?: string;
    labelFill?: string;
    sideLabelFill?: string;
    highlightStroke?: string;
  };
};

export type QuadrilatereCanvasData = {
  kind: "quadrilatere";
  size?: { width?: number; height?: number };
  points: {
    A: { x: number; y: number };
    B: { x: number; y: number };
    C: { x: number; y: number };
    D: { x: number; y: number };
  };
  display?: {
    showPoints?: boolean;
    showLabels?: boolean;
    showSides?: boolean;
    showAngles?: boolean;
    showDiagonals?: boolean;
  };
  labels?: Partial<Record<QuadrilatereCanvasPointLabel, string>>;
  angleLabels?: Partial<Record<QuadrilatereCanvasPointLabel, string>>;
  sideLabels?: Partial<Record<QuadrilatereCanvasSideLabel, string>>;
  marks?: {
    rightAnglesAt?: QuadrilatereCanvasPointLabel[];
    equalSides?: Array<[QuadrilatereCanvasSideLabel, QuadrilatereCanvasSideLabel]>;
    equalAngles?: Array<[QuadrilatereCanvasPointLabel, QuadrilatereCanvasPointLabel]>;
    parallelSides?: Array<[QuadrilatereCanvasSideLabel, QuadrilatereCanvasSideLabel]>;
  };
  /**
   * LA HAUTEUR d'un parallélogramme : du sommet indiqué, perpendiculairement
   * à la base `onSide`, en pointillés et avec la marque d'angle droit. Même
   * raison qu'au triangle — « aire = base × hauteur » ne veut rien dire tant
   * que la hauteur n'est pas SUR le dessin, et l'élève prend le côté oblique.
   */
  height?: {
    fromVertex: QuadrilatereCanvasPointLabel;
    onSide: QuadrilatereCanvasSideLabel;
    label?: string;
  };
};

export type FigureLibreCanvasData = {
  kind: "figure_libre";
  size?: {
    width?: number;
    height?: number;
    cellSize?: number;
    padding?: number;
  };
  grid: {
    rows: number;
    cols: number;
    filledCells: FigureLibreCanvasGridCell[];
  };
  display?: {
    showGrid?: boolean;
    showFilled?: boolean;
    showCellLabels?: boolean;
    showPerimeter?: boolean;
    showVertices?: boolean;
    showVertexLabels?: boolean;
  };
  colors?: {
    filled?: string;
    grid?: string;
    border?: string;
    perimeter?: string;
    vertex?: string;
    vertexLabel?: string;
  };
  perimeterPath?: FigureLibreCanvasGridPoint[];
  vertices?: Record<string, FigureLibreCanvasGridPoint>;
};

export type NumberLineCanvasPoint = {
  value: number;
  label?: string;
  color?: string;
  /** Écrit sous l'axe, à l'aplomb du point (l'autre écriture du nombre). */
  below?: string;
};

/**
 * ⭐ UN INTERVALLE POSÉ SUR LA DROITE (21/09/2026, feuilles d'inéquations et
 * d'intervalles de seconde). Un segment épais coloré, un crochet à chaque borne
 * — tourné vers l'intérieur si la borne est comprise, vers l'extérieur sinon,
 * comme on l'écrit « [2 ; 5[ » — et une flèche au bout pour l'infini.
 * `de` ou `a` absents = −∞ ou +∞. La même règle que l'écriture : l'élève lit
 * sur le dessin le crochet qu'il doit écrire.
 */
export type NumberLineCanvasIntervalle = {
  /** Borne gauche ; absente = −∞. */
  de?: number;
  /** Borne droite ; absente = +∞. */
  a?: number;
  /** La borne gauche est-elle comprise ? (crochet « [ ») */
  deInclus?: boolean;
  /** La borne droite est-elle comprise ? (crochet « ] ») */
  aInclus?: boolean;
  color?: string;
  /** Texte court posé au-dessus du segment, ex. « solutions ». */
  label?: string;
};

export type NumberLineCanvasData = {
  kind: "number_line";
  size?: { width?: number; height?: number };
  min?: number;
  max?: number;
  step?: number;
  /** Graduations secondaires sans valeur écrite (ex. 0,1 entre 0 et 1). */
  minorStep?: number;
  /** ⭐ 10/11/2026 : seules ces graduations portent leur nombre (ex. [0, 1]) ;
   *  les autres restent muettes. Sinon, un point posé sur une graduation écrite
   *  donnait sa propre abscisse : l'élève lisait au lieu de compter le pas. */
  valeursEcrites?: number[];
  points?: NumberLineCanvasPoint[];
  intervalles?: NumberLineCanvasIntervalle[];
  display?: {
    showTicks?: boolean;
    showValues?: boolean;
    showPoints?: boolean;
    showPointLabels?: boolean;
    showZero?: boolean;
  };
};

/**
 * - `barres`, `batons`, `camembert` : une série d'effectifs par catégorie.
 * - `histogramme` (20/10/2026) : des classes de valeurs, barres JOINTIVES ;
 *   `bornes` donne les n + 1 bornes écrites sous l'axe (sinon, les étiquettes).
 * - `courbe` (20/10/2026) : une évolution (mois, années), points reliés.
 */
export type StatGraphKind = "barres" | "batons" | "camembert" | "histogramme" | "courbe";

export type StatGraphCanvasData = {
  kind: "stat_graph";
  graphType: StatGraphKind;
  title?: string;
  size?: { width?: number; height?: number };
  data: {
    label: string;
    value: number;
    color?: string;
  }[];
  /** Histogramme : les n + 1 bornes des classes, écrites aux jointures. */
  bornes?: number[];
  display?: {
    showValues?: boolean;
    showLabels?: boolean;
    highlightIndex?: number;
    /** L'axe vertical gradué (et sa grille légère). Sans valeurs écrites sur
     *  les barres, c'est lui qui permet de LIRE le graphique. */
    showAxis?: boolean;
    /** Pas de graduation ; omis, un pas rond (1, 2, 5, 10, 20, 50…). */
    step?: number;
    /** Départ de l'axe vertical (0 par défaut). Un départ > 0 = l'axe
     *  TRONQUÉ des journaux télévisés : à montrer, pour le dénoncer. */
    yMin?: number;
    /** Camembert : écrire la valeur de CHAQUE part (sinon, seulement le total,
     *  comme avant le 20/10/2026 : beaucoup de questions demandent de la lire). */
    valeursParts?: boolean;
    /** Camembert, avec `valeursParts` : la part en % (arrondis dont la somme
     *  fait 100) plutôt que l'effectif. */
    pourcentages?: boolean;
    /** Nom de l'axe vertical (« effectif », « mm de pluie »). */
    axeY?: string;
  };
};

/**
 * Une série résumée par ses cinq nombres, ceux du diagramme en boîte.
 *
 * L'ordre min ≤ q1 ≤ mediane ≤ q3 ≤ max n'est pas vérifié par le type : c'est
 * à l'appelant de le tenir. Le dessin ne se plaint pas d'un ordre faux, il
 * dessine une boîte à l'envers — et une boîte à l'envers se lit comme un
 * diagramme valide.
 */
export type DiagrammeBoiteSerie = {
  label?: string;
  min: number;
  q1: number;
  mediane: number;
  q3: number;
  max: number;
  /** Le trait de la boîte. Quatre teintes ont un fond assorti : bleu #2563eb,
   *  vert #059669, orange #c2410c, violet #7c3aed. */
  couleur?: string;
};

/**
 * Le diagramme en boîte (dit « à moustaches »).
 *
 * Une boîte de Q1 à Q3 — la moitié centrale de la série —, la médiane en rouge
 * dedans, et deux moustaches jusqu'au minimum et au maximum. Plusieurs séries
 * s'empilent pour se comparer d'un coup d'œil, ce qui est l'usage du lycée.
 *
 * Les bornes de l'axe se CALCULENT depuis les données quand on ne les donne
 * pas : une borne devinée coupe une moustache, et une moustache coupée se lit
 * comme un maximum au mauvais endroit.
 */
export type DiagrammeBoiteCanvasData = {
  kind: "diagramme_boite";
  series: DiagrammeBoiteSerie[];
  titre?: string;
  /** Bornes de l'axe. Omises, elles se déduisent de la série. */
  min?: number;
  max?: number;
  step?: number;
  size?: { width?: number; height?: number };
  display?: {
    showAxis?: boolean;
    showValues?: boolean;
    /** L'accolade Q3 − Q1 sous la boîte, avec sa valeur. */
    showEcartInterquartile?: boolean;
  };
};

export type SolideKind =
  | "cube"
  | "pave_droit"
  | "prisme"
  | "cylindre"
  | "cone"
  | "boule"
  | "pyramide"
  | "assemblage_cubes";

export type CubeCell3D = {
  x: number;
  y: number;
  z: number;
};

export type Solide3DCanvasData = {
  kind: "solide_3d";
  solide: SolideKind;
  /** Pyramide : base triangulaire au lieu de la base quadrilatère (05/11/2026). */
  baseTriangulaire?: boolean;
  size?: { width?: number; height?: number };
  dimensions?: {
    longueur?: number;
    largeur?: number;
    hauteur?: number;
    cote?: number;
    rayon?: number;
    diametre?: number;
    aireBase?: number;
    volume?: number;
  };
  labels?: {
    longueur?: string;
    largeur?: string;
    hauteur?: string;
    cote?: string;
    rayon?: string;
    diametre?: string;
    aireBase?: string;
    volume?: string;
  };
  highlight?: {
    base?: boolean;
    hauteur?: boolean;
    volume?: boolean;
  };
  display?: {
    showLabels?: boolean;
    showDimensions?: boolean;
    showFormulaHint?: boolean;
    showUnitCubes?: boolean;
  };
  colors?: {
    baseFill?: string;
    baseStroke?: string;
    bodyFill?: string;
    bodyStroke?: string;
    heightStroke?: string;
    labelFill?: string;
    cubeFill?: string;
    cubeStroke?: string;
  };
  cubes?: CubeCell3D[];
};

export type SectionSolideKind =
  | "cube"
  | "pave_droit"
  | "cylindre"
  | "cone"
  | "pyramide";

export type SectionSolideType =
  | "parallele_base"
  | "parallele_face"
  | "parallele_axe"
  | "diagonale"
  | "horizontale"
  | "verticale";

export type SectionSolideCanvasData = {
  kind: "section_solide";
  solide: SectionSolideKind;
  section: SectionSolideType;

  size?: {
    width?: number;
    height?: number;
  };

  labels?: {
    titre?: string;
    section?: string;
    solide?: string;
    plan?: string;
  };

  display?: {
    showLabels?: boolean;
    showSectionName?: boolean;
    showPlane?: boolean;
    /** Les bulles « plan » et « section ». Séparées de `showPlane` le
     *  01/09/2026 : elles réclament ~184 px de large à elles seules, ce
     *  qu'une carte de fiche n'a pas. Défaut `true`. */
    showCallouts?: boolean;
  };

  colors?: {
    bodyFill?: string;
    bodyStroke?: string;
    sectionFill?: string;
    sectionStroke?: string;
    labelFill?: string;
  };
};

/**
 * ⭐ LE TRIANGLE RECTANGLE CACHÉ DANS UN SOLIDE (13/10/2026, micro de 3e
 * `pythagore_solide`, née du brevet 2026 Asie : le gobelet en tronc de cône).
 * Le solide est dessiné en perspective, et le triangle où l'on applique
 * Pythagore est COLORIÉ, son angle droit codé, ses côtés étiquetés. C'est tout
 * le geste de l'exercice : voir le triangle avant de calculer.
 *
 * Les trois sommets du triangle ont un RÔLE : `droit` porte l'angle droit,
 * `haut` est au bout du premier côté de l'angle droit (la hauteur, l'axe, une
 * arête), `bas` au bout du second ; l'hypoténuse est [haut bas].
 *   · cone              : sommet S (haut), centre O (droit), A sur le cercle (bas)
 *   · gobelet           : sommet O du cône en bas (haut), centre A de la petite
 *                         base (droit), D sur son bord (bas) — le brevet
 *   · pyramide          : sommet S (haut), centre H (droit), sommet A de la base (bas)
 *   · pyramide_apotheme : sommet S (haut), centre H (droit), milieu M d'un côté (bas)
 *   · pave_face         : ABCDEFGH ; triangle ABC rectangle en B (diagonale [AC])
 *   · pave_espace       : ABCDEFGH ; triangle ACG rectangle en C (grande diagonale [AG])
 * Pour le pavé, les noms viennent de `sommets` (huit lettres, ABCD en bas,
 * EFGH au-dessus) et les rôles s'en déduisent.
 */
export type PythagoreSolideCanvasData = {
  kind: "pythagore_solide";
  solide:
    | "cone"
    | "gobelet"
    | "pyramide"
    | "pyramide_apotheme"
    | "pave_face"
    | "pave_espace";
  noms?: { droit?: string; haut?: string; bas?: string };
  /** Les huit sommets du pavé, dans l'ordre A B C D E F G H. */
  sommets?: string[];
  /** Les quatre sommets de la base de la pyramide (le premier est `bas`). */
  base?: string[];
  /** Étiquettes des côtés : « 8,2 cm », « ? »… Absentes = côté sans étiquette. */
  cotes?: { droitHaut?: string; droitBas?: string; hypotenuse?: string };
  titre?: string;
  /** Colorier le triangle (défaut `true`). `false` pour « trouve le triangle ». */
  montrerTriangle?: boolean;
  /** Coder l'angle droit (défaut `true`). `false` quand la question demande OÙ il est. */
  coderAngleDroit?: boolean;
  size?: { width?: number; height?: number };
};

export type TableauProportionnaliteCell = {
  row: number;
  col: number;
};

export type TableauProportionnaliteCanvasData = {
  kind: "tableau_proportionnalite";
  size?: { width?: number; height?: number };
  rows: number;
  cols: number;
  rowLabels?: string[];
  colLabels?: string[];
  values: string[][];
  missing: TableauProportionnaliteCell[];
  highlightedCells?: TableauProportionnaliteCell[];
  display?: {
    showRowLabels?: boolean;
    showColLabels?: boolean;
    showMissing?: boolean;
    showGrid?: boolean;
  };
};

export type AngleCanvasData = {
  kind: "angle";
  angle: {
    angleDeg: number;
    labels?: {
      vertex?: string;
      left?: string;
      right?: string;
      angle?: string;
    };
    display?: {
      showLabels?: boolean;
      showMeasure?: boolean;
      showArc?: boolean;
      showRightAngle?: boolean;
      placeholder?: string;
      /**
       * Pose le RAPPORTEUR sur l'angle (demi-disque gradué, 0 aligné sur le
       * côté droit). Sans lui, aucun dessin du moteur ne montrait l'instrument
       * — or « mesurer au rapporteur » est une capacité du BO en 6e et en 5e,
       * et la méthode d'une fiche d'angles ne se raconte pas, elle se montre.
       */
      showProtractor?: boolean;
      /**
       * Le geste mis en avant sur le rapporteur, pour dérouler une méthode en
       * trois temps sans changer de dessin :
       * `vertex` le centre posé sur le sommet · `zero` le 0 aligné sur un côté ·
       * `reading` la graduation atteinte par l'autre côté.
       */
      protractorStep?: "vertex" | "zero" | "reading";
      /**
       * `double` : le rapporteur de classe, avec DEUX graduations — l'extérieure
       * part de 0 sur le côté droit, l'intérieure de 0 sur le côté gauche. C'est
       * là que naît l'erreur « 180 − mesure » (Frédéric, 29/09 : « tu peux avoir
       * deux types de rapporteur »). Défaut : `simple`.
       */
      protractorScale?: "simple" | "double";
    };
  };
  size?: { width?: number; height?: number };
};

export type CanvasProbabilitesData = {
  kind: "probabilites";
  variant: "de" | "roue" | "billes" | "tableau";
  de?: {
    faces: Array<1 | 2 | 3 | 4 | 5 | 6>;
    surligne?: Array<1 | 2 | 3 | 4 | 5 | 6>;
  };
  roue?: {
    segments: {
      label: string;
      poids: number;
      couleur?: string;
    }[];
  };
  billes?: {
    elements: {
      label?: string;
      couleur: string;
    }[];
  };
  tableau?: {
    entetes: string[];
    lignes: string[][];
    casesSurlignees?: Array<[number, number]>;
  };
  size?: { width?: number; height?: number };
};

export type FonctionGraphiquePoint = {
  x: number;
  y: number;
  label?: string;
  couleur?: string;
};

export type FonctionGraphiqueCourbe = {
  id: string;
  label?: string;
  type: "lineaire" | "affine" | "quadratique" | "points";
  a?: number;
  b?: number;
  c?: number;
  points?: FonctionGraphiquePoint[];
  couleur?: string;
};

export type FonctionGraphiqueCanvasData = {
  kind: "fonctionGraphique";
  titre?: string;
  size?: { width?: number; height?: number };
  xmin: number;
  xmax: number;
  ymin: number;
  ymax: number;
  grille?: boolean;
  courbes?: {
    id: string;
    type: "lineaire" | "affine" | "quadratique" | "points";
    a?: number;
    b?: number;
    c?: number;
    couleur?: string;
    points?: { x: number; y: number }[];
  }[];
  points?: {
    x: number;
    y: number;
    label?: string;
    couleur?: string;
    /** Point creux : la borne n'appartient pas au palier. */
    ouvert?: boolean;
    /** Le nom du point à sa gauche : à droite, près de l'axe, il tomberait sur les graduations. */
    labelGauche?: boolean;
  }[];
  /** Ordonnées dont le chiffre n'est pas écrit (il couperait un palier horizontal). */
  ordonneesMasquees?: number[];
  misesEnEvidence?: {
    verticale?: { x: number; couleur?: string };
    horizontale?: { y: number; couleur?: string };
    point?: {
      x: number;
      y: number;
      label?: string;
      couleur?: string;
    };
  }[];
};

export type FonctionTableauCanvasData = {
  kind: "fonction_tableau";
  titre?: string;
  consigne?: string;
  xValues: number[];
  yValues: number[];
  missing?: {
    type: "image" | "antecedent";
    index: number;
  };
  highlightIndex?: number;
  /** En-têtes des deux lignes ; « x » et « f(x) » par défaut (la notation f(x) n'arrive qu'en 3e). */
  etiquettes?: { x: string; y: string };
  size?: { width?: number; height?: number };
};

export type TransformationKind =
  | "symetrie_axiale"
  | "symetrie_centrale"
  | "translation"
  | "rotation"
  | "homothetie";

export type TransformationCanvasPoint = {
  x: number;
  y: number;
};

export type TransformationCanvasData = {
  kind: "transformation";
  transformation: TransformationKind;
  size?: {
    width?: number;
    height?: number;
    cellSize?: number;
    padding?: number;
  };
  grid?: {
    rows: number;
    cols: number;
  };
  source: {
    points: TransformationCanvasPoint[];
    label?: string;
    color?: string;
    fill?: string;
  };
  image?: {
    points: TransformationCanvasPoint[];
    label?: string;
    color?: string;
    fill?: string;
  };
  axis?: {
    type: "vertical" | "horizontal" | "line";
    x?: number;
    y?: number;
    from?: TransformationCanvasPoint;
    to?: TransformationCanvasPoint;
    label?: string;
  };
  center?: {
    point: TransformationCanvasPoint;
    label?: string;
  };
  vector?: {
    from: TransformationCanvasPoint;
    to: TransformationCanvasPoint;
    label?: string;
  };
  angleDeg?: number;
  ratio?: number;
  display?: {
    showGrid?: boolean;
    showLabels?: boolean;
    showPoints?: boolean;
    showDashedLinks?: boolean;
    showTransformationInfo?: boolean;
  };
};

/**
 * ⭐ L'HOMOTHÉTIE A SON PROPRE CANVAS — ET C'EST UNE CORRECTION, PAS UN AJOUT.
 *
 * `TransformationCanvasData` accepte déjà `transformation: "homothetie"` : il
 * en écrit le nom en titre, pose le centre O en point orange, et dessine les
 * deux figures. Mais il ne trace AUCUNE des droites (OA), (OB), (OC) — or
 * l'alignement de O, A et A' est TOUT le contenu de la notion. Sans elles,
 * l'élève voit deux triangles et un point : rien ne dit qu'ils se répondent.
 * Le catalogue le disait depuis le début — `transformation` : « ⛔ pas pour un
 * agrandissement ».
 *
 * Ce que ce canvas montre et que l'autre ne peut pas :
 *  - les droites issues de O, PROLONGÉES au-delà des deux figures, qui rendent
 *    l'alignement visible et permettent de lire la construction au compas ;
 *  - le rapport k porté sur le dessin, avec son signe : k < 0 renvoie l'image
 *    de l'autre côté du centre, ce qui ne se devine pas d'une figure seule ;
 *  - le rapport des longueurs, en option, pour le passage aux aires (× k²).
 */
export type HomothetieCanvasPoint = {
  x: number;
  y: number;
  label?: string;
};

export type HomothetieCanvasData = {
  kind: "homothetie";
  /** Le centre. Toutes les droites en partent. */
  centre: HomothetieCanvasPoint;
  /** Le rapport k. Négatif = l'image bascule de l'autre côté du centre. */
  rapport: number;
  /** La figure de départ. Son image est CALCULÉE, jamais saisie à la main :
   *  une image saisie peut contredire le rapport, et le dessin mentirait. */
  source: {
    points: HomothetieCanvasPoint[];
    label?: string;
    color?: string;
    fill?: string;
  };
  image?: {
    label?: string;
    color?: string;
    fill?: string;
  };
  grid?: {
    rows: number;
    cols: number;
  };
  size?: {
    width?: number;
    height?: number;
    cellSize?: number;
    padding?: number;
  };
  /** Une longueur à comparer entre la figure et son image (deux sommets). */
  mesure?: {
    de: number;
    a: number;
    longueur?: string;
  };
  display?: {
    showGrid?: boolean;
    showRayons?: boolean;
    showLabels?: boolean;
    /** ⚠️ Écrit « Homothétie — k = 2 » AU-DESSUS du dessin : à mettre à `false`
     *  dès que la question porte sur la nature ou sur le rapport. */
    showInfo?: boolean;
  };
};

export type TableauDonneesCanvasData = {
  kind: "tableau_donnees";
  title?: string;
  caption?: string;
  headers: string[];
  /** Le coin haut gauche quand les lignes ont un libellé. Par défaut « Données ». */
  coin?: string;
  rows: {
    label?: string;
    values: (string | number)[];
  }[];
  highlight?: {
    row?: number;
    col?: number;
    cell?: {
      row: number;
      col: number;
    };
  };
  display?: {
    compact?: boolean;
    striped?: boolean;
  };
  questionLabel?: string;
};

export type CalculPoseCanvasData = {
  kind: "calcul_pose";
  operation: "addition" | "soustraction" | "multiplication" | "division";
  title?: string;
  numbers: string[];
  result?: string;
  retenues?: string[];
  highlight?: {
    row?: number;
    col?: number;
    cell?: {
      row: number;
      col: number;
    };
  };
  division?: {
    dividende: string;
    diviseur: string;
    quotient?: string;
    reste?: string;
  };
  display?: {
    showResult?: boolean;
    showRetenues?: boolean;
    compact?: boolean;
  };
  questionLabel?: string;
};

export type FractionCanvasData = {
  kind: "fraction";
  model?: "bar" | "circle" | "grid" | "compare";
  fraction?: {
    numerator: number;
    denominator: number;
    label?: string;
    color?: string;
  };
  fractions?: {
    numerator: number;
    denominator: number;
    label?: string;
    color?: string;
  }[];
  grid?: {
    rows: number;
    cols: number;
    shaded: number;
  };
  display?: {
    showLabel?: boolean;
    showFraction?: boolean;
    showParts?: boolean;
    unequalParts?: boolean;
  };
  size?: { width?: number; height?: number };
};

export type ScratchBlockKind =
  | "event"
  | "move"
  | "turn"
  | "repeat"
  | "say"
  | "set_variable"
  | "change_variable"
  | "if"
  | "if_else"
  | "ask"
  | "answer"
  | "operator"
  | "pen"
  | "wait";

export type ScratchBlockData = {
  type: ScratchBlockKind;
  text?: string;
  value?: string | number;
  variable?: string;
  times?: number;
  condition?: string;
  left?: string | number;
  operator?: "+" | "-" | "×" | "÷" | "<" | ">" | "=";
  right?: string | number;
  children?: ScratchBlockData[];
  elseChildren?: ScratchBlockData[];
};

export type ScratchCanvasData = {
  kind: "scratch";
  title?: string;
  description?: string;
  blocks: ScratchBlockData[];
  display?: {
    showSprite?: boolean;
    showStage?: boolean;
    compact?: boolean;
  };
};

export type AlgebreCanvasData = {
  kind: "algebre";
  theme?:
    | "margouillat"
    | "pomme"
    | "eau"
    | "dechet"
    | "surf"
    | "jeu_video"
    | "tresor"
    | "pieces"
    | "requin"
    | "pi";
  titre?: string;
  groupesCaches?: number;
  objetsVisibles?: number;
  symbole?: string;
  expression?: string;
  phrase?: string;
  display?: {
    showConcret?: boolean;
    showExpression?: boolean;
    showPhrase?: boolean;
    showLabels?: boolean;
  };
};

export type SuiteCanvasTheme =
  | "nombre"
  | "margouillat"
  | "pieces"
  | "eau"
  | "dechet"
  | "jeu_video"
  | "surf"
  | "requin"
  | "pi";

export type SuiteCanvasData = {
  kind: "suite";
  theme?: SuiteCanvasTheme;
  titre?: string;
  /**
   * Le rang du PREMIER terme affiche, « 1 » par defaut. A mettre a 0 quand la
   * suite commence a u(0), ce qui est le cas courant au lycee : sinon la frise
   * appelle « terme 3 » ce que le corrige nomme u(2) (ajoute le 17/09/2026).
   */
  premierRang?: number;
  terms: Array<number | string>;
  missingIndex?: number;
  arrows?: string[];
  rule?: string;
  phrase?: string;
  display?: {
    showIcons?: boolean;
    showArrows?: boolean;
    showRule?: boolean;
    showLabels?: boolean;
  };
};
export type DureeTime = {
  hour: number;
  minute: number;
  label?: string;
};

export type DureeCanvasData = {
  kind: "duree";

  variant: "horloge" | "double_horloge" | "digital" | "frise";

  title?: string;

  time?: DureeTime;

  start?: DureeTime;
  end?: DureeTime;

  digital?: {
    text: string;
    label?: string;
  };

  frise?: {
    startLabel: string;
    endLabel: string;
    steps: {
      label: string;
      minutes: number;
      color?: string;
    }[];
  };

  display?: {
    showNumbers?: boolean;
    showMinuteTicks?: boolean;
    showDigital?: boolean;
    showLabels?: boolean;
  };

  colors?: {
    face?: string;
    bezel?: string;
    hourHand?: string;
    minuteHand?: string;
    secondHand?: string;
    accent?: string;
    strap?: string;
    text?: string;
  };

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// REPÉRAGE SUR QUADRILLAGE
// ============================================================

export type ReperageDirection =
  | "haut"
  | "bas"
  | "gauche"
  | "droite";

export type ReperagePoint = {
  x: number;
  y: number;
  label?: string;

  /**
   * Couleur du point.
   * Exemple : "#ef4444"
   */
  color?: string;
};

export type ReperageStep = {
  direction: ReperageDirection;
  count: number;

  /**
   * Couleur spécifique de cette flèche ou étape.
   * Si absent, on utilise la couleur globale du chemin.
   */
  color?: string;
};

export type ReperageCanvasData = {
  kind: "reperage";

  grid?: {
    rows: number;
    cols: number;

    /**
     * Labels personnalisés des colonnes.
     * Exemple : ["0", "1", "2", "3", "4"]
     */
    xLabels?: string[];

    /**
     * Labels personnalisés des lignes.
     * Exemple : ["0", "1", "2", "3", "4"]
     */
    yLabels?: string[];
  };

  /**
   * Points déjà affichés sur le quadrillage.
   * Exemple : A(3 ; 2)
   */
  points?: ReperagePoint[];

  /**
   * Chemin de déplacement à partir d’un point.
   * Exemple : partir de A, aller 2 cases à droite puis 1 case en haut.
   */
  path?: {
    start: ReperagePoint;
    steps: ReperageStep[];
    showArrows?: boolean;

    /**
     * Couleur globale du chemin.
     */
    color?: string;
  };

  /**
   * Point cible à trouver ou à placer.
   */
  target?: {
    x: number;
    y: number;
    label?: string;

    /**
     * Si true, le point peut être masqué ou remplacé par un ?
     * utile pour les questions “où arrive-t-on ?”
     */
    hidden?: boolean;

    /**
     * Couleur du point cible.
     */
    color?: string;
  };

  colors?: {
    background?: string;
    grid?: string;

    /**
     * Axe horizontal.
     */
    axisX?: string;

    /**
     * Axe vertical.
     */
    axisY?: string;

    point?: string;
    target?: string;
    path?: string;
    text?: string;
  };

  display?: {
    showGrid?: boolean;
    showAxes?: boolean;
    showCoordinates?: boolean;
    showPointLabels?: boolean;
    showTarget?: boolean;
  };

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// DROITES CANVAS
// ============================================================

export type DroitesCanvasPoint = {
  x: number;
  y: number;
  label?: string;
  color?: string;
  highlight?: boolean;
};

export type DroitesCanvasLineType = "droite" | "segment" | "demi_droite";

export type DroitesCanvasLine = {
  id: string;
  type: DroitesCanvasLineType;

  from: {
    x: number;
    y: number;
  };

  to: {
    x: number;
    y: number;
  };

  label?: string;
  color?: string;

  strokeWidth?: number;
  dashed?: boolean;

  display?: {
    showLabel?: boolean;
    showArrows?: boolean;
    extend?: boolean;
  };
};

export type DroitesCanvasData = {
  kind: "droites";

  size?: {
    width?: number;
    height?: number;
  };

  grid?: {
    show?: boolean;
    rows?: number;
    cols?: number;
    step?: number;
  };

  lines: DroitesCanvasLine[];

  points?: DroitesCanvasPoint[];

  intersections?: Array<{
    x: number;
    y: number;
    label?: string;
    color?: string;
    highlight?: boolean;
  }>;

  markers?: {
    rightAngles?: Array<{
      x: number;
      y: number;
      lineA: string;
      lineB: string;
      size?: number;
      color?: string;
    }>;

    parallels?: Array<{
      lineA: string;
      lineB: string;
      color?: string;
      markCount?: 1 | 2;
    }>;
  };

  display?: {
    showGrid?: boolean;
    showLabels?: boolean;
    showPoints?: boolean;
    showIntersections?: boolean;
    showRightAngleMarkers?: boolean;
    showParallelMarkers?: boolean;
  };

  colors?: {
    background?: string;
    grid?: string;
    text?: string;
    point?: string;
    intersection?: string;
    rightAngle?: string;
    parallel?: string;
  };
};

// ============================================================
// CERCLE CANVAS
// ============================================================

export type CercleCanvasPointLabel =
  | "O"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | string;

export type CercleCanvasPoint = {
  id: CercleCanvasPointLabel;
  x: number;
  y: number;
  label?: string;
  color?: string;
  highlight?: boolean;
};

export type CercleCanvasSegmentKind =
  | "rayon"
  | "diametre"
  | "corde"
  | "segment";

export type CercleCanvasSegment = {
  id: string;
  kind: CercleCanvasSegmentKind;
  from: CercleCanvasPointLabel;
  to: CercleCanvasPointLabel;
  label?: string;
  color?: string;
  dashed?: boolean;
  highlight?: boolean;
};

export type CercleCanvasArc = {
  id: string;
  startAngle: number; // en degrés
  endAngle: number;   // en degrés
  label?: string;
  color?: string;
  highlight?: boolean;
};

export type CercleCanvasData = {
  kind: "cercle";

  size?: {
    width?: number;
    height?: number;
  };

  circle?: {
    cx?: number;
    cy?: number;
    r?: number;
    label?: string;
    showDisk?: boolean;
    showCircle?: boolean;
  };

  points?: CercleCanvasPoint[];

  segments?: CercleCanvasSegment[];

  arcs?: CercleCanvasArc[];

  display?: {
    showLabels?: boolean;
    showPoints?: boolean;
    showCenter?: boolean;
    showRadius?: boolean;
    showDiameter?: boolean;
    showChord?: boolean;
    showArc?: boolean;
    showDisk?: boolean;
  };

  colors?: {
    background?: string;
    circle?: string;
    disk?: string;
    center?: string;
    radius?: string;
    diameter?: string;
    chord?: string;
    arc?: string;
    point?: string;
    text?: string;
    highlight?: string;
  };
};

// ============================================================
// MASSES
// ============================================================

export type MasseCanvasObject = {
  label: string;
  icon?: string;
  masse?: string;
  grammes?: number;
};

export type MasseCanvasData = {
  kind: "masse";

  variant: "objets" | "balance" | "conversion" | "estimation";

  objets?: MasseCanvasObject[];

  gauche?: MasseCanvasObject;
  droite?: MasseCanvasObject;

  from?: string;
  to?: string;

  objet?: MasseCanvasObject;
  choix?: string[];

  display?: {
    showMasses?: boolean;
    showLabels?: boolean;
    showComparison?: boolean;
  };

  questionLabel?: string;

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// CONTENANCES
// ============================================================

export type ContenanceCanvasObject = {
  label: string;
  icon?: string;
  contenance?: string;
  millilitres?: number;
};

export type ContenanceCanvasData = {
  kind: "contenance";

  variant: "objets" | "conversion" | "estimation" | "comparaison";

  objets?: ContenanceCanvasObject[];

  gauche?: ContenanceCanvasObject;
  droite?: ContenanceCanvasObject;

  from?: string;
  to?: string;

  objet?: ContenanceCanvasObject;
  choix?: string[];

  display?: {
    showContenances?: boolean;
    showLabels?: boolean;
    showComparison?: boolean;
  };

  questionLabel?: string;

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// ÉCHELLES
// ============================================================

export type EchelleCanvasData = {
  kind: "echelle";

  variant: "correspondance" | "distance_reelle" | "distance_plan";

  title?: string;

  echelleLabel?: string;

  planLabel?: string;
  reelLabel?: string;

  planDistance?: string;
  reelDistance?: string;

  points?: {
    start?: string;
    end?: string;
  };

  display?: {
    showEchelle?: boolean;
    showLabels?: boolean;
    showQuestion?: boolean;
  };

  questionLabel?: string;

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// SchemaBarreCanvas
// ============================================================

export type SchemaBarrePart = {
  label: string;
  value?: string;
  unknown?: boolean;
  color?: string;
};

export type SchemaBarreCanvasData = {
  kind: "schema_barre";

  title?: string;

  /**
   * Valeur totale affichée au-dessus de la barre.
   * Exemple : "48", "total", "?"
   */
  total?: string;

  /**
   * Parties de la barre.
   * Exemple :
   * [
   *   { label: "Déjà", value: "18" },
   *   { label: "Manque", unknown: true }
   * ]
   */
  parts: SchemaBarrePart[];

  /**
   * Phrase courte affichée sous le schéma.
   */
  questionLabel?: string;

  display?: {
    showTotal?: boolean;
    showPartLabels?: boolean;
    showValues?: boolean;
    showQuestion?: boolean;
  };

  size?: {
    width?: number;
    height?: number;
  };
};

// ============================================================
// Droite graduée / Number line
// ============================================================

export type DroiteGradueePoint = {
  value: number;
  label?: string;
  color?: string;
  /** Écrit sous l'axe, à l'aplomb du point (l'autre écriture du nombre). */
  below?: string;
};

export type DroiteGradueeCanvasData = {
  kind: "number_line";

  min?: number;
  max?: number;
  step?: number;
  /** Graduations secondaires sans valeur écrite (ex. 0,1 entre 0 et 1). */
  minorStep?: number;
  /** ⭐ 10/11/2026 : seules ces graduations portent leur nombre (ex. [0, 1]) ;
   *  les autres restent muettes. Sinon, un point posé sur une graduation écrite
   *  donnait sa propre abscisse : l'élève lisait au lieu de compter le pas. */
  valeursEcrites?: number[];

  points?: DroiteGradueePoint[];
  /** Voir `NumberLineCanvasIntervalle`. */
  intervalles?: NumberLineCanvasIntervalle[];

  display?: {
    showTicks?: boolean;
    showValues?: boolean;
    showPoints?: boolean;
    showPointLabels?: boolean;
    showZero?: boolean;
  };

  size?: {
    width?: number;
    height?: number;
  };
};



export type ArbreProbaNoeud = {
  /** Étiquette du nœud atteint (ex. "A", "B", "B̄"). */
  label: string;
  /** Probabilité portée par la branche menant à ce nœud (ex. "0,6"). Affichée telle quelle. */
  proba?: string;
  /** Sous-branches (niveau suivant de l'arbre). */
  enfants?: ArbreProbaNoeud[];
};

export type ArbreProbabilitesCanvasData = {
  kind: "arbre_proba";
  titre?: string;
  /** Branches issues du nœud de départ (premier niveau de l'arbre pondéré). */
  racineEnfants: ArbreProbaNoeud[];
  size?: { width?: number; height?: number };
};

export type Repere3dPoint = {
  x: number;
  y: number;
  z: number;
  label?: string;
  couleur?: string;
};

export type Repere3dSegment = {
  /** Indices (dans `points`) des extrémités du segment. */
  de: number;
  a: number;
  couleur?: string;
  /** Trait pointillé (arêtes cachées, projections…). */
  pointille?: boolean;
};

export type Repere3dCanvasData = {
  kind: "repere3d";
  titre?: string;
  points?: Repere3dPoint[];
  /** Segments à tracer entre points (arêtes d'un solide, vecteurs…). */
  segments?: Repere3dSegment[];
  /** Affiche les axes $x$, $y$, $z$ (vrai par défaut). */
  afficherAxes?: boolean;
  size?: { width?: number; height?: number };
};

// ============================================================
// La phrase analysée — LE canvas du français (20/08/2026)
// ============================================================
//
// Les vingt-huit canvas précédents sont tous mathématiques. Ouvrir le français
// demandait de trouver ce qui, dans cette matière, JOUE LE RÔLE de la droite
// graduée : un objet unique, dessiné toujours pareil, sur lequel toutes les
// notions viennent se poser. C'est la PHRASE SEGMENTÉE — les mots en étiquettes,
// les groupes sous un crochet, et des flèches par-dessus.
//
// Ce qu'elle montre, et que le texte ne montre pas :
// - la phrase se DÉCOUPE en groupes (et pas mot à mot) ;
// - un mot a une nature (au-dessus, en gris) ET une fonction (en dessous, en
//   couleur) — les deux lignes se lisent d'un coup d'œil, ce que trois pavés de
//   texte n'obtiennent jamais ;
// - un accord est un TRAIT ENTRE DEUX MOTS, pas une règle abstraite ;
// - une manipulation (déplacer, supprimer, remplacer) est un GESTE : le groupe
//   part en fantôme ailleurs, ou se barre.
//
// ⭐ LA COULEUR PORTE LA FONCTION, DANS TOUTE LA MATIÈRE (l'équivalent du
// « une couleur porteuse de sens par point » de la 2de) : le sujet est bleu
// partout, le verbe rouge partout, le complément d'objet vert, le
// circonstanciel orange, l'attribut violet. Un élève qui a lu une fiche
// reconnaît les couleurs dans toutes les autres — d'où `COULEURS_FONCTION`
// déduites du label dans `PhraseCanvas.tsx`, sans que la fiche ait à les écrire.
//
// ⛔ PAS POUR : un texte de plusieurs phrases (les reprises d'un paragraphe
// entier), ni un tableau de conjugaison. Une phrase, dessinée en une ligne.

export type PhraseCanvasMot = {
  /** Le mot, tel qu'il s'écrit. La ponctuation finale est un « mot » comme
   *  les autres : c'est ainsi qu'elle se montre du doigt. */
  texte: string;
  /** La NATURE (classe grammaticale), affichée au-dessus en gris : « nom »,
   *  « déterminant », « verbe », « adjectif », « préposition ». */
  nature?: string;
  /** Le mot dont on parle : étiquette pleine, contour épais. */
  focus?: boolean;
  /** Le mot est barré — la manipulation « je supprime » (un CC se supprime,
   *  un COD non). */
  barre?: boolean;
  /** Force la couleur de l'étiquette (sinon : celle du groupe qui la porte). */
  color?: string;
};

export type PhraseCanvasGroupe = {
  /** Indices des mots couverts, bornes comprises : [premier, dernier]. */
  mots: [number, number];
  /** La FONCTION, écrite sous le crochet : « sujet », « COD », « CC de temps »,
   *  « attribut du sujet ». La couleur s'en déduit. */
  label: string;
  color?: string;
  /** Le groupe se redessine en fantôme à un autre endroit de la phrase, avec
   *  une flèche : la mobilité du complément circonstanciel. */
  deplacable?: boolean;
};

export type PhraseCanvasLien = {
  /** Indices des deux mots reliés. */
  de: number;
  vers: number;
  /** Ce que le lien impose ou demande : « pluriel », « à qui ? », « = ». */
  label?: string;
  /**
   * - `accord`   : arc plein AU-DESSUS (déterminant → nom, sujet → verbe) ;
   * - `question` : arc AU-DESSUS étiqueté d'une question (« quoi ? », « à qui ? ») ;
   * - `reprise`  : arc pointillé EN DESSOUS, du pronom vers ce qu'il remplace.
   */
  type?: "accord" | "question" | "reprise";
};

export type PhraseCanvasData = {
  kind: "phrase";
  titre?: string;
  mots: PhraseCanvasMot[];
  groupes?: PhraseCanvasGroupe[];
  liens?: PhraseCanvasLien[];
  /** Phrase courte sous le dessin (la consigne, la remarque). */
  legende?: string;
  display?: {
    /** Ligne des natures au-dessus des mots (défaut : vrai s'il y en a). */
    showNatures?: boolean;
    /** Crochets + étiquettes de fonction (défaut : vrai s'il y a des groupes). */
    showGroupes?: boolean;
  };
  /**
   * ⭐ LA LARGEUR OÙ LA PHRASE PASSE À LA LIGNE (défaut : 250).
   *
   * C'est le réglage qui décide de la lisibilité sur téléphone, et il se calcule.
   * Mesuré sur la fiche réelle en 375 px de large : le bloc qui reçoit un dessin
   * ne fait que 226 px une fois les marges de carte enlevées. Un SVG se met à
   * l'échelle de son bloc — une phrase dessinée sur 466 px y arrive donc à
   * 226/466, et ses mots écrits en 16 px s'affichent en 7,8 px.
   *
   * À 300, le rapport est de 0,75 : les mots restent à 12 px sur un téléphone,
   * et la phrase se plie en deux lignes plutôt que de rapetisser. Une phrase
   * longue perd de la hauteur, jamais de la taille de police.
   */
  largeurMax?: number;
  /** La hauteur se CALCULE d'après les bandes réellement dessinées ; ne la
   *  forcer que pour une raison précise. La largeur, elle, se règle. */
  size?: { width?: number; height?: number };
};

// ─── LE CANVAS DE LA CONJUGAISON ──────────────────────────────────────────────
// Ajouté le 23/08/2026, sur décision de Frédéric : « on ajoute un canvas, à cet
// âge il faut des dessins », « ou schéma ludique ».
//
// ⭐ POURQUOI IL A FALLU EN CRÉER UN. `phrase` est le canvas du français, et son
// commentaire l'interdit explicitement pour « un tableau de conjugaison ». Les
// quatre notions de conjugaison de la 6e n'avaient donc AUCUN dessin possible :
// on ne pouvait pas écrire leurs fiches sans violer la règle qui commande tout
// le chantier — « montrer, pas raconter ».
//
// ⭐ CE QU'IL MONTRE, ET POURQUOI CETTE FORME-LÀ. Une forme verbale n'est pas un
// mot : c'est un mot ASSEMBLÉ. Le BO le dit dans ces termes — « identifier la
// composition de la terminaison : la marque de temps et la marque de personne »,
// « connaitre la composition EN DEUX PARTIES des temps composés ». On dessine
// donc des WAGONS qu'on accroche : chaque morceau est une caisse posée sur ses
// roues, et la forme verbale est le train entier. La métaphore n'est pas un
// décor — elle dit la vérité grammaticale, et un enfant de dix ans la lit sans
// explication.
//
// ⛔ PAS POUR : une phrase (c'est `phrase`), ni une durée sur une horloge (c'est
// `duree`). Ici, l'objet est LE VERBE, seul, démonté.

/** Un wagon : un morceau de la forme verbale. La couleur vient du rôle, jamais
 *  de l'appelant — comme dans `phrase`, pour que deux fiches ne divergent pas.
 *  radical bleu · marque de temps orange · marque de personne verte. */
export type ConjugaisonSegment = {
  texte: string;
  role: "radical" | "temps" | "personne";
  /** Écrit sous le wagon, en petit : « imparfait », « 1re pers. plur. ». */
  note?: string;
  /** Le wagon qui change d'une personne à l'autre — contour épais et teinte
   *  soutenue. C'est ainsi qu'on montre une variation du radical. */
  alerte?: boolean;
};

/** Une ligne du tableau des six personnes (mode `tableau`). */
export type ConjugaisonLigne = {
  pronom: string;
  radical: string;
  terminaison: string;
  /** La ligne où le radical change : « j'appelle » face à « nous appelons ». */
  alerte?: boolean;
};

/** Un repère posé sur la frise (mode `frise`), pour la valeur des temps. */
export type ConjugaisonRepere = {
  texte: string;
  zone: "passe" | "present" | "futur";
  note?: string;
};

export type ConjugaisonCanvasData = {
  kind: "conjugaison";
  titre?: string;
  /**
   * · `wagons` (défaut) : la forme verbale démontée en radical + marques.
   * · `composee`   : auxiliaire + participe passé, les deux caisses accrochées,
   *                  avec la flèche d'accord — ou son absence, qui est le point.
   * · `tableau`    : les six personnes d'un temps, la partie qui varie en relief.
   * · `frise`      : passé / présent / futur, pour la valeur des temps.
   */
  mode?: "wagons" | "composee" | "tableau" | "frise";

  /** L'infinitif, affiché en étiquette de départ (« chanter »). */
  infinitif?: string;
  /** Le pronom, posé devant le train (« nous »). */
  pronom?: string;

  /** mode `wagons`. */
  segments?: ConjugaisonSegment[];

  /** mode `composee`. */
  auxiliaire?: { texte: string; note?: string };
  participe?: { texte: string; note?: string };
  /** La flèche d'accord. `absent: true` la remplace par une croix : c'est ainsi
   *  qu'on montre « avec avoir et le COD placé après, on n'accorde pas ». */
  accord?: { label?: string; absent?: boolean };

  /** mode `tableau`. */
  temps?: string;
  lignes?: ConjugaisonLigne[];

  /** mode `frise`. */
  reperes?: ConjugaisonRepere[];

  /** Phrase courte sous le dessin (la consigne, la remarque). */
  legende?: string;
  /**
   * ⭐ MÊME RÈGLE QUE `phrase` : la largeur se règle, la hauteur se calcule.
   * Le bloc qui reçoit un dessin ne fait que 201 px dans une carte de méthode
   * sur un téléphone de 375. Défaut : 250, pour que les lettres restent au-dessus
   * de 11 px une fois le dessin mis à l'échelle de son bloc.
   */
  size?: { width?: number; height?: number };
};

// ─── LE PREMIER CANVAS ILLUSTRATIF ────────────────────────────────────────────
// Ajouté le 01/09/2026, sur décision de Frédéric : « je pense qu'il faudrait
// apprendre les notions avec des personnes de BD à colorier », « ou de nature »,
// « avec l'importance aussi de la calligraphie », « il faut commencer à créer
// des canvas illustratifs ».
//
// ⭐ POURQUOI IL A FALLU EN CRÉER UN. Les 32 canvas existants sont MATHÉMATIQUES
// OU GRAMMATICAUX : pas un seul n'illustre. La fiche `francais-cm1-fluence-lecture`
// l'a montré en creux — 27 dessins tirés de 2 kinds seulement, presque identiques,
// et c'est cette monotonie autant que la densité qui la rendait « chargée ».
// Pour le CP, le CE1 et le CE2 (45 notions, 349 micros, ZÉRO fiche au 01/09), le
// problème n'est plus la monotonie : un enfant de six ans NE PEUT PAS LIRE SA
// FICHE. Il faut donc un dessin qui porte la notion sans passer par le texte.
//
// ⭐ DESSINÉ EN CODE, PAS IMPORTÉ. Une troupe paramétrique coûte cher une fois,
// puis chaque fiche ne coûte que de la donnée. Trois choses qu'une image
// n'aurait pas données : la cohérence des personnages sur 45 fiches (garantie
// par construction, pas par la main), la netteté à l'impression A4 (vectoriel),
// et — la raison décisive — DE VRAIES ZONES FERMÉES. Une illustration
// vectorisée donne des TRAITS ; on ne peut pas colorier un trait. Ici chaque
// partie est une forme fermée, donc coloriable au crayon sur le papier ET au
// clic à l'écran, ce qui la rend projetable en classe.
//
// ⭐ LE COLORIAGE EST L'EXERCICE, PAS LA DÉCORATION. C'est la condition qui
// sépare ce canvas d'un cahier de vacances. « Colorie en rouge ce que le
// personnage FAIT » = repérer le verbe. Et la couleur demandée est déjà celle de
// toute la matière (sujet bleu, verbe rouge, objet vert) : l'enfant construit au
// CP le code qu'il relira au CM1 dans `phrase`.
//
// ⭐ LA BULLE EST LE MEILLEUR DESSIN DE « PHRASE » POUR UN PETIT. `phrase` est un
// diagramme à crochets — abstrait. Une bulle de BD est le même objet rendu
// concret : elle commence par une majuscule, elle finit par un point, et sa
// FORME dit son type (en éclats = on crie, en nuage = on pense). La ponctuation
// y devient visible sans qu'on la nomme.
//
// ⛔ PAS POUR : analyser une phrase (c'est `phrase`), démonter un verbe (c'est
// `conjugaison`), ni décorer une fiche de collège. Ici, l'objet est UN ENFANT
// QUI FAIT QUELQUE CHOSE, et ce qu'il fait est la notion.

/**
 * LA TROUPE. Cinq personnages, pas cinquante : l'enfant doit les RECONNAITRE
 * d'une fiche à l'autre — c'est ce qui fait une BD plutôt qu'un stock d'images.
 * Quatre enfants et une mascotte, `pic` le paille-en-queue, qui donne à
 * l'univers son accent réunionnais sans le rendre illisible ailleurs.
 */
export type PersonnageId = "nina" | "teo" | "zoe" | "ravi" | "pic";

/** Ce que le personnage FAIT — et ce qu'il fait est souvent la notion elle-même
 *  (le verbe qu'on cherche, l'action qu'on raconte). */
export type PersonnagePose =
  | "debout"
  | "montre"
  | "bras_leves"
  | "marche"
  | "assis";

/** Ce que le personnage RESSENT. Sert aussi la notion : les types de phrases se
 *  lisent sur le visage autant que dans la ponctuation. */
export type PersonnageExpression =
  | "sourire"
  | "rire"
  | "surpris"
  | "pense"
  | "triste"
  /** ⭐ Les yeux fermés ne sont pas une humeur, c'est un GESTE DE TRAVAIL :
   *  on compte les syllabes les yeux fermés, parce qu'ainsi on ne peut plus
   *  compter les lettres. Ajouté le 03/09/2026 pour la conscience phonologique
   *  du CP, où le personnage annonçait « je ferme les yeux » en regardant
   *  droit devant lui. */
  | "yeux_fermes";

export type PersonnageBulle = {
  texte: string;
  /** `parole` (défaut) · `pensee` (nuage + petits ronds) · `cri` (en éclats).
   *  ⭐ La forme EST la leçon : déclarative, pensée, exclamative. */
  forme?: "parole" | "pensee" | "cri";
  /**
   * ENTOURE UN SIGNE DANS LA BULLE — la majuscule du début, le point de la fin.
   * C'est ce qui transforme un décor en exercice : au CP, la notion « phrase »
   * EST « ça commence par une majuscule et ça finit par un point ».
   */
  marques?: ("majuscule" | "point")[];
};

export type PersonnageCanvasData = {
  kind: "personnage";
  personnage: PersonnageId;
  pose?: PersonnagePose;
  expression?: PersonnageExpression;
  bulle?: PersonnageBulle;
  /**
   * ⭐ `coloriage` : trait noir épais, aucun aplat — la feuille se photocopie en
   * noir et blanc et l'enfant met la couleur. C'est le mode par défaut du cycle 2,
   * et il RÈGLE le problème connu de l'impression : la couleur ne se perd plus au
   * photocopieur puisqu'elle n'est pas imprimée, elle est posée par l'élève.
   * `couleur` : le personnage rendu fini, pour l'écran et le mode classe.
   */
  mode?: "couleur" | "coloriage";
  /** La consigne, sous le dessin. Courte : c'est un ordre, pas une explication.
   *  ⛔ Jamais un commentaire d'adulte — voir la règle « jamais 120 mots en
   *  corps 10 » (31/08/2026). */
  consigne?: string;
  /**
   * ⭐ MÊME RÈGLE QUE `phrase` ET `conjugaison` : la largeur se règle, la hauteur
   * se calcule. Défaut 250, pour que les lettres restent au-dessus de 11 px une
   * fois le dessin mis à l'échelle de son bloc.
   */
  size?: { width?: number; height?: number };
};

// ─── LA BIBLIOTHÈQUE D'OBJETS ─────────────────────────────────────────────────
// Ajoutée le 02/09/2026, sur demande de Frédéric : « les dessins sont pas mal,
// on pourrait rajouter bateau, un verre, des objets du quotidien non ? », « avoir
// une bibliothèque plus fournie ».
//
// ⭐ POURQUOI UN SECOND `kind` PLUTÔT QUE D'ÉLARGIR `personnage`. Un verre n'a
// ni pose, ni humeur, ni bulle : lui donner les champs d'un enfant, ce serait
// dire à la fiche qu'un verre peut être triste. Et surtout les deux ne servent
// pas la même chose — `personnage` montre une ACTION (le verbe, la phrase, le
// dialogue), `objets` sert à NOMMER et à CLASSER (vocabulaire, genre, familles
// de mots).
//
// ⭐⭐ ET LE CHAMP QUI EN FAIT UN EXERCICE, C'EST `nombre`. Une pomme, puis trois
// pommes : le pluriel devient VISIBLE avant d'être une règle. C'est la même
// idée que le coloriage dans `personnage` — le dessin ne décore pas la leçon,
// il la pose.
//
// ⛔ PAS POUR : une quantité à calculer (c'est `schema_barre` ou `fraction`),
// ni une figure géométrique (chaque objet est un dessin, pas une forme mesurable).

export type ObjetId =
  // Le quotidien
  | "bateau"
  | "verre"
  | "tasse"
  | "livre"
  | "cartable"
  | "cle"
  | "ballon"
  | "voiture"
  | "maison"
  | "chapeau"
  // Ce qui se mange
  | "pomme"
  | "banane"
  // ⭐ 27/11/2026 — Frédéric, après le test d'un enfant de 6 ans : « toujours
  // avec des objets. Des ananas, des pommes, des oranges, des ours ».
  | "ananas"
  | "orange"
  | "fraise"
  | "ours"
  | "bouteille"
  | "bille"
  | "coquillage"
  | "caisse"
  // La nature
  | "arbre"
  | "fleur"
  | "feuille"
  | "soleil"
  | "nuage"
  | "etoile"
  // Les animaux
  | "poisson"
  | "oiseau"
  | "papillon"
  | "chat";

export type ObjetsElement = {
  quoi: ObjetId;
  /** Dessiné en `nombre` exemplaires côte à côte. ⭐ C'est ainsi qu'on montre le
   *  pluriel : « une pomme » / « des pommes ». 1 par défaut, 5 au maximum —
   *  au-delà, les dessins deviennent illisibles avant d'être instructifs. */
  nombre?: number;
  /** Le mot, écrit sous l'objet. C'est lui qui fait du dessin du vocabulaire. */
  label?: string;
  /** Entouré : c'est la réponse, ou ce qu'on demande de trouver. */
  marque?: boolean;
};

export type ObjetsCanvasData = {
  kind: "objets";
  elements: ObjetsElement[];
  /** Nombre de colonnes. Par défaut, le canvas en déduit un des éléments. */
  colonnes?: number;
  /** ⭐ 27/11/2026 — collection à DÉNOMBRER : exemplaires espacés (jamais
   *  superposés), rangés par 5, jusqu'à 20 par élément. */
  compter?: boolean;
  /** `coloriage` (défaut) : trait noir fermé, prêt à photocopier. */
  mode?: "couleur" | "coloriage";
  consigne?: string;
  size?: { width?: number; height?: number };
};

// ─── LA MONNAIE (cycle 2) ─────────────────────────────────────────────────────
// Ajoutée le 10/11/2026 pour le coach CP-CE2 : compter une somme, payer, rendre.
// Pièces et billets en euros DESSINÉS (aucune image de vrai billet) : la couleur
// dominante est celle du vrai billet, la valeur est écrite en gros.
// ⭐ La TAILLE des pièces suit l'ordre réel des diamètres : la pièce de 10 c est
// plus PETITE que celle de 5 c. C'est voulu : la taille ne dit pas la valeur.
// ⛔ PAS POUR : une somme écrite (le dessin ne l'additionne jamais), un prix seul.

/** « c » = centimes, « e » = euros. */
export type MonnaieValeur =
  | "1c" | "2c" | "5c" | "10c" | "20c" | "50c"
  | "1e" | "2e"
  | "5e" | "10e" | "20e" | "50e" | "100e";

export type MonnaieElement = {
  valeur: MonnaieValeur;
  /** Nombre d'exemplaires, dessinés UN PAR UN (pour compter). 1 par défaut, 10 au plus. */
  nombre?: number;
  /** Entouré en pointillés : ce qu'on désigne (la pièce à trouver, à rendre…). */
  marque?: boolean;
  /** La valeur remplacée par « ? » : la pièce ou le billet qui manque. */
  cache?: boolean;
};

export type MonnaieCanvasData = {
  kind: "monnaie";
  /** Les pièces et billets, dans l'ordre où ils sont posés (rangés en lignes). */
  elements?: MonnaieElement[];
  /** Plusieurs porte-monnaie à comparer, chacun avec son nom (« Lou », « Téo »).
   *  Si présent, remplace `elements`. */
  groupes?: { nom?: string; elements: MonnaieElement[] }[];
  /** `couleur` (défaut) ou `coloriage` (trait noir, valeurs écrites). */
  mode?: "couleur" | "coloriage";
  consigne?: string;
  /** Largeur du dessin, 320 par défaut (lisible jusqu'à une carte de 280 px). */
  size?: { width?: number };
};

// ─── LES ANIMAUX À COMPTER (cycle 2) ──────────────────────────────────────────
// Ajouté le 14/11/2026 : la bibliothèque d'animaux (`lib/canvas/animaux`, 24
// animaux SVG 60 × 60) devient un canvas du coach. Une ou plusieurs
// COLLECTIONS, chacune faite de groupes d'animaux, posées en grille (5 par
// ligne par défaut) ou en vrac. Sert à dénombrer, comparer deux collections,
// ajouter / retirer, faire des groupes égaux, partager.
// ⛔ Le dessin n'écrit JAMAIS un nombre (ce serait la réponse) : seulement le
// `nom` d'une collection (« Lou », « la mare ») et la `consigne`.
// ⭐ `graine` fixe le mélange et le vrac : le gabarit la tire UNE fois, le
// dessin ne bouge plus quand la question est ré-affichée.
// Le helper de banque est `animauxCanvas()` (questionBank/cycle2/maths/animaux.ts).

export type AnimalCanvasId = import("@/lib/canvas/animaux/dessins").AnimalId;

export type AnimauxGroupe = {
  animal: AnimalCanvasId;
  nombre: number;
  /** Remplace la couleur principale : seulement quand la couleur EST la donnée. */
  couleur?: string;
};

export type AnimauxCollection = {
  /** Écrit au-dessus de la collection (« Lou », « la mare »). Jamais un nombre. */
  nom?: string;
  groupes: AnimauxGroupe[];
};

export type AnimauxCanvasData = {
  kind: "animaux";
  /** Une seule collection (le cas courant)… */
  groupes?: AnimauxGroupe[];
  /** …ou plusieurs, côte à côte, à comparer ou à réunir. Remplace `groupes`. */
  collections?: AnimauxCollection[];
  /** Animaux par ligne (défaut 5 : on compte par paquets de cinq). */
  colonnes?: number;
  /** "grille" (défaut) ou "vrac" (décalés et tournés : il faut pointer pour compter). */
  disposition?: "grille" | "vrac";
  /** Mélanger les groupes d'une collection (défaut : oui dès deux groupes). */
  melange?: boolean;
  graine?: number;
  /** Côté d'un animal en px (défaut 48 ; le dessin rétrécit à la largeur de la carte). */
  taille?: number;
  mode?: "couleur" | "coloriage";
  consigne?: string;
  /** Texte lu par les lecteurs d'écran ; jamais la réponse. */
  description?: string;
};

// ─── LES PETITS NOMBRES À VOIR (grande section) ───────────────────────────────
// Ajouté le 15/12/2026 pour la grande section (manim/PLAN-grande-section.md).
// Le BO de maternelle appelle « représentations analogiques » les doigts des
// deux mains et les constellations de points : on les reconnait SANS compter
// un par un. `doigts` : deux mains, la gauche se remplit d'abord (5 = une main
// pleine, 7 = une main pleine et deux doigts). `de` : les faces du dé (1 à 6),
// deux dés au-delà de 6.
// ⛔ Le dessin n'écrit JAMAIS le nombre : c'est la réponse.

export type ConstellationCanvasData = {
  kind: "constellation";
  variante: "doigts" | "de";
  /** De 1 à 10 (`doigts`), de 1 à 12 (`de`, deux dés au-delà de 6). */
  nombre: number;
  /** `doigts` : dessine toujours les deux mains, même sous 6 (pour compter les doigts pliés). */
  deuxMains?: boolean;
  /** Pour `de` au-delà de 6 : la face du premier dé (défaut : 6, puis le reste). */
  premier?: number;
  couleur?: string;
  /** Texte lu par les lecteurs d'écran ; jamais la réponse. */
  description?: string;
};

// ─── LE MATÉRIEL DE NUMÉRATION (cycle 2) ──────────────────────────────────────
// Ajouté le 10/11/2026 : plaques de cent (10 × 10), barres de dix, cubes unités,
// et cubes de mille. Chaque barre montre ses 10 carreaux : on peut recompter.
// Variante `cadres` (CP) : des boîtes de 10 cases (2 × 5) remplies de jetons.
// ⛔ Le dessin n'écrit JAMAIS le nombre représenté (ce serait la réponse).

export type BaseDixCanvasData = {
  kind: "base_dix";
  /** `materiel` (défaut) ou `cadres` (cadres de dix + jetons). */
  variante?: "materiel" | "cadres";
  milliers?: number;
  centaines?: number;
  dizaines?: number;
  unites?: number;
  /** Écrit « centaines », « dizaines », « unités » sous chaque groupe (pas les nombres). */
  etiquettes?: boolean;
  /** Montre la règle d'échange sous le matériel : « 10 cubes = 1 barre »
   *  (`unites`) ou « 10 barres = 1 plaque » (`dizaines`). */
  echange?: "unites" | "dizaines";
  /** Variante `cadres` : le nombre de jetons rouges (0 à 100). */
  nombre?: number;
  /** Variante `cadres` : des jetons BLEUS ajoutés après les rouges (« 5 + 3 »). */
  ajout?: number;
  /** Variante `cadres` : le nombre de cadres dessinés (au moins ce qu'il faut). */
  cadres?: number;
  mode?: "couleur" | "coloriage";
  consigne?: string;
  /** Largeur du dessin, 320 par défaut. */
  size?: { width?: number };
};

// ─── LA RÉGLURE SEYÈS ─────────────────────────────────────────────────────────
// Ajoutée le 02/09/2026. Frédéric, en posant le format du cycle 2 : « avec
// l'importance aussi de la calligraphie ».
//
// ⭐ POURQUOI C'EST UN CANVAS ET NON UNE IMAGE. La réglure est le seul « dessin »
// du site qui ne montre rien : c'est un ESPACE À REMPLIR. Elle doit donc être
// exacte en millimètres — un enfant apprend la taille de ses lettres sur ces
// interlignes-là — et elle change de taille selon la classe (3 mm au CP, 2,5 au
// CE1, 2 au CE2, comme les cahiers). Une image ne saurait faire ni l'un ni
// l'autre ; quatre lignes calculées, si.
//
// ⭐ ET C'EST LE QUATRIÈME GESTE DE LA FEUILLE. Le format du cycle 2 tient en
// quatre verbes : regarder, écouter, colorier, TRACER. Sans réglure, la feuille
// n'a pas de place où écrire, et « la fiche se fait au crayon » reste un slogan.
//
// ⚠️ LA POLICE CURSIVE N'EST PAS CELLE DE L'ÉCOLE. Le modèle s'écrit avec la
// pile cursive du système (Segoe Script sur Windows). Les vraies polices
// scolaires — Cursive Standard, Belle Allure — sont libres et devront être
// embarquées : le `l` et le `b` de l'école ont une boucle que Segoe Script ne
// forme pas pareil. À faire avant de publier des fiches d'écriture.

export type ReglureCanvasData = {
  kind: "reglure";
  /** Le mot ou la phrase à recopier, écrit sur la première ligne. Sans lui, la
   *  réglure est vide — ce qui est un usage légitime (« écris ta phrase »). */
  modele?: string;
  /**
   * ⭐ « CURSIVE » RECOUVRE DEUX ÉCRITURES, ET LE CP LES APPREND SÉPARÉMENT :
   * · `cursive` (défaut) — les lettres s'attachent, c'est l'écriture qu'on
   *   apprend à tracer et celle du cahier ;
   * · `baton` — les lettres sont détachées, c'est l'écriture SCRIPT des
   *   premiers mois, celle qu'on lit dans les livres avant de savoir attacher.
   * Les deux viennent de Marelle, la police de l'école (voir globals.css).
   */
  ecriture?: "cursive" | "baton";
  /** Nombre de lignes d'écriture, modèle compris. Défaut 3. */
  lignes?: number;
  /** L'interligne en millimètres : 3 au CP, 2,5 au CE1, 2 au CE2. */
  interligne?: number;
  /** Le modèle en pointillé sur la deuxième ligne, à repasser au crayon. */
  aRepasser?: boolean;
  /** Un point vert là où le crayon se pose, au début de chaque ligne. */
  depart?: boolean;
  consigne?: string;
  size?: { width?: number };
};

// ============================================================
// Tableau de signes et de variations
// ============================================================

export type TableauSignesLigne = {
  /** Ce qui s'ecrit a gauche : « x - 5 », « Signe de -x + 6 », « f'(x) ». */
  label: string;
  /** Un signe par INTERVALLE : pour n bornes, il y en a n - 1. */
  signes: ("+" | "-")[];
  /**
   * Ce qui se dessine SUR chaque borne interieure : n - 2 marques.
   * ⛔ « 0 » et « || » ne disent pas la meme chose. Le zero annule le facteur ;
   * la double barre marque une valeur INTERDITE, celle qui annule un
   * denominateur. Les confondre, c'est enseigner qu'on peut diviser par zero.
   */
  marques?: ("0" | "||" | "")[];
};

export type TableauSignesCanvasData = {
  kind: "tableau_signes";
  titre?: string;
  /** Les bornes de gauche a droite, ex. ["-∞", "4", "6", "+∞"]. */
  bornes: string[];
  /**
   * La variable de la premiere ligne, « x » par defaut. ⛔ Ajoutee le 17/09/2026 :
   * un tableau qui annonce « x » au-dessus d'une ligne « T(t) » melange deux
   * noms pour la meme grandeur — vu au rendu sur le refroidissement d'un cari,
   * ou le temps s'appelle t partout ailleurs dans l'enonce.
   */
  variable?: string;
  lignes: TableauSignesLigne[];
  size?: { width?: number; height?: number };
};

/**
 * LE TABLEAU DE VARIATIONS — un canvas SEPARE (Frederic, 07/09/2026 : « un
 * canvas pour tableau de variation et un pour tableau de signes »).
 *
 * Il porte sa propre ligne de derivee, car c'est ainsi qu'un tableau de
 * variations se presente en classe : le signe de f'(x) au-dessus, les fleches
 * en dessous. Sans elle, la troisieme forme montree ne serait pas dessinable.
 */
export type TableauVariationsCanvasData = {
  kind: "tableau_variations";
  titre?: string;
  /** Les bornes de gauche a droite, ex. ["-5", "-2", "1", "5"]. */
  bornes: string[];
  /** La variable de la premiere ligne, « x » par defaut (voir tableau_signes). */
  variable?: string;
  /** La ligne du signe de la derivee, facultative. */
  derivee?: TableauSignesLigne;
  /**
   * UNE VALEUR PAR BORNE. Les fleches se deduisent de la comparaison entre
   * valeurs successives : on ne decrit pas les fleches, on decrit ce que vaut
   * la fonction et le dessin suit.
   */
  variations: { label: string; valeurs: string[] };
  size?: { width?: number; height?: number };
};

// ============================================================
// CERCLE TRIGONOMÉTRIQUE (26/09/2026, 1re spé)
// ============================================================

/**
 * Un réel repéré en fraction de π : { n: 5, d: 6 } = 5π/6, { n: 28, d: 2 } =
 * 28π/2. On ne réduit PAS la fraction à l'affichage d'un titre : « 28π/2 »
 * est ce que l'énoncé écrit, c'est à l'élève de voir que c'est 14π.
 */
export type AngleTrigo = { n: number; d: number };

export type CercleTrigoPoint = {
  angle: AngleTrigo;
  /** Défaut : le réel réduit dans ]−π ; π] (« 5π/6 »). "" = pas d'étiquette. */
  label?: string;
  couleur?: string;
  /** Pointillés vers les axes, cos et sin écrits à leur pied. */
  projections?: boolean;
  /** L'arc parcouru depuis I (le réel réduit à un tour s'il en fait plusieurs). */
  arc?: boolean;
};

/**
 * LE CERCLE TRIGONOMÉTRIQUE, distinct de `cercle` : ce dernier travaille en
 * pixels et ne sait rien des valeurs remarquables. Celui-ci se décrit en
 * fractions de π et CALCULE les cosinus et sinus qu'il écrit — on ne peut pas
 * lui faire dessiner une valeur fausse.
 */
export type CercleTrigoCanvasData = {
  kind: "cercle_trigo";
  titre?: string;
  /**
   * Les repères posés sur le cercle : « quarts » = 0, π/2, π, −π/2 ;
   * « premier_quadrant » = les quarts + π/6, π/4, π/3 ; « tous » = les 16
   * valeurs remarquables. Défaut : « tous ».
   */
  reperes?: "aucun" | "quarts" | "premier_quadrant" | "tous";
  /** Graduer les demi-axes positifs en 1/2, √2/2, √3/2. */
  valeursAxes?: boolean;
  /**
   * ⭐ LA CONVENTION DE FRÉDÉRIC (28/09/2026) : axe horizontal ROUGE = cosinus,
   * axe vertical VERT = sinus, comme il dessine en classe. Les projections, les
   * valeurs lues et les graduations prennent la couleur de leur axe, et le
   * cosinus / le sinus sont surlignés en barre épaisse depuis O.
   */
  axesCouleur?: boolean;
  points?: CercleTrigoPoint[];
  size?: { width?: number; height?: number };
};

// Comparer des angles sans les mesurer (CM2) : aucune mesure écrite, l'élève regarde l'ouverture.
export type DeuxAnglesCanvasData = {
  kind: "deux_angles";
  /** « cote_a_cote » : chacun dans sa case. « juxtaposes » : collés par un côté, pour voir leur somme. */
  mode: "cote_a_cote" | "juxtaposes";
  angles: {
    deg: number;
    nom?: string;
    /** Orientation du premier côté, en degrés. */
    rotation?: number;
    /** Longueur des côtés : la changer sert à montrer qu'elle ne compte pas. */
    longueur?: number;
    couleur?: string;
  }[];
  questionLabel?: string;
};

// Des assemblages de carrés : « lequel est un patron de cube ? » (CM2).
export type PatronsCubeCanvasData = {
  kind: "patrons_cube";
  patrons: {
    nom?: string;
    /** [ligne, colonne] de chaque carré. */
    cases: [number, number][];
    /** Un nombre écrit dans un carré (la face d'un dé). */
    textes?: { case: [number, number]; texte: string }[];
    /** Des places possibles, en pointillés. */
    places?: { case: [number, number]; texte: string }[];
  }[];
  questionLabel?: string;
};

// Le dépliage d'un solide, CALCULÉ par `lib/canvas/patron-solide.ts` (pavé, prisme, cylindre, pyramide).
export type PatronSolideCanvasData = {
  kind: "patron_solide";
  panneaux: {
    nom?: string;
    pieces: { points: [number, number][]; fond?: string; nom?: string }[];
    disques?: { x: number; y: number; r: number; fond?: string; nom?: string }[];
    cotes?: { a: [number, number]; b: [number, number]; texte: string; inconnue?: boolean; centre?: [number, number] }[];
  }[];
  description?: string;
  questionLabel?: string;
};

// Un demi-plan ou un système d'inéquations à deux inconnues (hors programme français).
export type DemiPlanDroite = {
  /** La droite ax + by + c = 0. */
  a: number;
  b: number;
  c: number;
  /** Le côté hachuré : les points où ax + by + c vérifie ce signe. Absent : la droite seule. */
  sens?: "<=" | ">=" | "<" | ">";
  /** Sans `sens`, pour dessiner une frontière exclue. Sinon, déduit de l'inégalité stricte. */
  pointilles?: boolean;
  nom?: string;
  couleur?: string;
};

export type DemiPlanCanvasData = {
  kind: "demi_plan";
  /** Fenêtre, en unités du repère. Défaut : −6 à 6. */
  xmin?: number;
  xmax?: number;
  ymin?: number;
  ymax?: number;
  droites: DemiPlanDroite[];
  /** « chaque » : un hachurage par droite. « commune » : seulement l'intersection (un système). */
  zone?: "chaque" | "commune";
  /** `test` dessine le point test, en anneau orange. */
  points?: { x: number; y: number; nom?: string; test?: boolean }[];
  legende?: string;
};

// La figure de géométrie tracée (05/11/2026) : voir lib/canvas/construction.ts pour
// les helpers qui CALCULENT les points. Coordonnées de maths : y vers le haut.
export type ConstructionCanvasData = {
  kind: "construction";
  points: { id: string; x: number; y: number; nom?: string; cache?: boolean; couleur?: string }[];
  polygones?: { sommets: string[]; fond?: string; contour?: string }[];
  /** `code` : 1, 2 ou 3 tirets, le codage des longueurs égales. */
  segments?: { a: string; b: string; code?: number; pointille?: boolean; couleur?: string; epais?: boolean; texte?: string; /** Le texte seul : le segment ne sert qu'à placer le nom d'une droite déjà tracée. */ sansTrait?: boolean }[];
  /** Prolongée jusqu'au bord du cadre. */
  droites?: { a: string; b: string; couleur?: string; pointille?: boolean }[];
  cercles?: { centre: string; rayon: number; couleur?: string; pointille?: boolean; fond?: string }[];
  /** Un arc du cercle de centre `centre`, de `de` à `vers` ; `eviter` choisit le côté qui ne passe pas par ce point. */
  arcs?: { centre: string; de: string; vers: string; eviter?: string; couleur?: string }[];
  /** Le petit angle (de, sommet, vers) ; `droit` trace le petit carré, `code` les tirets des angles égaux. */
  angles?: { sommet: string; de: string; vers: string; droit?: boolean; code?: number; texte?: string; couleur?: string; rayon?: number; rayonTexte?: number }[];
  largeur?: number;
  hauteurMax?: number;
  description?: string;
};

// Deux ou trois ensembles, et des éléments placés par leurs appartenances (trier, classer).
// Les coordonnées ne se saisissent jamais : lib/canvas/ensembles.ts les CALCULE depuis `dans`.
export type EnsemblesCanvasData = {
  kind: "ensembles";
  /** Le nom de chaque ensemble (2 ou 3). */
  ensembles: string[];
  /** `dans` : les indices des ensembles qui contiennent l'élément ; [] = en dehors. */
  elements: { nom: string; dans: number[] }[];
  /** Deux ensembles qui ne se touchent pas (tri en deux groupes). */
  disjoints?: boolean;
  description?: string;
};

// Un arbre de tri : une question par nœud, « oui » à gauche, « non » à droite.
export type NoeudArbreTri = { question: string; oui: NoeudArbreTri; non: NoeudArbreTri } | { feuille: string };
export type ArbreTriCanvasData = {
  kind: "arbre_tri";
  racine: NoeudArbreTri;
  description?: string;
};

export type CanvasFigure =
  // 15/12/2026, grande section : se repérer dans l'espace et le temps (lib/canvas/gs-reperes.ts).
  | import("@/lib/canvas/gs-reperes").GsEspaceCanvasData
  | import("@/lib/canvas/gs-reperes").GsTempsCanvasData
  | DemiPlanCanvasData
  | DeuxAnglesCanvasData
  | ConstructionCanvasData
  | PatronsCubeCanvasData
  | EnsemblesCanvasData
  | PatronSolideCanvasData
  | ArbreTriCanvasData
  | CercleTrigoCanvasData
  | ReglureCanvasData
  | ObjetsCanvasData
  | MonnaieCanvasData
  | AnimauxCanvasData
  | ConstellationCanvasData
  // 15/12/2026, grande section : scènes de problèmes, longueurs et masses (lib/canvas/gs-problemes-types.ts).
  | import("@/lib/canvas/gs-problemes-types").GsSceneCanvasData
  | import("@/lib/canvas/gs-problemes-types").GsGrandeursCanvasData
  | BaseDixCanvasData
  | PersonnageCanvasData
  | ConjugaisonCanvasData
  | PhraseCanvasData
  | TriangleCanvasData
  | QuadrilatereCanvasData
  | FigureLibreCanvasData
  | CanvasProbabilitesData
  | ArbreProbabilitesCanvasData
  | Repere3dCanvasData
  | TableauProportionnaliteCanvasData
  | NumberLineCanvasData
  | Solide3DCanvasData
  | SectionSolideCanvasData
  | PythagoreSolideCanvasData
  | ThalesCanvasData
  | StatGraphCanvasData
  | DiagrammeBoiteCanvasData
  | AngleCanvasData
  | FonctionGraphiqueCanvasData
  | FonctionTableauCanvasData
  | TableauDonneesCanvasData
  | CalculPoseCanvasData
  | FractionCanvasData
  | ScratchCanvasData
  | AlgebreCanvasData
  | TransformationCanvasData
  | HomothetieCanvasData
  | SuiteCanvasData
  | DureeCanvasData
  | ReperageCanvasData
  | DroitesCanvasData
  | CercleCanvasData
  | MasseCanvasData
  | ContenanceCanvasData
  | SchemaBarreCanvasData
  | DroiteGradueeCanvasData
  | TableauSignesCanvasData
  | TableauVariationsCanvasData
  // 15/12/2026, grande section : formes planes, colliers, sons (lib/canvas/gs-formes.ts).
  | import("@/lib/canvas/gs-formes").GsFormesCanvasData
  | EchelleCanvasData
  // 15/12/2026, grande section : la file, la bande numérique, la piste (lib/canvas/gs-file.ts).
  | import("@/lib/canvas/gs-file").GsFileCanvasData;