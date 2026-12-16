"use client";

// 🍽️ LES MENUS DU JOUR DU PROF (04/12/2026) — Frédéric : « dans menu du jour ça
// devrait être plusieurs propositions », « un clic comme sur message Pronote, et
// si on clique on a plusieurs propositions ». Le menu restaurant (testé en 6e,
// « les élèves ont adoré ») + 4 autres séances types, toutes au format 20 / 25 / 10
// et toutes calées sur la classe choisie (liens avec ?classe=).
// Prof : une séance prête selon SA salle (info ou non) et SON moment (début,
// fin de chapitre). CEO : chaque menu fait passer par le coach, les vidéos, les
// exercices interactifs et les simulateurs — ce que les élèves adorent.

import { useState } from "react";
import MenuDuJour from "@/components/seances/MenuDuJour";
import type { Seance } from "@/lib/seances/seances";
import { classeDuJourDepuis } from "@/lib/notion-du-jour-regle";
import { lienFichesExercices } from "@/lib/niveaux-classe";

type Menu = NonNullable<Seance["menu"]>;
type Proposition = { id: string; emoji: string; titre: string; quand: string; menu: Menu };

function propositions(niveau: string, code: string | null): Proposition[] {
  const n = encodeURIComponent(niveau);
  const cj = classeDuJourDepuis(niveau);
  const notionDuJour = cj ? `/notion-du-jour?classe=${cj}&projeter=1` : "/notion-du-jour";
  const coach = `/coach-ia/maths?classe=${n}`;
  const video = `/video?classe=${n}`;
  const exercices = lienFichesExercices(niveau);
  const q = code ? `?code=${encodeURIComponent(code)}` : "";
  const suivi = [
    { label: "Suivre la classe en direct", href: `/prof/classes/direct${q}` },
    { label: "Le bilan par micro, le soir", href: `/prof/classes/bilan${q}` },
  ];

  return [
    {
      id: "restaurant",
      emoji: "🍽️",
      titre: "Le restaurant",
      quand: "Chacun sa façon · testé en 6e, les élèves ont adoré",
      menu: {
        entree: [
          { texte: "La notion du jour, projetée", href: notionDuJour },
          { texte: "Une notion en vidéo", href: video },
          { texte: "Un simulateur", href: "/simulateurs" },
        ],
        impose: [],
        carte: [
          { texte: "Le coach, seul ou à deux", href: coach },
          { texte: "Les exercices interactifs", href: exercices },
          { texte: "La carte mentale, à colorier", href: "/cartes-mentales" },
          { texte: "Les simulateurs", href: "/simulateurs" },
          { texte: "Aller au tableau : corriger ou expliquer aux autres", href: exercices },
        ],
        dessert: "Va trouver des maths dans ce que tu aimes.",
        dessertHref: "/passions",
        conseil:
          "L'entrée se fait tous ensemble, puis chacun choisit à la carte. Une classe qui a besoin de cadre : ajoutez un plat pour tous, par exemple « 5 questions du coach ».",
        ressources: suivi,
      },
    },
    {
      id: "video-coupee",
      emoji: "🎬",
      titre: "La vidéo coupée",
      quand: "Classe entière · pour lancer une notion",
      menu: {
        entree: [
          { texte: "La vidéo projetée, arrêtée à chaque question-pause", href: video },
          { texte: "La notion du jour, projetée", href: notionDuJour },
        ],
        impose: ["Le coach : 20 min, chacun à son niveau"],
        carte: [
          { texte: "Les exercices interactifs, pour ceux qui ont fini", href: exercices },
          { texte: "Un simulateur, pour voir autrement", href: "/simulateurs" },
        ],
        dessert: "Ce sont les élèves qui font le résumé de la vidéo.",
        conseil: "Arrêtez la vidéo à chaque question : la classe vote avant la réponse. Testé en 4e sur les puissances.",
        ressources: suivi,
      },
    },
    {
      id: "salle-info",
      emoji: "💻",
      titre: "Salle info : tout au coach",
      quand: "Entraînement · un poste par élève",
      menu: {
        entree: [
          { texte: "La notion du jour, projetée", href: notionDuJour },
          { texte: "Une notion en vidéo", href: video },
        ],
        impose: ["25 min de coach sur la notion, suivis en direct"],
        carte: [
          { texte: "Revoir la vidéo quand on bloque", href: video },
          { texte: "Les exercices interactifs", href: exercices },
          { texte: "Les simulateurs", href: "/simulateurs" },
        ],
        dessert: "Le bilan par micro projeté : ce qu'on a compris, ce qui coince.",
        dessertHref: `/prof/classes/bilan${q}`,
        conseil: "Ouvrez « En direct » sur votre poste : vous voyez qui bloque, et sur quoi, sans passer dans les rangs.",
        ressources: suivi,
      },
    },
    {
      id: "sans-salle-info",
      emoji: "📽️",
      titre: "Sans salle info",
      quand: "Un vidéoprojecteur suffit",
      menu: {
        entree: [
          { texte: "Les automatismes, projetés : 5 min de calcul", href: "/automatismes-maths" },
          { texte: "La notion du jour, projetée", href: notionDuJour },
        ],
        impose: ["La vidéo de la notion, projetée", "Les exercices interactifs au tableau, à tour de rôle"],
        carte: [{ texte: "La carte mentale, à colorier dans le cahier", href: "/cartes-mentales" }],
        dessert: "À la maison : 15 min de coach.",
        dessertHref: coach,
        conseil: "Le devoir du soir se donne dans l'onglet « Message pour Pronote » : il est déjà rédigé.",
        ressources: [{ label: "La vidéo de la classe", href: video }, ...suivi],
      },
    },
    {
      id: "fin-de-chapitre",
      emoji: "🏆",
      titre: "Fin de chapitre",
      quand: "Bilan · avant l'évaluation",
      menu: {
        entree: [
          { texte: "La carte mentale, remplie tous ensemble", href: "/cartes-mentales" },
          { texte: "Un simulateur, pour tout revoir", href: "/simulateurs" },
        ],
        impose: ["Évalue-toi : le test du chapitre"],
        carte: [
          { texte: "Le coach, sur ce qui coince encore", href: coach },
          { texte: "Les exercices interactifs", href: exercices },
          { texte: "Revoir la vidéo", href: video },
        ],
        dessert: "Le podium de la classe, projeté.",
        dessertHref: `/prof/classes/podium${q}`,
        conseil: "Le bilan par micro vous dit quoi reprendre avant l'évaluation.",
        ressources: [{ label: "Évalue-toi", href: "/parcours" }, ...suivi],
      },
    },
  ];
}

export default function MenusDuJour({ niveau, code }: { niveau: string; code: string | null }) {
  const liste = propositions(niveau, code);
  const [choix, setChoix] = useState(liste[0].id);
  const courant = liste.find((p) => p.id === choix) ?? liste[0];

  return (
    <div className="mt-4 grid gap-4 lg:grid-cols-[18rem_1fr]">
      <div className="space-y-2">
        <p className="text-xs font-black uppercase text-slate-500">{liste.length} menus, au choix</p>
        {liste.map((p) => (
          <button
            key={p.id}
            onClick={() => setChoix(p.id)}
            className={`block w-full rounded-xl px-3 py-2 text-left ring-1 transition ${
              choix === p.id ? "bg-amber-100 text-amber-950 ring-amber-300" : "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50"
            }`}
          >
            <span className="block text-sm font-black">
              {p.emoji} {p.titre}
            </span>
            <span className="block text-xs font-semibold text-slate-500">{p.quand}</span>
          </button>
        ))}
      </div>
      <div className="min-w-0">
        <MenuDuJour menu={courant.menu} />
      </div>
    </div>
  );
}
