// L'ESPACE ÉLÈVES — la page « élève » que Google affiche sous le nom du site.
//
// ⭐ REFONTE DU 07/12/2026 — Frédéric : « refais en fonction du dashboard prof,
// élève et page d'accueil le lien Google espace élève ». La page du 25/07 (fond
// à étoiles, 26 cartes, cinq coachs) ne ressemblait plus au site. Elle reprend
// maintenant les MÊMES composants que l'accueil et le tableau de bord :
//   1. le titre avec Ti Margo et UN bouton (tableau de bord ou code de classe) ;
//   2. le bandeau vert « Le coach : choisis ta classe » + les 8 tuiles pastel ;
//   3. l'aperçu du tableau de bord (« Léa, CE2 », Cockpit / Jardin) ;
//   4. « Tout ce qu'il y a dans ta classe ».
// ⛔ Maths seules : français, anglais, espagnol, IA, mots du jour, Dico et
//    « Explorer » ne sont plus montrés ici (leurs pages restent en ligne).
// ⛔ Ni « gratuit » ni prix : seulement PHRASE_ESSAI de lib/tarifs.ts (règles
//    d'accès du 05/12). Aucune date, aucun badge qui périme.
// ⛔ Page serveur, statique ; seuls le bouton et l'aperçu sont côté navigateur.

import Image from "next/image";
import { Roboto_Slab } from "next/font/google";

import { ChoisisTaClasse } from "@/app/accueil/AccueilCeo";
import CoachChoisisTaClasse from "@/components/accueil/CoachChoisisTaClasse";
import TuilesAcces, { ACCES_DIRECTS } from "@/components/accueil/TuilesAcces";
import { Map } from "lucide-react";
import { CollinesAccueil } from "@/components/accueil/dessins/PaysageAccueil";
import { PHRASE_ESSAI } from "@/lib/tarifs";

import { ApercuTableauDeBord, BoutonMonEspace } from "./EspaceElevesClient";

export { metadata } from "./metadata";

// ⛔ 07/12, Frédéric : « pas de français » → la dictée sort des tuiles de CETTE page ;
// les cartes mentales (maths) prennent sa place. L'accueil garde ses 8 tuiles.
const ACCES_ELEVE = [
  ...ACCES_DIRECTS.filter((a) => a.href !== "/dictee-du-jour"),
  { href: "/cartes-mentales", label: "Cartes mentales", Icone: Map, couleur: "text-teal-700", fond: "bg-teal-100" },
];

const slab = Roboto_Slab({ subsets: ["latin"], weight: ["300", "700"], display: "swap" });

export default function EspaceElevesPage() {
  const [essai] = PHRASE_ESSAI.split(". ");

  return (
    // ⛔ Fond blanc forcé, comme l'accueil : la page garde ses couleurs en mode sombre.
    <div className="min-h-screen bg-white text-slate-900 [color-scheme:light]">
      {/* 1. LE BÉNÉFICE, ET UN SEUL APPEL */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-50">
        <CollinesAccueil sousLaBande className="absolute inset-x-0 bottom-0 h-[150px] w-full sm:h-[200px]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:pb-14 sm:pt-12">
          <div className="mx-auto flex max-w-4xl items-center justify-center gap-3 sm:gap-6">
            <Image
              src="/cahier-vacances/ti-margo-cahier-sac-a-dos.png"
              alt="Ti Margo, le caméléon des dessins animés d'EleveAI"
              width={1122}
              height={1402}
              priority
              sizes="160px"
              className="h-24 w-auto shrink-0 sm:h-36 lg:h-44"
            />
            <div className="min-w-0 text-left">
              <h1 className={`${slab.className} text-[1.7rem] font-bold leading-tight text-teal-800 sm:text-5xl`}>
                Ton espace : entraîne-toi, et <span className="text-sky-700">regarde-toi progresser.</span>
              </h1>
              <p className="mt-3 text-base font-bold text-slate-700 sm:text-xl">
                Le coach t&apos;entraîne en maths, ton tableau de bord garde tout. Du CP à la Terminale.
              </p>
              <div className="mt-4">
                <BoutonMonEspace />
              </div>
            </div>
          </div>

          {/* 2. LE COACH PAR CLASSE + LES 8 ACCÈS (ceux de l'accueil, sans la dictée) */}
          <CoachChoisisTaClasse className="mx-auto mt-6 max-w-5xl sm:mt-7" />
          <TuilesAcces className="mx-auto mt-4 max-w-5xl" acces={ACCES_ELEVE} />
          <p className="mt-3 text-center text-sm font-black text-emerald-800">{essai}.</p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-4 pb-16">
        {/* 3. TON TABLEAU DE BORD — ce que les élèves préfèrent, montré avec un exemple */}
        <section className="mt-12" aria-labelledby="titre-tableau-de-bord">
          <h2 id="titre-tableau-de-bord" className="text-center text-3xl font-black sm:text-4xl">
            Ton tableau de bord
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-center text-lg font-bold text-slate-600">
            Tout ce que tu fais se range ici, tout seul : ta moyenne, tes notions, ce qu&apos;il te reste à revoir.
          </p>
          <div className="mt-6">
            <ApercuTableauDeBord />
          </div>
        </section>

        {/* 4. TOUT CE QU'IL Y A DANS TA CLASSE (le lien du bandeau vert arrive ici) */}
        <section id="classes" className="mt-14 scroll-mt-24">
          <ChoisisTaClasse />
        </section>
      </main>
    </div>
  );
}
