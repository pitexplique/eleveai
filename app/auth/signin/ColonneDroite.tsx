"use client";

// LA COLONNE DROITE DE /auth/signin (01/12/2026).
//
// Frédéric : « améliore la page d'inscription connexion, partie droite. Tu es
// un CEO ou un élève, un prof ou un parent. Améliore l'expérience utilisateur »,
// puis « tu peux te servir de la page d'accueil ». Donc la recette de l'accueil
// « comme un CEO » (22/11, app/accueil/AccueilCeo.tsx) : le bénéfice d'abord,
// la preuve ensuite, peu de texte.
//
// 1. « Tu es… » : Élève, Parent, Prof, AED/AESH, Chef d'établissement. Le choix règle le
//    « tu » / « vous » du formulaire de gauche et pré-coche « Je suis » à
//    l'étape profil (même état typeUtilisateur).
// 2. Pour chacun : un titre (le bénéfice), trois lignes, un dessin de Ti Margo,
//    et SA preuve (avis d'élèves, exemple de bilan, séance en classe).
// 3. La preuve commune : la bande des chiffres de l'accueil (BandeChiffres,
//    calculée côté serveur par page.tsx), puis la ligne sur Frédéric.
// ⛔ Pas de prix ici (accueil : PRIX_SUR_ACCUEIL = false depuis le 23/11).
// ⛔ Le chef d'établissement n'a pas de compte à lui : on l'invite à écrire.
//
// ⭐ 02/12/2026, Frédéric : « quand tu t'inscris oui avoir la partie droite,
// mais quand tu te connectes il faut refaire la partie droite ». À la
// CONNEXION, la personne a déjà un compte : on ne la convainc plus. On
// l'accueille (« Content de te revoir »), on dit ce qui l'attend une fois
// connectée, et on l'aide à se connecter (email, carte du prof, code oublié).

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, Building2, ClipboardCheck, GraduationCap, IdCard, KeyRound, Mail, Sparkles, Users } from "lucide-react";

type Profil = "eleve" | "parent" | "prof" | "aed" | "perso";
type Choix = "eleve" | "parent" | "prof" | "aed" | "chef";

const CHOIX: { cle: Choix; libelle: string; Icone: typeof Users; actif: string }[] = [
  { cle: "eleve", libelle: "Élève", Icone: Sparkles, actif: "bg-emerald-600 text-white ring-emerald-600" },
  { cle: "parent", libelle: "Parent", Icone: Users, actif: "bg-sky-700 text-white ring-sky-700" },
  { cle: "prof", libelle: "Prof", Icone: GraduationCap, actif: "bg-violet-700 text-white ring-violet-700" },
  // ⭐ 16/12/2026 — Frédéric : un profil « AED » (assistant d'éducation) ;
  // 17/12 : « AED/AESH », la valeur enregistrée reste « aed ».
  { cle: "aed", libelle: "AED/AESH", Icone: ClipboardCheck, actif: "bg-amber-600 text-white ring-amber-600" },
  { cle: "chef", libelle: "Chef d'établissement", Icone: Building2, actif: "bg-slate-800 text-white ring-slate-800" },
];

const AVIS = [
  { quote: "C'est trop bien, on peut vraiment progresser sur ce site comparé à d'autres.", name: "Tamara", classe: "6e", note: 5 },
  { quote: "C'est un moyen facile d'apprendre.", name: "Laszlo", classe: "6e", note: 4 },
  {
    quote: "Rubrique très intéressante pour revoir les bases et acquérir des automatismes. Très rapide, mais très intuitif.",
    name: "Pierre",
    classe: "Utilisateur",
    note: 5,
  },
];

function Ligne({ children, couleur }: { children: ReactNode; couleur: string }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden="true" className={`font-black ${couleur}`}>✔</span>
      <span>{children}</span>
    </li>
  );
}

function choixDe(profil: string): Choix | null {
  return profil === "eleve" || profil === "parent" || profil === "prof" || profil === "aed" ? profil : null;
}

export default function ColonneDroite({
  inscription,
  profil,
  tu,
  onProfil,
  chiffres,
  apercuBilan,
}: {
  inscription: boolean;
  profil: string;
  /** Le ton de la page : « tu » pour un élève, « vous » sinon. */
  tu: boolean;
  onProfil: (p: Profil) => void;
  chiffres: ReactNode;
  apercuBilan: ReactNode;
}) {
  // « chef » n'existe pas dans typeUtilisateur (il devient « perso », au
  // « vous ») : le choix affiché vit donc ici, et suit le formulaire quand
  // celui-ci change de profil (étape « Je suis »).
  const [chef, setChef] = useState(false);
  const choisi: Choix | null = chef && profil === "perso" ? "chef" : choixDe(profil);
  // ⛔ 17/12/2026 — Frédéric : pas d'« Élève » par défaut. Tant que personne n'a
  // choisi, rien n'est coché et la carte invite à choisir.
  const vu: Choix | null = choisi;

  const choisir = (c: Choix) => {
    setChef(c === "chef");
    onProfil(c === "chef" ? "perso" : c);
  };

  if (!inscription) return <ColonneConnexion tu={tu} chiffres={chiffres} />;

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-50 text-slate-900 [color-scheme:light] md:w-1/2">
      <div className="relative mx-auto flex h-full max-w-xl flex-col justify-center px-4 py-8 md:px-8 md:py-10 lg:px-12">
        <p className="text-center text-2xl font-black text-teal-800 md:text-left md:text-3xl">
          {tu ? "Tu es…" : "Vous êtes…"}
        </p>
        <div role="group" aria-label="Je suis" className="mt-3 grid grid-cols-2 gap-2">
          {CHOIX.map(({ cle, libelle, Icone, actif }) => {
            const on = choisi === cle;
            return (
              <button
                key={cle}
                type="button"
                aria-pressed={on}
                onClick={() => choisir(cle)}
                className={`flex min-h-[3.25rem] items-center [&:last-child:nth-child(odd)]:col-span-2 justify-center gap-1.5 rounded-xl px-2 py-2 text-center text-sm font-black leading-tight shadow-sm ring-2 transition ${
                  on ? actif : "bg-white text-slate-700 ring-slate-200 hover:ring-slate-400"
                }`}
              >
                <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{libelle}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
          {vu === null && (
            <div className="flex items-center gap-3">
              <Image src="/ti-margo/animations/salut.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
              <div>
                <p className="text-2xl font-black leading-snug text-slate-900">
                  {tu ? "Choisis ton profil" : "Choisissez votre profil"}
                </p>
                <p className="font-bold text-slate-700">
                  {tu ? "Tu verras ce qu’EleveAI fait pour toi." : "Vous verrez ce qu’EleveAI fait pour vous."}
                </p>
              </div>
            </div>
          )}

          {vu === "eleve" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/bravo.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <p className="text-2xl font-black leading-snug text-slate-900">Progresse en maths, chaque jour.</p>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-emerald-600">Le coach te corrige tout de suite</Ligne>
                <Ligne couleur="text-emerald-600">La vidéo de Ti Margo si tu bloques</Ligne>
                <Ligne couleur="text-emerald-600">Avec ton compte, tu retrouves tes progrès partout</Ligne>
              </ul>
              <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-amber-700">Ce que disent les élèves</p>
              <div className="mt-2 space-y-2">
                {AVIS.slice(0, 2).map((a) => (
                  <figure key={a.name} className="rounded-xl bg-amber-50 p-3 ring-1 ring-amber-200">
                    <blockquote className="text-sm font-bold text-slate-800">
                      <span className="mr-1 text-amber-500" aria-label={`${a.note} étoiles sur 5`}>
                        {"★".repeat(a.note)}
                        <span className="text-amber-200">{"★".repeat(5 - a.note)}</span>
                      </span>
                      « {a.quote} »
                    </blockquote>
                    <figcaption className="mt-1 text-xs font-bold text-slate-500">
                      {a.name} · {a.classe}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </>
          )}

          {vu === "parent" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/encouragement.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-2xl font-black leading-snug text-slate-900">Des soirées plus simples</p>
                  <p className="font-bold text-slate-700">Vos enfants s&apos;entraînent seuls. Vous savez où ils en sont.</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-sky-700">Corrigés tout de suite, la vidéo s&apos;ils bloquent</Ligne>
                <Ligne couleur="text-sky-700">Ce qu&apos;ils ont compris, ce qu&apos;il faut revoir</Ligne>
                <Ligne couleur="text-sky-700">Un bilan chaque semaine par courriel</Ligne>
              </ul>
              {apercuBilan}
            </>
          )}

          {vu === "prof" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/salut.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-2xl font-black leading-snug text-slate-900">Moins de corrections</p>
                  <p className="font-bold text-slate-700">Plus de temps pour vos élèves. Chacun s&apos;entraîne à son niveau.</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-violet-700">Les exercices se corrigent tout seuls</Ligne>
                <Ligne couleur="text-violet-700">En salle info, chaque élève en direct</Ligne>
                <Ligne couleur="text-violet-700">Le bulletin prêt à copier dans Pronote</Ligne>
                <Ligne couleur="text-violet-700">La notion du jour à projeter en début de cours</Ligne>
              </ul>
              <p className="mt-3 rounded-xl bg-violet-50 p-3 text-sm font-bold text-violet-900 ring-1 ring-violet-200">
                Après l&apos;inscription, vous arrivez sur « Mes classes » : vous créez votre classe et imprimez les cartes de connexion de vos élèves.
              </p>
              <Link href="/seances" className="mt-3 inline-flex items-center gap-1 text-sm font-black text-violet-800 underline">
                Voir une séance en classe <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </>
          )}

          {vu === "aed" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/encouragement.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-2xl font-black leading-snug text-slate-900">Les élèves que vous accompagnez</p>
                  <p className="font-bold text-slate-700">En classe, en étude, au CDI : chacun s&apos;entraîne à son niveau.</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-amber-700">Vos classes, élève par élève, notion par notion</Ligne>
                <Ligne couleur="text-amber-700">Le coach corrige tout de suite, vous aidez qui bloque</Ligne>
                <Ligne couleur="text-amber-700">La vidéo de Ti Margo quand une notion ne passe pas</Ligne>
              </ul>
              <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm font-bold text-amber-900 ring-1 ring-amber-200">
                Après l&apos;inscription, vous arrivez sur « Mes classes » : vous créez la classe et imprimez les cartes de connexion des élèves.
              </p>
            </>
          )}

          {vu === "chef" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/saut-de-joie.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-2xl font-black leading-snug text-slate-900">Tout l&apos;établissement, en un rendez-vous</p>
                  <p className="font-bold text-slate-700">Du CP à la Terminale, pour chaque classe.</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-slate-800">Un code par élève, sans adresse email</Ligne>
                <Ligne couleur="text-slate-800">Chaque prof suit ses classes, notion par notion</Ligne>
                <Ligne couleur="text-slate-800">Hébergé en France, données chiffrées</Ligne>
              </ul>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-5 py-2.5 font-black text-white shadow-sm hover:bg-slate-900"
              >
                Écrire à Frédéric <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </>
          )}
        </div>

        {/* LA PREUVE, LA MÊME QUE SUR L'ACCUEIL */}
        {/* La bande est pensée pour toute la largeur (4 chiffres dès 640 px) :
            dans une demi-page, 2 par ligne jusqu'aux grands écrans. */}
        <div className="mt-5 [&_dl]:!grid-cols-2 xl:[&_dl]:!grid-cols-4">{chiffres}</div>

        <LigneFrederic />
      </div>
    </div>
  );
}

/** Le mot de Frédéric, en bas des deux colonnes. */
function LigneFrederic() {
  return (
    <div className="mt-5 flex items-center gap-3 rounded-2xl bg-white/70 p-3">
      <Image
        src="/images/avatar-frederic-visage.webp"
        alt="Frédéric"
        width={96}
        height={96}
        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-teal-200"
      />
      <p className="text-sm font-bold text-slate-700">
        Fait par Frédéric, professeur de maths, testé chaque semaine avec ses élèves.
      </p>
    </div>
  );
}

/** La colonne de la CONNEXION (02/12/2026) : accueillir, puis aider. */
function ColonneConnexion({ tu, chiffres }: { tu: boolean; chiffres: ReactNode }) {
  const T = (formeTu: string, formeVous: string) => (tu ? formeTu : formeVous);
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-50 text-slate-900 [color-scheme:light] md:w-1/2">
      <div className="relative mx-auto flex h-full max-w-xl flex-col justify-center px-4 py-8 md:px-8 md:py-10 lg:px-12">
        <div className="flex items-center gap-3">
          <Image src="/ti-margo/animations/salut.png" alt="Ti Margo qui fait coucou" width={320} height={320} sizes="80px" className="h-20 w-20 shrink-0" />
          <div>
            <p className="text-3xl font-black leading-tight text-teal-800">{T("Content de te revoir !", "Content de vous revoir !")}</p>
            <p className="mt-1 font-bold text-slate-700">{T("Ton travail t’attend, là où tu l’as laissé.", "Tout est là où vous l’avez laissé.")}</p>
          </div>
        </div>

        {/* CE QUI ATTEND, une ligne par personne : chacun s'y retrouve sans choisir. */}
        <ul className="mt-5 space-y-2">
          {[
            { Icone: Sparkles, couleur: "bg-emerald-600", qui: "Élève", texte: "ta séance reprend, et la notion du jour t’attend" },
            { Icone: Users, couleur: "bg-sky-700", qui: "Parent", texte: "ce que vos enfants ont travaillé cette semaine" },
            { Icone: GraduationCap, couleur: "bg-violet-700", qui: "Prof, AED/AESH", texte: "vos classes, et la notion du jour à projeter" },
          ].map(({ Icone, couleur, qui, texte }) => (
            <li key={qui} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
              <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white ${couleur}`}>
                <Icone className="h-5 w-5" />
              </span>
              <p className="text-base font-bold text-slate-700">
                <span className="font-black text-slate-900">{qui} :</span> {texte}
              </p>
            </li>
          ))}
        </ul>

        {/* L'AIDE À LA CONNEXION : les trois cas où l'on reste bloqué. */}
        <div className="mt-5 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
          <p className="text-lg font-black text-slate-900">{T("Pour te connecter", "Pour vous connecter")}</p>
          <ul className="mt-3 space-y-3 text-base text-slate-700">
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>
                <span className="font-black text-slate-900">{T("Avec ton email", "Avec votre email")}</span> :{" "}
                {T("ton adresse, puis ton code à 6 chiffres.", "votre adresse, puis votre code à 6 chiffres.")}
              </span>
            </li>
            <li className="flex gap-3">
              <IdCard className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
              <span>
                <span className="font-black text-slate-900">Avec la carte du prof</span> :{" "}
                {T(
                  "scanne le QR code de ta carte, ou tape tes codes dans « J’ai la carte de mon prof ».",
                  "l’élève scanne le QR code de sa carte, ou tape ses codes dans « J’ai la carte de mon prof »."
                )}
              </span>
            </li>
            <li className="flex gap-3">
              <KeyRound className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
              <span>
                <span className="font-black text-slate-900">Code oublié</span> :{" "}
                {T("élève d’une classe, demande à ton prof ; sinon, écris-nous depuis la page ", "écrivez-nous depuis la page ")}
                <Link href="/contact" className="font-bold text-emerald-700 underline">
                  Contact
                </Link>
                .
              </span>
            </li>
          </ul>
        </div>

        <p className="mt-5 text-xs font-black uppercase tracking-[0.2em] text-teal-800">En ce moment sur EleveAI</p>
        <div className="mt-2 [&_dl]:!grid-cols-2 xl:[&_dl]:!grid-cols-4">{chiffres}</div>

        <LigneFrederic />
      </div>
    </div>
  );
}
