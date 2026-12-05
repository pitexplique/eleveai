"use client";

// « Le rythme du maloya » — le simulateur de la Fèt Kaf (Frédéric, 01/12/2026 :
// « fais aussi un simulateur pour la Fèt Kaf », sur le modèle du plateau de l'Aïd et
// de la roue chinoise : simulateur à gauche, questions à droite).
// L'élève POSE les coups sur une roue de 12 temps (le maloya est ternaire) :
// l'anneau extérieur pour le roulèr (le gros tambour), l'anneau intérieur pour le
// kayamb (le hochet plat). Puis « Jouer » : le curseur tourne, les coups s'allument
// (et sonnent si le son est mis).
//
// Quatre niveaux :
//   CP-CE2 : compter les coups (QCM) ;
//   CM     : multiplier (4 tours, tours par minute, coups par minute) ;
//   6e-5e  : fraction et pourcentage des temps joués, les temps joués ensemble ;
//   4e-3e  : tempo (durée d'un tour), coups par minute, PPCM de deux cycles.
// ⛔ On fête la LIBERTÉ par la musique : aucun jeu sur l'esclavage lui-même.

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter les coups" },
  { id: "cm", label: "CM1-CM2", maths: "Multiplier" },
  { id: "6e", label: "6e-5e", maths: "Fractions et pourcentages" },
  { id: "4e", label: "4e-3e", maths: "Tempo et PPCM" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=nombre_entier",
  cm: "classe=cm1&matiere=maths&notion=multiplication",
  "6e": "classe=6e&matiere=maths&notion=fraction_nombre",
  "4e": "classe=4e&matiere=maths&notion=divisibilite",
};

const TEMPS = 12;
const CX = 260;
const CY = 212;
const R_ROULER = 165;
const R_KAYAMB = 112;
const PAS_MS = 260; // vitesse du curseur à l'écran
const TOURS_JOUES = 2;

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
const pt = (i: number, r: number): [number, number] => {
  const a = (i * 30 * Math.PI) / 180;
  // Arrondi : le serveur et le navigateur ne calculent pas sin/cos au même dernier chiffre.
  return [Math.round((CX + r * Math.sin(a)) * 100) / 100, Math.round((CY - r * Math.cos(a)) * 100) / 100];
};

function fabriquerQuestions(niveau: Niveau, rouler: boolean[], kayamb: boolean[]): Question[] {
  const R = rouler.filter(Boolean).length;
  const K = kayamb.filter(Boolean).length;
  const E = rouler.filter((v, i) => v && kayamb[i]).length;
  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: "Combien de coups de roulèr (le gros tambour) dans un tour ?",
        choix: choixAutour(R, [-2, -1, 1, 2]),
        bonne: fr(R),
        indice: "Compte les ronds allumés sur l'anneau extérieur.",
        explication: `Il y a ${R} coups de roulèr.`,
      },
      {
        type: "qcm",
        texte: "Combien de coups en tout, roulèr et kayamb, dans un tour ?",
        choix: choixAutour(R + K, [-2, -1, 1, 2]),
        bonne: fr(R + K),
        indice: `${R} coups de roulèr, et combien de kayamb ? Ajoute.`,
        explication: `${R} + ${K} = ${R + K}.`,
      },
    ];
  }
  if (niveau === "cm") {
    return [
      {
        type: "pave",
        texte: "Le musicien joue ton rythme 4 fois. Combien de coups de roulèr en tout ?",
        reponse: 4 * R,
        unite: "coups",
        indice: `${R} coups par tour, 4 tours : multiplie.`,
        explication: `4 × ${R} = ${4 * R}.`,
      },
      {
        type: "pave",
        texte: "Un tour dure 6 secondes. Combien de tours en 1 minute ?",
        reponse: 10,
        unite: "tours",
        indice: "1 minute = 60 secondes.",
        explication: "60 ÷ 6 = 10 tours.",
      },
      {
        type: "pave",
        texte: "Combien de coups de kayamb en 1 minute ?",
        reponse: 10 * K,
        unite: "coups",
        indice: `10 tours, ${K} coups de kayamb par tour.`,
        explication: `10 × ${K} = ${10 * K}.`,
      },
    ];
  }
  if (niveau === "6e") {
    const bonne = fraction(R, TEMPS);
    const autres = [fraction(TEMPS - R, TEMPS), `${TEMPS}/${R}`, `1/${R}`].filter((c) => c !== bonne);
    const pk = (K * 100) / TEMPS;
    return [
      {
        type: "qcm",
        texte: "Quelle fraction des 12 temps a un coup de roulèr ?",
        choix: melange([bonne, ...[...new Set(autres)].slice(0, 2)]),
        bonne,
        indice: `${R} temps sur 12, puis simplifie si tu peux.`,
        explication: bonne === `${R}/${TEMPS}` ? `${R}/12 ne se simplifie pas.` : `${R}/12 = ${bonne}.`,
      },
      {
        type: "pave",
        texte: "Quel pourcentage des 12 temps est joué par le kayamb ? (arrondi à l'unité)",
        reponse: Math.round(pk),
        unite: "%",
        tolerance: 0.5,
        indice: `${K} ÷ 12 × 100.`,
        explication: `${K} ÷ 12 × 100 ≈ ${fr(Math.round(pk * 10) / 10)} %, soit environ ${Math.round(pk)} %.`,
      },
      {
        type: "pave",
        texte: "Sur combien de temps le roulèr et le kayamb jouent-ils ensemble ?",
        reponse: E,
        unite: "temps",
        indice: "Cherche les temps où les deux anneaux sont allumés l'un au-dessus de l'autre.",
        explication: `Les deux jouent ensemble sur ${E} temps.`,
      },
    ];
  }
  // 4e-3e
  const autre = melange([8, 9, 16, 18])[0];
  const ppcm = (TEMPS * autre) / pgcd(TEMPS, autre);
  return [
    {
      type: "pave",
      texte: "Le tempo est de 120 temps par minute. Combien de secondes dure un tour de 12 temps ?",
      reponse: 6,
      unite: "s",
      indice: "120 temps en 60 secondes : un temps dure 60 ÷ 120 s.",
      explication: "60 ÷ 120 = 0,5 s par temps ; 12 × 0,5 = 6 s.",
    },
    {
      type: "pave",
      texte: "Au même tempo, combien de coups de roulèr en 1 minute ?",
      reponse: 10 * R,
      unite: "coups",
      indice: `En 1 minute : 60 ÷ 6 = 10 tours, avec ${R} coups par tour.`,
      explication: `10 × ${R} = ${10 * R} coups.`,
    },
    {
      type: "pave",
      texte: `Ton rythme revient tous les 12 temps, celui d'un autre musicien tous les ${autre} temps. Au bout de combien de temps repartent-ils ensemble ?`,
      reponse: ppcm,
      unite: "temps",
      indice: `Cherche le plus petit multiple commun de 12 et ${autre}.`,
      explication: `Multiples de 12 : 12, 24, 36, 48… ; le premier qui est aussi un multiple de ${autre} est ${ppcm} (PPCM).`,
    },
  ];
}

const COULEURS = { fond: "#24120a", carte: "#3a1e10", bord: "#6e3d1f", or: "#f5c84b", texte: "#fbf0e4", sous: "#e2c3a6", ok: "#45d18a", rate: "#ffb36b", rouler: "#e07a3a", kayamb: "#9ed36a" };

// Un exemple de rythme ternaire (pas une partition officielle).
const EXEMPLE_ROULER = [0, 3, 6, 8, 9];
const EXEMPLE_KAYAMB = [0, 2, 3, 5, 6, 8, 9, 11];

export default function SimulateurFetKafClient() {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [rouler, setRouler] = useState<boolean[]>(() => Array(TEMPS).fill(false));
  const [kayamb, setKayamb] = useState<boolean[]>(() => Array(TEMPS).fill(false));
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [etat, setEtat] = useState<"pret" | "joue" | "fini">("pret");
  const [pas, setPas] = useState(-1);
  const [son, setSon] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const audio = useRef<AudioContext | null>(null);

  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const R = rouler.filter(Boolean).length;
  const K = kayamb.filter(Boolean).length;

  // ── Le son : un coup sourd pour le roulèr, un souffle bref pour le kayamb ──
  const jouerSon = (r: boolean, k: boolean) => {
    if (!son) return;
    const ctx = audio.current;
    if (!ctx) return;
    const t0 = ctx.currentTime;
    if (r) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.setValueAtTime(110, t0);
      o.frequency.exponentialRampToValueAtTime(55, t0 + 0.2);
      g.gain.setValueAtTime(0.5, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
      o.connect(g).connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + 0.26);
    }
    if (k) {
      const n = Math.floor(ctx.sampleRate * 0.07);
      const buf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
      const s = ctx.createBufferSource();
      s.buffer = buf;
      const f = ctx.createBiquadFilter();
      f.type = "highpass";
      f.frequency.value = 4000;
      const g = ctx.createGain();
      g.gain.value = 0.25;
      s.connect(f).connect(g).connect(ctx.destination);
      s.start(t0);
    }
  };

  const basculer = (anneau: "r" | "k", i: number) => {
    if (etat === "joue") return;
    (anneau === "r" ? setRouler : setKayamb)((t) => t.map((v, j) => (j === i ? !v : v)));
    if (etat === "fini") {
      setEtat("pret");
      setQuestions([]);
      setReponses({});
    }
    setMessage(null);
  };

  const exemple = () => {
    if (etat === "joue") return;
    setRouler(Array.from({ length: TEMPS }, (_, i) => EXEMPLE_ROULER.includes(i)));
    setKayamb(Array.from({ length: TEMPS }, (_, i) => EXEMPLE_KAYAMB.includes(i)));
    setEtat("pret");
    setQuestions([]);
    setMessage(null);
  };

  const effacer = (nv: Niveau = niveau) => {
    setNiveau(nv);
    setRouler(Array(TEMPS).fill(false));
    setKayamb(Array(TEMPS).fill(false));
    setQuestions([]);
    setReponses({});
    setEtat("pret");
    setPas(-1);
    setMessage(null);
  };

  const changerNiveau = (nv: Niveau) => {
    setNiveau(nv);
    setReponses({});
    if (etat === "fini") setQuestions(fabriquerQuestions(nv, rouler, kayamb));
  };

  const jouer = () => {
    if (R === 0 || K === 0) {
      setMessage("Pose au moins un coup de roulèr ET un coup de kayamb.");
      return;
    }
    if (son && !audio.current) {
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audio.current = new AC();
      } catch {}
    }
    audio.current?.resume?.();
    setQuestions(fabriquerQuestions(niveau, rouler, kayamb));
    setReponses({});
    setEtat("joue");
  };

  // ── Le jeu : le curseur avance d'un temps à chaque pas ────────────────────
  useEffect(() => {
    if (etat !== "joue") return;
    let k = 0;
    setPas(0);
    jouerSon(rouler[0], kayamb[0]);
    const id = window.setInterval(() => {
      k += 1;
      if (k >= TEMPS * TOURS_JOUES) {
        window.clearInterval(id);
        setPas(-1);
        setEtat("fini");
        return;
      }
      setPas(k % TEMPS);
      jouerSon(rouler[k % TEMPS], kayamb[k % TEMPS]);
    }, PAS_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etat]);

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

  const bouton = (anneau: "r" | "k", i: number) => {
    const actif = anneau === "r" ? rouler[i] : kayamb[i];
    const [x, y] = pt(i, anneau === "r" ? R_ROULER : R_KAYAMB);
    const couleur = anneau === "r" ? COULEURS.rouler : COULEURS.kayamb;
    const sonne = pas === i && actif;
    const nom = anneau === "r" ? "roulèr" : "kayamb";
    return (
      <g
        key={`${anneau}${i}`}
        role="button"
        tabIndex={0}
        aria-pressed={actif}
        aria-label={`${nom}, temps ${i + 1}`}
        onClick={() => basculer(anneau, i)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            basculer(anneau, i);
          }
        }}
        className={etat === "joue" ? "" : "cursor-pointer"}
      >
        {sonne && <circle cx={x} cy={y} r={anneau === "r" ? 28 : 23} fill={couleur} opacity="0.35" />}
        <circle
          cx={x}
          cy={y}
          r={anneau === "r" ? 19 : 15}
          fill={actif ? couleur : "#2c160b"}
          stroke={couleur}
          strokeWidth={actif ? 2 : 1.5}
          strokeOpacity={actif ? 1 : 0.55}
          strokeDasharray={actif ? undefined : "3 3"}
        />
        {anneau === "r" && (
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={actif ? "#24120a" : COULEURS.sous}>
            {i + 1}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="min-h-screen text-[#fbf0e4]" style={{ background: COULEURS.fond }}>
      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          Le rythme du <span style={{ color: COULEURS.or }}>maloya</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Pose les coups du roulèr et du kayamb, puis joue — le simulateur d&apos;eleveai.fr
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
        {/* ── La roue des 12 temps (à gauche) ── */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: "#1c0d06" }}>
          <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-[13px]"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(28,13,6,.9)" }}>
            {etat === "joue"
              ? `🥁 Temps ${pas + 1} sur 12…`
              : etat === "fini"
                ? "⭐ Bravo ! Change un coup ou rejoue."
                : "👆 Clique les ronds : dehors le roulèr, dedans le kayamb"}
          </p>
          <svg viewBox="0 0 520 420" style={{ maxHeight: "72vh" }} className="mx-auto block w-full select-none" role="group" aria-label="La roue des 12 temps du maloya">
            <circle cx={CX} cy={CY} r={R_ROULER + 30} fill="#2a1409" stroke={COULEURS.or} strokeOpacity="0.4" />
            <circle cx={CX} cy={CY} r={R_ROULER} fill="none" stroke={COULEURS.rouler} strokeOpacity="0.25" strokeWidth="2" />
            <circle cx={CX} cy={CY} r={R_KAYAMB} fill="none" stroke={COULEURS.kayamb} strokeOpacity="0.25" strokeWidth="2" />
            {/* Les 4 groupes de 3 temps (ternaire) */}
            {[0, 3, 6, 9].map((i) => {
              const [x1, y1] = pt(i - 0.5, 70);
              const [x2, y2] = pt(i - 0.5, R_ROULER + 28);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={COULEURS.or} strokeOpacity="0.3" strokeDasharray="4 4" />;
            })}
            {/* Le curseur */}
            {pas >= 0 && (() => {
              const [x, y] = pt(pas, R_ROULER + 26);
              return <line x1={CX} y1={CY} x2={x} y2={y} stroke={COULEURS.or} strokeWidth="3" strokeLinecap="round" opacity="0.8" />;
            })()}
            {/* Le centre : un tambour */}
            <g transform={`translate(${CX} ${CY})`}>
              <ellipse cx="0" cy="-14" rx="50" ry="14" fill="#e8c99a" stroke="#6e3d1f" strokeWidth="2" />
              <path d="M-50 -14 L-45 26 Q0 40 45 26 L50 -14" fill="#8a4a22" stroke="#6e3d1f" strokeWidth="2" />
              <path d="M-48 0 L48 0 M-46 14 L46 14" stroke="#f5c84b" strokeOpacity="0.6" strokeWidth="1.5" />
              <text x="0" y="-10" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#6e3d1f">20 décembre</text>
            </g>
            {Array.from({ length: TEMPS }, (_, i) => bouton("r", i))}
            {Array.from({ length: TEMPS }, (_, i) => bouton("k", i))}
          </svg>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 px-3 pb-2 text-xs" style={{ color: COULEURS.sous }}>
            <span><b style={{ color: COULEURS.rouler }}>●</b> roulèr : le gros tambour</span>
            <span><b style={{ color: COULEURS.kayamb }}>●</b> kayamb : le hochet plat en fleurs de canne</span>
          </div>
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🥁 Ton rythme : <span style={{ color: COULEURS.rouler }}>{R} roulèr</span> · <span style={{ color: COULEURS.kayamb }}>{K} kayamb</span>
              <span className="block text-sm font-normal" style={{ color: COULEURS.sous }}>
                Un tour = 12 temps, en 4 groupes de 3 : le maloya est ternaire.
              </span>
            </p>
            {etat === "fini" && <p className="mt-2 text-sm" style={{ color: COULEURS.ok }}>🦎 Ti Margo danse : « Ça, c&apos;est un maloya ! »</p>}
            {message && <p className="mt-2 text-sm" style={{ color: COULEURS.rate }}>{message}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={etat === "joue"}
                onClick={jouer}
                className="rounded-xl px-4 py-2 font-black transition disabled:opacity-40"
                style={{ background: COULEURS.or, color: COULEURS.fond }}
              >
                ▶ {etat === "fini" ? "Rejouer" : "Jouer"}
              </button>
              <button type="button" disabled={etat === "joue"} onClick={exemple} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                🎶 Un exemple
              </button>
              <button type="button" disabled={etat === "joue"} onClick={() => effacer()} className="rounded-xl border px-4 py-2 font-bold disabled:opacity-40" style={{ borderColor: COULEURS.bord }}>
                ↺ Effacer
              </button>
              <button type="button" onClick={() => setSon((s) => !s)} aria-pressed={son} className="rounded-xl border px-3 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                {son ? "🔊 Son" : "🔇 Muet"}
              </button>
            </div>
          </div>

          {questions.length > 0 ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🥁 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>Les questions parlent de TON rythme.</p>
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
                          <span style={{ color: COULEURS.sous }}>{q.unite}</span>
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
              🥁 Les questions arrivent ici dès que tu joues ton rythme.
            </div>
          )}

          <Link href="/fetes/fet-kaf" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🥁 Les défis de la Fèt Kaf →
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
          Le 20 décembre, La Réunion fête la fin de l&apos;esclavage (1848) et la liberté, avec le maloya, inscrit au patrimoine de l&apos;UNESCO en 2009.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
