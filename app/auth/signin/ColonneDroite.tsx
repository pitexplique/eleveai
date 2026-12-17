"use client";

// LA COLONNE DROITE DE /auth/signin (01/12/2026).
//
// Frédéric : « améliore la page d'inscription connexion, partie droite. Tu es
// un CEO ou un élève, un prof ou un parent. Améliore l'expérience utilisateur »,
// puis « tu peux te servir de la page d'accueil ». Donc la recette de l'accueil
// « comme un CEO » (22/11, app/accueil/AccueilCeo.tsx) : le bénéfice d'abord,
// la preuve ensuite, peu de texte.
//
// 1. ⭐ 17/12/2026, Frédéric : « d'abord le profil puis l'email ». Les boutons
//    « Vous êtes… » sont passés en tête du formulaire (ChoixProfil.tsx) ; ici,
//    on montre ce que le site apporte au profil choisi.
// 2. Pour chacun : un titre (le bénéfice), trois lignes, un dessin de Ti Margo,
//    et SA preuve (exemple de bilan, séance en classe).
// 3. La preuve commune : les avis des élèves, puis le nombre de notions
//    (BandeChiffres, calculée par page.tsx), puis la ligne sur Frédéric.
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
import type { ReactNode } from "react";
import { ArrowRight, GraduationCap, IdCard, KeyRound, Mail, Sparkles, Users } from "lucide-react";
import type { ChoixInscription } from "./ChoixProfil";

// ⛔ Uniquement des paroles VRAIES d'élèves (mêmes règles que lib/temoignages.ts).
const AVIS = [
  { quote: "C'est trop bien, on peut vraiment progresser sur ce site comparé à d'autres.", name: "Tamara", classe: "6e", note: 5 },
  { quote: "C'est un moyen facile d'apprendre.", name: "Laszlo", classe: "6e", note: 4 },
];

function Ligne({ children, couleur }: { children: ReactNode; couleur: string }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden="true" className={`font-black ${couleur}`}>✔</span>
      <span>{children}</span>
    </li>
  );
}

/** Les avis des élèves : LA preuve, la même pour tous les profils (17/12/2026,
 *  Frédéric : « surtout l'avis des élèves »). */
function AvisEleves() {
  return (
    <section aria-label="Avis des élèves" className="mb-5 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
      <p className="text-xl font-black text-slate-900">Ce que disent les élèves</p>
      <div className="mt-3 space-y-3">
        {AVIS.map((a) => (
          <figure key={a.name} className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <p role="img" aria-label={`${a.note} étoiles sur 5`} className="text-xl leading-none text-amber-500">
              {"★".repeat(a.note)}
              <span className="text-amber-200">{"★".repeat(5 - a.note)}</span>
            </p>
            <blockquote className="mt-2 text-base font-bold text-slate-800">« {a.quote} »</blockquote>
            <figcaption className="mt-1 text-sm font-bold text-slate-600">
              {a.name}, élève de {a.classe}
            </figcaption>
          </figure>
        ))}
        {/* Des faits rapportés par Frédéric (17/12/2026), pas des citations : ni guillemets ni étoiles. */}
        <p className="rounded-xl bg-emerald-50 p-4 text-base font-bold text-slate-800 ring-1 ring-emerald-200">
          <span aria-hidden="true">🔥 </span>
          Thiago, élève de 6e, fait jusqu&apos;à <span className="font-black text-emerald-700">100 questions par soir</span>.
        </p>
        <p className="rounded-xl bg-emerald-50 p-4 text-base font-bold text-slate-800 ring-1 ring-emerald-200">
          <span aria-hidden="true">🧩 </span>
          Emma a montré EleveAI à sa petite sœur, qui <span className="font-black text-emerald-700">adore les énigmes des dessins animés</span>.
        </p>
      </div>
    </section>
  );
}

export default function ColonneDroite({
  inscription,
  choisi: vu,
  tu,
  chiffres,
  apercuBilan,
}: {
  inscription: boolean;
  /** Le profil choisi à gauche ; null = pas encore choisi. */
  choisi: ChoixInscription | null;
  /** Le ton de la page : « tu » pour un élève, « vous » sinon. */
  tu: boolean;
  chiffres: ReactNode;
  apercuBilan: ReactNode;
}) {
  if (!inscription) return <ColonneConnexion tu={tu} chiffres={chiffres} />;

  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-sky-100 via-emerald-50 to-emerald-50 text-slate-900 [color-scheme:light] md:w-1/2">
      <div className="relative mx-auto flex h-full max-w-xl flex-col px-4 py-8 md:px-8 md:py-10 lg:px-12">
        {/* ⛔ 17/12/2026, Frédéric : pas de « Choisissez votre profil » ici, on le
            choisit déjà à gauche ; « mets des messages à droite ». Sans profil
            choisi, les messages valent pour tout le monde. */}
        <div className="mb-5 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
          {vu === null && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/salut.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <p className="text-2xl font-black leading-snug text-slate-900">Les maths, un peu chaque jour.</p>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-emerald-600">Le coach corrige tout de suite</Ligne>
                <Ligne couleur="text-emerald-600">{tu ? "La vidéo de Ti Margo si tu bloques" : "La vidéo de Ti Margo quand on bloque"}</Ligne>
                <Ligne couleur="text-emerald-600">{tu ? "Tu vois ce que tu as compris et ce qu’il faut revoir" : "On voit ce qui est compris et ce qu’il faut revoir"}</Ligne>
              </ul>
            </>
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
            </>
          )}

          {vu === "perso" && (
            <>
              <div className="flex items-center gap-3">
                <Image src="/ti-margo/animations/encouragement.png" alt="" width={320} height={320} sizes="64px" className="h-16 w-16 shrink-0" />
                <div>
                  <p className="text-2xl font-black leading-snug text-slate-900">Les maths, à votre rythme</p>
                  <p className="font-bold text-slate-700">Pour vous y remettre, ou pour aider quelqu&apos;un.</p>
                </div>
              </div>
              <ul className="mt-3 space-y-1.5 text-base font-bold text-slate-700">
                <Ligne couleur="text-teal-700">Vous commencez à la classe de votre choix</Ligne>
                <Ligne couleur="text-teal-700">Le coach corrige tout de suite</Ligne>
                <Ligne couleur="text-teal-700">La vidéo de Ti Margo si vous bloquez</Ligne>
              </ul>
            </>
          )}
        </div>

        <AvisEleves />

        {/* Les notions en chiffres (BandeChiffres demiPage). */}
        {chiffres}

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
        <div className="mt-2">{chiffres}</div>

        <LigneFrederic />
      </div>
    </div>
  );
}
