# EleveAI : 15 améliorations proposées (tour du site du 05/12/2026)

Visite faite sur le site EN LIGNE (eleveai.fr), sans compte, sur ordinateur (800 px de large) et en largeur téléphone (375 px) : accueil, hub des fiches d'exercices, fiche « Fractions CE2 », liste du coach 6e, une série du coach (« Nombres entiers » 6e), /tarifs, page d'inscription, /dashboard-eleve et /prof/classes (tous deux fermés sans compte : je n'ai rien saisi).

Ce que je n'ai PAS pu voir : l'intérieur des tableaux de bord élève et prof (il faut un compte), le parcours de paiement, le compteur des 10 questions arrivé à 10.

Rien n'est codé. Les efforts sont des estimations. Classement par impact sur : les élèves (É), les profs (P), les inscriptions payantes (€).

---

## 1. Une démonstration du tableau de bord, visible sans compte (€ P É)

**Constat.** `/dashboard-eleve` sans compte = une carte blanche sur fond noir : « Dashboard élève — Tu dois être connecté pour voir ton tableau de bord. — Se connecter ». `/prof/classes` = trois lignes de texte et deux boutons. Or c'est le suivi que l'on vend, et le Cockpit est ce que les élèves ont adoré (75 à 80 % le préfèrent). Le visiteur ne voit jamais ce qu'il achète ; l'accueil ne montre qu'un exemple en texte (« La semaine de Léa, CE2 »).

**Proposition.** Sur ces deux pages, sans compte : le VRAI tableau de bord rempli avec un élève d'exemple (« Léa, CE2 ») et une classe d'exemple, avec un bandeau « Exemple » et un seul bouton « Créer mon compte ». Fond clair (lumineux), titre « Mon tableau de bord » (plus « Dashboard »).

**Effort.** 1 jour (les cartes existent, il faut des données d'exemple figées).

**Fichiers.** `app/dashboard-eleve/DashboardEleveClient.tsx` (l. 439-450), `app/dashboard-eleve/Carte*.tsx`, `app/prof/classes/MesClassesClient.tsx`, `app/prof/classes/direct`, `bilan`.

## 2. /tarifs : « Prévenez-moi à l'ouverture » sur les cartes Élève et Famille (€)

**Constat.** Sur /tarifs, les cartes Élève (4,95 €) et Famille (7,95 €) finissent par le texte « Ouverture mi-décembre 2026 », sans aucun bouton. Seules les cartes « Sans compte » et « Prof » ont une action. Avec ~1 300 visiteurs par jour, chaque parent intéressé repart sans laisser de trace.

**Proposition.** Un champ courriel « Prévenez-moi à l'ouverture » sous chaque carte (un seul courriel envoyé le jour de l'ouverture, rien d'autre). Le jour J, le bouton devient « Essayer 7 jours ».

**Effort.** ½ jour (une table Supabase + une route + le champ).

**Fichiers.** `app/tarifs/TarifsClient.tsx`, `lib/tarifs.ts`, une nouvelle route `app/api/…`, un fichier SQL dans `supabase/`.

## 3. Depuis une fiche d'exercices : aller droit à la BONNE série du coach, et à la vidéo (É €)

**Constat.** Les fiches sont la porte d'entrée (Bing, Google). Sur « Fractions CE2 », les trois liens « Encore des exercices comme ceux-là, avec le Coach » mènent à `/coach-ia/maths?classe=ce2` (la LISTE de toute la classe), et le lien du bas à `/coach-ia/maths?from=fiche` (sans la classe). L'élève doit retrouver « Fractions » lui-même ; or un élève sur deux quitte la liste. Et la fiche n'a AUCUN lien vers la vidéo de la notion, alors qu'elle existe.

**Proposition.** Chaque lien ouvre la série de la notion, déjà lancée (`/coach/serie?…&notion=…&microId=…`). En haut de la fiche, à côté de « Mode classe » et « Imprimer » : un bouton « Vidéo » (la paysage de la notion, sur R2) et un bouton « Carte mentale » quand elle existe.

**Effort.** ½ à 1 jour.

**Fichiers.** `components/fiches-exercices/FicheExercicesClient.tsx` (l. 367 et bas de page), `lib/fiches/registre.ts` (à LIRE, fichier partagé), `lib/videos/videos-r2.json` (à lire seulement).

## 4. Le score du coach : pas de « 0/20 » après une seule erreur (É)

**Constat.** Série « Nombres entiers » 6e : je réponds faux à la 1re question, le panneau affiche aussitôt « Score 0/20 ». Pour un élève fragile, c'est la première chose lue. Le 23/11, le même défaut avait été vu au tableau de bord (une séance de 1 question = 0/20 ou 20/20).

**Proposition.** Avant 5 questions, afficher « 0 juste sur 1 » (sans note). La note sur 20 n'apparaît qu'à partir de 5 questions.

**Effort.** 2 h.

**Fichiers.** `app/coach/serie/TutorSimpleView.tsx`, `app/coach/serie/TutorV4Client.tsx`.

## 5. Le coach sur petit écran : la question en haut, l'explication visible (É)

**Constat.** À 800 × 600 (la taille d'un portable de salle info), la question commence à 350 px du haut : bandeau « Installer l'app », en-tête, fil d'Ariane, sélecteur de notion, barre « MODE MISSION ». Après une erreur, la bonne réponse est visible mais l'EXPLICATION est sous l'écran, et le bouton flottant « Calculatrice » passe dessus. Le bandeau « Installer l'app » s'affiche même sur ordinateur et sur chaque page.

**Proposition.** Dans le coach : pas de bandeau « Installer l'app » ; sélecteur de notion et barre « MODE MISSION » repliés en une seule ligne dès que la série a commencé ; le bouton « Calculatrice » sort du texte (il rejoint la barre du bas). Ailleurs : bandeau « Installer » seulement sur téléphone, et pas avant la 2e visite.

**Effort.** ½ jour.

**Fichiers.** `app/coach/serie/TutorV4Client.tsx`, `app/coach/serie/TutorSimpleView.tsx`, `components/InstallPwaModal.tsx`.

## 6. Fiches CP → CM2 : un clavier d'enfant, et des QCM qui se cliquent (É)

**Constat.** Fiche « Fractions CE2 » : le clavier sous chaque exercice propose « a⁄b ( ) x × ÷ π ≤ ≥ ≈ ° ; ». Un élève de CE2 n'a besoin ni de π, ni de ≤, ni de x. Et pour un QCM (« A) un sixième B) un demi C) un quart »), il doit TAPER la lettre dans une case. Au coach, la règle est déjà « on clique, on ne tape pas » (pavé enfant du 14/11). Sur téléphone, les choix A) B) C) sont écrits à la suite dans la phrase.

**Proposition.** CP → CM2 : seulement les touches utiles (chiffres, a⁄b, < > =, virgule) ; quand la réponse attendue est une lettre, trois gros boutons A B C à la place de la case. Sur téléphone, un choix par ligne.

**Effort.** 1 jour (le code prévoit déjà `touchesPourClasse(classe)` : à régler, puis les boutons).

**Fichiers.** `components/fiches-exercices/ReponseExercice.tsx`, `components/fiches-exercices/FicheExercicesClient.tsx`.

## 7. Fiche sur téléphone : le bouton « Calculatrice » cache les dessins (É)

**Constat.** À 375 px, le bouton flottant de la calculatrice est au MILIEU de l'écran, en bas : il recouvre le dessin de l'exercice 1 (la tablette C) pendant le défilement. Une fiche fait 19 650 px de haut sur téléphone.

**Proposition.** Bouton rond plus petit, collé au bord droit ; caché du CP au CE2 (pas de calculatrice à cet âge). En haut de la fiche sur téléphone : trois pastilles « ★ 1 à 8 », « ★★ 9 à 16 », « ★★★ 17 à 20 » pour sauter au niveau.

**Effort.** 2 à 3 h.

**Fichiers.** `components/fiches-exercices/FicheExercicesClient.tsx`, le composant de la calculatrice flottante.

## 8. Fin de fiche : « Garde ton score » (€ É)

**Constat.** Sur une fiche, sans compte, je valide un exercice (« 1 sur 2 : relis le rappel de cours et retente »), mais rien ne dit où j'en suis sur les 20, et rien ne propose de garder ce travail. Le composant `EnregistrerSeanceExercices` existe, mais il ne se montre pas au visiteur.

**Proposition.** Une petite barre collée en bas : « 6 exercices faits sur 20 · 5 justes ». À la fin (ou dès 5 exercices), pour le visiteur : « Garde ton score et retrouve-le demain : crée ton compte (un courriel et un code à 6 chiffres). » Jamais pendant un cours ouvert par un code de classe (règle de déontologie).

**Effort.** ½ jour.

**Fichiers.** `components/fiches-exercices/FicheExercicesClient.tsx`, `EnregistrerSeanceExercices` (même dossier).

## 9. Le hub des fiches d'exercices : commencer par la classe du visiteur (É)

**Constat.** `/fiches-exercices` s'ouvre sur « STMG — 86 fiches » et déroule tout le lycée avant le collège et le primaire. Les pages les plus vues sont pourtant en CE2, 2de, 1re spé, 3e. La page charge les 400 fiches d'un coup.

**Proposition.** En haut, les pastilles de classe dans l'ordre CP → Tle (comme l'accueil) ; une seule classe affichée à la fois ; la dernière classe choisie est retenue par le navigateur.

**Effort.** ½ jour.

**Fichiers.** `app/fiches-exercices/page.tsx`.

## 10. Titres des pages : « gratuit » à retirer, et un vrai titre pour chaque série (€, référencement)

**Constat.** L'onglet du coach dit « Coach de maths gratuit — du CP à la Terminale », celui d'une série dit « EleveAI — exercices, coach et cahiers gratuits, du CP au Bac » (le titre par défaut du site, pour TOUTES les séries). Or le site est passé à « 10 questions offertes chaque jour », et « gratuit » est un mot interdit chez nous. Un parent qui lit « gratuit » puis rencontre le compteur se sent trompé. `/coach/serie` est la 2e page la plus vue (239 visiteurs en 7 jours).

**Proposition.** Série : « Nombres entiers 6e : exercices corrigés — Le Coach EleveAI » (notion + classe). Coach : « Le Coach de maths, du CP à la Terminale ». Titre par défaut : sans « gratuits ».

**Effort.** 2 h.

**Fichiers.** `app/layout.tsx`, `app/coach-ia/[matiere]/layout.tsx`, `app/coach/serie/page.tsx` (generateMetadata), `app/accueil/metadata.ts`, `app/coach-ia/english-maths/layout.tsx`.

## 11. La porte des profs : une seule phrase, la même partout (P €)

**Constat.** `/prof/classes` dit « Tes 2 classes sont offertes » (tutoiement) ; /tarifs dit « Prof 10 € par mois, toutes vos classes » (vouvoiement) sans parler des 2 classes offertes ; l'accueil dit « Créer ma classe ». `/prof/classes` parle d'« un code et un mot de passe simple », la page d'inscription d'« un code à 6 chiffres ». La page d'inscription propose encore le rôle « Chef d'établissement », alors que la vente aux établissements est écartée. Beaucoup de profs s'inscrivent ces jours-ci : c'est le moment d'être clair.

**Proposition.** Partout : « Vos 2 premières classes sont offertes. Au-delà : 10 € par mois. » Vouvoiement pour les adultes, tutoiement pour les élèves. Sur `/prof/classes` sans compte : trois captures (créer la classe, la séance en direct, le bulletin pour Pronote), voir la proposition 1. Rôle « Chef d'établissement » retiré de l'inscription.

**Effort.** ½ jour.

**Fichiers.** `app/prof/classes/MesClassesClient.tsx`, `app/tarifs/TarifsClient.tsx`, `lib/tarifs.ts`, la page `app/auth/signin`.

## 12. L'accueil : les prix sur les cartes Famille et Prof, et une page plus courte au téléphone (€)

**Constat.** Sur l'accueil, la carte « La famille » finit par « S'inscrire » sans aucun prix ; il faut trouver /tarifs. Sur téléphone, l'accueil fait 10 680 px de haut : les 14 cartes de classe (avec leurs comptes de vidéos) poussent le témoignage et la signature tout en bas.

**Proposition.** Sous « S'inscrire » : « Dès 4,95 € par mois · 7 jours d'essai · voir les tarifs ». Sous « Créer ma classe » : « 2 classes offertes ». Sur téléphone : les classes repliées par cycle (Primaire, Collège, Lycée), le témoignage remonté juste après les cartes Famille et Prof.

**Effort.** ½ jour.

**Fichiers.** `app/accueil/AccueilCeo.tsx` (page active depuis le 29/11), `lib/tarifs.ts`.

## 13. La liste du coach : cacher ce qui ne sert pas à l'élève (É)

**Constat.** Sur `/coach-ia/maths?classe=6e`, le visiteur voit un bouton « Masquer » à côté de CHAQUE notion, des cases à cocher « pour le contrôle » devant chaque micro, et un menu « Programme : France, Suisse romande, Belgique, Québec, Maroc, Sénégal, Côte d'Ivoire » alors que les pays sont gelés. Trois réglages de prof ou d'avenir, montrés à un enfant.

**Proposition.** « Masquer » et les cases à cocher : seulement pour un prof connecté. Menu « Programme » : replié derrière le drapeau de l'en-tête (il y est déjà). L'élève ne garde que : recherche, notions, GO, Vidéo.

**Effort.** 2 à 3 h.

**Fichiers.** `app/coach-ia/[matiere]/page.tsx` et ses composants de liste (`components/coach/…`).

## 14. Le pied de page : 100 liens, dont des chantiers en pause (É, image du site)

**Constat.** Sous chaque fiche : environ 100 liens. On y lit « Coach English IA », « Coach Français IA » (le mot « IA » a été retiré du coach ; le français est en pause), « Maths Réel · 974 », « Entreprises : participez à l'aventure », « Français de l'étranger », 9 liens « Français CP → 3e ». Sous une fiche CE2, on propose aussi « Loi de Pareto », « Loi normale », « Exponentielle ».

**Proposition.** Un pied de page court : 4 colonnes de 5 liens (Apprendre, Familles, Profs, Le site). « Le Coach » sans « IA ». Les liens en pause retirés du pied (les pages restent en ligne). Le bloc « Rituels du jour » et « Machines » : seulement sur l'accueil.

**Effort.** ½ jour.

**Fichiers.** le composant du pied de page (`components/Footer…`), `components/fiches-exercices/FicheExercicesClient.tsx`.

## 15. Mesurer avant de trancher : 6 événements (pour nous)

**Constat.** On ne sait pas combien de visiteurs d'une fiche valident un exercice, cliquent vers le coach, ou atteignent les 10 questions, ni ce que fait un visiteur arrivé à 10 (il s'inscrit ? il part ?). Le rebond de 83 % est celui du site entier.

**Proposition.** Six événements Vercel : `fiche_exercice_valide`, `fiche_vers_coach`, `fiche_vers_video`, `coach_premiere_reponse`, `compteur_10_atteint`, `inscription_commencee` (avec la page d'origine). Protocole : 14 jours avant, 14 jours après chaque changement des propositions 1 à 8.

**Effort.** 2 à 3 h.

**Fichiers.** `components/fiches-exercices/ReponseExercice.tsx`, `FicheExercicesClient.tsx`, `app/coach/serie/TutorV4Client.tsx`, le composant du compteur des 10 questions, `app/auth/signin`.

---

# Réflexion sur les prix : la base, puis le Premium (demande du 05/12)

## La base : je ne toucherais à rien

| Formule | Par mois | Par an | Contenu |
|---|---|---|---|
| Sans compte | offert | | 10 questions par jour |
| Élève (1 enfant) | 4,95 € | 49 € | tout le site, tableau de bord, bilan du dimanche |
| Famille (3 enfants) | 7,95 € | 79 € | pareil, un tableau de bord par enfant ; + 4 € par enfant en plus |
| Prof | 10 € | 100 € (à valider) | toutes ses classes ; 2 classes offertes |

Pourquoi garder ces prix :
- Sans IA, un élève de plus coûte environ 0 €. Stripe prend à peu près 0,32 € sur 4,95 € : il reste environ 4,60 €.
- Le marché : IXL 9,95 à 19,95 $ par mois, Yangcong environ 65 € par an et par matière. À 49 € par an pour toutes les classes, on est en dessous, sans brader.
- Objectif 40 000 € nets par an ≈ 58 000 € de chiffre d'affaires ≈ 750 familles à 79 € ou 1 200 élèves à 49 €. Avec 1 300 visiteurs par jour, c'est atteignable si 1 visiteur sur 500 s'abonne : le frein n'est pas le prix, c'est que le visiteur ne voit pas ce qu'il achète (propositions 1, 2, 8, 12).
- Trois réglages à trancher, sans changer les prix : (a) l'essai de 7 jours est annoncé mais `SUIVI.essaiJours` vaut 0 dans `lib/tarifs.ts` : à mettre à 7, sur le mensuel ET l'annuel ; (b) mettre l'ANNUEL en avant (« 49 € par an, soit 4,08 € par mois ») : moins de frais Stripe, moins de départs en été ; (c) Prof : afficher « 2 classes offertes » sur /tarifs, et valider 100 € par an.

## Le Premium « l'aide de Ti Margo » : + 3 € par mois

Ce que coûte l'IA (mesure du 22/11, à revérifier) : environ 0,07 à 0,2 centime la question. Un enfant qui pose 30 questions par jour, tous les jours, coûte au pire environ 1,60 € par mois ; un enfant normal, quelques centimes.

Ma proposition : une OPTION qui s'ajoute à la base, pas une 3e formule séparée.

| Formule | Par mois | Par an |
|---|---|---|
| Élève + Ti Margo | 7,95 € | 79 € |
| Famille + Ti Margo (3 enfants) | 11,95 € | 119 € |

- + 3 € pour un enfant, + 4 € pour la famille. Au pire (3 enfants à fond) l'IA coûte environ 4,80 € par mois : la marge reste positive ; en usage normal elle est presque entière.
- Plafond : 30 questions à Ti Margo par jour et par enfant (affiché : « 30 coups de pouce par jour »). Ti Margo donne un indice, puis un autre, jamais la réponse.
- Je déconseille 20 € par mois (proposé le 22/11) : c'est 4 fois la base, pour un service qui coûte moins de 2 €. À 7,95 € le Premium reste sous le premier prix d'IXL, et la gamme se lit d'un coup d'œil : 4,95 · 7,95 · 11,95.
- Piège à voir : « Élève + Ti Margo » et « Famille » sont au même prix (7,95 €). Ce n'est pas gênant si la page les présente comme une case à cocher « Ajouter l'aide de Ti Margo (+ 3 €) » sous chaque carte, et non comme 4 cartes.
- Jamais en classe (règle du 17/11) ; moins de 15 ans : c'est le parent qui l'active.
- Prof : pas de Premium pour l'instant.

## Avant d'ouvrir, puis l'URSSAF

1. `MEDIATEUR` est encore `null` dans `lib/legal/editeur.ts` : sans médiateur de la consommation, le code refuse d'ouvrir la vente aux particuliers.
2. Clés Stripe réelles (c'est toi), SQL `supabase/paiement-familles-27-11.sql` exécuté.
3. L'URSSAF ensuite : en micro-entreprise, le chiffre d'affaires encaissé par Stripe se déclare chaque mois ou chaque trimestre. Je peux préparer un export « encaissements du mois » depuis Stripe (montants bruts, date d'encaissement), prêt à recopier dans la déclaration. À confirmer avec l'URSSAF : la catégorie (prestation de services) et le rythme.

## Une offre pour Noël : oui, mais un CADEAU, pas une remise (demande du 05/12)

Mon avis : opportun, à une condition : ne pas baisser les prix.

- **Pas de remise.** Le site ouvre à peine, à des prix déjà bas. Une promotion le premier mois apprend aux familles que le vrai prix est le prix soldé, et les premiers abonnés paieraient moins cher pour toujours dans leur tête. Personne n'a encore payé : il n'y a pas de prix « normal » à barrer.
- **Ce qui se vend à Noël, c'est le cadeau.** « Offrez une année de maths » : une carte cadeau à imprimer (Ti Margo, un code), achetée par un parent, un grand-parent, une marraine. Élève 49 €, Famille 79 €. C'est un paiement UNIQUE (pas d'abonnement qui se renouvelle chez celui qui offre), donc simple et rassurant. Le mécanisme existe en partie : la page `/code`, les lots et la carte cadeau validée le 09/11 pour Ulule.
- **Le geste de fin d'année**, si tu veux en faire un : « 14 mois pour le prix de 12 pour toute année offerte avant le 6 janvier » (jusqu'à fin février 2028 au lieu de fin décembre 2027). On donne du temps, on ne touche pas au prix.
- **Où le montrer :** sur le calendrier de l'Avent (`/noel`, déjà très regardé), sur /tarifs et sur la carte Famille de l'accueil. ⛔ Jamais dans le coach ni pendant un cours (déontologie), jamais aux comptes de ton collège.
- **Le ton :** « à offrir en fin d'année », sans discours ; Noël reste un décor parmi les fêtes de l'île.
- **Le risque est le calendrier.** Il reste environ 10 jours utiles avant les vacances. Il faut, dans l'ordre : le médiateur (`MEDIATEUR` est `null`), les CGV datées, Stripe en réel, puis la carte cadeau. Si le médiateur n'est pas signé vers le 12/12, je ne forcerais pas : mieux vaut la proposition 2 (« Prévenez-moi à l'ouverture ») tout de suite, et la carte cadeau pour la rentrée de janvier (« bonne résolution ») ou pour le Nouvel An chinois.

**Effort.** 1 jour pour la carte cadeau (paiement unique Stripe + courriel avec la carte à imprimer + activation par `/code`), une fois la vente ouverte.

**Fichiers.** `lib/tarifs.ts`, `app/code`, `app/noel`, `app/tarifs/TarifsClient.tsx`, les routes Stripe (`app/api/stripe/…`).
