// app/accueil/metadata.ts — les métadonnées de la page d'entrée.
//
// ⚠️ CE FICHIER A ÉTÉ DU CODE MORT pendant des mois : il existait, il annonçait
// « EleveAI - Comprendre, s'entraîner, progresser », et personne ne l'importait.
// La page portait ses propres métadonnées en dur, à côté. Deux vérités pour un
// seul écran, dont une fausse — et c'est toujours la fausse qu'on lit quand on
// cherche à comprendre. Refait et branché le 06/08/2026 : `page.tsx` réexporte
// ce qui suit, il n'y a plus qu'un endroit à corriger.

import type { Metadata } from "next";

const HERO = "/images/accueil-eleveai-reunion.webp";

// Le titre tel qu'il doit apparaître dans Google, au caractère près.
// ⭐ 08/11/2026 : « exercices et cahiers gratuits » vendait des fiches (contraire
// au virage du 31/10) ; le titre suit le nouveau <h1> : le suivi, Ti Margo.
// ⭐ 22/12/2026 : PS et MS sont en ligne (16/12) → « de la PS » à l'écran, « de la maternelle » dans le titre (le mot que tapent les parents).
const TITRE = "EleveAI — le coach qui suit chaque compétence en maths, de la maternelle au Bac";

// ⭐ LA PROMESSE, ÉCRITE UNE FOIS (19/08). Elle était recopiée à la main sur
// trois surfaces — meta, OpenGraph, Twitter — et la troisième avait déjà
// divergé : Twitter annonçait « EleveAI cherche parmi des ressources relues
// par un enseignant », soit une quatrième formulation d'un engagement que la
// note d'en dessous demande justement de n'écrire qu'une fois. Une constante
// rend la divergence impossible plutôt qu'improbable.
//
// ⚠️ ELLE SUIT LE <h1>, MOT POUR MOT OU PRESQUE, et ce n'est pas du zèle :
// c'est la leçon du 08/08 écrite plus bas — une description qui ne colle pas
// au texte visible se fait remplacer par les libellés des pastilles.
// Les deux-points sont tombés avec ceux du titre le 19/08 : ce sont deux
// phrases, l'une dit ce qu'on demande, l'autre ce qu'on rend. La seconde a
// raccourci le même jour (« il y a trop à lire ») et « ressources » est passé
// dans la troisième, qui porte l'accord de « conçues ».
// 143 signes ; Google coupe autour de 155.
//
// ⛔⛔ RÉÉCRITE LE 23/09/2026, ET C'ÉTAIT UN DÉFAUT INTRODUIT LE MATIN MÊME.
// Elle annonçait « Qui es-tu ? Que cherches-tu aujourd'hui ? Des ressources
// conçues, sélectionnées et vérifiées » — c'est-à-dire le <h1> et le
// sous-titre de l'accueil d'AVANT. La refonte « façon IXL » a retiré la matrice
// d'entrée et changé le h1 : la description décrivait donc une page qui
// n'existe plus, exactement le défaut que la note du 08/08 ci-dessous
// documente. Refaire une page sans relire sa description, c'est le recréer.
//
// La nouvelle suit le texte VISIBLE, mot pour mot : « exercices corrigés » et
// « coach » (le h1 et la ligne d'actions), les matières (la ligne du haut),
// « Choisis ta classe, puis la notion » (la phrase du bandeau), « du CP à la
// Terminale » (la même phrase). La forme validée le 08/08 est conservée : la
// marque dans les trois premiers mots, puis un verbe, puis du concret.
// ⚠️ 152 signes, mesurés sur le fichier écrit — pas sur un brouillon.
// ⚠️ L'ÉCONOMIE N'Y EST PAS, et c'est une place, pas un oubli : la liste des
// six matières porte la phrase à 158 signes, donc au-delà de la coupe. Les cinq
// nommées sont celles qui portent les requêtes.
// ⭐ 23/10/2026 : nouvel accueil, nouveau <h1> (« Toutes les maths de ton
// programme, expliquées en vidéo et vérifiées par un professeur ») → la
// promesse le suit, selon la règle ci-dessus.
// ⭐ 25/10/2026 : nouveau <h1> (vidéos, coach, automatismes, fiches d'exercices)
// → la promesse le suit.
// ⭐ 31/10/2026 : nouvel accueil « le coach de maths qui suit chaque élève » → la
// promesse le suit, et « vérifiées par un professeur » tombe (l'accueil ne le
// promet plus).
// ⭐ 03/11/2026 : le projet en quatre phrases (coach, vidéos, 8 pays puis 40,
// gratuit pour l'élève) → la promesse le suit.
// ⭐ 08/11/2026 : nouveau <h1> (« EleveAI suit chaque compétence de votre enfant
// en maths ») et les dessins animés de Ti Margo → la promesse le suit.
const PROMESSE =
  "EleveAI suit chaque compétence de votre enfant en maths, avec les dessins animés de Ti Margo, de la PS à la terminale. Gratuit pour chaque élève.";

export const metadata: Metadata = {
  // ⭐ `absolute` ET NON une simple chaîne. Le layout applique le gabarit
  // « %s — EleveAI » à tout titre de page ; ce titre-ci commençant déjà par
  // EleveAI, Google recevait « EleveAI — … du CP au Bac — EleveAI », soit
  // 70 caractères dont neuf de répétition pure. Or Google coupe autour de 60 :
  // la marque était écrite deux fois et la fin du titre passait à la trappe.
  // `absolute` dit au gabarit de ne pas s'appliquer ici.
  title: { absolute: TITRE },

  // ⭐ RÉÉCRITE LE 08/08, ET VOICI CE QUI L'A DÉCLENCHÉ.
  //
  // Google a re-crawlé l'entrée refondue en deux jours — c'est rapide, et c'est
  // vérifiable : le résultat de recherche affiche « Qui es-tu ? Élève Parent
  // Enseignant Chef d'établissement. Ta matière. Mathématiques Français… ».
  // Autrement dit, IL A JETÉ CETTE DESCRIPTION ET PRIS LE TEXTE DES BOUTONS.
  //
  // Pourquoi : elle ne disait plus la même chose que la page. Elle annonçait
  // « des ressources vérifiées » quand le titre de la page dit « conçues,
  // sélectionnées et vérifiées ». Quand la description ne colle pas au contenu
  // visible, Google la remplace par ce qu'il trouve à l'écran — et sur une page
  // de 68 mots, ce qu'il trouve, ce sont des libellés de pastilles.
  //
  // ⚠️ RIEN NE GARANTIT QU'IL LA REPRENNE. L'aligner sur la promesse est le
  // seul levier qu'on tient ; le choix final lui appartient. Ce qui est sûr,
  // c'est qu'une description qui contredit la page ne sera jamais retenue.
  //
  // La forme suit ChatGPT, Claude et IXL, comparés le 08/08 : « Use ChatGPT
  // to… », « Claude is… », « IXL is… ». Les trois mettent LA MARQUE DANS LES
  // TROIS PREMIERS MOTS, puis un verbe, puis du concret. Ici : « EleveAI
  // propose… ». La phrase d'action — « dire qui on est et ce qu'on cherche » —
  // vient en deuxième, parce qu'elle ne veut rien dire tant qu'on n'a pas dit
  // de qui elle vient.
  //
  // ⚠️ « gratuit » est parti le 19/08 pour tenir sous la coupe : le TITRE dit
  // déjà « gratuits », et il est lu en premier. Un mot qui paie deux fois dans
  // le même résultat de recherche ne paie qu'une.
  description: PROMESSE,

  // ⭐ La SEULE canonique du site posée à la main, et elle est légitime :
  // la racine `/` répond 308 vers `/accueil`, donc deux adresses mènent
  // réellement ici et il faut désigner la bonne. Partout ailleurs, ne rien
  // déclarer — une page se désigne elle-même. Voir la note dans app/layout.tsx.
  alternates: { canonical: "/accueil" },

  keywords: [
    "EleveAI",
    "coach scolaire IA",
    "exercices corrigés gratuits",
    "cahier de vacances à imprimer",
    "soutien scolaire gratuit",
    "maths",
    "français",
    "anglais",
    "espagnol",
    "de la maternelle au Bac",
    "la réunion",
  ],

  openGraph: {
    title: TITRE,
    // Même promesse, au mot près — désormais garanti par la constante et non
    // par la vigilance. Trois formulations du même engagement sur trois
    // surfaces, c'est l'engagement qu'on cesse de croire — et celle-ci est lue
    // quand quelqu'un PARTAGE le lien, donc quand il en répond.
    description: PROMESSE,
    url: "/accueil",
    type: "website",
    siteName: "EleveAI",
    locale: "fr_FR",
    images: [
      {
        url: HERO,
        width: 1680,
        height: 945,
        alt: "EleveAI — l'entrée du site : une matière, une classe, et les notions du programme",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITRE,
    description: PROMESSE,
    images: [HERO],
  },
};
