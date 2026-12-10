// components/accueil/DifferenceChatGPT.tsx
//
// 10/12/2026 : bloc repris de la maquette « nouvelle page d'accueil » que
// Frédéric a préparée en voiture (canevas Claude). C'est la vraie objection des
// parents : « je demande déjà des exercices à ChatGPT ».
// ⛔ Ne rien promettre qui ne soit pas codé : ni « bilan chiffré » (le courriel
// du dimanche ne voit pas le carnet), ni « diagnostic », ni aucun prix ici.

import { Check, X } from "lucide-react";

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
  return (
    <div className="mx-auto max-w-4xl">
      <h2 className="text-center text-2xl font-black leading-tight sm:text-3xl">
        « Je demande déjà des exercices à ChatGPT. »{" "}
        <span className="whitespace-nowrap text-teal-800">Voici la différence.</span>
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
          <p className="text-lg font-black text-slate-600">Un chatbot généraliste</p>
          <ul className="mt-3 space-y-2">
            {CHATBOT.map((t) => (
              <li key={t} className="flex gap-2 font-bold text-slate-600">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-slate-400" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-5 ring-2 ring-emerald-500">
          <p className="text-lg font-black text-emerald-800">EleveAI</p>
          <ul className="mt-3 space-y-2">
            {ELEVEAI.map((t) => (
              <li key={t} className="flex gap-2 font-bold text-slate-800">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
