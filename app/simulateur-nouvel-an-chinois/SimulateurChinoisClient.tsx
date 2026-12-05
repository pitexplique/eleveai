"use client";

// « La roue des 12 animaux » — le simulateur du Nouvel An chinois (Frédéric, 01/12/2026 :
// « fais aussi un simulateur pour le Nouvel An chinois », sur le modèle du plateau de
// l'Aïd et du traîneau : simulateur à gauche, questions à droite).
// L'élève CLIQUE un animal sur la roue : la lanterne part de la Chèvre (2027) et avance
// case par case, les années défilent, jusqu'à l'année de l'animal choisi.
//
// Quatre niveaux, quatre maths du cycle de 12 :
//   CP-CE2 : compter les cases, ce qu'il reste pour faire le tour (QCM) ;
//   CM     : ajouter 12, retrancher 12 : les années de l'animal ;
//   6e-5e  : les multiples de 12, quel animal pour une année, combien d'années ;
//   4e-3e  : le reste de la division par 12 (une première arithmétique modulaire).
// Repère : 2020 = Rat, donc animal = reste de (année − 2020) ÷ 12.
// ⛔ Culturel et festif (lanternes, enveloppes rouges), jamais religieux.

import Link from "next/link";
import { useEffect, useState } from "react";

type Niveau = "cp" | "cm" | "6e" | "4e";

const NIVEAUX: { id: Niveau; label: string; maths: string }[] = [
  { id: "cp", label: "CP-CE2", maths: "Compter les cases" },
  { id: "cm", label: "CM1-CM2", maths: "Ajouter 12 ans" },
  { id: "6e", label: "6e-5e", maths: "Les multiples de 12" },
  { id: "4e", label: "4e-3e", maths: "Le reste de la division" },
];

// 05/12 — le pont vers le coach suit l'onglet choisi : une notion précise par
// niveau (identifiants vérifiés dans lib/matrice/notions.generated.ts).
const COACH_NIVEAU: Record<Niveau, string> = {
  cp: "classe=ce1&matiere=maths&notion=nombre_entier",
  cm: "classe=cm1&matiere=maths&notion=calcul",
  "6e": "classe=6e&matiere=maths&notion=entier_calcul_mental",
  "4e": "classe=4e&matiere=maths&notion=divisibilite",
};

const ANIMAUX = [
  { nom: "Rat", emoji: "🐀" },
  { nom: "Bœuf", emoji: "🐂" },
  { nom: "Tigre", emoji: "🐅" },
  { nom: "Lapin", emoji: "🐇" },
  { nom: "Dragon", emoji: "🐉" },
  { nom: "Serpent", emoji: "🐍" },
  { nom: "Cheval", emoji: "🐎" },
  { nom: "Chèvre", emoji: "🐐" },
  { nom: "Singe", emoji: "🐒" },
  { nom: "Coq", emoji: "🐓" },
  { nom: "Chien", emoji: "🐕" },
  { nom: "Cochon", emoji: "🐖" },
];

const ANNEE = 2027;
const DEPART = 7; // 2027 = la Chèvre
const animalDe = (annee: number) => (((annee - 2020) % 12) + 12) % 12;
// Seule la Chèvre est au féminin : « de la Chèvre », « à la Chèvre ».
const du = (i: number) => (i === DEPART ? "de la Chèvre" : `du ${ANIMAUX[i].nom}`);
const au = (i: number) => (i === DEPART ? "à la Chèvre" : `au ${ANIMAUX[i].nom}`);

const CX = 260;
const CY = 215;
const R_EXT = 172;
const R_INT = 62;

type Question = {
  texte: string;
  indice: string;
  explication: string;
} & ({ type: "qcm"; choix: string[]; bonne: string } | { type: "pave"; reponse: number; unite: string });

const fr = (n: number) => String(n);
const hasard = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
function melange<T>(t: T[]): T[] {
  const a = [...t];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function choixAutour(bonne: number, ecarts: number[]): string[] {
  const s = new Set<number>([bonne]);
  for (const e of melange(ecarts)) {
    if (s.size >= 3) break;
    if (bonne + e >= 0) s.add(bonne + e);
  }
  return melange([...s]).map(fr);
}
function troisAnimaux(bonne: number): string[] {
  const autres = melange(ANIMAUX.map((_, i) => i).filter((i) => i !== bonne)).slice(0, 2);
  return melange([bonne, ...autres]).map((i) => `${ANIMAUX[i].emoji} ${ANIMAUX[i].nom}`);
}

/** Point sur la roue : angle 0 en haut, sens des aiguilles d'une montre. */
const pt = (angleDeg: number, r: number): [number, number] => {
  const a = (angleDeg * Math.PI) / 180;
  // Arrondi : le serveur et le navigateur ne calculent pas sin/cos au même dernier chiffre.
  return [Math.round((CX + r * Math.sin(a)) * 100) / 100, Math.round((CY - r * Math.cos(a)) * 100) / 100];
};
function secteur(i: number) {
  const a0 = i * 30 - 15;
  const a1 = i * 30 + 15;
  const [x0, y0] = pt(a0, R_EXT);
  const [x1, y1] = pt(a1, R_EXT);
  const [x2, y2] = pt(a1, R_INT);
  const [x3, y3] = pt(a0, R_INT);
  return `M${x0} ${y0} A${R_EXT} ${R_EXT} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${R_INT} ${R_INT} 0 0 0 ${x3} ${y3}Z`;
}

function fabriquerQuestions(niveau: Niveau, cible: number): Question[] {
  const d = ((cible - DEPART + 12) % 12) || 12; // cases avancées (un tour complet pour la Chèvre)
  const prochaine = ANNEE + d;
  if (niveau === "cp") {
    return [
      {
        type: "qcm",
        texte: `De combien de cases la lanterne a-t-elle avancé, de la Chèvre jusqu'${au(cible)} ?`,
        choix: choixAutour(d, [-2, -1, 1, 2]),
        bonne: fr(d),
        indice: "Compte les cases une par une, après la Chèvre.",
        explication: `La lanterne a avancé de ${d} case${d > 1 ? "s" : ""}.`,
      },
      {
        type: "qcm",
        texte: "La roue a 12 cases. Combien de cases lui reste-t-il pour revenir à la Chèvre ?",
        choix: choixAutour(12 - d, [-2, -1, 1, 2]),
        bonne: fr(12 - d),
        indice: `Elle a déjà avancé de ${d} cases. Combien pour aller jusqu'à 12 ?`,
        explication: `12 − ${d} = ${12 - d}.`,
      },
    ];
  }
  if (niveau === "cm") {
    return [
      {
        type: "pave",
        texte: `Quelle sera la prochaine année ${du(cible)}, après 2027 ?`,
        reponse: prochaine,
        unite: "",
        indice: `La lanterne a avancé de ${d} cases : une case = une année.`,
        explication: `2027 + ${d} = ${prochaine}.`,
      },
      {
        type: "pave",
        texte: `Et l'année ${du(cible)} d'après ?`,
        reponse: prochaine + 12,
        unite: "",
        indice: "Chaque animal revient tous les 12 ans.",
        explication: `${prochaine} + 12 = ${prochaine + 12}.`,
      },
      {
        type: "pave",
        texte: `Quelle était la dernière année ${du(cible)} avant 2027 ?`,
        reponse: prochaine - 12,
        unite: "",
        indice: `Recule de 12 ans à partir de ${prochaine}.`,
        explication: `${prochaine} − 12 = ${prochaine - 12}.`,
      },
    ];
  }
  if (niveau === "6e") {
    const k = melange([2, 3, 4])[0];
    const bonne = prochaine + 12 * k;
    const y = hasard(2030, 2070);
    const premiere = d === 12 ? ANNEE : prochaine; // la première à partir de 2027
    const nb = Math.floor((2099 - premiere) / 12) + 1;
    return [
      {
        type: "qcm",
        texte: `Laquelle de ces années est aussi une année ${du(cible)} ?`,
        choix: melange([bonne, bonne + 6, bonne - 2].map(fr)),
        bonne: fr(bonne),
        indice: `Calcule l'écart avec ${prochaine} : il doit être un multiple de 12.`,
        explication: `${bonne} − ${prochaine} = ${12 * k} = ${k} × 12 : c'est un multiple de 12.`,
      },
      {
        type: "qcm",
        texte: `Quel sera l'animal de l'année ${y} ?`,
        choix: troisAnimaux(animalDe(y)),
        bonne: `${ANIMAUX[animalDe(y)].emoji} ${ANIMAUX[animalDe(y)].nom}`,
        indice: "Pars de 2027 (la Chèvre) et avance de 12 en 12, puis case par case.",
        explication: `${y} − 2027 = ${y - 2027} = ${Math.floor((y - 2027) / 12)} × 12 + ${(y - 2027) % 12} : on avance de ${(y - 2027) % 12} case(s) après la Chèvre → ${ANIMAUX[animalDe(y)].nom}.`,
      },
      {
        type: "pave",
        texte: `Combien d'années ${du(cible)} y a-t-il de 2027 à 2099 (compris) ?`,
        reponse: nb,
        unite: "années",
        indice: `La première est ${premiere}, puis on ajoute 12 tant qu'on ne dépasse pas 2099.`,
        explication: `${Array.from({ length: nb }, (_, i) => premiere + 12 * i).join(", ")} : ${nb} années.`,
      },
    ];
  }
  // 4e-3e
  const y = hasard(2080, 2200);
  const r = (y - 2020) % 12;
  const premiere = d === 12 ? ANNEE : prochaine;
  const nb = Math.floor((2127 - premiere) / 12) + 1;
  return [
    {
      type: "pave",
      texte: `2020 était l'année du Rat. Quel est le reste de la division de ${y} − 2020 par 12 ?`,
      reponse: r,
      unite: "",
      indice: `${y} − 2020 = ${y - 2020}. Cherche combien de fois 12 tient dedans.`,
      explication: `${y - 2020} = 12 × ${Math.floor((y - 2020) / 12)} + ${r}. Le reste est ${r}.`,
    },
    {
      type: "qcm",
      texte: `Avec ce reste (0 = Rat, 1 = Bœuf, 2 = Tigre…), quel est l'animal de ${y} ?`,
      choix: troisAnimaux(r),
      bonne: `${ANIMAUX[r].emoji} ${ANIMAUX[r].nom}`,
      indice: "Compte les cases à partir du Rat (case 0).",
      explication: `Reste ${r} → ${ANIMAUX[r].nom}.`,
    },
    {
      type: "pave",
      texte: `Combien d'années ${du(cible)} de 2027 à 2127 (compris) ?`,
      reponse: nb,
      unite: "années",
      indice: `La première est ${premiere} ; il y en a une tous les 12 ans.`,
      explication: `(2127 − ${premiere}) ÷ 12 = ${Math.floor((2127 - premiere) / 12)} (on garde la partie entière), plus la première : ${nb} années.`,
    },
  ];
}

const ETOILES = (() => {
  let g = 19;
  const r = () => ((g = (g * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 45 }, () => ({ x: r() * 520, y: r() * 430, t: 0.4 + r() * 1.1, o: 0.25 + r() * 0.5 }));
})();

const COULEURS = { fond: "#2a0a0d", carte: "#3d1216", bord: "#6b2a2f", or: "#f5c84b", texte: "#fdf1e6", sous: "#e6bfb3", ok: "#45d18a", rate: "#ffb36b" };
const PAS_MS = 420;

export default function SimulateurChinoisClient() {
  const [niveau, setNiveau] = useState<Niveau>("cp");
  const [cible, setCible] = useState<number | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [reponses, setReponses] = useState<Record<number, { val: string; etat: "ok" | "rate" | null }>>({});
  const [etat, setEtat] = useState<"pret" | "route" | "fini">("pret");
  const [p, setP] = useState(0); // cases parcourues (décimal pendant l'animation)

  const [modeClasse, setModeClasse] = useState(false);
  useEffect(() => {
    try { setModeClasse(localStorage.getItem("eleveai-mode-classe") === "1"); } catch {}
  }, []);
  const basculerModeClasse = () =>
    setModeClasse((v) => {
      try { localStorage.setItem("eleveai-mode-classe", v ? "0" : "1"); } catch {}
      return !v;
    });

  const d = cible === null ? 0 : ((cible - DEPART + 12) % 12) || 12;

  const choisir = (i: number) => {
    if (etat === "route") return;
    setCible(i);
    setQuestions(fabriquerQuestions(niveau, i));
    setReponses({});
    setP(0);
    setEtat("route");
  };

  const nouveauTour = (nv: Niveau = niveau) => {
    setNiveau(nv);
    setCible(null);
    setQuestions([]);
    setReponses({});
    setP(0);
    setEtat("pret");
  };

  useEffect(() => {
    if (etat !== "route") return;
    let raf = 0;
    const debut = performance.now();
    const pas = (now: number) => {
      const x = Math.min(d, (now - debut) / PAS_MS);
      setP(x);
      if (x < d) raf = requestAnimationFrame(pas);
      else setEtat("fini");
    };
    raf = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(raf);
  }, [etat, d]);

  const verifier = (i: number, val: string) => {
    const q = questions[i];
    let ok: boolean;
    if (q.type === "qcm") ok = val === q.bonne;
    else {
      const x = parseFloat(val.replace(/\s| /g, "").replace(",", "."));
      ok = Number.isFinite(x) && Math.abs(x - q.reponse) < 0.01;
    }
    setReponses((r) => ({ ...r, [i]: { val, etat: ok ? "ok" : "rate" } }));
  };

  const casesFaites = Math.floor(p);
  const anneeAffichee = ANNEE + casesFaites;
  const animalAffiche = (DEPART + casesFaites) % 12;
  const angleLanterne = (DEPART + p) * 30;
  const [lx, ly] = pt(angleLanterne, R_EXT + 22);
  const visitees = new Set(Array.from({ length: casesFaites + 1 }, (_, k) => (DEPART + k) % 12));
  const t = modeClasse ? "text-lg" : "text-[15px]";

  return (
    <div className="min-h-screen text-[#fdf1e6]" style={{ background: COULEURS.fond }}>
      <style>{`
        @keyframes ch-scintille { 0%,100% { opacity: var(--o); } 50% { opacity: .12; } }
        .ch-etoile { animation: ch-scintille 4s ease-in-out infinite; }
        @keyframes ch-balance { 0%,100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
        .ch-lanterne { animation: ch-balance 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: top center; }
        @media (prefers-reduced-motion: reduce) { .ch-etoile, .ch-lanterne { animation: none; } }
      `}</style>

      <header className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b px-4 pb-2.5 pt-3.5 sm:px-5" style={{ borderColor: COULEURS.bord }}>
        <h1 className="m-0 text-[17px] font-extrabold uppercase tracking-[0.2em]">
          La roue des <span style={{ color: COULEURS.or }}>12 animaux</span>
        </h1>
        <span className="font-serif text-sm italic" style={{ color: COULEURS.sous }}>
          Clique un animal, la lanterne fait défiler les années — le simulateur d&apos;eleveai.fr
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
            onClick={() => nouveauTour(nv.id)}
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
        {/* ── La roue (à gauche) ── */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: COULEURS.bord, background: "#220709" }}>
          <p className={`mx-auto mt-2 w-fit rounded-full border px-3 py-1 text-center ${modeClasse ? "text-lg" : "text-[13px]"}`} style={{ borderColor: "rgba(245,200,75,.35)", background: "rgba(34,7,9,.9)" }}>
            {etat === "pret"
              ? "👆 Clique un animal sur la roue : la lanterne part de la Chèvre (2027)"
              : etat === "route"
                ? `🏮 ${anneeAffichee} : l'année ${du(animalAffiche)}…`
                : `⭐ ${ANNEE + d} : l'année ${du(cible ?? 0)} ! Clique un autre animal.`}
          </p>
          <svg viewBox="0 0 520 430" style={{ maxHeight: "72vh" }} className="mx-auto block w-full select-none" role="group" aria-label="La roue des 12 animaux du calendrier chinois">
            {ETOILES.map((e, i) => (
              <circle key={i} className="ch-etoile" cx={e.x} cy={e.y} r={e.t} fill="#ffd9a0" style={{ ["--o" as string]: e.o, opacity: e.o, animationDelay: `${(i % 9) * 0.45}s` }} />
            ))}
            <circle cx={CX} cy={CY} r={R_EXT + 6} fill="#5b0f14" stroke={COULEURS.or} strokeWidth="2" />
            {ANIMAUX.map((a, i) => {
              const [ex, ey] = pt(i * 30, 128);
              const [nx, ny] = pt(i * 30, 92);
              const estCible = cible === i && etat === "fini";
              const vue = etat !== "pret" && visitees.has(i);
              return (
                <g
                  key={a.nom}
                  role="button"
                  tabIndex={0}
                  aria-label={`${a.nom}`}
                  onClick={() => choisir(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      choisir(i);
                    }
                  }}
                  className={etat === "route" ? "" : "cursor-pointer"}
                >
                  <path
                    d={secteur(i)}
                    fill={estCible ? "#f5c84b" : vue ? "#a1121c" : i % 2 ? "#7a1219" : "#8c151d"}
                    stroke="#f5c84b"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  <text x={ex} y={ey + 10} textAnchor="middle" fontSize="28">{a.emoji}</text>
                  <text x={nx} y={ny + 4} textAnchor="middle" fontSize="12.5" fontWeight="800" fill={estCible ? "#2a0a0d" : "#fde7c2"}>
                    {a.nom}
                  </text>
                </g>
              );
            })}
            {/* Le centre : l'année qui défile */}
            <circle cx={CX} cy={CY} r={R_INT - 4} fill="#2a0a0d" stroke={COULEURS.or} strokeWidth="2" />
            <text x={CX} y={CY + 2} textAnchor="middle" fontSize="26" fontWeight="900" fill={COULEURS.or}>{etat === "pret" ? ANNEE : anneeAffichee}</text>
            <text x={CX} y={CY + 22} textAnchor="middle" fontSize="12" fill="#fde7c2">{ANIMAUX[etat === "pret" ? DEPART : animalAffiche].nom}</text>

            {/* La lanterne qui tourne autour de la roue */}
            <g transform={`translate(${lx} ${ly})`}>
              <g className="ch-lanterne">
                <line x1="0" y1="-14" x2="0" y2="-8" stroke="#f5c84b" strokeWidth="1.5" />
                <ellipse cx="0" cy="2" rx="11" ry="10" fill="#e0262f" stroke="#f5c84b" strokeWidth="1.5" />
                <rect x="-6" y="-9" width="12" height="3" fill="#f5c84b" />
                <rect x="-6" y="11" width="12" height="3" fill="#f5c84b" />
                <line x1="0" y1="14" x2="0" y2="21" stroke="#f5c84b" strokeWidth="1.5" />
              </g>
            </g>
          </svg>
          <p className="px-3 pb-2 text-center text-xs" style={{ color: COULEURS.sous }}>
            Le calendrier chinois tourne sur 12 animaux : chaque animal revient tous les 12 ans. 2027 est l&apos;année de la Chèvre.
          </p>
        </div>

        {/* ── Le pupitre (à droite) ── */}
        <aside className={`flex flex-col gap-3 ${t}`}>
          <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
            <p className="font-bold">
              🏮 Cases parcourues : <span style={{ color: COULEURS.or }}>{etat === "pret" ? 0 : casesFaites}</span>
              <span className="block text-sm font-normal" style={{ color: COULEURS.sous }}>
                Une case = une année. Un tour complet = 12 ans.
              </span>
            </p>
            {etat === "fini" && cible !== null && (
              <p className="mt-2 text-sm" style={{ color: COULEURS.ok }}>
                🦎 Ti Margo : « {ANIMAUX[cible].emoji} {ANNEE + d}, l&apos;année {du(cible)} : {d} case{d > 1 ? "s" : ""} après la Chèvre ! »
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                disabled={etat === "route"}
                onClick={() => choisir(melange(ANIMAUX.map((_, i) => i))[0])}
                className="rounded-xl px-4 py-2 font-black transition disabled:opacity-40"
                style={{ background: COULEURS.or, color: COULEURS.fond }}
              >
                🎲 Un animal au hasard
              </button>
              <button type="button" onClick={() => nouveauTour()} className="rounded-xl border px-4 py-2 font-bold" style={{ borderColor: COULEURS.bord }}>
                ↺ Recommencer
              </button>
            </div>
          </div>

          {questions.length > 0 ? (
            <div className="rounded-2xl border p-4" style={{ borderColor: COULEURS.bord, background: COULEURS.carte }}>
              <p className="font-bold" style={{ color: COULEURS.or }}>🧧 À toi de calculer</p>
              <p className="text-sm" style={{ color: COULEURS.sous }}>La roue t&apos;aide à vérifier.</p>
              <ol className="mt-3 space-y-4">
                {questions.map((q, i) => {
                  const r = reponses[i];
                  return (
                    <li key={`${cible}-${niveau}-${i}`}>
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
                            inputMode="numeric"
                            autoComplete="off"
                            aria-label={`Réponse à la question ${i + 1}`}
                            placeholder="Ta réponse"
                            className="w-32 rounded-lg border px-3 py-2 text-[#fdf1e6]"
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
              🧧 Les questions arrivent ici dès que tu cliques un animal.
            </div>
          )}

          <Link href="/fetes/nouvel-an-chinois" className="self-start rounded-xl border px-4 py-2 font-bold hover:bg-white/5" style={{ borderColor: COULEURS.bord }}>
            🏮 Les défis du Nouvel An chinois →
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
          Le Nouvel An chinois 2027 tombe le samedi 6 février : on entre dans l&apos;année de la Chèvre.
        </span>
        <span className="ml-auto font-mono">
          Un jeu du <b style={{ color: COULEURS.or }}>Journal d&apos;EleveAI</b> 🦎
        </span>
      </footer>
    </div>
  );
}
