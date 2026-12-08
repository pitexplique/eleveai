"use client";

// « LE PROGRAMME PAS À PAS » — 07/12/2026. Le simulateur de la notion Tle spé
// « Algorithmique et Python » (charte lycée : une notion = ses vidéos ET un
// simulateur où l'élève agit). Il prolonge l'épisode phare, le seuil avec
// while (`manim/scripts/terminale/python_seuil.py`) : Karim, plombier-
// chauffagiste, u0 = 20, u(n+1) = 0,95 u(n) + 0,5, alerte sous 17 °C.
//
// ⛔ L'élève AGIT SUR LE PROGRAMME : il complète lui-même les pointillés des
// lignes 4, 5 et 6 (même les mauvais choix s'exécutent : la machine montre ce
// qu'ils font), il avance ligne par ligne et PRÉDIT chaque test du while, il
// glisse le seuil sur le graphique. Puis il interprète : 7 → 70 minutes.
// ⭐ Style lycée, fond ARDOISE (charte du 07/12, « A, ardoise ») ; les maths en
// vrai rendu (KaTeX), jamais de « ^ » ; le code reste du code (point décimal).
// Le margouillat est posé sur le mur du graphique, immobile ; il ne bouge
// qu'à l'instant clé : la bonne interprétation (le piège des dizaines).

import { useEffect, useRef, useState } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import EtapesMachine from "@/components/simulateurs/EtapesMachine";
import DefisSimulateur, { type CouleursDefis, type DefiSimulateur } from "@/components/simulateurs/DefisSimulateur";

// ── La palette ardoise de la charte lycée ──────────────────────────────────
const ARDOISE = "#1b2733";
const ARDOISE_CLAIRE = "#223140";
const CRAIE = "#eef2f6";
const SOUS = "#a9b6c4";
const BORD = "#3b4d5f";
const ACCENT = "#f59e4b";
const VERT = "#7bc96f";
const ROUGE = "#ef6b6b";

const COULEURS: CouleursDefis = {
  fond: ARDOISE_CLAIRE,
  fondProfond: ARDOISE,
  bord: BORD,
  accent: ACCENT,
  texte: CRAIE,
  sousTexte: SOUS,
  ok: VERT,
  rate: ROUGE,
};

/** Une formule en vrai rendu. */
function Tex({ t }: { t: string }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(t, { throwOnError: false }) }} />;
}

/** Arrondi au centième « comme la vidéo » : 19,025 → 19,03 (au plus proche). */
const centieme = (x: number) => Math.round(x * 100 + 1e-7) / 100;
const fr = (x: number) => centieme(x).toLocaleString("fr-FR", { maximumFractionDigits: 2 });
/** Le même nombre, écrit pour KaTeX (virgule française). */
const frTex = (x: number) => fr(x).replace(",", "{,}").replace(/ | /g, "\\,");
const heuresMinutes = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}`);

// ── Les pointillés et ce qu'on peut y écrire ───────────────────────────────
type Choix = { code: (s: number) => string; ok: boolean };
const CONDITIONS: Choix[] = [
  { code: (s) => `u < ${s}`, ok: false },
  { code: (s) => `u >= ${s}`, ok: true },
  { code: () => "u > 10", ok: false },
];
const CALCULS: Choix[] = [
  { code: () => "0.95*u", ok: false },
  { code: () => "0.95*u + 0.5", ok: true },
  { code: () => "0.95*n + 0.5", ok: false },
];
const COMPTEURS: Choix[] = [
  { code: () => "n + 1", ok: true },
  { code: () => "n * 2", ok: false },
  { code: () => "n - 1", ok: false },
];
const condition = (i: number, s: number, u: number) => (i === 0 ? u < s : i === 1 ? u >= s : u > 10);
const calcul = (i: number, n: number, u: number) => (i === 0 ? 0.95 * u : i === 1 ? 0.95 * u + 0.5 : 0.95 * n + 0.5);
const compteur = (i: number, n: number) => (i === 0 ? n + 1 : i === 1 ? n * 2 : n - 1);

const LIMITE_TOURS = 60;

/** Ce que renvoie le BON programme pour un seuil s (pour l'échelle du graphique). */
function bonneReponse(s: number): number {
  let n = 0;
  let u = 20;
  while (u >= s && n < 200) {
    u = 0.95 * u + 0.5;
    n++;
  }
  return n;
}

// ── L'exécution ────────────────────────────────────────────────────────────
type Ligne = { n: number; u: number; test: boolean };
type Exec = {
  pc: number; // la ligne qui va s'exécuter (2 à 7)
  n: number | null;
  u: number | null;
  tours: number;
  suivi: Ligne[];
  fini: boolean;
  retour: number | null;
  infini: boolean;
};
const DEPART: Exec = { pc: 2, n: null, u: null, tours: 0, suivi: [], fini: false, retour: null, infini: false };

function pas(e: Exec, c: [number, number, number], s: number): Exec {
  if (e.fini) return e;
  const n = e.n ?? 0;
  const u = e.u ?? 0;
  switch (e.pc) {
    case 2:
      return { ...e, n: 0, pc: 3 };
    case 3:
      return { ...e, u: 20, pc: 4 };
    case 4: {
      const t = condition(c[0], s, u);
      const suivi = [...e.suivi, { n, u, test: t }];
      if (t && e.tours >= LIMITE_TOURS) return { ...e, suivi, fini: true, infini: true };
      return { ...e, suivi, pc: t ? 5 : 7 };
    }
    case 5:
      return { ...e, u: calcul(c[1], n, u), pc: 6 };
    case 6:
      return { ...e, n: compteur(c[2], n), tours: e.tours + 1, pc: 4 };
    default:
      return { ...e, retour: n, fini: true };
  }
}

// ── Les défis : d'autres seuils que l'écran — la machine vérifie ───────────
const DEFIS: DefiSimulateur[] = [
  {
    id: "seuil-16",
    question: "Karim règle l'alerte à 16 °C (while u >= 16). Que renvoie marche() ?",
    reponse: 10,
    unite: "",
    indice: "Glisse la ligne du seuil jusqu'à 16 sur le graphique, puis déroule le programme.",
    calcul: "u après 9 tours ≈ 16,30 (16 ou plus : on continue) ; après 10 tours ≈ 15,99 < 16 : la boucle s'arrête, marche() renvoie 10",
  },
  {
    id: "seuil-15-minutes",
    question: "Alerte à 15 °C : combien de MINUTES avant que l'alarme sonne ?",
    reponse: 140,
    unite: "minutes",
    indice: "Le programme renvoie un nombre de DIZAINES de minutes. Multiplie par 10.",
    calcul: "marche() renvoie 14 (u ≈ 15,13 puis 14,88), et 14 × 10 = 140 minutes, soit 2 h 20",
  },
  {
    id: "deux-tours",
    question: "Avec le programme de Karim, que vaut u après 2 passages dans la boucle ? (arrondi au centième)",
    reponse: 19.03,
    unite: "°C",
    tolerance: 0.006,
    indice: "Premier tour : 0,95 × 20 + 0,5 = 19,5. Recommence avec 19,5.",
    calcul: "0,95 × 19,5 + 0,5 = 18,525 + 0,5 = 19,025 ≈ 19,03 °C",
  },
  {
    id: "limite",
    question: "Avec while u > 10, la boucle ne s'arrête jamais. Vers quelle température u se rapproche-t-elle ?",
    reponse: 10,
    unite: "°C",
    indice: "Choisis « u > 10 » à la ligne 4 et déroule : regarde où se tassent les points.",
    calcul: "Si u ne bouge plus : u = 0,95 u + 0,5, donc 0,05 u = 0,5 et u = 10. u reste au-dessus de 10, la condition reste vraie",
  },
];

// ── Le graphique (viewBox 520 × 330) ───────────────────────────────────────
const GX0 = 52;
const GX1 = 500;
const GY = (u: number) => 290 - (u - 8) * 19; // 8 °C en bas, 21 °C en haut
const U_DE_Y = (y: number) => 8 + (290 - y) / 19;

export default function SimulateurPythonClient() {
  const [choix, setChoix] = useState<[number | null, number | null, number | null]>([null, null, null]);
  const [blanc, setBlanc] = useState<0 | 1 | 2>(0); // le pointillé ouvert au clavier
  const [seuil, setSeuil] = useState(17);
  const [ex, setEx] = useState<Exec>(DEPART);
  const [auto, setAuto] = useState(false);
  const [predictions, setPredictions] = useState({ justes: 0, total: 0 });
  const [retourPred, setRetourPred] = useState<{ ok: boolean; texte: string } | null>(null);
  const [interpretation, setInterpretation] = useState<number | null>(null);
  const [seuilBouge, setSeuilBouge] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const prise = useRef(false);

  const complet = choix.every((c) => c !== null);
  const c = choix as [number, number, number];
  const toutJuste = complet && CONDITIONS[c[0]].ok && CALCULS[c[1]].ok && COMPTEURS[c[2]].ok;
  const enCours = ex.pc !== 2 || ex.fini;

  const reinitialiser = () => {
    setEx(DEPART);
    setAuto(false);
    setRetourPred(null);
    setInterpretation(null);
  };

  const choisir = (i: number) => {
    const neuf = [...choix] as typeof choix;
    neuf[blanc] = i;
    setChoix(neuf);
    reinitialiser();
    const suivant = neuf.findIndex((x) => x === null);
    if (suivant !== -1) setBlanc(suivant as 0 | 1 | 2);
  };

  const changerSeuil = (s: number) => {
    const v = Math.max(11, Math.min(19, s));
    if (v === seuil) return;
    setSeuil(v);
    setSeuilBouge(true);
    reinitialiser();
  };

  // Un pas : à la ligne 4 en mode « pas à pas », l'élève doit PRÉDIRE le test.
  const avancer = () => {
    if (!complet) return;
    setRetourPred(null);
    setEx((e) => pas(e, c, seuil));
  };
  const predire = (vrai: boolean) => {
    if (!complet || ex.u === null) return;
    const t = condition(c[0], seuil, ex.u);
    const ok = vrai === t;
    const cond = CONDITIONS[c[0]].code(seuil);
    setPredictions((p) => ({ justes: p.justes + (ok ? 1 : 0), total: p.total + 1 }));
    setRetourPred({
      ok,
      texte: `${ok ? "Oui" : "Non"} : u vaut ${fr(ex.u)}, et « ${cond} » est ${t ? "VRAI : on entre dans la boucle" : "FAUX : on sort de la boucle"}.`,
    });
    setEx((e) => pas(e, c, seuil));
  };

  // « Tout dérouler » : un pas toutes les 130 ms, sans prédiction.
  useEffect(() => {
    if (!auto) return;
    if (ex.fini) {
      setAuto(false);
      return;
    }
    // Au-delà de 8 tours on accélère : 60 tours d'une boucle infinie en quelques secondes.
    const id = window.setTimeout(() => setEx((e) => pas(e, c, seuil)), ex.tours > 8 ? 35 : 130);
    return () => window.clearTimeout(id);
  }, [auto, ex, c, seuil]);

  // ── Le graphique : on glisse la ligne du seuil ──
  const nMax = Math.max(16, bonneReponse(seuil) + 2);
  const GX = (n: number) => GX0 + ((GX1 - GX0) * n) / nMax;
  const seuilDuPointeur = (clientY: number): number | null => {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r || r.height === 0) return null;
    return Math.round(U_DE_Y(((clientY - r.top) / r.height) * 330));
  };
  const surAppui = (e: React.PointerEvent<SVGSVGElement>) => {
    const s = seuilDuPointeur(e.clientY);
    if (s === null) return;
    prise.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    changerSeuil(s);
  };
  const surGlisse = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!prise.current) return;
    const s = seuilDuPointeur(e.clientY);
    if (s !== null) changerSeuil(s);
  };
  const lacher = () => {
    prise.current = false;
  };

  // MODE CLASSE (vidéoprojecteur) : même clé que les autres machines.
  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try {
      setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1");
    } catch {}
  }, []);
  const basculerModeClasse = () => {
    setModeClasse((v) => {
      try {
        localStorage.setItem("eleveai-mode-classe", v ? "0" : "1");
      } catch {}
      return !v;
    });
  };

  // ── Le programme affiché ──
  const blancs: (Choix[] | null)[] = [null, null, null, CONDITIONS, CALCULS, COMPTEURS, null];
  const lignes: [string, number | null, string][] = [
    ["def marche():", null, ""],
    ["    n = 0", null, ""],
    ["    u = 20", null, ""],
    ["    while ", 0, ":"],
    ["        u = ", 1, ""],
    ["        n = ", 2, ""],
    ["    return n", null, ""],
  ];
  const attentePrediction = enCours && !ex.fini && ex.pc === 4 && !auto;
  const ligneActive = ex.fini ? (ex.infini ? 4 : 7) : enCours ? ex.pc : null;

  // ── Le diagnostic d'un programme faux, une fois exécuté ──
  let diagnostic: string | null = null;
  if (complet && ex.fini && !toutJuste) {
    if (c[0] === 0)
      diagnostic = `La boucle n'a jamais tourné : au départ u = 20, et 20 < ${seuil} est faux. « while » veut dire TANT QUE : on continue tant que la maison est encore à ${seuil} °C ou plus.`;
    else if (c[0] === 2)
      diagnostic = "Au bout de 60 tours, on arrête la machine : u s'approche de 10 °C sans jamais l'atteindre, la condition « u > 10 » reste vraie. La boucle ne s'arrête jamais !";
    else if (c[1] === 0)
      diagnostic = "Il manque « + 0.5 » à la ligne 5 : la maison refroidit trop vite, ce n'est plus le modèle de Karim.";
    else if (c[1] === 2)
      diagnostic = "Ligne 5 : on a mis n à la place de u. La nouvelle température se calcule à partir de l'ANCIENNE température u.";
    else if (c[2] === 1)
      diagnostic = "Ligne 6 : n = 0 × 2 = 0, encore et encore. Le compteur reste bloqué à 0 alors que la boucle a tourné.";
    else if (c[2] === 2)
      diagnostic = "Ligne 6 : le compteur descend ! À chaque tour (10 minutes), n doit AUGMENTER de 1.";
  }

  const k = ex.retour ?? 0;
  const interpretationJuste = interpretation === 1;
  const OPTIONS_INTERP = [`${k} minutes`, `${k * 10} minutes`, `${k} heures`];

  return (
    <div className="min-h-screen" style={{ backgroundColor: ARDOISE, color: CRAIE }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 px-5 pb-2.5 pt-3.5" style={{ borderColor: BORD }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.24em]">
          Le programme <span style={{ color: ACCENT }}>pas à pas</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: SOUS }}>
          Les maths des métiers · Karim, plombier-chauffagiste
        </span>
        <button
          type="button"
          onClick={basculerModeClasse}
          aria-pressed={modeClasse}
          className="ml-auto rounded-sm border-2 px-2.5 py-1 text-[12px] font-bold"
          style={modeClasse ? { borderColor: CRAIE, backgroundColor: CRAIE, color: ARDOISE } : { borderColor: SOUS, color: CRAIE }}
        >
          🖥️ MODE CLASSE {modeClasse ? "✓" : ""}
        </button>
        <span className="rounded-sm px-2 py-0.5 text-[12px] font-bold" style={{ backgroundColor: ACCENT, color: ARDOISE }}>
          TERMINALE SPÉ
        </span>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-5 sm:px-6" style={modeClasse ? ({ zoom: 1.35 } as React.CSSProperties) : undefined}>
        <EtapesMachine
          couleurs={COULEURS}
          etapes={[
            { texte: "Complète les pointillés (lignes 4, 5, 6)", faite: complet },
            { texte: "Exécute pas à pas, prédis le while", faite: ex.fini && toutJuste && !ex.infini },
            { texte: "Interprète le résultat", faite: interpretationJuste },
            { texte: "Relève les défis, en bas", faite: false },
          ]}
        />

        {/* L'énoncé */}
        <div className="rounded border-2 p-4" style={{ borderColor: BORD, backgroundColor: ARDOISE_CLAIRE }}>
          <p className="text-[15px] leading-7">
            La chaudière d&apos;une maison tombe en panne : il fait 20 °C. Toutes les 10 minutes, la température suit{" "}
            <Tex t="u_{n+1} = 0{,}95\,u_n + 0{,}5" /> avec <Tex t="u_0 = 20" />, où <Tex t="u_n" /> est la température
            (en °C) après <Tex t="n" /> dizaines de minutes. Karim veut savoir dans combien de temps la maison passera sous{" "}
            <b style={{ color: ACCENT }}>{seuil} °C</b>.
          </p>
        </div>

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
          {/* ── LE PROGRAMME ── */}
          <div className="rounded border-2 p-3" style={{ borderColor: BORD, backgroundColor: ARDOISE_CLAIRE }}>
            <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: SOUS }}>
              Le programme, comme au bac
            </p>
            <pre
              className="mt-2 overflow-x-auto rounded border py-2 font-mono text-[15px] leading-8 sm:text-[16px]"
              style={{ borderColor: BORD, backgroundColor: ARDOISE }}
              aria-label="Le programme marche, numéroté de 1 à 7"
            >
              {lignes.map(([debut, b, fin], i) => {
                const num = i + 1;
                const active = ligneActive === num;
                const choisi = b !== null ? choix[b] : null;
                return (
                  <div
                    key={num}
                    className="flex items-center pr-3 transition-colors"
                    style={{
                      backgroundColor: active ? `${ACCENT}33` : "transparent",
                      boxShadow: active ? `inset 4px 0 0 ${ACCENT}` : "none",
                    }}
                  >
                    <span className="w-9 flex-none select-none pr-3 text-right" style={{ color: SOUS }}>
                      {num}
                    </span>
                    <span className="whitespace-pre">{debut}</span>
                    {b !== null && blancs[num - 1] && (
                      <button
                        type="button"
                        onClick={() => setBlanc(b as 0 | 1 | 2)}
                        className="rounded px-1 font-mono"
                        aria-label={`Pointillés de la ligne ${num}${choisi !== null ? ` : ${blancs[num - 1]![choisi].code(seuil)}` : ""}`}
                        style={{
                          outline: blanc === b ? `2px solid ${ACCENT}` : `1px dashed ${SOUS}`,
                          color: choisi === null ? SOUS : ACCENT,
                          fontWeight: 700,
                        }}
                      >
                        {choisi === null ? ".........." : blancs[num - 1]![choisi].code(seuil)}
                      </button>
                    )}
                    <span className="whitespace-pre">{fin}</span>
                  </div>
                );
              })}
            </pre>

            {/* Le clavier du pointillé ouvert */}
            <p className="mt-3 text-[14px] font-bold" style={{ color: ACCENT }}>
              👆 Ligne {blanc + 4} : que mets-tu à la place des pointillés ?
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[CONDITIONS, CALCULS, COMPTEURS][blanc].map((o, i) => {
                const pris = choix[blanc] === i;
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => choisir(i)}
                    className="min-h-[44px] rounded border-2 px-3 font-mono text-[15px] font-bold"
                    style={pris ? { borderColor: ACCENT, backgroundColor: ACCENT, color: ARDOISE } : { borderColor: BORD, color: CRAIE, backgroundColor: ARDOISE }}
                  >
                    {o.code(seuil)}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[13px] leading-5" style={{ color: SOUS }}>
              Tu peux te tromper : la machine exécute ce que TU as écrit, et tu vois ce qui se passe.
            </p>

            {/* Les variables */}
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-[16px] font-bold">
              {(
                [
                  ["n", ex.n === null ? "—" : String(ex.n)],
                  ["u", ex.u === null ? "—" : Number.isInteger(ex.u) ? String(ex.u) : `≈ ${centieme(ex.u)}`],
                ] as const
              ).map(([nom, val]) => (
                <span key={nom} className="rounded border px-3 py-1.5" style={{ borderColor: BORD, backgroundColor: ARDOISE }}>
                  <span style={{ color: SOUS }}>{nom} =</span> {val}
                </span>
              ))}
            </div>

            {/* Les commandes */}
            <div className="mt-3" aria-live="polite">
              {!complet ? (
                <p className="rounded border border-dashed px-3 py-2 text-[14px] font-bold" style={{ borderColor: SOUS, color: SOUS }}>
                  Complète d&apos;abord les lignes 4, 5 et 6.
                </p>
              ) : ex.fini ? null : attentePrediction ? (
                <div className="rounded border-2 p-3" style={{ borderColor: ACCENT }}>
                  <p className="text-[14px] font-bold leading-6">
                    Ligne 4 : avec u {ex.u === null ? "" : `= ${fr(ex.u)}`}, la condition{" "}
                    <span className="font-mono" style={{ color: ACCENT }}>
                      {CONDITIONS[c[0]].code(seuil)}
                    </span>{" "}
                    est-elle vraie ?
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button type="button" onClick={() => predire(true)} className="min-h-[48px] flex-1 rounded border-2 px-2 text-[15px] font-bold" style={{ borderColor: VERT, color: VERT }}>
                      Vraie : on entre
                    </button>
                    <button type="button" onClick={() => predire(false)} className="min-h-[48px] flex-1 rounded border-2 px-2 text-[15px] font-bold" style={{ borderColor: ROUGE, color: ROUGE }}>
                      Fausse : on sort
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={avancer}
                  disabled={auto}
                  className="min-h-[48px] w-full rounded border-2 px-3 text-[15px] font-bold disabled:opacity-50"
                  style={{ borderColor: ACCENT, backgroundColor: ACCENT, color: ARDOISE }}
                >
                  {enCours ? `▶ Exécuter la ligne ${ex.pc}` : "▶ Lancer marche(), ligne par ligne"}
                </button>
              )}
              {retourPred && (
                <p className="mt-2 text-[14px] font-bold leading-6" style={{ color: retourPred.ok ? VERT : ROUGE }}>
                  {retourPred.ok ? "✓ " : "✗ "}
                  {retourPred.texte}
                </p>
              )}
              {complet && (
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRetourPred(null);
                      setAuto(true);
                    }}
                    disabled={ex.fini || auto}
                    className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold disabled:opacity-40"
                    style={{ borderColor: BORD, color: CRAIE }}
                  >
                    ⏩ Tout dérouler
                  </button>
                  <button
                    type="button"
                    onClick={reinitialiser}
                    className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold"
                    style={{ borderColor: BORD, color: CRAIE }}
                  >
                    ↺ Recommencer
                  </button>
                </div>
              )}
              {predictions.total > 0 && (
                <p className="mt-2 text-[13px]" style={{ color: SOUS }}>
                  Tes prédictions du while : {predictions.justes} juste{predictions.justes > 1 ? "s" : ""} sur {predictions.total}.
                </p>
              )}
            </div>
          </div>

          {/* ── LE GRAPHIQUE ET LE TABLEAU DE SUIVI ── */}
          <div className="mx-auto w-full max-w-xl lg:max-w-none">
            <svg
              ref={svgRef}
              viewBox="0 0 520 330"
              className="block w-full select-none rounded border"
              style={{ touchAction: "none", borderColor: BORD, backgroundColor: ARDOISE, cursor: "ns-resize" }}
              role="img"
              aria-label={`Les températures u n, point par point. Le seuil est à ${seuil} degrés.`}
              onPointerDown={surAppui}
              onPointerMove={surGlisse}
              onPointerUp={lacher}
              onPointerCancel={lacher}
            >
              <defs>
                <pattern id="python-carreaux" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke={CRAIE} strokeOpacity="0.06" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="520" height="330" fill="url(#python-carreaux)" />
              <line x1={GX0} y1={GY(8)} x2={GX1} y2={GY(8)} stroke={CRAIE} strokeWidth="2" />
              <line x1={GX0} y1={GY(8)} x2={GX0} y2={GY(21)} stroke={CRAIE} strokeWidth="2" />
              {[10, 12, 14, 16, 18, 20].map((v) => (
                <text key={v} x={GX0 - 8} y={GY(v) + 6} fontSize="17" textAnchor="end" fill={SOUS}>
                  {v}
                </text>
              ))}
              {Array.from({ length: Math.floor(nMax / (nMax > 24 ? 10 : 4)) + 1 }, (_, i) => i * (nMax > 24 ? 10 : 4)).map((v) => (
                <text key={v} x={GX(v)} y={GY(8) + 21} fontSize="17" textAnchor="middle" fill={SOUS}>
                  {v}
                </text>
              ))}
              <text x={GX1} y={GY(8) + 37} fontSize="15" textAnchor="end" fill={SOUS}>
                n (dizaines de minutes)
              </text>
              <text x={GX0 + 6} y={GY(21) - 4} fontSize="15" fill={SOUS}>
                u (en °C)
              </text>
              {/* La limite, 10 °C */}
              <line x1={GX0} y1={GY(10)} x2={GX1} y2={GY(10)} stroke={SOUS} strokeWidth="1.5" strokeDasharray="4 6" />
              <text x={GX1} y={GY(10) - 6} fontSize="15" textAnchor="end" fill={SOUS}>
                10 °C : la limite
              </text>
              {/* Le seuil, qu'on glisse */}
              <line x1={GX0} y1={GY(seuil)} x2={GX1} y2={GY(seuil)} stroke={ACCENT} strokeWidth="3" strokeDasharray="9 7" />
              <rect x={GX1 - 112} y={GY(seuil) - 32} width="112" height="26" rx="4" fill={ACCENT} />
              <text x={GX1 - 56} y={GY(seuil) - 14} fontSize="16" fontWeight="800" textAnchor="middle" fill={ARDOISE}>
                ↕ seuil {seuil} °C
              </text>
              {/* Les points du tableau de suivi */}
              {ex.suivi
                .filter((l) => l.n >= 0 && l.n <= nMax && l.u >= 7.5 && l.u <= 21.5)
                .map((l, i, t) => (
                  <circle
                    key={i}
                    cx={GX(l.n)}
                    cy={GY(l.u)}
                    r={i === t.length - 1 ? 7 : 5}
                    fill={l.test ? CRAIE : ROUGE}
                    stroke={i === t.length - 1 ? ACCENT : "none"}
                    strokeWidth="3"
                  />
                ))}
              {/* Le margouillat sur le mur : il ne bouge qu'à la bonne interprétation */}
              <g
                style={{
                  transform: interpretationJuste ? "translate(330px, 222px) rotate(10deg)" : "translate(470px, 26px) rotate(-25deg)",
                  transition: "transform 1.1s ease",
                }}
                aria-hidden="true"
              >
                <g fill="#7f9a4a" stroke="#4d6327" strokeWidth="2" strokeLinejoin="round">
                  <path d="M-14 0 C-32 -4 -42 8 -56 2" fill="none" stroke="#6f8a3e" strokeWidth="6" strokeLinecap="round" />
                  <path d="M-10 -7 L-19 -17 M-10 7 L-19 17 M9 -7 L17 -17 M9 7 L17 17" fill="none" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="0" cy="0" rx="16" ry="7.5" />
                  <ellipse cx="22" cy="0" rx="10" ry="7" />
                </g>
                <circle cx="26" cy="-4" r="2" fill="#1d1c16" />
                <circle cx="26" cy="4" r="2" fill="#1d1c16" />
              </g>
            </svg>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[14px] font-bold" style={{ color: SOUS }}>
                Glisse la ligne orange, ou :
              </span>
              <button type="button" onClick={() => changerSeuil(seuil - 1)} disabled={seuil <= 11} className="rounded border-2 font-bold disabled:opacity-40" style={{ borderColor: BORD, minHeight: 40, minWidth: 44 }}>
                −
              </button>
              <button type="button" onClick={() => changerSeuil(seuil + 1)} disabled={seuil >= 19} className="rounded border-2 font-bold disabled:opacity-40" style={{ borderColor: BORD, minHeight: 40, minWidth: 44 }}>
                +
              </button>
            </div>

            {/* Le tableau de suivi */}
            <p className="mt-3 text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: SOUS }}>
              Le tableau de suivi
            </p>
            <div className="mt-1 overflow-y-auto rounded border" style={{ borderColor: BORD, maxHeight: 260 }}>
              <table className="w-full text-center text-[15px] tabular-nums">
                <thead className="sticky top-0" style={{ backgroundColor: ARDOISE_CLAIRE }}>
                  <tr>
                    <th className="px-2 py-1.5">
                      <Tex t="n" />
                    </th>
                    <th className="px-2 py-1.5">
                      <Tex t="u" /> <span className="text-[12px] font-normal" style={{ color: SOUS }}>(arrondi)</span>
                    </th>
                    <th className="px-2 py-1.5 font-mono text-[14px]">{complet ? CONDITIONS[c[0]].code(seuil) : "condition"} ?</th>
                  </tr>
                </thead>
                <tbody>
                  {ex.suivi.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-2 py-3 text-[14px]" style={{ color: SOUS }}>
                        Il se remplit à chaque passage à la ligne 4.
                      </td>
                    </tr>
                  ) : (
                    ex.suivi.map((l, i) => (
                      <tr key={i} style={{ borderTop: `1px solid ${BORD}`, backgroundColor: i === ex.suivi.length - 1 ? `${ACCENT}22` : "transparent" }}>
                        <td className="px-2 py-1 font-mono">{l.n}</td>
                        <td className="px-2 py-1 font-mono">{fr(l.u)}</td>
                        <td className="px-2 py-1 font-bold" style={{ color: l.test ? VERT : ROUGE }}>
                          {l.test ? "vrai" : "faux"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ── LE RÉSULTAT ── */}
        {ex.fini && (
          <div className="mt-4 rounded border-2 p-4" style={{ borderColor: toutJuste ? VERT : ROUGE, backgroundColor: ARDOISE_CLAIRE }} aria-live="polite">
            {ex.infini ? null : (
              <p className="font-mono text-[18px] font-bold">
                marche() renvoie <span style={{ color: ACCENT }}>{k}</span>
              </p>
            )}
            {diagnostic && <p className="mt-2 text-[15px] leading-6">{diagnostic}</p>}
            {diagnostic && (
              <p className="mt-2 text-[14px] font-bold" style={{ color: ACCENT }}>
                Touche les pointillés du programme pour corriger, puis relance.
              </p>
            )}
            {toutJuste && !ex.infini && (
              <>
                <p className="mt-2 text-[15px] font-bold leading-6">
                  Le programme est juste. Mais que veut dire « {k} » pour Karim ?
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {OPTIONS_INTERP.map((o, i) => (
                    <button
                      key={o}
                      type="button"
                      onClick={() => setInterpretation(i)}
                      className="min-h-[44px] rounded border-2 px-3 text-[15px] font-bold"
                      style={
                        interpretation === i
                          ? { borderColor: i === 1 ? VERT : ROUGE, backgroundColor: i === 1 ? VERT : ROUGE, color: ARDOISE }
                          : { borderColor: BORD, color: CRAIE }
                      }
                    >
                      {String.fromCharCode(65 + i)}. {o}
                    </button>
                  ))}
                </div>
                {interpretation !== null && !interpretationJuste && (
                  <p className="mt-2 text-[15px] font-bold leading-6" style={{ color: ROUGE }}>
                    Pas encore. Regarde l&apos;énoncé : un tour de boucle, c&apos;est 10 minutes. n compte des DIZAINES de minutes.
                  </p>
                )}
                {interpretationJuste && (
                  <p className="mt-2 text-[15px] leading-7">
                    <b style={{ color: VERT }}>✓ C&apos;est le piège évité !</b> n compte des dizaines de minutes :{" "}
                    <Tex t={`${k} \\times 10 = ${k * 10}`} /> minutes, soit <b>{heuresMinutes(k * 10)}</b>. On a{" "}
                    <Tex t={`u_{${k - 1}} \\approx ${frTex(ex.suivi[ex.suivi.length - 2]?.u ?? 0)} \\geq ${seuil}`} /> et{" "}
                    <Tex t={`u_{${k}} \\approx ${frTex(ex.suivi[ex.suivi.length - 1]?.u ?? 0)} < ${seuil}`} /> : au bout de{" "}
                    {k * 10} minutes, la maison passe sous {seuil} °C. Karim a {heuresMinutes(k * 10)} pour réparer la chaudière.
                  </p>
                )}
              </>
            )}
          </div>
        )}

        {/* Ce qu'il faut retenir */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            ["while = TANT QUE", "On écrit la condition pour CONTINUER, pas celle pour s'arrêter : tant que u ≥ 17, on continue."],
            ["Le compteur", "n = n + 1 à chaque tour : n compte les tours, ici des dizaines de minutes."],
            ["Interpréter", "Le programme renvoie un nombre de tours ; c'est à toi de le traduire dans l'unité du problème."],
          ].map(([titre, texte]) => (
            <div key={titre} className="rounded border-2 p-3" style={{ borderColor: BORD, backgroundColor: ARDOISE_CLAIRE }}>
              <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: ACCENT }}>
                {titre}
              </p>
              <p className="mt-1 text-[15px] leading-6">{texte}</p>
            </div>
          ))}
        </div>

        <DefisSimulateur
          titre="Les défis du chauffage"
          coupDePouce="Coup de pouce : change le seuil ou les pointillés, la machine exécute pour toi."
          defis={DEFIS}
          couleurs={COULEURS}
          coachHref="/coach/serie?classe=terminale-spe&matiere=maths&notion=algorithmique_python&microId=python_seuil&display=simple"
          coachLabel="Entraîne-toi sur le coach (algorithmique et Python, Terminale)"
        />
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t-2 px-5 py-2.5 text-[13px]" style={{ borderColor: BORD, color: SOUS }}>
        <span>Le refroidissement de cette maison est un modèle simplifié : une vraie maison se mesure au thermomètre.</span>
        <span className="ml-auto">
          Un jeu d&apos;<b style={{ color: CRAIE }}>EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
