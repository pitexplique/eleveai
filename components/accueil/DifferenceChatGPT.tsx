// components/accueil/DifferenceChatGPT.tsx
//
// 10/12/2026 : bloc repris de la maquette « nouvelle page d'accueil » que
// Frédéric a préparée en voiture (canevas Claude). C'est la vraie objection des
// parents : « je demande déjà des exercices à ChatGPT ».
// Même jour, sur une capture de sa maquette : « on pourrait sur certaines
// rubriques mettre dans cette forme » → panneau BLEU NUIT, titre à gauche,
// carte EleveAI bordée de vert. Le reste de l'accueil reste clair.
// ⛔ Ne rien promettre qui ne soit pas codé : ni « bilan chiffré » (le courriel
// du dimanche ne voit pas le carnet), ni « diagnostic », ni aucun prix ici.

import { Check, X } from "lucide-react";
import { PanneauNuit } from "@/components/accueil/BlocsNuit";
import TiMargoGeste from "@/components/accueil/TiMargoGeste";

const CHATBOT = [
  "Donne la réponse dès qu'on la demande.",
  "Ne connaît ni le niveau de l'enfant ni le programme de sa classe.",
  "Oublie tout d'une fois sur l'autre : on ne sait pas ce qui est compris.",
  "Peut se tromper dans un calcul, sans prévenir.",
];

const ELEVEAI = [
  "Corrige chaque réponse, et montre la vidéo de Ti Margo en cas de blocage.",
  "Suit le programme officiel, classe par classe, notion par notion.",
  "Garde la trace : le tableau de bord montre ce qui est acquis et ce qu'il faut revoir.",
  "Des exercices écrits et vérifiés par un prof de maths.",
];

export default function DifferenceChatGPT() {
  // 10/12, « rien ne doit être froid » : même panneau chaud que BlocsNuit, Ti Margo
  // qui réfléchit à la question des parents, puis applaudit sur la carte EleveAI.
  return (
    <PanneauNuit>
      <div className="flex items-center gap-3 sm:gap-4">
        <TiMargoGeste geste="attente" taille={112} className="hidden sm:block" />
        <h2 className="max-w-2xl text-2xl font-black leading-tight text-white sm:text-4xl">
          «&nbsp;Je demande déjà des exercices à ChatGPT.&nbsp;» Voici la différence.
        </h2>
      </div>
      <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-slate-500/40 sm:p-6">
          <p className="text-lg font-black text-slate-300">Un chatbot généraliste</p>
          <ul className="mt-3 space-y-2.5">
            {CHATBOT.map((t) => (
              <li key={t} className="flex gap-2 font-semibold text-slate-300">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative rounded-3xl bg-[#1A2F52] p-5 ring-2 ring-emerald-400 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <p className="text-lg font-black text-emerald-300">EleveAI, avec Ti Margo</p>
            <TiMargoGeste geste="bravo" taille={92} className="-my-3" />
          </div>
          <ul className="mt-3 space-y-2.5">
            {ELEVEAI.map((t) => (
              <li key={t} className="flex gap-2 font-semibold text-white">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PanneauNuit>
  );
}
