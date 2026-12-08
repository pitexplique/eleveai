"use client";

// « LA BANDE ET LE MUR » — 08/12/2026. Le simulateur de la notion Tle spé
// « Limites de fonctions » (charte lycée : une notion = ses vidéos ET un
// simulateur où l'élève agit). Il reprend les deux métiers manuels des shorts :
//   · Noémie, pâtissière : T(t) = 22 + 158 e^(−0,05t), le gâteau refroidit vers
//     22 °C → limite FINIE en +∞, asymptote HORIZONTALE y = 22 ;
//   · Léa, maraîchère : remplir 120 L au débit d prend 120/d minutes → limite
//     INFINIE quand d → 0⁺, asymptote VERTICALE d = 0.
//
// ⛔ L'élève AGIT SUR LE DESSIN : il fait glisser le point sur la courbe, il
// resserre la BANDE autour de 22 °C (la courbe y entre et n'en sort plus : c'est
// la définition d'une limite finie), il monte le PLAFOND au-dessus de la cuve
// (près du mur, la courbe le dépasse toujours : c'est une limite infinie).
// ⭐ Style lycée, fond ARDOISE (charte du 07/12) ; les maths en vrai rendu
// (KaTeX), jamais de « ^ ». Le margouillat est posé sur le mur, immobile ; il ne
// bouge qu'à l'instant clé : bande très fine, ou plafond très haut.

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
const EAU = "#5aa7e6";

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

function fr(n: number, decimales = 0): string {
  return n.toLocaleString("fr-FR", { maximumFractionDigits: decimales, minimumFractionDigits: 0 });
}

// ── Le gâteau de Noémie ─────────────────────────────────────────────────────
const temp = (t: number) => 22 + 158 * Math.exp(-0.05 * t);
/** L'instant à partir duquel la courbe reste dans la bande 22 ± ε (elle décroît). */
const entreeBande = (eps: number) => 20 * Math.log(158 / eps);
const GX = (t: number) => 70 + 4.2 * t; //    t de 0 à 150 min → 70 à 700
const GY = (T: number) => 360 - 1.5 * T; //   T de 0 à 200 °C → 360 à 60

// ── La cuve de Léa ──────────────────────────────────────────────────────────
const duree = (d: number) => 120 / d;
const CX = (d: number) => 70 + 63 * d; //     d de 0 à 10 L/min → 70 à 700
const CY = (m: number) => 360 - m; //         de 0 à 300 min → 360 à 60
const D_MIN = 0.4; //                         120 / 0,4 = 300 : le haut du dessin

function chemin(fn: (x: number) => number, a: number, b: number, X: (x: number) => number, Y: (y: number) => number): string {
  let s = "";
  const n = 120;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    s += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(fn(x)).toFixed(1)}`;
  }
  return s;
}

const DEFIS: DefiSimulateur[] = [
  {
    id: "limite",
    question: "Le gâteau de Noémie : vers quelle température (en °C) tend-il quand t tend vers +∞ ?",
    reponse: 22,
    unite: "°C",
    indice: "Que devient 158 e^(−0,05t) quand t devient très grand ?",
    calcul: "e^(−0,05t) tend vers 0, donc T(t) tend vers 22 + 0 = 22 °C : l'asymptote est la droite y = 22.",
  },
  {
    id: "bande",
    question: "Bande de ± 10 °C : à partir de combien de minutes entières le gâteau reste-t-il sous 32 °C ?",
    reponse: 56,
    unite: "min",
    indice: "Il faut 158 e^(−0,05t) < 10. Règle la bande à ± 10 dans la machine et lis l'entrée.",
    calcul: "e^(−0,05t) < 10/158 donne t > 20 ln(15,8) ≈ 55,2 : à 55 min il fait encore 32,2 °C, à 56 min 31,6 °C. Réponse : 56 min.",
    tolerance: 0,
  },
  {
    id: "debit",
    question: "La cuve de Léa (120 L) : avec un débit de 0,5 L par minute, combien de minutes pour la remplir ?",
    reponse: 240,
    unite: "min",
    indice: "Le temps vaut 120 / d.",
    calcul: "120 / 0,5 = 240 minutes, soit 4 heures.",
  },
  {
    id: "plafond",
    question: "Pour que le remplissage dure plus de 600 minutes, le débit doit être inférieur à combien de L/min ?",
    reponse: 0.2,
    unite: "L/min",
    indice: "120 / d > 600 revient à d < 120 / 600.",
    calcul: "d < 120 / 600 = 0,2 L/min. Aussi haut que soit le plafond, un débit assez petit le dépasse : la limite en 0⁺ est +∞.",
    tolerance: 0.001,
  },
];

type Mode = "gateau" | "cuve";

export default function SimulateurLimitesClient() {
  const [mode, setMode] = useState<Mode>("gateau");
  // Le gâteau
  const [t, setT] = useState(10);
  const [eps, setEps] = useState(30);
  const [tMax, setTMax] = useState(10);
  // La cuve
  const [d, setD] = useState(4);
  const [plafond, setPlafond] = useState(60);
  const [cuveVue, setCuveVue] = useState(false);

  const svgRef = useRef<SVGSVGElement>(null);
  const prise = useRef<"point" | "reglage" | null>(null);

  // MODE CLASSE (vidéoprojecteur) : tout grossit — même clé que les autres machines.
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

  const choisirMode = (m: Mode) => {
    setMode(m);
    if (m === "cuve") setCuveVue(true);
  };

  /** Le toucher → les coordonnées du dessin (viewBox 820 × 420), à toutes les tailles. */
  const pointeur = (e: React.PointerEvent<SVGSVGElement>): { x: number; y: number } | null => {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return null;
    return { x: ((e.clientX - r.left) / r.width) * 820, y: ((e.clientY - r.top) / r.height) * 420 };
  };

  const yReglage = mode === "gateau" ? GY(22 + eps) : CY(plafond);
  const agir = (p: { x: number; y: number }, quoi: "point" | "reglage") => {
    if (mode === "gateau") {
      if (quoi === "point") {
        const v = Math.max(0, Math.min(150, Math.round((p.x - 70) / 4.2)));
        setT(v);
        setTMax((m) => Math.max(m, v));
      } else {
        setEps(Math.max(1, Math.min(60, Math.round((360 - p.y) / 1.5 - 22))));
      }
    } else if (quoi === "point") {
      setD(Math.max(D_MIN, Math.min(10, Math.round(((p.x - 70) / 63) * 10) / 10)));
    } else {
      setPlafond(Math.max(20, Math.min(290, Math.round((360 - p.y) / 5) * 5)));
    }
  };
  const surAppui = (e: React.PointerEvent<SVGSVGElement>) => {
    const p = pointeur(e);
    if (!p) return;
    // La poignée du réglage est à droite, sur sa ligne : on la vise au doigt.
    const quoi = p.x > 600 && Math.abs(p.y - yReglage) < 40 ? "reglage" : "point";
    prise.current = quoi;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    agir(p, quoi);
  };
  const surGlisse = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!prise.current) return;
    const p = pointeur(e);
    if (p) agir(p, prise.current);
  };
  const lacher = () => {
    prise.current = null;
  };

  const recommencer = () => {
    setT(10);
    setEps(30);
    setTMax(10);
    setD(4);
    setPlafond(60);
  };

  // Le gâteau
  const T = temp(t);
  const t0 = entreeBande(eps);
  const dansBande = Math.abs(T - 22) <= eps;
  // La cuve
  const m = duree(d);
  const dSeuil = 120 / plafond;
  const auDessus = m > plafond;

  // L'instant clé : bande très fine, ou plafond très haut → le margouillat bouge.
  const eureka = mode === "gateau" ? eps <= 2 : plafond >= 250;
  // Il se pose sur l'asymptote, là où ni le point ni la courbe ne passent.
  const margoPose = mode === "gateau" ? `translate(${GX(62)}px, ${GY(22) - 16}px) rotate(0deg)` : `translate(${CX(0) + 26}px, ${CY(45)}px) rotate(-90deg)`;

  return (
    <div className="min-h-screen" style={{ backgroundColor: ARDOISE, color: CRAIE }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 px-5 pb-2.5 pt-3.5" style={{ borderColor: BORD }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.24em]">
          La bande et le <span style={{ color: ACCENT }}>mur</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: SOUS }}>
          Les maths des métiers · pâtissière et maraîchère
        </span>
        <button
          type="button"
          onClick={basculerModeClasse}
          aria-pressed={modeClasse}
          className="ml-auto rounded-sm border-2 px-2.5 py-1 text-[12px] font-bold"
          style={modeClasse ? { borderColor: CRAIE, backgroundColor: CRAIE, color: ARDOISE } : { borderColor: CRAIE, color: CRAIE }}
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
            { texte: "Fais glisser le point vers la droite", faite: tMax >= 100 },
            { texte: "Resserre la bande à ± 2 °C", faite: eps <= 2 },
            { texte: "Passe à la cuve de Léa", faite: cuveVue },
            { texte: "Monte le plafond au-dessus de 250 min", faite: cuveVue && plafond >= 250 },
            { texte: "Relève les défis, en bas", faite: false },
          ]}
        />

        <div className="mb-3 flex flex-wrap gap-2" role="tablist" aria-label="Choisir la situation">
          {(
            [
              ["gateau", "🎂 Le gâteau de Noémie : limite en +∞"],
              ["cuve", "🚿 La cuve de Léa : limite en 0⁺"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              onClick={() => choisirMode(id)}
              className="min-h-[44px] rounded border-2 px-3 text-[14px] font-bold"
              style={mode === id ? { borderColor: ACCENT, backgroundColor: ACCENT, color: ARDOISE } : { borderColor: BORD, color: CRAIE }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="rounded border-2 p-4" style={{ borderColor: BORD, backgroundColor: ARDOISE_CLAIRE }}>
          {mode === "gateau" ? (
            <>
              <p className="text-[15px] font-bold leading-7">
                Noémie, pâtissière, sort un gâteau du four à 180 °C. Sa température, <Tex t="t" /> minutes plus tard :{" "}
                <Tex t="T(t)=22+158\,e^{-0{,}05t}" />. Descendra-t-il sous 20 °C ?
              </p>
              <p className="mt-1 text-[15px] font-bold" style={{ color: ACCENT }}>
                👆 Fais glisser le point sur la courbe. Attrape la poignée orange, à droite, pour resserrer la bande.
              </p>
            </>
          ) : (
            <>
              <p className="text-[15px] font-bold leading-7">
                Léa, maraîchère, remplit une cuve de 120 litres. Avec un débit de <Tex t="d" /> litres par minute, il lui faut{" "}
                <Tex t="\dfrac{120}{d}" /> minutes. Et si le robinet ne fait que goutter ?
              </p>
              <p className="mt-1 text-[15px] font-bold" style={{ color: ACCENT }}>
                👆 Fais glisser le point vers le mur. Attrape la poignée orange, à droite, pour monter le plafond.
              </p>
            </>
          )}

          <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
            <svg
              ref={svgRef}
              viewBox="0 0 820 420"
              className="block w-full select-none rounded border"
              style={{ touchAction: "none", borderColor: BORD, backgroundColor: ARDOISE }}
              role="img"
              aria-label={
                mode === "gateau"
                  ? `Température du gâteau : ${fr(T, 1)} °C à ${t} minutes. Bande de 22 plus ou moins ${eps} °C, la courbe y reste à partir de ${fr(t0, 1)} minutes.`
                  : `Temps de remplissage : ${fr(m, 0)} minutes avec ${fr(d, 1)} litre par minute. Plafond à ${plafond} minutes, dépassé dès que le débit est sous ${fr(dSeuil, 2)}.`
              }
              onPointerDown={surAppui}
              onPointerMove={surGlisse}
              onPointerUp={lacher}
              onPointerCancel={lacher}
            >
              <defs>
                <pattern id="limites-carreaux" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke={CRAIE} strokeOpacity="0.06" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="820" height="420" fill="url(#limites-carreaux)" />

              {/* Les axes */}
              <line x1="70" y1="360" x2="712" y2="360" stroke={SOUS} strokeWidth="2.5" />
              <line x1="70" y1="360" x2="70" y2="48" stroke={SOUS} strokeWidth="2.5" />

              {mode === "gateau" ? (
                <>
                  {[0, 30, 60, 90, 120, 150].map((v) => (
                    <text key={v} x={GX(v)} y="384" fontSize="17" textAnchor="middle" fill={SOUS}>
                      {v}
                    </text>
                  ))}
                  {[50, 100, 150, 200].map((v) => (
                    <text key={v} x="60" y={GY(v) + 6} fontSize="17" textAnchor="end" fill={SOUS}>
                      {v}
                    </text>
                  ))}
                  <text x="700" y="408" fontSize="16" textAnchor="end" fill={SOUS}>
                    temps t (en minutes)
                  </text>
                  <text x="78" y="44" fontSize="16" fill={SOUS}>
                    température (en °C)
                  </text>

                  {/* La bande 22 ± ε */}
                  <rect x="70" y={GY(22 + eps)} width="630" height={GY(22 - eps) - GY(22 + eps)} fill={VERT} fillOpacity="0.14" />
                  <line x1="70" y1={GY(22 + eps)} x2="700" y2={GY(22 + eps)} stroke={VERT} strokeWidth="1.5" strokeOpacity="0.7" />
                  <line x1="70" y1={GY(22 - eps)} x2="700" y2={GY(22 - eps)} stroke={VERT} strokeWidth="1.5" strokeOpacity="0.7" />
                  {/* L'asymptote y = 22 */}
                  <line x1="70" y1={GY(22)} x2="712" y2={GY(22)} stroke={ACCENT} strokeWidth="3" strokeDasharray="9 7" />
                  <text x="716" y={GY(22) + 6} fontSize="18" fontWeight="800" fill={ACCENT}>
                    y = 22
                  </text>
                  {/* 20 °C : sous l'asymptote, jamais atteint */}
                  <text x="696" y={GY(22) + 26} fontSize="14" textAnchor="end" fill={SOUS}>
                    20 °C : jamais atteint
                  </text>

                  {/* La courbe, et sa partie qui ne quitte plus la bande */}
                  <path d={chemin(temp, 0, 150, GX, GY)} fill="none" stroke={EAU} strokeWidth="4" strokeLinecap="round" />
                  {t0 < 150 && <path d={chemin(temp, Math.max(0, t0), 150, GX, GY)} fill="none" stroke={VERT} strokeWidth="6" strokeLinecap="round" />}
                  {t0 < 150 && t0 > 0 && (
                    <>
                      <line x1={GX(t0)} y1="360" x2={GX(t0)} y2={GY(temp(t0)) - 10} stroke={VERT} strokeWidth="2" strokeDasharray="5 5" />
                      <text x={GX(t0)} y="352" fontSize="15" fontWeight="800" textAnchor="middle" fill={VERT}>
                        {fr(t0, 1)}
                      </text>
                    </>
                  )}

                  {/* Le point qu'on fait glisser */}
                  <line x1={GX(t)} y1="360" x2={GX(t)} y2={GY(T)} stroke={CRAIE} strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.6" />
                  <circle cx={GX(t)} cy={GY(T)} r="13" fill={dansBande ? VERT : CRAIE} stroke={ARDOISE} strokeWidth="3" style={{ cursor: "ew-resize" }} />
                  <text x={Math.min(GX(t) + 16, 620)} y={GY(T) - 16} fontSize="17" fontWeight="800" fill={CRAIE}>
                    {fr(T, 1)} °C
                  </text>
                </>
              ) : (
                <>
                  {[0, 2, 4, 6, 8, 10].map((v) => (
                    <text key={v} x={CX(v)} y="384" fontSize="17" textAnchor="middle" fill={SOUS}>
                      {v}
                    </text>
                  ))}
                  {[100, 200, 300].map((v) => (
                    <text key={v} x="60" y={CY(v) + 6} fontSize="17" textAnchor="end" fill={SOUS}>
                      {v}
                    </text>
                  ))}
                  <text x="700" y="408" fontSize="16" textAnchor="end" fill={SOUS}>
                    débit d (en litres par minute)
                  </text>
                  <text x="78" y="44" fontSize="16" fill={SOUS}>
                    temps de remplissage (en minutes)
                  </text>

                  {/* Le mur : l'asymptote verticale d = 0 */}
                  <line x1="70" y1="360" x2="70" y2="48" stroke={ACCENT} strokeWidth="5" strokeDasharray="9 7" />
                  <text x="80" y="76" fontSize="18" fontWeight="800" fill={ACCENT}>
                    d = 0
                  </text>

                  {/* Les débits qui dépassent le plafond : de 0 à 120 / plafond */}
                  <rect x="70" y="48" width={CX(dSeuil) - 70} height="312" fill={VERT} fillOpacity="0.12" />
                  {/* Le plafond */}
                  <line x1="70" y1={CY(plafond)} x2="700" y2={CY(plafond)} stroke={VERT} strokeWidth="2.5" />
                  <text x="690" y={CY(plafond) - 8} fontSize="15" fontWeight="800" textAnchor="end" fill={VERT}>
                    plafond : {plafond} min
                  </text>

                  <path d={chemin(duree, D_MIN, 10, CX, CY)} fill="none" stroke={EAU} strokeWidth="4" strokeLinecap="round" />
                  <path d={chemin(duree, Math.max(D_MIN, dSeuil), D_MIN, CX, CY)} fill="none" stroke={VERT} strokeWidth="6" strokeLinecap="round" />
                  <line x1={CX(dSeuil)} y1="360" x2={CX(dSeuil)} y2={CY(plafond)} stroke={VERT} strokeWidth="2" strokeDasharray="5 5" />
                  <text x={CX(dSeuil) + 6} y="352" fontSize="15" fontWeight="800" fill={VERT}>
                    {fr(dSeuil, 2)}
                  </text>

                  {/* Le point qu'on fait glisser */}
                  <line x1={CX(d)} y1="360" x2={CX(d)} y2={CY(m)} stroke={CRAIE} strokeWidth="1.5" strokeDasharray="4 5" strokeOpacity="0.6" />
                  <circle cx={CX(d)} cy={CY(m)} r="13" fill={auDessus ? VERT : CRAIE} stroke={ARDOISE} strokeWidth="3" style={{ cursor: "ew-resize" }} />
                  <text x={Math.min(CX(d) + 16, 600)} y={Math.max(CY(m) - 16, 70)} fontSize="17" fontWeight="800" fill={CRAIE}>
                    {fr(m, 0)} min
                  </text>
                </>
              )}

              {/* La poignée du réglage (bande ou plafond), à droite */}
              <g style={{ cursor: "ns-resize" }}>
                <circle cx="700" cy={yReglage} r="16" fill={ACCENT} stroke={ARDOISE} strokeWidth="3" />
                <text x="700" y={yReglage + 6} fontSize="17" fontWeight="900" textAnchor="middle" fill={ARDOISE}>
                  ↕
                </text>
              </g>

              {/* Le margouillat sur le mur : immobile, sauf à l'instant clé —
                  bande très fine ou plafond très haut — où il vient se poser
                  sur l'asymptote. */}
              <g
                style={{
                  transform: eureka ? margoPose : "translate(770px, 40px) rotate(-25deg)",
                  transition: "transform 1.1s ease",
                }}
                aria-hidden="true"
              >
                <g fill="#93b25a" stroke="#c7dba0" strokeWidth="2" strokeLinejoin="round">
                  <path d="M-14 0 C-32 -4 -42 8 -56 2" fill="none" stroke="#93b25a" strokeWidth="6" strokeLinecap="round" />
                  <path d="M-10 -7 L-19 -17 M-10 7 L-19 17 M9 -7 L17 -17 M9 7 L17 17" fill="none" strokeWidth="3" strokeLinecap="round" />
                  <ellipse cx="0" cy="0" rx="16" ry="7.5" />
                  <ellipse cx="22" cy="0" rx="10" ry="7" />
                </g>
                <circle cx="26" cy="-4" r="2" fill="#1d1c16" />
                <circle cx="26" cy="4" r="2" fill="#1d1c16" />
              </g>
            </svg>

            {/* CE QUE LA MACHINE CALCULE, à côté du dessin */}
            <div aria-live="polite">
              {mode === "gateau" ? (
                <>
                  <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: SOUS }}>
                    À {t} minute{t > 1 ? "s" : ""}
                  </p>
                  <p className="font-mono text-2xl font-bold tabular-nums">{fr(T, 1)} °C</p>
                  <p className="text-[14px] font-bold" style={{ color: dansBande ? VERT : SOUS }}>
                    {dansBande ? "Dans la bande ✓" : "Hors de la bande"}
                  </p>
                  <div className="mt-3 rounded border-2 p-3" style={{ borderColor: VERT, backgroundColor: ARDOISE }}>
                    <p className="text-[13px] font-black" style={{ color: VERT }}>
                      Bande : 22 ± {eps} °C
                    </p>
                    <p className="mt-1 text-[15px] leading-6">
                      La courbe y entre à <b>t ≈ {fr(t0, 1)} min</b>, et n&apos;en sort plus.
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setEps((e) => Math.min(60, e + (e < 5 ? 1 : 5)))}
                        className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold"
                        style={{ borderColor: BORD, color: CRAIE }}
                      >
                        − serrée
                      </button>
                      <button
                        type="button"
                        onClick={() => setEps((e) => Math.max(1, e - (e <= 5 ? 1 : 5)))}
                        className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold"
                        style={{ borderColor: VERT, backgroundColor: VERT, color: ARDOISE }}
                      >
                        + serrée
                      </button>
                    </div>
                  </div>
                  {eureka && (
                    <p className="mt-3 text-[15px] font-bold leading-6" style={{ color: ACCENT }}>
                      Aussi fine que soit la bande, la courbe finit par y entrer : <Tex t="\lim_{t\to+\infty}T(t)=22" />. La droite{" "}
                      <Tex t="y=22" /> est une asymptote horizontale.
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: SOUS }}>
                    Débit {fr(d, 1)} L/min
                  </p>
                  <p className="font-mono text-2xl font-bold tabular-nums">{fr(m, 0)} min</p>
                  <p className="text-[14px] font-bold" style={{ color: auDessus ? VERT : SOUS }}>
                    {auDessus ? "Au-dessus du plafond ✓" : "Sous le plafond"}
                  </p>
                  <div className="mt-3 rounded border-2 p-3" style={{ borderColor: VERT, backgroundColor: ARDOISE }}>
                    <p className="text-[13px] font-black" style={{ color: VERT }}>
                      Plafond : {plafond} min
                    </p>
                    <p className="mt-1 text-[15px] leading-6">
                      Dépassé dès que <Tex t={`d<\\dfrac{120}{${plafond}}\\approx ${fr(dSeuil, 2).replace(",", "{,}")}`} />.
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPlafond((p) => Math.max(20, p - 20))}
                        className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold"
                        style={{ borderColor: BORD, color: CRAIE }}
                      >
                        − bas
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlafond((p) => Math.min(290, p + 20))}
                        className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold"
                        style={{ borderColor: VERT, backgroundColor: VERT, color: ARDOISE }}
                      >
                        + haut
                      </button>
                    </div>
                  </div>
                  {eureka && (
                    <p className="mt-3 text-[15px] font-bold leading-6" style={{ color: ACCENT }}>
                      Aussi haut que soit le plafond, près du mur la courbe le dépasse : <Tex t="\lim_{d\to0^{+}}\dfrac{120}{d}=+\infty" />. La
                      droite <Tex t="d=0" /> est une asymptote verticale.
                    </p>
                  )}
                </>
              )}
              <button
                type="button"
                onClick={recommencer}
                className="mt-3 min-h-[44px] w-full rounded border-2 px-3 text-[14px] font-bold"
                style={{ borderColor: BORD, color: CRAIE }}
              >
                ↺ Recommencer
              </button>
            </div>
          </div>
        </div>

        {/* Ce qu'il faut retenir, en trois cartes */}
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            ["Limite finie en +∞", "Aussi fine que soit la bande autour de ℓ, la courbe finit par y entrer pour ne plus en sortir."],
            ["Limite infinie en a", "Aussi haut que soit le plafond, tout près de a la courbe le dépasse."],
            ["La bonne lettre", "Limite finie au loin : asymptote horizontale y = ℓ. Limite infinie en a : asymptote verticale x = a."],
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
          titre="Les défis de la bande et du mur"
          coupDePouce="Coup de pouce : règle la bande ou le plafond sur le dessin, la machine vérifie pour toi."
          defis={DEFIS}
          couleurs={COULEURS}
          coachHref="/coach/serie?classe=terminale-spe&matiere=maths&notion=limite_fonction&display=simple"
          coachLabel="Entraîne-toi sur le coach (limites de fonctions, Terminale)"
        />
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t-2 px-5 py-2.5 text-[13px]" style={{ borderColor: BORD, color: SOUS }}>
        <span>Ces deux modèles sont simplifiés pour le jeu : un vrai gâteau, un vrai robinet se mesurent.</span>
        <span className="ml-auto">
          Un jeu d&apos;<b style={{ color: CRAIE }}>EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
