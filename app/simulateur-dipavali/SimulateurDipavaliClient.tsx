"use client";

// « Les kolams de Dipavali » — le simulateur de Dipavali (Frédéric, 01/12/2026 :
// « et pour le Dipavali ? », sur le modèle du plateau de l'Aïd, de la roue chinoise et du
// rythme du maloya : simulateur à gauche, questions à droite).
// Devant la porte de la maison, une grille de 7 × 7 points (6 × 6 cases). L'élève
// COLORIE des cases : chaque clic se recopie tout seul par symétrie par rapport aux deux
// axes (4 cases d'un coup). Il POSE aussi des petites lampes (diyas) sur les points,
// recopiées de la même façon. Puis « Allumer » : les lampes brillent, les questions
// arrivent, calculées sur SON kolam.
//
// Quatre niveaux :
//   CP-CE2 : compter les lampes, les cases, les points ;
//   CM     : rangées × colonnes, périmètre, masse de poudre ;
//   6e-5e  : fraction de la grille coloriée, aire, symétrie centrale ;
//   4e-3e  : pourcentage, agrandissement (k → aires × k²).
// ⛔ Laïcité : la fête culturelle (lumières, kolams, défilé), jamais de rite.

import Link from "next/link";
import { useEffect, useState, type KeyboardEvent } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter" },
  { id: "cm", label: "CM1-CM2", maths: "Multiplier, périmètre" },
  { id: "6e", label: "6e-5e", maths: "Symétrie, fractions, aire" },
  { id: "4e", label: "4e-3e", maths: "Pourcentage, agrandissement" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=nombre_entier",
  cm: "classe=cm1&matiere=maths&notion=perimetre",
  "6e": "classe=6e&matiere=maths&notion=sym_axiale",
  "4e": "classe=4e&matiere=maths&notion=prop_echelle",
};

const N = 6; // cases par côté
const NP = N + 1; // points par côté
const CASES = N * N;
const COTE = 54; // taille d'une case à l'écran
const X0 = 98;
const Y0 = 112;
const CM_PAR_CASE = 10;

const PALETTE = [
  { nom: "rose", c: "#f472b6" },
  { nom: "or", c: "#f5c84b" },
  { nom: "vert", c: "#4ade80" },
  { nom: "bleu", c: "#60a5fa" },
];

type Question = {
  texte: string;
  indice: string;
  explication: string;
} & ({ type: "qcm"; choix: string[]; bonne: string } | { type: "pave"; reponse: number; unite: string; tolerance?: number });

const fr = (n: number) => n.toLocaleString("fr-FR");
function melange<T>(t: T[]): T[] {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pgcd = (a: number, b: number): number => (b === 0 ? a : pgcd(b, a % b));
const fraction = (n: number, d: number) => {
  const g = pgcd(n, d) || 1;
  return d / g === 1 ? `${n / g}` : `${n / g}/${d / g}`;
};
function choixAutour(bonne: number, ecarts: number[]): string[] {
  const s = new Set<number>([bonne]);
  for (const e of melange(ecarts)) {
    if (s.size >= 3) break;
    if (bonne + e >= 0) s.add(bonne + e);
  }
  return melange([...s]).map(fr);
}

/** Les cases symétriques d'une case (deux axes) : 4 cases, la grille étant paire. */
const miroirsCase = (r: number, c: number) => [
  [r, c],
  [r, N - 1 - c],
  [N - 1 - r, c],
  [N - 1 - r, N - 1 - c],
];
/** Les points symétriques d'un point : 1 (le centre), 2 (sur un axe) ou 4. */
const miroirsPoint = (i: number, j: number) => {
  const s = new Set<number>();
  for (const [a, b] of [
    [i, j],
    [i, N - j],
    [N - i, j],
    [N - i, N - j],
  ])
    s.add(a * NP + b);
  return [...s];
};

function fabriquerQuestions(niveau: Niveau, C: number, L: number): Question[] {
  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: "Combien de petites lampes as-tu posées ?",
        choix: choixAutour(L, [-2, -1, 1, 2]),
        bonne: fr(L),
        indice: "Compte les lampes une par une, sans en oublier.",
        explication: `Tu as posé ${L} lampe${L > 1 ? "s" : ""}.`,
      },
      {
        type: "qcm",
        texte: "Combien de cases as-tu coloriées ?",
        choix: choixAutour(C, [-4, -2, 2, 4]),
        bonne: fr(C),
        indice: "Chaque clic colorie 4 cases à la fois : compte de 4 en 4.",
        explication: `Il y a ${C} cases coloriées.`,
      },
      {
        type: "qcm",
        texte: "Combien de points dans une rangée de la grille ?",
        choix: melange(["6", "7", "8"]),
        bonne: "7",
        indice: "Regarde la rangée du haut : compte les points blancs.",
        explication: "Une rangée a 7 points (et 6 cases entre eux).",
      },
    ];
  }
  if (niveau === "cm") {
    return [
      {
        type: "pave",
        texte: "La grille a 7 rangées de 7 points. Combien de points en tout ?",
        reponse: NP * NP,
        unite: "points",
        indice: "7 rangées, 7 points par rangée : multiplie.",
        explication: "7 × 7 = 49 points.",
      },
      {
        type: "pave",
        texte: `Chaque case mesure ${CM_PAR_CASE} cm de côté. Quel est le périmètre du grand carré du kolam ?`,
        reponse: 4 * N * CM_PAR_CASE,
        unite: "cm",
        indice: `Un côté a 6 cases de ${CM_PAR_CASE} cm. Un carré a 4 côtés.`,
        explication: `Un côté : 6 × ${CM_PAR_CASE} = 60 cm. Périmètre : 4 × 60 = 240 cm.`,
      },
      {
        type: "pave",
        texte: "Pour colorier une case, il faut 15 g de poudre. Combien de grammes pour toutes tes cases ?",
        reponse: 15 * C,
        unite: "g",
        indice: `Tu as ${C} cases, 15 g par case : multiplie.`,
        explication: `${C} × 15 = ${fr(15 * C)} g de poudre.`,
      },
    ];
  }
  if (niveau === "6e") {
    const bonne = fraction(C, CASES);
    const autres = [...new Set([fraction(CASES - C, CASES), `${C}/100`, `1/${C}`, `${CASES}/${C}`])].filter((c) => c !== bonne);
    return [
      {
        type: "qcm",
        texte: "Quelle fraction des 36 cases est coloriée ?",
        choix: melange([bonne, ...autres.slice(0, 2)]),
        bonne,
        indice: `${C} cases sur 36, puis simplifie si tu peux.`,
        explication: bonne === `${C}/${CASES}` ? `${C}/36 ne se simplifie pas.` : `${C}/36 = ${bonne}.`,
      },
      {
        type: "pave",
        texte: `Une case est un carré de ${CM_PAR_CASE} cm de côté. Quelle est l'aire coloriée de ton kolam ?`,
        reponse: C * CM_PAR_CASE * CM_PAR_CASE,
        unite: "cm²",
        indice: `Une case : ${CM_PAR_CASE} × ${CM_PAR_CASE} = 100 cm². Et tu en as ${C}.`,
        explication: `${C} × 100 = ${fr(C * 100)} cm².`,
      },
      {
        type: "qcm",
        texte: "Le point au centre de la grille est-il un centre de symétrie de ton kolam ?",
        choix: melange(["Oui", "Non", "On ne peut pas savoir"]),
        bonne: "Oui",
        indice: "Imagine que tu fais faire un demi-tour au kolam autour du centre.",
        explication:
          "Ton kolam est symétrique par rapport aux deux axes, qui se coupent au centre : un demi-tour autour du centre redonne le même kolam. C'est une symétrie centrale.",
      },
    ];
  }
  // 4e-3e
  const k = melange([2, 3, 4])[0];
  const p = (C * 100) / CASES;
  const aireCm2 = C * CM_PAR_CASE * CM_PAR_CASE;
  const grandM2 = Math.round(((aireCm2 * k * k) / 10000) * 100) / 100;
  return [
    {
      type: "pave",
      texte: "Quel pourcentage des 36 cases est colorié ? (arrondi à l'unité)",
      reponse: Math.round(p),
      unite: "%",
      tolerance: 0.5,
      indice: `${C} ÷ 36 × 100.`,
      explication: `${C} ÷ 36 × 100 ≈ ${fr(Math.round(p * 10) / 10)} %, soit environ ${Math.round(p)} %.`,
    },
    {
      type: "pave",
      texte: `Devant la salle des fêtes, on refait ton kolam ${k} fois plus grand (coefficient k = ${k}). Par combien son aire est-elle multipliée ?`,
      reponse: k * k,
      unite: "",
      indice: "Les longueurs sont multipliées par k, les aires par k².",
      explication: `Les aires sont multipliées par k² = ${k} × ${k} = ${k * k}.`,
    },
    {
      type: "pave",
      texte: `Les cases du petit kolam font ${CM_PAR_CASE} cm de côté. Quelle est l'aire coloriée du grand kolam, en m² ?`,
      reponse: grandM2,
      unite: "m²",
      tolerance: 0.011,
      indice: `Petit kolam : ${C} × 100 = ${fr(aireCm2)} cm². Multiplie par ${k * k}, puis 1 m² = 10 000 cm².`,
      explication: `${fr(aireCm2)} × ${k * k} = ${fr(aireCm2 * k * k)} cm² = ${fr(grandM2)} m².`,
    },
  ];
}

const COULEURS = { fond: "#22100a", carte: "#3a1c0c", bord: "#7a3b12", or: "#f5c84b", texte: "#fbf0e4", sous: "#e8c9a4", ok: "#45d18a", rate: "#ffb36b", sol: "#3b1a09", point: "#fff8e7" };

// Un exemple de kolam (un quart de la grille, recopié par symétrie).
const EXEMPLE_CASES: [number, number, number][] = [
  [2, 2, 1],
  [1, 2, 0],
  [2, 1, 0],
  [1, 1, 3],
  [0, 0, 2],
];
const EXEMPLE_LAMPES: [number, number][] = [
  [3, 3],
  [0, 0],
  [0, 3],
  [3, 0],
];

const vide = () => Array<string | null>(CASES).fill(null);
const sansLampe = () => Array<boolean>(NP * NP).fill(false);

export default function SimulateurDipavaliClient() {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [cases, setCases] = useState<(string | null)[]>(vide);
  const [lampes, setLampes] = useState<boolean[]>(sansLampe);
  const [outil, setOutil] = useState<"case" | "lampe">("case");
  const [couleur, setCouleur] = useState(PALETTE[0].c);
  const [allume, setAllume] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [message, setMessage] = useState<string | null>(null);

  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const C = cases.filter(Boolean).length;
  const L = lampes.filter(Boolean).length;

  const eteindre = () => {
    if (allume) {
      setAllume(false);
      setQuestions([]);
      setReponses({});
    }
    setMessage(null);
  };

  const colorier = (r: number, c: number) => {
    const actuelle = cases[r * N + c];
    const nouvelle = actuelle === couleur ? null : couleur;
    setCases((t) => {
      const u = [...t];
      for (const [a, b] of miroirsCase(r, c)) u[a * N + b] = nouvelle;
      return u;
    });
    eteindre();
  };

  const poserLampe = (i: number, j: number) => {
    const v = !lampes[i * NP + j];
    setLampes((t) => {
      const u = [...t];
      for (const k of miroirsPoint(i, j)) u[k] = v;
      return u;
    });
    eteindre();
  };

  const exemple = () => {
    const u = vide();
    for (const [r, c, p] of EXEMPLE_CASES) for (const [a, b] of miroirsCase(r, c)) u[a * N + b] = PALETTE[p].c;
    const l = sansLampe();
    for (const [i, j] of EXEMPLE_LAMPES) for (const k of miroirsPoint(i, j)) l[k] = true;
    setCases(u);
    setLampes(l);
    setAllume(false);
    setQuestions([]);
    setReponses({});
    setMessage(null);
  };

  const effacer = () => {
    setCases(vide());
    setLampes(sansLampe());
    setAllume(false);
    setQuestions([]);
    setReponses({});
    setMessage(null);
  };

  const changerNiveau = (nv: Niveau) => {
    setNiveau(nv);
    setReponses({});
    if (allume) setQuestions(fabriquerQuestions(nv, C, L));
  };

  const allumer = () => {
    if (C === 0 || L === 0) {
      setMessage("Colorie au moins une case ET pose au moins une lampe.");
      return;
    }
    setQuestions(fabriquerQuestions(niveau, C, L));
    setReponses({});
    setAllume(true);
    setMessage(null);
  };

  const verifier = (i: number, val: string) => {
    const q = questions[i];
    let ok: boolean;
    if (q.type === "qcm") ok = val === q.bonne;
    else {
      const x = parseFloat(val.replace(/\s| /g, "").replace(",", "."));
      ok = Number.isFinite(x) && Math.abs(x - q.reponse) <= (q.tolerance ?? 0.01);
    }
    setReponses((r) => ({ ...r, [i]: { val, etat: ok ? "ok" : "rate" } }));
  };

  const t = modeClasse ? "text-lg" : "text-[15px]";
  const clavier = (f: () => void) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      f();
    }
  };

  // ── Une case du kolam : un pétale, orienté vers le centre selon son quart ──
  const kase = (r: number, c: number) => {
    const col = cases[r * N + c];
    const x = X0 + c * COTE;
    const y = Y0 + r * COTE;
    const fx = c >= N / 2;
    const fy = r >= N / 2;
    const actif = outil === "case";
    return (
      <g
        key={`c${r}-${c}`}
        role="button"
        tabIndex={actif ? 0 : -1}
        aria-pressed={!!col}
        aria-label={`case rangée ${r + 1}, colonne ${c + 1}`}
        onClick={() => actif && colorier(r, c)}
        onKeyDown={clavier(() => actif && colorier(r, c))}
        style={{ pointerEvents: actif ? "auto" : "none" }}
        className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5c84b]"
      >
        <rect x={x} y={y} width={COTE} height={COTE} fill="transparent" />
        {col && (
          <path
            transform={`translate(${x + (fx ? COTE : 0)} ${y + (fy ? COTE : 0)}) scale(${fx ? -1 : 1} ${fy ? -1 : 1})`}
            d="M4 4 L31 4 Q50 4 50 23 L50 50 L23 50 Q4 50 4 31 Z"
            fill={col}
            stroke={COULEURS.point}
            strokeWidth="1.6"
            opacity={allume ? 1 : 0.92}
          />
        )}
      </g>
    );
  };

  // ── Un point de la grille : un point blanc, ou une petite lampe ──
  const point = (i: number, j: number) => {
    const x = X0 + j * COTE;
    const y = Y0 + i * COTE;
    const lampe = lampes[i * NP + j];
    const actif = outil === "lampe";
    return (
      <g
        key={`p${i}-${j}`}
        role="button"
        tabIndex={actif ? 0 : -1}
        aria-pressed={lampe}
        aria-label={`point rangée ${i + 1}, colonne ${j + 1}`}
        onClick={() => actif && poserLampe(i, j)}
        onKeyDown={clavier(() => actif && poserLampe(i, j))}
        style={{ pointerEvents: actif ? "auto" : "none" }}
        className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f5c84b]"
      >
        <circle cx={x} cy={y} r="17" fill="transparent" />
        {actif && !lampe && <circle cx={x} cy={y} r="9" fill="none" stroke={COULEURS.or} strokeOpacity="0.45" strokeDasharray="2 3" />}
        {lampe ? (
          <g transform={`translate(${x} ${y + 4})`}>
            {allume && (
              <circle cx="0" cy="-8" r="19" fill={COULEURS.or} opacity="0.3">
                <animate attributeName="opacity" values="0.18;0.45;0.18" dur="1.3s" repeatCount="indefinite" />
              </circle>
            )}
            <path d="M-12 -2 Q0 12 12 -2 Z" fill="#c2410c" stroke={COULEURS.or} strokeWidth="1.5" />
            <line x1="0" y1="-2" x2="0" y2="-6" stroke="#2b1306" strokeWidth="1.5" />
            {allume && <ellipse cx="0" cy="-11" rx="4" ry="7" fill="#fde047" stroke="#fb923c" strokeWidth="1" />}
          </g>
        ) : (
          <circle cx={x} cy={y} r="3.6" fill={COULEURS.point} />
        )}
      </g>
    );
  };

  const milieu = X0 + (N * COTE) / 2;
  const milieuY = Y0 + (N * COTE) / 2;

  return (
    <div className="min-h-screen text-[#fbf0e4]" style={{ background: COULEURS.fond }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          Les kolams de <span style={{ color: COULEURS.or }}>Dipavali</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Trace ton kolam symétrique, pose tes lampes, puis allume — le simulateur d&apos;eleveai.fr
        </span>
        <button
          type="button"
          onClick={basculerModeClasse}
          aria-pressed={modeClasse}
          className="ml-auto rounded-sm border px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider transition"
          style={modeClasse ? { borderColor: COULEURS.or, background: COULEURS.or, color: COULEURS.fond } : { borderColor: "rgba(245,200,75,.4)", color: COULEURS.or }}
        >
          🖥️ MODE CLASSE {modeClasse ? "✓" : ""}
        </button>
      </header>

      <nav aria-label="Choisis ton niveau" className="flex flex-wrap gap-2 px-4 pt-3 sm:px-5">
        {NIVEAUX.map((nv) => (
          <button
            key={nv.id}
            type="button"
            onClick={() => changerNiveau(nv.id)}
            aria-pressed={niveau === nv.id}
            className={`rounded-full border px-3.5 py-1.5 font-bold transition ${modeClasse ? "text-lg" : "text-sm"}`}
            style={niveau === nv.id ? { background: COULEURS.or, borderColor: COULEURS.or, color: COULEURS.fond } : { borderColor: COULEURS.bord, color: COULEURS.texte, background: COULEURS.carte }}
          >
            {nv.label}
            <span className="ml-1.5 hidden font-normal opacity-80 sm:inline">· {nv.maths}</span>
          </button>
        ))}
      </nav>

      <main className="grid grid-cols-1 gap-4 px-4 py-3 sm:px-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        {/* ── Le kolam devant la maison (à gauche) ── */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: COULEURS.sol }}>
          <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-[13px]"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(34,16,10,.9)" }}>
            {allume
              ? "✨ Ton kolam brille ! Change une case ou une lampe pour recommencer."
              : outil === "case"
                ? "👆 Clique une case : elle se recopie dans les 4 coins"
                : "🪔 Clique un point pour poser une lampe"}
          </p>
          <svg viewBox="0 0 520 482" style={{ maxHeight: "72vh" }} className="mx-auto block w-full select-none" role="group" aria-label="Le kolam devant la maison">
            {/* La maison : le mur, la porte, la guirlande de feuilles, la marche */}
            <rect x="110" y="0" width="300" height="74" fill="#7c2d12" />
            <rect x="110" y="0" width="300" height="74" fill="none" stroke={COULEURS.or} strokeOpacity="0.35" />
            <rect x="222" y="12" width="76" height="62" rx="4" fill="#451a03" stroke={COULEURS.or} strokeWidth="2" />
            <line x1="260" y1="14" x2="260" y2="74" stroke={COULEURS.or} strokeOpacity="0.5" />
            {Array.from({ length: 11 }, (_, i) => (
              <path key={i} d={`M${200 + i * 12} 6 l6 12 l6 -12 Z`} fill={i % 2 ? "#4ade80" : "#16a34a"} />
            ))}
            <rect x="196" y="74" width="128" height="12" rx="2" fill="#a8a29e" />
            {/* Deux lampes de chaque côté de la porte */}
            {[150, 370].map((x) => (
              <g key={x} transform={`translate(${x} 52)`}>
                <path d="M-11 0 Q0 11 11 0 Z" fill="#c2410c" stroke={COULEURS.or} strokeWidth="1.5" />
                <ellipse cx="0" cy="-8" rx="4" ry="7" fill="#fde047" />
              </g>
            ))}
            {/* Le cadre du kolam et ses deux axes */}
            <rect x={X0 - 14} y={Y0 - 14} width={N * COTE + 28} height={N * COTE + 28} rx="16" fill="#2b1306" stroke={COULEURS.or} strokeOpacity="0.4" />
            <line x1={milieu} y1={Y0 - 10} x2={milieu} y2={Y0 + N * COTE + 10} stroke={COULEURS.or} strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="1.5" />
            <line x1={X0 - 10} y1={milieuY} x2={X0 + N * COTE + 10} y2={milieuY} stroke={COULEURS.or} strokeOpacity="0.45" strokeDasharray="5 5" strokeWidth="1.5" />
            {Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => kase(r, c)))}
            {Array.from({ length: NP }, (_, i) => Array.from({ length: NP }, (_, j) => point(i, j)))}
            <text x="260" y="474" textAnchor="middle" fontSize="16" fontWeight="700" fill={COULEURS.sous}>
              les pointillés : les deux axes de symétrie
            </text>
          </svg>
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🌸 Ton kolam : <span style={{ color: COULEURS.or }}>{C} case{C > 1 ? "s" : ""} sur 36</span> · <span style={{ color: COULEURS.or }}>{L} lampe{L > 1 ? "s" : ""}</span>
              <span className="block text-sm font-normal" style={{ color: COULEURS.sous }}>
                Chaque clic se recopie par symétrie : ton kolam reste toujours symétrique.
              </span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choisis ton outil">
              {([
                ["case", "🎨 Colorier"],
                ["lampe", "🪔 Poser une lampe"],
              ] as const).map(([id, nom]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setOutil(id)}
                  aria-pressed={outil === id}
                  className="rounded-xl border px-3.5 py-2 font-bold transition"
                  style={outil === id ? { borderColor: COULEURS.or, background: "rgba(245,200,75,.16)" } : { borderColor: COULEURS.bord }}
                >
                  {nom}
                </button>
              ))}
            </div>
            {outil === "case" && (
              <div className="mt-2.5 flex items-center gap-2" role="group" aria-label="Choisis ta couleur">
                <span className="text-sm" style={{ color: COULEURS.sous }}>Couleur :</span>
                {PALETTE.map((p) => (
                  <button
                    key={p.c}
                    type="button"
                    onClick={() => setCouleur(p.c)}
                    aria-pressed={couleur === p.c}
                    aria-label={`poudre ${p.nom}`}
                    className="h-8 w-8 rounded-full border-2 transition"
                    style={{ background: p.c, borderColor: couleur === p.c ? COULEURS.texte : "transparent", boxShadow: couleur === p.c ? `0 0 0 2px ${COULEURS.fond}` : undefined }}
                  />
                ))}
              </div>
            )}
            {allume && <p className="mt-2 text-sm" style={{ color: COULEURS.ok }}>🦎 Ti Margo s&apos;émerveille : « Qu&apos;il est beau, ton kolam ! »</p>}
            {message && <p className="mt-2 text-sm" style={{ color: COULEURS.rate }}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={allumer} className="rounded-xl px-4 py-2 font-black transition" style={{ background: COULEURS.or, color: COULEURS.fond }}>
                ✨ {allume ? "Nouvelles questions" : "Allumer les lampes"}
              </button>
              <button type="button" onClick={exemple} className="rounded-xl border px-4 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                🌸 Un exemple
              </button>
              <button type="button" onClick={effacer} className="rounded-xl border px-4 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                ↺ Effacer
              </button>
            </div>
          </div>

          {questions.length > 0 ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🪔 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>Les questions parlent de TON kolam.</p>
              <ol className="mt-3 space-y-4">
                {questions.map((q, i) => {
                  const r = reponses[i];
                  return (
                    <li key={`${niveau}-${i}-${q.texte}`}>
                      <p className="font-semibold">{i + 1}. {q.texte}</p>
                      {q.type === "qcm" ? (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {q.choix.map((c) => {
                            const choisi = r?.val === c;
                            return (
                              <button
                                key={c}
                                type="button"
                                onClick={() => verifier(i, c)}
                                className="rounded-xl border px-3.5 py-2 font-bold transition"
                                style={{
                                  borderColor: choisi ? (r?.etat === "ok" ? COULEURS.ok : COULEURS.rate) : COULEURS.bord,
                                  background: choisi ? (r?.etat === "ok" ? "rgba(69,209,138,.15)" : "rgba(255,179,107,.12)") : COULEURS.fond,
                                }}
                              >
                                {c}
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <form
                          className="mt-2 flex flex-wrap items-center gap-2"
                          onSubmit={(e) => {
                            e.preventDefault();
                            const v = new FormData(e.currentTarget).get("rep");
                            verifier(i, String(v ?? ""));
                          }}
                        >
                          <input
                            name="rep"
                            inputMode="decimal"
                            autoComplete="off"
                            aria-label={`Réponse à la question ${i + 1}`}
                            placeholder="Ta réponse"
                            className="w-32 rounded-lg border px-3 py-2 text-[#fbf0e4]"
                            style={{ borderColor: COULEURS.bord, background: COULEURS.fond }}
                          />
                          {q.unite && <span style={{ color: COULEURS.sous }}>{q.unite}</span>}
                          <button type="submit" className="rounded-xl px-3.5 py-2 font-black" style={{ background: COULEURS.or, color: COULEURS.fond }}>
                            Vérifier
                          </button>
                        </form>
                      )}
                      {r?.etat === "ok" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.ok }}>✅ Bravo ! {q.explication}</p>}
                      {r?.etat === "rate" && <p className="mt-1.5 text-sm" style={{ color: COULEURS.rate }}>Pas encore. Indice : {q.indice}</p>}
                    </li>
                  );
                })}
              </ol>
            </div>
          ) : (
            <div className="rounded-2xl border p-4 text-sm" style={{ borderColor: COULEURS.bord, background: COULEURS.carte, color: COULEURS.sous }}>
              🪔 Les questions arrivent ici dès que tu allumes les lampes.
            </div>
          )}

          <Link href="/fetes/dipavali" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🪔 Les défis de Dipavali →
          </Link>
          {/* 05/12 : le retour vers les autres machines et le pont vers le coach (marqué pour les statistiques). */}
          <Link href="/simulateurs" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🎛️ Les autres machines →
          </Link>
          <Link href={`/coach/serie?${COACH_NIVEAU[niveau]}&display=simple&from=simulateur`} className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🧮 M&apos;entraîner avec le Coach →
          </Link>
        </aside>
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t px-5 py-2.5 text-[11.5px]" style={{ borderColor: COULEURS.bord, color: COULEURS.sous }}>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 flex-none rounded-full" style={{ background: COULEURS.or }} />
          Dipavali, la fête des lumières, est fêtée à La Réunion par la communauté tamoule : petites lampes, kolams de poudre colorée et grand défilé à Saint-André.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
