"use client";

// « VOUS ÊTES… » : L'ÉTAPE 1 DE L'INSCRIPTION (17/12/2026).
//
// Frédéric : « je réorganiserai, je préfère d'abord le profil puis l'email ».
// Les boutons étaient dans la colonne droite ; ils sont maintenant en tête du
// formulaire, avant l'e-mail. Le choix est gardé jusqu'à la création du compte.
// ⛔ Aucun profil choisi d'avance (17/12).
// ⛔ Le chef d'établissement n'a pas de compte à lui : on l'invite à écrire.
// « Adulte / personnel » = la valeur « perso » : elle n'était proposée qu'après le
// code ; sans elle ici, un adulte ne pourrait plus s'inscrire.

import { Building2, ClipboardCheck, GraduationCap, Sparkles, User, Users } from "lucide-react";

export type ProfilInscription = "eleve" | "parent" | "prof" | "aed" | "perso";
export type ChoixInscription = ProfilInscription | "chef";

const CHOIX: { cle: ChoixInscription; libelle: string; Icone: typeof Users; actif: string }[] = [
  { cle: "eleve", libelle: "Élève", Icone: Sparkles, actif: "bg-emerald-700 text-white ring-emerald-700" },
  { cle: "parent", libelle: "Parent", Icone: Users, actif: "bg-sky-700 text-white ring-sky-700" },
  { cle: "prof", libelle: "Prof", Icone: GraduationCap, actif: "bg-violet-700 text-white ring-violet-700" },
  // 17/12 : « AED/AESH », la valeur enregistrée reste « aed ».
  { cle: "aed", libelle: "AED/AESH", Icone: ClipboardCheck, actif: "bg-amber-700 text-white ring-amber-700" },
  { cle: "chef", libelle: "Chef d'établissement", Icone: Building2, actif: "bg-slate-800 text-white ring-slate-800" },
  { cle: "perso", libelle: "Adulte / personnel", Icone: User, actif: "bg-teal-700 text-white ring-teal-700" },
];

/** « 1 » ou « 2 » devant le titre d'une étape. */
export function TitreEtape({ n, id, children }: { n: number; id?: string; children: string }) {
  return (
    <p id={id} className="flex items-center gap-2 text-base font-bold text-slate-900">
      <span
        aria-hidden="true"
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-black text-white"
      >
        {n}
      </span>
      {children}
    </p>
  );
}

export default function ChoixProfil({
  choisi,
  tu,
  manquant,
  onChoisir,
}: {
  choisi: ChoixInscription | null;
  tu: boolean;
  /** « Continuer » cliqué sans profil : on le dit ici, sous les boutons. */
  manquant: boolean;
  onChoisir: (c: ChoixInscription) => void;
}) {
  return (
    <div id="choix-profil">
      <TitreEtape n={1} id="choix-profil-titre">{tu ? "Tu es…" : "Vous êtes…"}</TitreEtape>
      <div role="group" aria-labelledby="choix-profil-titre" className="mt-3 grid grid-cols-2 gap-2">
        {CHOIX.map(({ cle, libelle, Icone, actif }) => {
          const on = choisi === cle;
          return (
            <button
              key={cle}
              type="button"
              aria-pressed={on}
              onClick={() => onChoisir(cle)}
              className={`flex min-h-[3.75rem] flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-center text-sm font-bold leading-tight shadow-sm ring-2 transition ${
                on
                  ? actif
                  : `bg-white text-slate-700 hover:ring-slate-400 ${manquant ? "ring-amber-400" : "ring-slate-200"}`
              }`}
            >
              <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{libelle}</span>
            </button>
          );
        })}
      </div>
      {manquant && (
        <p role="alert" className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-900">
          {tu ? "Dis-nous d’abord qui tu es : touche un bouton." : "Dites-nous d’abord qui vous êtes : touchez un bouton."}
        </p>
      )}
    </div>
  );
}
