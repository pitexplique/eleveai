"use client";

// « L'INTÉGRALE DANS TA MAIN » — 05/12/2026. Le simulateur qui accompagne les
// vidéos de Terminale spé « primitives et intégrales » (Frédéric, en voyant le
// prototype du style lycée : « c'est excellent pour la terminale mais il faut
// rajouter le simulateur »).
//
// L'histoire est celle de la vidéo : une technicienne de l'eau, une pompe dont
// le débit f(t) = 6t − t² (m³ par heure) monte puis redescend pendant 6 heures.
// Combien d'eau dans le réservoir ?
//
// ⛔ Règle des machines : l'élève AGIT SUR LE DESSIN. Ici il déplace les deux
// bornes en touchant le graphique ; les tranches et le réservoir répondent
// tout de suite, à côté.
// ⭐ Style lycée (« Ti Margo aux trois âges ») : un carnet quadrillé clair,
// encre bleue, un accent orange — et le margouillat posé sur le mur, immobile,
// qui ne bouge qu'à l'instant clé : quand on demande F(b) − F(a).

import { useEffect, useRef, useState } from "react";
import EtapesMachine from "@/components/simulateurs/EtapesMachine";
import DefisSimulateur, { type CouleursDefis, type DefiSimulateur } from "@/components/simulateurs/DefisSimulateur";

const PAPIER = "#f7f3e8";
const ENCRE = "#1f3a67";
const ACCENT = "#e2711d";
const ACCENT_FONCE = "#b4530f";
const SOUS = "#5f6f8c";
const VERT = "#1a7f37";

const COULEURS_DEFIS: CouleursDefis = {
  fond: "#fffdf6",
  fondProfond: "#f1ecdd",
  bord: "#cfc6ad",
  accent: ENCRE,
  texte: ENCRE,
  sousTexte: SOUS,
  ok: VERT,
  rate: "#b3261e",
};

// Le débit de la pompe et une primitive.
const f = (t: number) => 6 * t - t * t;
const F = (t: number) => 3 * t * t - (t * t * t) / 3;

// Le dessin (viewBox 820 × 420) : 1 h = 100 unités, 1 m³/h = 32 unités.
const X0 = 70;
const Y0 = 360;
const X = (t: number) => X0 + 100 * t;
const Y = (d: number) => Y0 - 32 * d;
const TRANCHES = [1, 2, 3, 6, 12, 24, 48];

// Les défis : les nombres diffèrent de l'écran de départ (0 h → 6 h), mais
// l'élève peut déplacer les bornes pour vérifier — la machine corrige.
const DEFIS: DefiSimulateur[] = [
  {
    id: "matin",
    question: "Entre 0 h et 3 h, combien de m³ la pompe envoie-t-elle dans le réservoir ?",
    reponse: 18,
    unite: "m³",
    indice: "F(t) = 3t² − t³/3. Calcule F(3) − F(0).",
    calcul: "F(3) = 27 − 9 = 18 et F(0) = 0, donc 18 − 0 = 18 m³",
  },
  {
    id: "milieu",
    question: "Entre 2 h et 5 h, quel volume ? (Attention : F(2) n'est pas nul.)",
    reponse: 24,
    unite: "m³",
    indice: "L'arrivée moins le départ : F(5) − F(2).",
    calcul: "F(5) = 75 − 125/3 et F(2) = 12 − 8/3 ; la différence vaut 63 − 117/3 = 63 − 39 = 24 m³",
  },
  {
    id: "moyenne",
    question: "Sur les 6 heures, quel est le débit MOYEN de la pompe ?",
    reponse: 6,
    unite: "m³ par heure",
    indice: "Valeur moyenne = l'intégrale divisée par la durée.",
    calcul: "36 m³ ÷ 6 h = 6 m³ par heure",
  },
  {
    id: "autre",
    question: "Une autre pompe a pour débit g(t) = 2t. Quel volume entre 0 h et 3 h ?",
    reponse: 9,
    unite: "m³",
    indice: "Une primitive de 2t est t².",
    calcul: "G(t) = t², donc G(3) − G(0) = 9 − 0 = 9 m³",
  },
];

function fr(n: number, decimales = 0): string {
  return n.toLocaleString("fr-FR", { maximumFractionDigits: decimales, minimumFractionDigits: 0 });
}
/** Une heure du curseur, écrite « 2 h » ou « 2,5 h ». */
const heure = (t: number) => `${fr(t, 1)} h`;

function cheminAire(a: number, b: number): string {
  let d = `M${X(a)} ${Y0}`;
  const n = 48;
  for (let i = 0; i <= n; i++) {
    const t = a + ((b - a) * i) / n;
    d += `L${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`;
  }
  return `${d}L${X(b)} ${Y0}Z`;
}
function cheminCourbe(): string {
  let d = "";
  for (let i = 0; i <= 60; i++) {
    const t = (6 * i) / 60;
    d += `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)}`;
  }
  return d;
}

export default function SimulateurIntegraleClient() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(6);
  const [iTranches, setITranches] = useState(3); // 6 tranches au départ
  const [montrer, setMontrer] = useState(false);
  const [aBouge, setABouge] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const prise = useRef<"a" | "b" | null>(null);

  const n = TRANCHES[iTranches];
  const pas = (b - a) / n;
  let somme = 0;
  for (let i = 0; i < n; i++) somme += f(a + (i + 0.5) * pas) * pas;
  const exact = F(b) - F(a);
  const ecart = Math.abs(somme - exact);

  // Le toucher sur le graphique → l'heure (au demi près), puis la borne la
  // plus proche. Marche à toutes les tailles : on passe par le rectangle réel.
  const heureDuPointeur = (clientX: number): number | null => {
    const r = svgRef.current?.getBoundingClientRect();
    if (!r || r.width === 0) return null;
    const x = ((clientX - r.left) / r.width) * 820;
    return Math.max(0, Math.min(6, Math.round(((x - X0) / 100) * 2) / 2));
  };
  const deplacer = (borne: "a" | "b", t: number) => {
    setABouge(true);
    if (borne === "a") setA(Math.min(t, b - 0.5));
    else setB(Math.max(t, a + 0.5));
  };
  const surAppui = (e: React.PointerEvent<SVGSVGElement>) => {
    const t = heureDuPointeur(e.clientX);
    if (t === null) return;
    const borne = Math.abs(t - a) <= Math.abs(t - b) ? "a" : "b";
    prise.current = borne;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    deplacer(borne, t);
  };
  const surGlisse = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!prise.current) return;
    const t = heureDuPointeur(e.clientX);
    if (t !== null) deplacer(prise.current, t);
  };
  const lacher = () => {
    prise.current = null;
  };

  const recommencer = () => {
    setA(0);
    setB(6);
    setITranches(3);
    setMontrer(false);
    setABouge(false);
  };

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

  const hEau = (150 * Math.max(0, exact)) / 36;

  return (
    <div className="min-h-screen" style={{ backgroundColor: PAPIER, color: ENCRE }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-2 px-5 pb-2.5 pt-3.5" style={{ borderColor: ENCRE }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.24em]">
          L&apos;intégrale dans ta <span style={{ color: ACCENT_FONCE }}>main</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: SOUS }}>
          Les maths des métiers · technicienne de l&apos;eau
        </span>
        <button
          type="button"
          onClick={basculerModeClasse}
          aria-pressed={modeClasse}
          className="ml-auto rounded-sm border-2 px-2.5 py-1 text-[12px] font-bold"
          style={modeClasse ? { borderColor: ENCRE, backgroundColor: ENCRE, color: "#fff" } : { borderColor: ENCRE, color: ENCRE }}
        >
          🖥️ MODE CLASSE {modeClasse ? "✓" : ""}
        </button>
        <span className="rounded-sm px-2 py-0.5 text-[12px] font-bold text-white" style={{ backgroundColor: ACCENT_FONCE }}>
          TERMINALE SPÉ
        </span>
      </header>

      <main
        className="mx-auto max-w-5xl px-4 py-5 sm:px-6"
        style={modeClasse ? ({ zoom: 1.35 } as React.CSSProperties) : undefined}
      >
        <EtapesMachine
          couleurs={COULEURS_DEFIS}
          etapes={[
            { texte: "Déplace les bornes : touche le graphique", faite: aBouge },
            { texte: "Affine les tranches", faite: n >= 24 },
            { texte: "Demande F(b) − F(a) et compare", faite: montrer },
            { texte: "Relève les défis, en bas", faite: false },
          ]}
        />

        <div className="rounded border-2 bg-[#fffdf6] p-4" style={{ borderColor: ENCRE }}>
          <p className="text-[15px] font-bold leading-6">
            La pompe tourne de 0 h à 6 h. Son débit monte, puis redescend : f(t) = 6t − t², en m³ par heure.
          </p>
          <p className="mt-1 text-[15px] font-bold" style={{ color: ACCENT_FONCE }}>
            👆 Touche le graphique pour déplacer le début et la fin du pompage.
          </p>

          <div className="mt-3 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_240px]">
            <svg
              ref={svgRef}
              viewBox="0 0 820 420"
              className="block w-full select-none rounded border"
              style={{ touchAction: "none", borderColor: "#cfc6ad", backgroundColor: PAPIER, cursor: "ew-resize" }}
              role="img"
              aria-label={`Le débit de la pompe de 0 à 6 heures. Pompage choisi : de ${heure(a)} à ${heure(b)}, découpé en ${n} tranches.`}
              onPointerDown={surAppui}
              onPointerMove={surGlisse}
              onPointerUp={lacher}
              onPointerCancel={lacher}
            >
              <defs>
                <pattern id="integrale-carreaux" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke={ENCRE} strokeOpacity="0.09" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="820" height="420" fill="url(#integrale-carreaux)" />

              {/* Les axes */}
              <line x1={X0} y1={Y0} x2="700" y2={Y0} stroke={ENCRE} strokeWidth="2.5" />
              <line x1={X0} y1={Y0} x2={X0} y2="56" stroke={ENCRE} strokeWidth="2.5" />
              {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                <text key={t} x={X(t)} y={Y0 + 24} fontSize="17" textAnchor="middle" fill={SOUS}>
                  {t}
                </text>
              ))}
              {[3, 6, 9].map((d) => (
                <text key={d} x={X0 - 10} y={Y(d) + 6} fontSize="17" textAnchor="end" fill={SOUS}>
                  {d}
                </text>
              ))}
              <text x="700" y={Y0 + 48} fontSize="16" textAnchor="end" fill={SOUS}>
                temps t (en heures)
              </text>
              <text x={X0 + 8} y="50" fontSize="16" fill={SOUS}>
                débit (en m³ par heure)
              </text>

              {/* L'aire exacte, sous la courbe, entre les deux bornes */}
              <path d={cheminAire(a, b)} fill={ACCENT} fillOpacity={montrer ? 0.3 : 0.1} />
              {/* Les tranches : un rectangle par tranche, à la hauteur du milieu */}
              {Array.from({ length: n }, (_, i) => {
                const g = a + i * pas;
                const v = f(g + pas / 2);
                return (
                  <rect
                    key={i}
                    x={X(g)}
                    y={Y(v)}
                    width={100 * pas}
                    height={32 * v}
                    fill={ACCENT}
                    fillOpacity="0.18"
                    stroke={ACCENT_FONCE}
                    strokeWidth={n > 24 ? 0.6 : 1.4}
                  />
                );
              })}
              <path d={cheminCourbe()} fill="none" stroke={ENCRE} strokeWidth="4" strokeLinecap="round" />
              <text x="440" y="60" fontSize="22" fontStyle="italic" fill={ENCRE} fontFamily="Cambria, 'Times New Roman', serif">
                f(t) = 6t − t²
              </text>

              {/* Les deux bornes : grosses, on vise au doigt */}
              {(
                [
                  ["a", a],
                  ["b", b],
                ] as const
              ).map(([nom, t]) => (
                <g key={nom}>
                  <line x1={X(t)} y1={Y0} x2={X(t)} y2="76" stroke={ACCENT_FONCE} strokeWidth="3" strokeDasharray="7 6" />
                  <circle cx={X(t)} cy={Y0} r="17" fill={ACCENT_FONCE} stroke="#fff" strokeWidth="3" />
                  <text x={X(t)} y={Y0 + 6} fontSize="18" fontWeight="800" textAnchor="middle" style={{ fill: "#fff" }}>
                    {nom}
                  </text>
                </g>
              ))}

              {/* Le réservoir, qui suit le volume exact */}
              <rect x="722" y="200" width="80" height="156" rx="5" fill="#fff" stroke={ENCRE} strokeWidth="3" />
              <rect x="725" y={353 - hEau} width="74" height={hEau} fill="#3b82c4" fillOpacity="0.55" />
              <text x="762" y="190" fontSize="15" fontWeight="800" textAnchor="middle" fill={ENCRE}>
                RÉSERVOIR
              </text>
              <text x="762" y="384" fontSize="17" fontWeight="800" textAnchor="middle" fill={ENCRE}>
                {fr(exact, 1)} m³
              </text>

              {/* Le margouillat sur le mur : immobile, sauf quand on demande
                  F(b) − F(a) — il descend alors se poser sur le réservoir. */}
              <g
                style={{
                  transform: montrer ? "translate(762px, 168px) rotate(90deg)" : "translate(770px, 40px) rotate(-25deg)",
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

            {/* CE QUE LA MACHINE CALCULE, à côté du dessin */}
            <div aria-live="polite">
              <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: SOUS }}>
                De {heure(a)} à {heure(b)}
              </p>
              <div className="mt-2 rounded border-2 bg-white p-3" style={{ borderColor: ACCENT_FONCE }}>
                <p className="text-[13px] font-black" style={{ color: ACCENT_FONCE }}>
                  Somme des {n} tranche{n > 1 ? "s" : ""}
                </p>
                <p className="font-mono text-2xl font-bold tabular-nums">≈ {fr(somme, 2)} m³</p>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setITranches((i) => Math.max(0, i - 1))}
                  disabled={iTranches === 0}
                  className="min-h-[44px] flex-1 rounded border-2 bg-white px-2 text-[14px] font-bold disabled:opacity-40"
                  style={{ borderColor: ENCRE }}
                >
                  − grosses
                </button>
                <button
                  type="button"
                  onClick={() => setITranches((i) => Math.min(TRANCHES.length - 1, i + 1))}
                  disabled={iTranches === TRANCHES.length - 1}
                  className="min-h-[44px] flex-1 rounded border-2 px-2 text-[14px] font-bold text-white disabled:opacity-40"
                  style={{ borderColor: ENCRE, backgroundColor: ENCRE }}
                >
                  + fines
                </button>
              </div>

              {montrer ? (
                <div className="mt-3 rounded border-2 bg-white p-3" style={{ borderColor: VERT }}>
                  <p className="text-[13px] font-black" style={{ color: VERT }}>
                    F(b) − F(a), d&apos;un seul coup
                  </p>
                  <p className="font-mono text-2xl font-bold tabular-nums">= {fr(exact, 2)} m³</p>
                  <p className="mt-1 text-[13px] leading-5" style={{ color: SOUS }}>
                    Écart avec les tranches : {fr(ecart, 2)} m³.
                    {ecart < 0.05 ? " L'escalier a rejoint la courbe." : " Affine les tranches pour le réduire."}
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setMontrer(true)}
                  className="mt-3 min-h-[48px] w-full rounded border-2 px-3 text-[15px] font-bold text-white"
                  style={{ borderColor: VERT, backgroundColor: VERT }}
                >
                  Demander F(b) − F(a)
                </button>
              )}
              <button
                type="button"
                onClick={recommencer}
                className="mt-2 min-h-[44px] w-full rounded border-2 bg-white px-3 text-[14px] font-bold"
                style={{ borderColor: "#cfc6ad" }}
              >
                ↺ Recommencer
              </button>
            </div>
          </div>

          {/* La ligne de calcul : c'est elle que le prof projette */}
          <p className="mt-3 rounded border border-dashed px-3 py-2 font-mono text-[14px] font-bold leading-6" style={{ borderColor: ENCRE }}>
            F(t) = 3t² − t³/3
            {montrer && (
              <>
                {" "}· F({fr(b, 1)}) − F({fr(a, 1)}) = {fr(F(b), 2)} − {fr(F(a), 2)} ={" "}
                <span style={{ color: ACCENT_FONCE }}>{fr(exact, 2)} m³</span>
              </>
            )}
          </p>
        </div>

        {/* Ce qu'il faut retenir, en trois lignes */}
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {[
            ["Une tranche", "débit × durée = un petit volume : l'aire d'un rectangle."],
            ["L'intégrale", "On additionne des tranches de plus en plus fines : c'est l'aire sous la courbe."],
            ["La primitive", "F a pour dérivée f. Elle donne le résultat d'un coup : F(b) − F(a)."],
          ].map(([titre, texte]) => (
            <div key={titre} className="rounded border-2 bg-[#fffdf6] p-3" style={{ borderColor: "#cfc6ad" }}>
              <p className="text-[13px] font-black uppercase tracking-[0.12em]" style={{ color: ACCENT_FONCE }}>
                {titre}
              </p>
              <p className="mt-1 text-[15px] leading-6">{texte}</p>
            </div>
          ))}
        </div>

        <DefisSimulateur
          titre="Les défis du réservoir"
          coupDePouce="Coup de pouce : déplace les bornes sur le graphique, la machine vérifie pour toi."
          defis={DEFIS}
          couleurs={COULEURS_DEFIS}
          coachHref="/coach/serie?classe=terminale-spe&matiere=maths&notion=primitive_integrale&display=simple"
          coachLabel="Entraîne-toi sur le coach (primitives et intégrales, Terminale)"
        />
      </main>

      <footer className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t-2 px-5 py-2.5 text-[13px]" style={{ borderColor: ENCRE, color: SOUS }}>
        <span>Le débit de cette pompe est inventé pour le jeu : une vraie station se mesure, elle ne suit pas une formule.</span>
        <span className="ml-auto">
          Un jeu d&apos;<b style={{ color: ENCRE }}>EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
