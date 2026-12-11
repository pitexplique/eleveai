// lib/tutor-v4/question-banks/maths/3e/triangles.bank.ts

import type { TutorBankItemV4, TutorGeneratedQuestionV4 } from "@/lib/tutor-v4/types";
import { melangeEnPlace } from "@/lib/tutor-v4/questionBank/melange";

/* =========================
   HELPERS
========================= */

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  return melangeEnPlace([...arr]);
}

function makeChoices(correct: string, wrongs: readonly string[]) {
  // Jamais deux fois la même ligne. Un gabarit dont le piège coïncide avec la
  // bonne réponse (les coordonnées inversées quand x = y, un arrondi égal à la
  // valeur de départ…) affichait la même proposition deux fois, et l'élève
  // voyait deux réponses justes. Dédupliquer AVANT de couper à quatre laisse
  // aussi une chance aux distracteurs surnuméraires de prendre la place.
  // ⚠️ 04/08/2026 — la bonne réponse était jetée dans le même chapeau que les
  // pièges : à cinq pièges écrits, le mélange pouvait la laisser au fond et
  // le découpage à quatre l'emportait. L'élève voyait alors quatre pièges et
  // rien d'autre. On la met de côté, on tire trois distracteurs, on mélange.
  const distracteurs = shuffle(
    Array.from(new Set(wrongs)).filter((w) => w !== correct),
  ).slice(0, 3);
  return shuffle([correct, ...distracteurs]);
}

function formatNumber(n: number) {
  return Number.isInteger(n) ? String(n) : String(n).replace(".", ",");
}

function triangleCanvas(params: {
  points: {
    A: { x: number; y: number };
    B: { x: number; y: number };
    C: { x: number; y: number };
  };
  labels?: { A?: string; B?: string; C?: string };
  // ⛔ `CA`, PAS `AC` — corrigé le 31/08/2026. `TriangleCanvas` ne lit que
  // `AB`, `BC` et `CA` : une étiquette écrite sur `AC` était silencieusement
  // ignorée, et le côté restait nu. Même faute qu'en 4e (cosinus, corrigé le
  // 30/08) et dans la trigonométrie de 3e (vingt-neuf occurrences, ce jour).
  sideLabels?: { AB?: string; BC?: string; CA?: string };
  angleLabels?: { A?: string; B?: string; C?: string };
  marks?: {
    equalSides?: string[][];
    rightAngle?: "A" | "B" | "C";
  };
}) {
  return {
    kind: "triangle",
    points: params.points,
    labels: params.labels ?? { A: "A", B: "B", C: "C" },
    display: {
      showLabels: true,
      showSideLabels: true,
      showAngleLabels: true,
    },
    sideLabels: params.sideLabels,
    angleLabels: params.angleLabels,
    marks: params.marks,
  } as any;
}

/* =========================================================================
   ⭐ 11/12/2026 — VRAI OU FAUX SUR LE DESSIN (comme la 6e, la 5e et la 4e).
   Frédéric : « trop de phrases, il manque des questions courtes, vrai ou faux,
   avec dessin » ; « il y a des élèves faibles ». Le triangle est dessiné À
   L'ÉCHELLE de ses angles ; la phrase tient en 5 à 9 mots, sans situation ;
   la mesure cherchée porte « ? » sur le dessin.
   Correcteur : correcteurs/triangles.ts (corrVfTriangle, relit le canvas).
========================================================================= */
type Pt = { x: number; y: number };
const NOMS_VF_TRI = ["ABC", "RST", "KLM", "EFG", "MNP", "DEF", "UVW", "PQR", "XYZ", "JKL"];
const nomsVfTri = () => { const n = randomChoice(NOMS_VF_TRI); return { nom: n, A: n[0], B: n[1], C: n[2] }; };
/** Le triangle d'angles α en A et β en B, base [AB] en bas, mis à l'échelle dans 280 × 230. */
function pointsParAngles(alpha: number, beta: number): { A: Pt; B: Pt; C: Pt } {
  const ra = (alpha * Math.PI) / 180, rb = (beta * Math.PI) / 180;
  const xc = Math.sin(rb) * Math.cos(ra) / Math.sin(ra + rb);
  const yc = Math.sin(ra) * Math.sin(rb) / Math.sin(ra + rb);
  const minX = Math.min(0, xc), maxX = Math.max(1, xc);
  const s = Math.min(196 / (maxX - minX), 146 / Math.max(yc, 1e-9));
  const ox = (280 - (maxX - minX) * s) / 2 - minX * s, oy = 230 - (230 - yc * s) / 2;
  const P = (x: number, y: number) => ({ x: Math.round((ox + x * s) * 10) / 10, y: Math.round((oy - y * s) * 10) / 10 });
  return { A: P(0, 0), B: P(1, 0), C: P(xc, yc) };
}
function figVfTri(n: ReturnType<typeof nomsVfTri>, alpha: number, beta: number, extra: Record<string, unknown> = {}) {
  return { kind: "triangle", points: pointsParAngles(alpha, beta), labels: { A: n.A, B: n.B, C: n.C }, display: { showPoints: true, showLabels: true, showSides: true, showAngles: true }, size: { width: 280, height: 230 }, ...extra } as any;
}
function vfTri(text: string, vrai: boolean, explication: string, canvas: unknown): TutorGeneratedQuestionV4 {
  return { text, format: "qcm", choices: shuffle([vrai ? "vrai" : "faux", vrai ? "faux" : "vrai"]), expected: [vrai ? "vrai" : "faux"], comparator: "mcq_exact", explanation: explication, canvas } as TutorGeneratedQuestionV4;
}
/** ★1 : le troisième angle. Pièges : 360° au lieu de 180°, la somme des deux angles, 180° moins un seul angle. */
function genVfTriManquant(): TutorGeneratedQuestionV4 {
  const n = nomsVfTri();
  for (;;) {
    const a = randomInt(4, 13) * 5, b = randomInt(4, 13) * 5, c = 180 - a - b;
    if (c < 25 || c === a || c === b) continue;
    const pieges = [360 - a - b, a + b, 180 - a, 180 - b].filter((x) => x > 0 && x < 180 && x !== c);
    const vrai = Math.random() < 0.5;
    const dit = vrai ? c : randomChoice(pieges);
    return vfTri(
      `Vrai ou faux : l’angle en ${n.C} mesure ${dit}°.`,
      vrai,
      `La somme des angles d’un triangle vaut 180° : 180 − ${a} − ${b} = ${c}. L’angle en ${n.C} mesure ${c}°.`,
      figVfTri(n, a, b, { angleLabels: { A: `${a}°`, B: `${b}°`, C: "?" } }),
    );
  }
}
/** ★1 : la nature lue sur les codages. Pièges : isocèle pris pour équilatéral, codage d'angle droit oublié. */
function genVfTriNature(): TutorGeneratedQuestionV4 {
  const n = nomsVfTri();
  const sorte = randomChoice(["isocele", "equilateral", "rectangle"] as const);
  const fig =
    sorte === "equilateral" ? figVfTri(n, 60, 60, { marks: { equalSides: [["AB", "BC"], ["BC", "CA"]] } })
    : sorte === "isocele" ? (() => { const base = randomChoice([35, 40, 50, 55, 65, 70, 75]); return figVfTri(n, base, base, { marks: { equalSides: [["BC", "CA"]] } }); })()
    : (() => { const a = randomChoice([30, 35, 40, 50, 55, 60]); return figVfTri(n, 90, a, { marks: { rightAngleAt: "A" } }); })();
  const vrai = Math.random() < 0.5;
  const dit = vrai ? sorte : randomChoice((["isocele", "equilateral", "rectangle"] as const).filter((s) => s !== sorte && !(sorte === "equilateral" && s === "isocele")));
  const mot = { isocele: "isocèle", equilateral: "équilatéral", rectangle: "rectangle" };
  const lu = { isocele: "deux côtés de même longueur (mêmes petits traits)", equilateral: "trois côtés de même longueur", rectangle: `un angle droit en ${n.A} (petit carré)` };
  return vfTri(
    `Vrai ou faux : le triangle ${n.nom} est ${mot[dit]}.`,
    vrai,
    `Les codages montrent ${lu[sorte]} : le triangle ${n.nom} est ${mot[sorte]}.`,
    fig,
  );
}
/** ★2 : un angle à la base d'un triangle isocèle. Pièges : oublier de diviser par 2, 180° moins le sommet seul. */
function genVfTriIsocele(): TutorGeneratedQuestionV4 {
  const n = nomsVfTri();
  for (;;) {
    const sommet = randomInt(4, 28) * 5;
    const base = (180 - sommet) / 2;
    if (!Number.isInteger(base) || base === sommet) continue;
    const pieges = [180 - sommet, sommet, 90 - sommet].filter((x) => x > 0 && x !== base);
    const vrai = Math.random() < 0.5;
    const dit = vrai ? base : randomChoice(pieges);
    return vfTri(
      `Vrai ou faux : l’angle en ${n.B} mesure ${dit}°.`,
      vrai,
      `Le triangle est isocèle en ${n.C} : ses deux angles à la base sont égaux. (180 − ${sommet}) ÷ 2 = ${180 - sommet} ÷ 2 = ${base}. L’angle en ${n.B} mesure ${base}°.`,
      figVfTri(n, base, base, { marks: { equalSides: [["BC", "CA"]] }, angleLabels: { C: `${sommet}°`, B: "?" } }),
    );
  }
}
/** ★2 : l'inégalité triangulaire. Pièges : un troisième côté trop long ou trop court. */
function genVfTriInegalite(): TutorGeneratedQuestionV4 {
  const n = nomsVfTri();
  for (;;) {
    const ab = randomInt(3, 12), ac = randomInt(3, 12);
    if (ab === ac) continue;
    const mini = Math.abs(ab - ac), maxi = ab + ac;
    const vrai = Math.random() < 0.5;
    const dit = vrai ? randomInt(mini + 1, maxi - 1) : randomChoice([maxi + randomInt(1, 4), ...(mini > 1 ? [randomInt(1, mini - 1)] : [])]);
    // la figure : BC = le plus long des deux côtés donnés, pour ne rien trahir
    const bc = Math.max(ab, ac);
    const cosA = (ab * ab + ac * ac - bc * bc) / (2 * ab * ac), cosB = (ab * ab + bc * bc - ac * ac) / (2 * ab * bc);
    const alpha = (Math.acos(cosA) * 180) / Math.PI, beta = (Math.acos(cosB) * 180) / Math.PI;
    return vfTri(
      `Vrai ou faux : ${n.B}${n.C} peut mesurer ${dit} cm.`,
      vrai,
      `Chaque côté doit être plus court que la somme des deux autres : ${n.B}${n.C} doit être entre ${Math.max(ab, ac)} − ${Math.min(ab, ac)} = ${mini} cm et ${ab} + ${ac} = ${maxi} cm (bornes exclues). ${dit} cm ${vrai ? "convient" : "ne convient pas"}.`,
      figVfTri(n, alpha, beta, { sideLabels: { AB: `${ab} cm`, CA: `${ac} cm`, BC: "?" } }),
    );
  }
}

export const trianglesBank: TutorBankItemV4[] = [
  { kind: "template", id: "3e_triangle_angle_tpl_vf_manquant", niveau: "3e", matiere: "maths", notionId: "triangle_figure", microId: "triangle_angle", difficulty: 1, theme: "neutral", hint: "La somme des angles d’un triangle vaut 180°.", tags: ["triangle_figure", "vrai_faux", "canvas", "template"], generate: genVfTriManquant },
  { kind: "template", id: "3e_triangle_reconnaitre_tpl_vf_nature", niveau: "3e", matiere: "maths", notionId: "triangle_figure", microId: "triangle_reconnaitre", difficulty: 1, theme: "neutral", hint: "Lis les codages : petits traits et petit carré.", tags: ["triangle_figure", "vrai_faux", "canvas", "template"], generate: genVfTriNature },
  { kind: "template", id: "3e_triangle_angle_tpl_vf_isocele", niveau: "3e", matiere: "maths", notionId: "triangle_figure", microId: "triangle_angle", difficulty: 2, theme: "neutral", hint: "Dans un triangle isocèle, les deux angles à la base sont égaux.", tags: ["triangle_figure", "vrai_faux", "canvas", "template"], generate: genVfTriIsocele },
  { kind: "template", id: "3e_triangle_inegalite_tpl_vf_troisieme", niveau: "3e", matiere: "maths", notionId: "triangle_figure", microId: "triangle_inegalite", difficulty: 2, theme: "neutral", hint: "Le troisième côté est entre la différence et la somme des deux autres.", tags: ["triangle_figure", "vrai_faux", "canvas", "template"], generate: genVfTriInegalite },
  /* =========================
     TRIANGLE_RECONNAITRE
  ========================= */

  {
    kind: "template",
    id: "3e_triangle_reconnaitre_tpl_1_nature_cotes",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    hint: "Regarde si certains côtés ont la même longueur.",
    tags: ["triangle", "reconnaitre", "nature", "template"],
    generate: () => {
      const type = randomChoice(["équilatéral", "isocèle", "quelconque"]);

      if (type === "équilatéral") {
        const cote = randomChoice([4, 5, 6, 7]);
        return {
          text: `Un triangle a trois côtés de longueur ${cote} cm. Quelle est sa nature ?`,
          format: "qcm",
          choices: makeChoices("équilatéral", [
            "isocèle seulement",
            "rectangle",
            "quelconque",
          ]),
          expected: ["équilatéral"],
          comparator: "mcq_exact",
          explanation:
            "Définition : un triangle équilatéral possède trois côtés de même longueur.\n\n" +
            "Méthode : on compare les trois longueurs.\n\n" +
            `Calcul : les trois côtés mesurent ${cote} cm.\n\n` +
            "Conclusion : le triangle est équilatéral.",
          canvas: triangleCanvas({
            points: {
              A: { x: 160, y: 35 },
              B: { x: 60, y: 205 },
              C: { x: 260, y: 205 },
            },
            sideLabels: { AB: `${cote} cm`, BC: `${cote} cm`, CA: `${cote} cm` },
            marks: { equalSides: [["AB", "BC", "AC"]] },
          }),
        };
      }

      if (type === "isocèle") {
        const egal = randomChoice([5, 6, 7, 8]);
        const base = randomChoice([4, 6, 9, 10]);
        return {
          text: `Un triangle a deux côtés de longueur ${egal} cm et un troisième côté de longueur ${base} cm. Quelle est sa nature ?`,
          format: "qcm",
          choices: makeChoices("isocèle", [
            "équilatéral",
            "rectangle",
            "impossible",
          ]),
          expected: ["isocèle"],
          comparator: "mcq_exact",
          explanation:
            "Définition : un triangle isocèle possède au moins deux côtés de même longueur.\n\n" +
            "Méthode : on cherche deux longueurs égales.\n\n" +
            `Calcul : deux côtés mesurent ${egal} cm.\n\n` +
            "Conclusion : le triangle est isocèle.",
          canvas: triangleCanvas({
            points: {
              A: { x: 160, y: 35 },
              B: { x: 65, y: 205 },
              C: { x: 255, y: 205 },
            },
            sideLabels: { AB: `${egal} cm`, CA: `${egal} cm`, BC: `${base} cm` },
            marks: { equalSides: [["AB", "AC"]] },
          }),
        };
      }

      const a = 5;
      const b = 6;
      const c = 7;

      return {
        text: `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Quelle est sa nature d’après les longueurs ?`,
        format: "qcm",
        choices: makeChoices("quelconque", [
          "équilatéral",
          "isocèle",
          "rectangle obligatoirement",
        ]),
        expected: ["quelconque"],
        comparator: "mcq_exact",
        explanation:
          "Définition : un triangle quelconque n’a pas de côtés nécessairement égaux.\n\n" +
          "Méthode : on compare les longueurs données.\n\n" +
          `Calcul : ${a}, ${b} et ${c} sont trois longueurs différentes.\n\n` +
          "Conclusion : d’après les longueurs, le triangle est quelconque.",
        canvas: triangleCanvas({
          points: {
            A: { x: 145, y: 45 },
            B: { x: 55, y: 205 },
            C: { x: 270, y: 190 },
          },
          sideLabels: { AB: `${a} cm`, BC: `${b} cm`, CA: `${c} cm` },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_reconnaitre_tpl_2_rectangle",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Un triangle rectangle possède un angle droit.",
    tags: ["triangle", "rectangle", "angle_droit", "template"],
    generate: () => {
      const sommet = randomChoice(["A", "B", "C"] as const);

      return {
        text: `Un triangle possède un angle droit en ${sommet}. Quelle est sa nature ?`,
        format: "qcm",
        choices: makeChoices("rectangle", [
          "équilatéral",
          "isocèle obligatoirement",
          "quelconque sans précision",
        ]),
        expected: ["rectangle"],
        comparator: "mcq_exact",
        explanation:
          "Définition : un triangle rectangle est un triangle qui possède un angle droit.\n\n" +
          "Méthode : on repère le codage de l’angle droit.\n\n" +
          `Calcul : l’angle droit est indiqué en ${sommet}.\n\n` +
          "Conclusion : le triangle est rectangle.",
        canvas: triangleCanvas({
          points: {
            A: { x: 70, y: 190 },
            B: { x: 70, y: 60 },
            C: { x: 250, y: 190 },
          },
          marks: { rightAngle: sommet },
          angleLabels: { [sommet]: "90°" },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_reconnaitre_tpl_3_angles",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Un angle de 90° indique un triangle rectangle.",
    tags: ["triangle", "angles", "template"],
    generate: () => {
      const angleA = randomChoice([30, 35, 40, 50]);
      const angleB = 90;
      const angleC = 180 - angleA - angleB;

      return {
        text: `Un triangle a pour angles ${angleA}°, ${angleB}° et ${angleC}°. Quelle est sa nature ?`,
        format: "qcm",
        choices: makeChoices("rectangle", [
          "équilatéral",
          "impossible",
          "obtusangle uniquement",
        ]),
        expected: ["rectangle"],
        comparator: "mcq_exact",
        explanation:
          "Définition : un triangle rectangle possède un angle de 90°.\n\n" +
          "Méthode : on observe les mesures des angles.\n\n" +
          `Calcul : l’un des angles mesure ${angleB}°.\n\n` +
          "Conclusion : le triangle est rectangle.",
        canvas: triangleCanvas({
          points: {
            A: { x: 70, y: 190 },
            B: { x: 70, y: 60 },
            C: { x: 250, y: 190 },
          },
          angleLabels: { A: `${angleA}°`, B: "90°", C: `${angleC}°` },
          marks: { rightAngle: "B" },
        }),
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_piege_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    text: "Un triangle équilatéral est-il aussi isocèle ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["oui"],
    comparator: "mcq_exact",
    hint: "Un triangle isocèle possède au moins deux côtés égaux.",
    explanation:
      "Définition : un triangle isocèle possède au moins deux côtés de même longueur.\n\n" +
      "Méthode : on vérifie si un triangle équilatéral respecte cette condition.\n\n" +
      "Calcul : un triangle équilatéral possède trois côtés égaux, donc il possède aussi deux côtés égaux.\n\n" +
      "Conclusion : oui, un triangle équilatéral est aussi isocèle.",
    tags: ["triangle", "piege", "equilateral", "isocele"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_piege_2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 3,
    theme: "neutral",
    text: "Un triangle qui possède deux côtés égaux est forcément équilatéral. Vrai ou faux ?",
    format: "qcm",
    choices: ["vrai", "faux"],
    expected: ["faux"],
    comparator: "mcq_exact",
    hint: "Deux côtés égaux suffisent pour être isocèle, pas forcément équilatéral.",
    explanation:
      "Définition : un triangle équilatéral possède trois côtés égaux, alors qu’un triangle isocèle en possède au moins deux.\n\n" +
      "Méthode : on compare les conditions.\n\n" +
      "Calcul : deux côtés égaux ne garantissent pas que le troisième côté soit égal.\n\n" +
      "Conclusion : l’affirmation est fausse.",
    tags: ["triangle", "piege", "isocele", "equilateral"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_open_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 3,
    theme: "neutral",
    // 08/10/2026 : précise et simple (Frédéric) — garde l’idée : deux côtés égaux = isocèle, pas équilatéral.
    text: "Un triangle a des côtés de 5 cm, 5 cm et 7 cm.\nQuelle est sa nature ?",
    format: "qcm",
    choices: ["isocèle", "équilatéral", "rectangle", "quelconque"],
    expected: ["isocèle"],
    comparator: "mcq_exact",
    hint: "Compte les côtés de même longueur.",
    explanation:
      "Définition : un triangle isocèle a deux côtés égaux ; un triangle équilatéral a trois côtés égaux.\n\n" +
      "Méthode : on compte les côtés de même longueur.\n\n" +
      "Calcul : 5 cm et 5 cm sont égaux, 7 cm est différent : deux côtés égaux seulement. Il n’est pas rectangle : 5² + 5² = 50 et 7² = 49.\n\n" +
      "Conclusion : le triangle est isocèle.",
    tags: ["triangle", "nature", "qcm"],
  },
    /* =========================
     TRIANGLE_ANGLES
  ========================= */

  {
    kind: "template",
    id: "3e_triangle_angle_tpl_1_angle_manquant",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    hint: "La somme des angles d’un triangle est 180°.",
    tags: ["triangle", "angles", "somme", "template"],
    generate: () => {
      const A = randomChoice([35, 40, 45, 50, 60]);
      const B = randomChoice([45, 50, 55, 60, 70]);
      const C = 180 - A - B;

      return {
        text: `Dans un triangle, deux angles mesurent ${A}° et ${B}°. Quelle est la mesure du troisième angle ?`,
        format: "short",
        expected: [String(C)],
        comparator: "number_equal",
        explanation:
          "Définition : la somme des angles d’un triangle est toujours égale à 180°.\n\n" +
          "Méthode : on soustrait les deux angles connus à 180°.\n\n" +
          `Calcul : 180 - ${A} - ${B} = ${C}.\n\n` +
          `Conclusion : le troisième angle mesure ${C}°.`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_angle_tpl_2_qcm",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    hint: "Additionne les deux angles connus puis complète à 180°.",
    tags: ["triangle", "angles", "qcm", "template"],
    generate: () => {
      const A = randomChoice([25, 30, 40, 55]);
      const B = randomChoice([60, 70, 80, 90]);
      const C = 180 - A - B;

      return {
        text: `Dans un triangle ABC, on sait que Â = ${A}° et B̂ = ${B}°. Que vaut Ĉ ?`,
        format: "qcm",
        choices: makeChoices(String(C), [
          String(A + B),
          String(180 - A),
          String(180 - B),
        ]),
        expected: [String(C)],
        comparator: "mcq_exact",
        explanation:
          "Définition : dans tout triangle, les trois angles ont une somme de 180°.\n\n" +
          "Méthode : on calcule l’angle manquant avec 180° - les deux angles connus.\n\n" +
          `Calcul : Ĉ = 180 - ${A} - ${B} = ${C}°.\n\n` +
          `Conclusion : l’angle Ĉ mesure ${C}°.`,
        canvas: triangleCanvas({
          points: {
            A: { x: 70, y: 190 },
            B: { x: 250, y: 190 },
            C: { x: 150, y: 45 },
          },
          angleLabels: { A: `${A}°`, B: `${B}°`, C: "?" },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_angle_tpl_3_rectangle",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    hint: "Dans un triangle rectangle, les deux angles aigus font ensemble 90°.",
    tags: ["triangle", "rectangle", "angles", "template"],
    generate: () => {
      const A = randomChoice([25, 30, 35, 40, 55]);
      const C = 90 - A;

      return {
        text: `Dans un triangle rectangle, un angle aigu mesure ${A}°. Quelle est la mesure de l’autre angle aigu ?`,
        format: "short",
        expected: [String(C)],
        comparator: "number_equal",
        explanation:
          "Définition : dans un triangle rectangle, un angle mesure 90°.\n\n" +
          "Méthode : les deux autres angles complètent jusqu’à 180°, donc ils font ensemble 90°.\n\n" +
          `Calcul : 90 - ${A} = ${C}.\n\n` +
          `Conclusion : l’autre angle aigu mesure ${C}°.`,
        canvas: triangleCanvas({
          points: {
            A: { x: 70, y: 190 },
            B: { x: 70, y: 60 },
            C: { x: 250, y: 190 },
          },
          marks: { rightAngle: "A" },
          angleLabels: { A: "90°", B: `${A}°`, C: "?" },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_angle_tpl_4_isocele",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 3,
    theme: "neutral",
    hint: "Dans un triangle isocèle, les angles à la base sont égaux.",
    tags: ["triangle", "isocele", "angles", "template"],
    generate: () => {
      const sommet = randomChoice([40, 50, 60, 80]);
      const baseAngle = (180 - sommet) / 2;

      return {
        text: `Dans un triangle isocèle, l’angle au sommet mesure ${sommet}°. Quelle est la mesure de chacun des angles à la base ?`,
        format: "short",
        expected: [formatNumber(baseAngle)],
        comparator: "number_equal",
        explanation:
          "Définition : dans un triangle isocèle, les deux angles à la base sont égaux.\n\n" +
          "Méthode : on retire l’angle au sommet à 180°, puis on partage le reste en deux.\n\n" +
          `Calcul : (180 - ${sommet}) ÷ 2 = ${formatNumber(baseAngle)}.\n\n` +
          `Conclusion : chaque angle à la base mesure ${formatNumber(baseAngle)}°.`,
        canvas: triangleCanvas({
          points: {
            A: { x: 160, y: 40 },
            B: { x: 65, y: 205 },
            C: { x: 255, y: 205 },
          },
          marks: { equalSides: [["AB", "AC"]] },
          angleLabels: { A: `${sommet}°`, B: "?", C: "?" },
        }),
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_angle_piege_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    text: "Un élève affirme : « La somme des angles d’un triangle est 360°. » A-t-il raison ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "360° est la somme des angles autour d’un point ou d’un quadrilatère.",
    explanation:
      "Définition : la somme des angles d’un triangle est 180°.\n\n" +
      "Méthode : on utilise la propriété fondamentale des triangles.\n\n" +
      "Calcul : les trois angles d’un triangle complètent un angle plat, soit 180°.\n\n" +
      "Conclusion : l’élève a tort.",
    tags: ["triangle", "angles", "piege"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_angle_piege_2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 3,
    theme: "neutral",
    text: "Un triangle peut-il avoir deux angles droits ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Deux angles droits feraient déjà 180°.",
    explanation:
      "Définition : la somme des angles d’un triangle est 180°.\n\n" +
      "Méthode : on additionne deux angles droits.\n\n" +
      "Calcul : 90° + 90° = 180°, il ne resterait plus aucun angle pour le troisième sommet.\n\n" +
      "Conclusion : un triangle ne peut pas avoir deux angles droits.",
    tags: ["triangle", "angles", "rectangle", "piege"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_angle_open_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 3,
    theme: "neutral",
    // 08/10/2026 : précise et simple (Frédéric)
    text: "Dans un triangle, deux angles mesurent 48° et 67°.\nCombien mesure le troisième angle ?",
    format: "short",
    expected: ["65", "65°"],
    comparator: "number_equal",
    hint: "La somme des trois angles d’un triangle est 180°.",
    explanation:
      "Définition : dans un triangle, la somme des trois angles est 180°.\n\n" +
      "Méthode : on additionne les deux angles connus, puis on enlève cette somme à 180°.\n\n" +
      "Calcul : 48 + 67 = 115, puis 180 − 115 = 65.\n\n" +
      "Conclusion : le troisième angle mesure 65°.",
    tags: ["triangle", "angles", "calcul"],
  },
    /* =========================
     TRIANGLE_INEGALITE
  ========================= */

  {
    kind: "template",
    id: "3e_triangle_inegalite_tpl_1_existence",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 2,
    theme: "neutral",
    hint: "Dans un triangle, la plus grande longueur doit être plus petite que la somme des deux autres.",
    tags: ["triangle", "inegalite_triangulaire", "existence", "template"],
    generate: () => {
      const a = randomInt(3, 8);
      const b = randomInt(4, 9);
      const possible = randomChoice([true, false]);

      const c = possible
        ? randomInt(Math.abs(a - b) + 1, a + b - 1)
        : a + b + randomInt(0, 3);

      const max = Math.max(a, b, c);
      const sumOthers = a + b + c - max;
      const answer = max < sumOthers ? "oui" : "non";

      return {
        text: `Peut-on construire un triangle avec des côtés de longueurs ${a} cm, ${b} cm et ${c} cm ?`,
        format: "qcm",
        choices: ["oui", "non"],
        expected: [answer],
        comparator: "mcq_exact",
        explanation:
          "Définition : dans un triangle, la plus grande longueur doit être strictement inférieure à la somme des deux autres.\n\n" +
          "Méthode : on repère la plus grande longueur puis on la compare à la somme des deux autres.\n\n" +
          `Calcul : la plus grande longueur est ${max} cm et la somme des deux autres vaut ${sumOthers} cm.\n\n` +
          `Conclusion : comme ${max} ${max < sumOthers ? "<" : "≥"} ${sumOthers}, la réponse est ${answer}.`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_inegalite_tpl_2_longueur_manquante",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    hint: "La troisième longueur doit être plus grande que la différence des deux autres et plus petite que leur somme.",
    tags: ["triangle", "inegalite_triangulaire", "longueur_manquante", "template"],
    generate: () => {
      const a = randomInt(4, 10);
      const b = randomInt(4, 10);
      const min = Math.abs(a - b);
      const max = a + b;

      const correct = randomInt(min + 1, max - 1);

      return {
        text: `On connaît deux côtés d’un triangle : ${a} cm et ${b} cm. Parmi les propositions, laquelle peut être la troisième longueur ?`,
        format: "qcm",
        choices: makeChoices(String(correct), [
          String(min),
          String(max),
          String(max + 2),
        ]),
        expected: [String(correct)],
        comparator: "mcq_exact",
        explanation:
          "Définition : une longueur de triangle doit respecter l’inégalité triangulaire.\n\n" +
          "Méthode : la troisième longueur doit être strictement comprise entre la différence et la somme des deux autres longueurs.\n\n" +
          `Calcul : ${Math.abs(a - b)} < troisième longueur < ${a + b}.\n\n` +
          `Conclusion : ${correct} cm convient.`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_inegalite_tpl_3_reunion",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "reunion",
    hint: "Vérifie si le plus grand côté est inférieur à la somme des deux autres.",
    tags: ["triangle", "inegalite_triangulaire", "reunion", "template"],
    generate: () => {
      const a = randomChoice([5, 6, 7, 8]);
      const b = randomChoice([6, 7, 8, 9]);
      const c = randomChoice([9, 10, 11, 12, 15]);

      const max = Math.max(a, b, c);
      const sumOthers = a + b + c - max;
      const answer = max < sumOthers ? "oui" : "non";

      return {
        text:
          `Pour tracer un petit parcours triangulaire dans une cour à La Réunion, on propose trois côtés de ` +
          `${a} m, ${b} m et ${c} m. Ce triangle est-il constructible ?`,
        format: "qcm",
        choices: ["oui", "non"],
        expected: [answer],
        comparator: "mcq_exact",
        explanation:
          "Définition : pour construire un triangle, la plus grande longueur doit être inférieure à la somme des deux autres.\n\n" +
          "Méthode : on compare la plus grande longueur avec la somme des deux autres.\n\n" +
          `Calcul : plus grande longueur = ${max} m ; somme des deux autres = ${sumOthers} m.\n\n` +
          `Conclusion : comme ${max} ${max < sumOthers ? "<" : "≥"} ${sumOthers}, la réponse est ${answer}.`,
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_inegalite_piege_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    text: "Peut-on construire un triangle avec des côtés de 3 cm, 4 cm et 7 cm ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Attention : il faut une inégalité stricte.",
    explanation:
      "Définition : la plus grande longueur doit être strictement inférieure à la somme des deux autres.\n\n" +
      "Méthode : on compare 7 avec 3 + 4.\n\n" +
      "Calcul : 3 + 4 = 7. Ce n’est pas strictement supérieur à 7.\n\n" +
      "Conclusion : on ne peut pas construire un vrai triangle avec ces longueurs.",
    tags: ["triangle", "inegalite_triangulaire", "piege", "egalite"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_inegalite_piege_2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    text: "Un élève dit : « Si le plus grand côté est égal à la somme des deux autres, le triangle existe. » A-t-il raison ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "L’inégalité doit être stricte.",
    explanation:
      "Définition : dans un triangle, la plus grande longueur est strictement inférieure à la somme des deux autres.\n\n" +
      "Méthode : on distingue égalité et inégalité stricte.\n\n" +
      "Calcul : si le plus grand côté est égal à la somme des deux autres, les points sont alignés.\n\n" +
      "Conclusion : l’élève a tort : ce n’est pas un triangle.",
    tags: ["triangle", "inegalite_triangulaire", "piege"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_inegalite_open_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 4,
    theme: "neutral",
    // 08/10/2026 : précise et simple (Frédéric) — garde l’idée : le plus grand côté < somme des deux autres.
    text: "Un triangle a deux côtés de 4 cm et 7 cm.\nLe troisième côté mesure un nombre entier de cm. Quelle est sa plus grande longueur possible ?",
    format: "short",
    expected: ["10", "10 cm"],
    comparator: "number_equal",
    hint: "Le plus grand côté doit être strictement plus petit que la somme des deux autres.",
    explanation:
      "Définition : dans un triangle, le plus grand côté est strictement plus petit que la somme des deux autres.\n\n" +
      "Méthode : on calcule la somme 4 + 7, puis on prend le nombre entier juste en dessous.\n\n" +
      "Calcul : 4 + 7 = 11. Avec 11 cm, les points seraient alignés. Le troisième côté doit être plus petit que 11 cm.\n\n" +
      "Conclusion : la plus grande longueur entière possible est 10 cm.",
    tags: ["triangle", "inegalite_triangulaire", "calcul"],
  },
    /* =========================
     TRIANGLE_DEFIS
  ========================= */

  {
    kind: "template",
    id: "3e_triangle_defi_tpl_1_angles_nature",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Calcule d’abord le troisième angle.",
    tags: ["triangle", "defi", "angles", "nature", "template"],
    generate: () => {
      const a = randomChoice([40, 50, 60, 70]);
      const b = a;
      const c = 180 - a - b;

      return {
        text: `Dans un triangle, deux angles mesurent ${a}° et ${b}°. Quelle est la nature du triangle ?`,
        format: "qcm",
        choices: makeChoices("isocèle", [
          "équilatéral obligatoirement",
          "rectangle obligatoirement",
          "impossible",
        ]),
        expected: ["isocèle"],
        comparator: "mcq_exact",
        explanation:
          "Définition : si deux angles d’un triangle sont égaux, alors le triangle est isocèle.\n\n" +
          "Méthode : on observe les deux angles donnés et on peut aussi calculer le troisième.\n\n" +
          `Calcul : les deux angles donnés sont égaux : ${a}° et ${b}°. Le troisième vaut ${c}°.\n\n` +
          "Conclusion : le triangle est isocèle.",
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_defi_tpl_2_inegalite_perimetre",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Vérifie d’abord que le triangle existe, puis additionne les côtés.",
    tags: ["triangle", "defi", "inegalite", "perimetre", "template"],
    generate: () => {
      const a = randomInt(4, 9);
      const b = randomInt(5, 10);
      const c = randomInt(Math.abs(a - b) + 1, a + b - 1);
      const p = a + b + c;
      const max = Math.max(a, b, c);
      const sumOthers = p - max;

      return {
        text: `Un triangle a pour côtés ${a} cm, ${b} cm et ${c} cm. Vérifier qu’il est constructible puis donner son périmètre.`,
        format: "short",
        expected: [String(p)],
        comparator: "number_equal",
        explanation:
          "Définition : pour qu’un triangle existe, la plus grande longueur doit être strictement inférieure à la somme des deux autres.\n\n" +
          "Méthode : on vérifie l’inégalité triangulaire, puis on additionne les trois côtés.\n\n" +
          `Calcul : la plus grande longueur est ${max} cm et la somme des deux autres est ${sumOthers} cm. Comme ${max} < ${sumOthers}, le triangle est constructible.\n` +
          `Périmètre : ${a} + ${b} + ${c} = ${p}.\n\n` +
          `Conclusion : le périmètre est ${p} cm.`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_defi_tpl_3_aire_rectangle",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 4,
    theme: "neutral",
    hint: "Dans un triangle rectangle, les côtés de l’angle droit peuvent servir de base et de hauteur.",
    tags: ["triangle", "defi", "rectangle", "aire", "template"],
    generate: () => {
      const a = randomChoice([3, 4, 5, 6, 8]);
      const b = randomChoice([4, 6, 8, 10, 12]);
      const aire = (a * b) / 2;

      return {
        text: `Un triangle rectangle a pour côtés de l’angle droit ${a} cm et ${b} cm. Quelle est son aire ?`,
        format: "short",
        expected: [String(aire)],
        comparator: "number_equal",
        explanation:
          "Définition : l’aire d’un triangle vaut base × hauteur ÷ 2.\n\n" +
          "Méthode : dans un triangle rectangle, les deux côtés de l’angle droit sont perpendiculaires.\n\n" +
          `Calcul : ${a} × ${b} ÷ 2 = ${aire}.\n\n` +
          `Conclusion : l’aire est ${aire} cm².`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_defi_tpl_4_reunion_angles",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 5,
    theme: "reunion",
    hint: "Utilise la somme des angles d’un triangle.",
    tags: ["triangle", "defi", "reunion", "angles", "template"],
    generate: () => {
      const a = randomChoice([48, 52, 60]);
      const b = randomChoice([58, 62, 70]);
      const c = 180 - a - b;

      return {
        text:
          `À La Réunion, un élève dessine un panneau triangulaire avec deux angles de ${a}° et ${b}°. ` +
          `Quel est le troisième angle ?`,
        format: "short",
        expected: [String(c)],
        comparator: "number_equal",
        explanation:
          "Définition : la somme des angles d’un triangle est égale à 180°.\n\n" +
          "Méthode : on additionne les deux angles connus puis on soustrait à 180°.\n\n" +
          `Calcul : ${a} + ${b} = ${a + b}. Donc le troisième angle vaut 180 - ${a + b} = ${c}°.\n\n` +
          `Conclusion : le troisième angle mesure ${c}°.`,
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_defi_tpl_5_melange_nature",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 5,
    theme: "neutral",
    hint: "Utilise les angles et les côtés.",
    tags: ["triangle", "defi", "nature", "angles", "template"],
    generate: () => {
      const angleSommet = randomChoice([40, 60, 80]);
      const angleBase = (180 - angleSommet) / 2;

      return {
        text:
          `Dans un triangle isocèle, l’angle au sommet mesure ${angleSommet}°. ` +
          `Quelle est la mesure de chacun des deux angles à la base ?`,
        format: "short",
        expected: [String(angleBase)],
        comparator: "number_equal",
        explanation:
          "Définition : dans un triangle isocèle, les deux angles à la base sont égaux.\n\n" +
          "Méthode : on enlève l’angle au sommet à 180°, puis on partage le reste en deux.\n\n" +
          `Calcul : (180 - ${angleSommet}) ÷ 2 = ${angleBase}.\n\n` +
          `Conclusion : chaque angle à la base mesure ${angleBase}°.`,
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_defi_piege_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 5,
    theme: "neutral",
    text: "Un élève dit : « Si un triangle a deux angles égaux, alors il a deux côtés égaux. » A-t-il raison ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["oui"],
    comparator: "mcq_exact",
    hint: "Deux angles égaux caractérisent un triangle isocèle.",
    explanation:
      "Définition : dans un triangle, si deux angles sont égaux, alors les côtés opposés à ces angles sont égaux.\n\n" +
      "Méthode : on utilise la propriété réciproque du triangle isocèle.\n\n" +
      "Calcul : deux angles égaux indiquent que le triangle est isocèle.\n\n" +
      "Conclusion : l’élève a raison.",
    tags: ["triangle", "defi", "piege", "isocele"],
  },

  {
    kind: "fixed",
    id: "3e_triangle_defi_piege_2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 5,
    theme: "neutral",
    text: "Peut-on construire un triangle dont les longueurs sont 6 cm, 8 cm et 14 cm ?",
    format: "qcm",
    choices: ["oui", "non"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "L’inégalité triangulaire doit être stricte.",
    explanation:
      "Définition : dans un triangle, la plus grande longueur doit être strictement inférieure à la somme des deux autres.\n\n" +
      "Méthode : on compare 14 avec 6 + 8.\n\n" +
      "Calcul : 6 + 8 = 14. Il y a égalité, donc les points seraient alignés.\n\n" +
      "Conclusion : on ne peut pas construire un triangle avec ces longueurs.",
    tags: ["triangle", "defi", "piege", "inegalite"],
  },

  // 08/10/2026 : « 3e_triangle_defi_open_1 » (équilatéral, est-il isocèle ? oui/non)
  // supprimée par Frédéric.

  {
    kind: "fixed",
    id: "3e_triangle_defi_open_2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_defi",
    difficulty: 5,
    theme: "neutral",
    // 08/10/2026 : précise et simple (Frédéric) — garde l’idée : il ne reste que 180° à partager.
    text: "Dans un triangle, un angle mesure 100°.\nCombien mesurent les deux autres angles ensemble ?",
    format: "short",
    expected: ["80", "80°"],
    comparator: "number_equal",
    hint: "Les trois angles font 180° en tout.",
    explanation:
      "Définition : dans un triangle, la somme des trois angles est 180°.\n\n" +
      "Méthode : on enlève l’angle connu à 180°.\n\n" +
      "Calcul : 180 − 100 = 80. Les deux autres angles se partagent 80° : aucun ne peut mesurer 90°.\n\n" +
      "Conclusion : les deux autres angles mesurent 80° ensemble.",
    tags: ["triangle", "defi", "angles", "calcul"],
  },

  /* =========================
     TRIANGLE_CONSTRUIRE
  ========================= */

  {
    kind: "fixed",
    id: "3e_triangle_construire_fixed_1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 1,
    theme: "neutral",
    text: "Quelle donnée suffit pour construire un triangle de façon unique ?",
    format: "qcm",
    choices: [
      "les longueurs de ses trois côtés",
      "un seul côté",
      "un seul angle",
      "son périmètre seulement",
    ],
    expected: ["les longueurs de ses trois côtés"],
    comparator: "mcq_exact",
    hint: "Pense au compas : trois longueurs déterminent le triangle.",
    explanation:
      "Définition : un triangle est entièrement déterminé par certaines données (par exemple ses trois côtés).\n\n" +
      "Méthode : on vérifie si la donnée fixe la forme et la taille du triangle.\n\n" +
      "Calcul : connaître seulement un côté ou un angle laisse une infinité de triangles possibles.\n\n" +
      "Conclusion : les trois longueurs de côtés permettent une construction unique.",
    tags: ["triangle", "construire", "donnees", "qcm"],
  },

  {
    kind: "template",
    id: "3e_triangle_construire_tpl_1_angle_manquant",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 2,
    theme: "neutral",
    hint: "La somme des angles d’un triangle vaut $180^\\circ$.",
    tags: ["triangle", "construire", "angles", "canvas", "template"],
    generate: () => {
      const a = randomInt(40, 80);
      const b = randomInt(40, 80);
      const c = 180 - a - b;

      return {
        text: `Pour construire un triangle, on connaît deux de ses angles : $${a}^\\circ$ et $${b}^\\circ$. Quelle est la mesure (en degrés) du troisième angle ?`,
        format: "short",
        expected: [String(c)],
        comparator: "number_equal",
        explanation:
          `Définition : dans un triangle, la somme des trois angles vaut $180^\\circ$.\n\n` +
          `Méthode : on soustrait les deux angles connus à $180^\\circ$.\n\n` +
          `Calcul : $180 - ${a} - ${b} = ${c}$.\n\n` +
          `Conclusion : le troisième angle mesure $${c}^\\circ$.`,
        canvas: triangleCanvas({
          points: {
            A: { x: 50, y: 180 },
            B: { x: 230, y: 180 },
            C: { x: 120, y: 50 },
          },
          angleLabels: { A: `${a}°`, B: `${b}°`, C: "?" },
        }),
      };
    },
  },

  {
    kind: "template",
    id: "3e_triangle_construire_tpl_2_inegalite",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 3,
    theme: "neutral",
    hint: "Un triangle existe si le plus grand côté est inférieur à la somme des deux autres.",
    tags: ["triangle", "construire", "inegalite", "template"],
    generate: () => {
      const constructible = randomChoice([true, false]);
      const a = randomInt(3, 6);
      const b = randomInt(4, 7);
      const c = constructible ? a + b - randomInt(1, 2) : a + b + randomInt(1, 3);

      return {
        text: `Peut-on construire un triangle dont les côtés mesurent ${a} cm, ${b} cm et ${c} cm ?`,
        format: "qcm",
        choices: ["oui", "non"],
        expected: [constructible ? "oui" : "non"],
        comparator: "mcq_exact",
        explanation:
          `Définition : un triangle est constructible si le plus grand côté est inférieur à la somme des deux autres (inégalité triangulaire).\n\n` +
          `Méthode : on compare le plus grand côté à la somme des deux autres.\n\n` +
          `Calcul : le plus grand côté est $${Math.max(a, b, c)}$ et la somme des deux autres est $${
            a + b + c - Math.max(a, b, c)
          }$.\n\n` +
          `Conclusion : ${
            constructible
              ? "la condition est respectée, le triangle est constructible."
              : "la condition n’est pas respectée, le triangle est impossible."
          }`,
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_construire_fixed_2_angles_impossibles",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 3,
    theme: "neutral",
    text: "Peut-on construire un triangle dont les angles mesureraient $100^\\circ$, $50^\\circ$ et $40^\\circ$ ?",
    format: "qcm",
    choices: ["non", "oui"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Additionne les trois angles et compare à $180^\\circ$.",
    explanation:
      "Définition : la somme des angles d’un triangle est exactement $180^\\circ$.\n\n" +
      "Méthode : on additionne les trois angles proposés.\n\n" +
      "Calcul : $100 + 50 + 40 = 190 \\neq 180$.\n\n" +
      "Conclusion : ces angles ne permettent pas de construire un triangle.",
    tags: ["triangle", "construire", "angles", "qcm"],
  },

  {
    kind: "template",
    id: "3e_triangle_construire_tpl_3_troisieme_cote",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 3,
    theme: "neutral",
    hint: "Le troisième côté doit être strictement inférieur à la somme des deux autres.",
    tags: ["triangle", "construire", "inegalite", "template"],
    generate: () => {
      const a = randomInt(4, 8);
      const b = randomInt(4, 8);
      const somme = a + b;

      return {
        text: `Deux côtés d’un triangle mesurent ${a} cm et ${b} cm. Le troisième côté doit être strictement inférieur à combien de cm ?`,
        format: "short",
        expected: [String(somme)],
        comparator: "number_equal",
        explanation:
          `Définition : l’inégalité triangulaire impose que chaque côté soit inférieur à la somme des deux autres.\n\n` +
          `Méthode : le troisième côté doit être inférieur à la somme des deux côtés connus.\n\n` +
          `Calcul : $${a} + ${b} = ${somme}$.\n\n` +
          `Conclusion : le troisième côté doit mesurer moins de ${somme} cm.`,
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_construire_fixed_3_equilateral",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 2,
    theme: "neutral",
    text: "Peut-on construire un triangle dont les trois angles mesurent chacun $60^\\circ$ ?",
    format: "qcm",
    choices: ["oui, c’est un triangle équilatéral", "non, c’est impossible", "oui, c’est un triangle rectangle", "non, la somme dépasse $180^\\circ$"],
    expected: ["oui, c’est un triangle équilatéral"],
    comparator: "mcq_exact",
    hint: "Vérifie la somme : $60 + 60 + 60$.",
    explanation:
      "Définition : un triangle dont les trois angles sont égaux à $60^\\circ$ est équilatéral.\n\n" +
      "Méthode : on vérifie que la somme vaut $180^\\circ$.\n\n" +
      "Calcul : $60 + 60 + 60 = 180$.\n\n" +
      "Conclusion : oui, on obtient un triangle équilatéral.",
    tags: ["triangle", "construire", "equilateral", "qcm"],
  },

  {
    kind: "template",
    id: "3e_triangle_construire_tpl_4_isocele",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 4,
    theme: "neutral",
    hint: "Dans un triangle isocèle, les deux angles à la base sont égaux.",
    tags: ["triangle", "construire", "isocele", "canvas", "template"],
    generate: () => {
      const sommet = randomChoice([40, 50, 70, 80, 100]);
      const base = (180 - sommet) / 2;

      return {
        text: `On veut construire un triangle isocèle dont l’angle au sommet principal mesure $${sommet}^\\circ$. Quelle est la mesure (en degrés) de chacun des deux angles à la base ?`,
        format: "short",
        expected: [String(base)],
        comparator: "number_equal",
        explanation:
          `Définition : un triangle isocèle a deux angles à la base égaux.\n\n` +
          `Méthode : on enlève l’angle au sommet à $180^\\circ$, puis on partage le reste en deux.\n\n` +
          `Calcul : $(180 - ${sommet}) \\div 2 = ${180 - sommet} \\div 2 = ${base}$.\n\n` +
          `Conclusion : chaque angle à la base mesure $${base}^\\circ$.`,
        canvas: triangleCanvas({
          points: {
            A: { x: 50, y: 180 },
            B: { x: 230, y: 180 },
            C: { x: 140, y: 50 },
          },
          angleLabels: { A: "?", B: "?", C: `${sommet}°` },
          marks: { equalSides: [["A", "C"], ["B", "C"]] },
        }),
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_construire_fixed_4_donnees_suffisantes",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 4,
    theme: "neutral",
    text: "Quelle série de données NE permet PAS de construire un triangle unique ?",
    format: "qcm",
    choices: [
      "ses trois angles seulement",
      "ses trois côtés",
      "deux côtés et l’angle entre eux",
      "un côté et les deux angles à ses extrémités",
    ],
    expected: ["ses trois angles seulement"],
    comparator: "mcq_exact",
    hint: "Avec seulement les angles, on peut faire des triangles de tailles différentes.",
    explanation:
      "Définition : une construction est unique si les données fixent la forme ET la taille.\n\n" +
      "Méthode : on regarde si on peut agrandir le triangle sans changer les données.\n\n" +
      "Calcul : avec seulement les trois angles, on obtient des triangles semblables de toutes tailles.\n\n" +
      "Conclusion : connaître seulement les trois angles ne suffit pas pour un triangle unique.",
    tags: ["triangle", "construire", "donnees", "qcm"],
  },

  {
    kind: "template",
    id: "3e_triangle_construire_tpl_5_defi",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 5,
    theme: "neutral",
    hint: "D’abord la somme des angles, puis vérifie que les trois sont positifs.",
    tags: ["triangle", "construire", "defi", "template"],
    generate: () => {
      const a = randomChoice([90, 100, 110, 120]);
      const b = randomInt(20, 40);
      const c = 180 - a - b;

      return {
        text: `Un triangle a un angle de $${a}^\\circ$ et un angle de $${b}^\\circ$. Le troisième angle est-il constructible, et si oui, combien mesure-t-il (en degrés) ?`,
        format: "short",
        expected: [String(c)],
        comparator: "number_equal",
        explanation:
          `Définition : la somme des angles d’un triangle vaut $180^\\circ$ et chaque angle doit être strictement positif.\n\n` +
          `Méthode : on calcule le troisième angle, puis on vérifie qu’il est positif.\n\n` +
          `Calcul : $180 - ${a} - ${b} = ${c}$, qui est positif.\n\n` +
          `Conclusion : le triangle est constructible, le troisième angle mesure $${c}^\\circ$.`,
      };
    },
  },

  {
    kind: "fixed",
    id: "3e_triangle_construire_fixed_5_rectangle",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_construire",
    difficulty: 4,
    theme: "neutral",
    text: "On veut construire un triangle rectangle dont un angle aigu mesure $35^\\circ$. Combien mesure l’autre angle aigu ?",
    format: "qcm",
    choices: ["$55^\\circ$", "$65^\\circ$", "$45^\\circ$", "$35^\\circ$"],
    expected: ["$55^\\circ$"],
    comparator: "mcq_exact",
    hint: "Dans un triangle rectangle, les deux angles aigus sont complémentaires.",
    explanation:
      "Définition : un triangle rectangle possède un angle de $90^\\circ$, donc les deux angles aigus ont une somme de $90^\\circ$.\n\n" +
      "Méthode : on soustrait l’angle connu à $90^\\circ$.\n\n" +
      "Calcul : $90 - 35 = 55$.\n\n" +
      "Conclusion : l’autre angle aigu mesure $55^\\circ$.",
    tags: ["triangle", "construire", "rectangle", "qcm"],
  },

  /* ===== TRIANGLE_RECONNAITRE (compléments) ===== */
  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_fixed_x1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    text: "Un triangle qui a ses trois côtés de même longueur est…",
    format: "qcm",
    choices: ["équilatéral", "isocèle", "rectangle", "quelconque"],
    expected: ["équilatéral"],
    comparator: "mcq_exact",
    hint: "« équi » signifie « égal ».",
    explanation:
      "Définition : un triangle équilatéral a ses trois côtés égaux.\n\n" +
      "Méthode : on compte les côtés de même longueur.\n\n" +
      "Calcul : trois côtés égaux → équilatéral.\n\n" +
      "Conclusion : c’est un triangle équilatéral.",
    tags: ["triangle", "reconnaitre", "qcm"],
  },
  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_fixed_x2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 1,
    theme: "neutral",
    text: "Un triangle qui a exactement deux côtés de même longueur est…",
    format: "qcm",
    choices: ["isocèle", "équilatéral", "rectangle", "scalène"],
    expected: ["isocèle"],
    comparator: "mcq_exact",
    hint: "Deux côtés égaux.",
    explanation:
      "Définition : un triangle isocèle a deux côtés de même longueur.\n\n" +
      "Méthode : on compte les côtés égaux.\n\n" +
      "Calcul : deux côtés égaux → isocèle.\n\n" +
      "Conclusion : c’est un triangle isocèle.",
    tags: ["triangle", "reconnaitre", "qcm"],
  },
  {
    kind: "fixed",
    id: "3e_triangle_reconnaitre_fixed_x3",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    text: "Un triangle qui possède un angle droit est…",
    format: "qcm",
    choices: ["rectangle", "équilatéral", "isocèle", "plat"],
    expected: ["rectangle"],
    comparator: "mcq_exact",
    hint: "Un angle de $90^\\circ$.",
    explanation:
      "Définition : un triangle rectangle a un angle droit.\n\n" +
      "Méthode : on cherche un angle de $90^\\circ$.\n\n" +
      "Calcul : la présence d’un angle droit le caractérise.\n\n" +
      "Conclusion : c’est un triangle rectangle.",
    tags: ["triangle", "reconnaitre", "qcm"],
  },
  {
    kind: "template",
    id: "3e_triangle_reconnaitre_tpl_x1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_reconnaitre",
    difficulty: 2,
    theme: "neutral",
    hint: "Compte les côtés de même longueur.",
    tags: ["triangle", "reconnaitre", "template"],
    generate: () => {
      const cas = randomChoice([
        { desc: "trois côtés égaux", rep: "équilatéral" },
        { desc: "deux côtés égaux", rep: "isocèle" },
        { desc: "un angle droit", rep: "rectangle" },
      ]);
      return {
        text: `Comment appelle-t-on un triangle ayant ${cas.desc} ?`,
        format: "qcm",
        choices: shuffle(["équilatéral", "isocèle", "rectangle"]),
        expected: [cas.rep],
        comparator: "mcq_exact",
        explanation:
          `Définition : chaque triangle particulier a une caractéristique.\n\n` +
          `Méthode : on relie « ${cas.desc} » au bon nom.\n\n` +
          `Calcul : « ${cas.desc} » → ${cas.rep}.\n\n` +
          `Conclusion : c’est un triangle ${cas.rep}.`,
      };
    },
  },

  /* ===== TRIANGLE_INEGALITE (compléments) ===== */
  {
    kind: "fixed",
    id: "3e_triangle_inegalite_fixed_x1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 2,
    theme: "neutral",
    text: "Un triangle est constructible lorsque le plus grand côté est…",
    format: "qcm",
    choices: [
      "inférieur à la somme des deux autres",
      "supérieur à la somme des deux autres",
      "égal au double des autres",
      "toujours $0$",
    ],
    expected: ["inférieur à la somme des deux autres"],
    comparator: "mcq_exact",
    hint: "C’est l’inégalité triangulaire.",
    explanation:
      "Définition : inégalité triangulaire : le plus grand côté est inférieur à la somme des deux autres.\n\n" +
      "Méthode : on compare le plus grand côté à la somme des deux autres.\n\n" +
      "Calcul : si c’est respecté, le triangle existe.\n\n" +
      "Conclusion : le plus grand côté doit être inférieur à la somme des deux autres.",
    tags: ["triangle", "inegalite", "qcm"],
  },
  {
    kind: "template",
    id: "3e_triangle_inegalite_tpl_x1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    hint: "Compare le plus grand côté à la somme des deux autres.",
    tags: ["triangle", "inegalite", "template"],
    generate: () => {
      const ok = randomChoice([true, false]);
      const a = randomInt(3, 6);
      const b = randomInt(4, 7);
      const c = ok ? a + b - randomInt(1, 2) : a + b + randomInt(1, 3);
      return {
        text: `Peut-on construire un triangle de côtés $${a}$ cm, $${b}$ cm et $${c}$ cm ?`,
        format: "qcm",
        choices: ["oui", "non"],
        expected: [ok ? "oui" : "non"],
        comparator: "mcq_exact",
        explanation:
          `Définition : on applique l’inégalité triangulaire.\n\n` +
          `Méthode : on compare le plus grand côté ($${Math.max(a, b, c)}$) à la somme des deux autres ($${a + b + c - Math.max(a, b, c)}$).\n\n` +
          `Calcul : ${ok ? "la condition est respectée" : "la condition n’est pas respectée"}.\n\n` +
          `Conclusion : ${ok ? "oui, le triangle est constructible." : "non, le triangle est impossible."}`,
      };
    },
  },
  {
    kind: "fixed",
    id: "3e_triangle_inegalite_fixed_x2",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    text: "Peut-on construire un triangle de côtés $2$ cm, $3$ cm et $10$ cm ?",
    format: "qcm",
    choices: ["non", "oui"],
    expected: ["non"],
    comparator: "mcq_exact",
    hint: "Compare $10$ à $2 + 3$.",
    explanation:
      "Définition : inégalité triangulaire.\n\n" +
      "Méthode : on compare le plus grand côté ($10$) à $2 + 3$.\n\n" +
      "Calcul : $10 > 5$, la condition n’est pas respectée.\n\n" +
      "Conclusion : non, ce triangle est impossible.",
    tags: ["triangle", "inegalite", "qcm"],
  },
  {
    kind: "template",
    id: "3e_triangle_inegalite_tpl_x2_max",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_inegalite",
    difficulty: 3,
    theme: "neutral",
    hint: "Le troisième côté doit être strictement inférieur à la somme des deux autres.",
    tags: ["triangle", "inegalite", "template"],
    generate: () => {
      const a = randomInt(4, 8);
      const b = randomInt(4, 8);
      return {
        text: `Deux côtés d’un triangle mesurent $${a}$ cm et $${b}$ cm. Le troisième côté doit être strictement inférieur à combien de cm ?`,
        format: "short",
        expected: [String(a + b)],
        comparator: "number_equal",
        explanation:
          `Définition : inégalité triangulaire.\n\n` +
          `Méthode : le troisième côté est inférieur à la somme des deux autres.\n\n` +
          `Calcul : $${a} + ${b} = ${a + b}$.\n\n` +
          `Conclusion : il doit mesurer moins de $${a + b}$ cm.`,
      };
    },
  },

  /* ===== TRIANGLE_ANGLE (compléments) ===== */
  {
    kind: "template",
    id: "3e_triangle_angle_tpl_x1",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    hint: "La somme des angles d’un triangle vaut $180^\\circ$.",
    tags: ["triangle", "angle", "template"],
    generate: () => {
      const a = randomInt(40, 80);
      const b = randomInt(40, 80);
      const c = 180 - a - b;
      return {
        text: `Deux angles d’un triangle mesurent $${a}^\\circ$ et $${b}^\\circ$. Combien mesure le troisième (en degrés) ?`,
        format: "short",
        expected: [String(c)],
        comparator: "number_equal",
        explanation:
          `Définition : la somme des angles d’un triangle vaut $180^\\circ$.\n\n` +
          `Méthode : on soustrait les deux angles connus à $180^\\circ$.\n\n` +
          `Calcul : $180 - ${a} - ${b} = ${c}$.\n\n` +
          `Conclusion : le troisième angle mesure $${c}^\\circ$.`,
      };
    },
  },
  {
    kind: "fixed",
    id: "3e_triangle_angle_fixed_x1_equilateral",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 2,
    theme: "neutral",
    text: "Combien mesure chaque angle d’un triangle équilatéral (en degrés) ?",
    format: "short",
    expected: ["60"],
    comparator: "number_equal",
    hint: "$180 \\div 3$.",
    explanation:
      "Définition : un triangle équilatéral a trois angles égaux.\n\n" +
      "Méthode : on partage $180^\\circ$ en trois.\n\n" +
      "Calcul : $180 \\div 3 = 60$.\n\n" +
      "Conclusion : chaque angle mesure $60^\\circ$.",
    tags: ["triangle", "angle", "equilateral", "short"],
  },
  {
    kind: "fixed",
    id: "3e_triangle_angle_fixed_x2_isocele",
    niveau: "3e",
    matiere: "maths",
    notionId: "triangle_figure",
    microId: "triangle_angle",
    difficulty: 3,
    theme: "neutral",
    text: "Un triangle isocèle a un angle au sommet de $40^\\circ$. Combien mesure chaque angle à la base (en degrés) ?",
    format: "short",
    expected: ["70"],
    comparator: "number_equal",
    hint: "$(180 - 40) \\div 2$.",
    explanation:
      "Définition : les deux angles à la base d’un triangle isocèle sont égaux.\n\n" +
      "Méthode : on enlève l’angle au sommet à $180^\\circ$, puis on partage en deux.\n\n" +
      "Calcul : $(180 - 40) \\div 2 = 140 \\div 2 = 70$.\n\n" +
      "Conclusion : chaque angle à la base mesure $70^\\circ$.",
    tags: ["triangle", "angle", "isocele", "short"],
  },
];