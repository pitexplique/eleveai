# EleveAI : audit du parcours ÉLÈVE et du parcours PROF, jusqu'au paiement (05/12/2026)

## Comment l'audit a été fait

- **Vu à l'écran, sur le site en ligne, sans compte**, sur ordinateur (800 px) et en largeur téléphone (375 px) : accueil, hub des fiches, fiche « Fractions CE2 » (avec une réponse validée), liste du coach 6e, série « Nombres entiers » 6e jusqu'au mur des 10 questions, /tarifs, les pages d'inscription et de connexion, /dashboard-eleve et /prof/classes fermés.
- **Lu dans le code seulement** (je ne crée pas de compte sur le site en ligne) : les écrans d'inscription après le courriel, le paiement, l'intérieur des tableaux de bord élève et prof, la création de classe, le suivi en direct, le bulletin. Deux lectures du code ont été faites ; j'ai revérifié moi-même les points marqués ✔.
- **Pas vérifié** : les variables de production (clé Stripe de test ou réelle, `MODELE_SUIVI_TEST`), le rendu réel au vidéoprojecteur, les courriels envoyés par Stripe.

Rien n'est codé, sauf la proposition É1 (démo du tableau de bord), choisie par Frédéric le 05/12 et confiée à une session à part.

---

# TOP 5

1. **Ce qui est promis doit être vrai (prof et parents).** /tarifs promet au prof « vos élèves entrent avec votre code quand vous êtes connecté » et « un devoir daté » : ni l'un ni l'autre n'est codé ✔. Les pages parents disent « sans abonnement, 10 questions par jour », alors qu'un simple compte élève lève la limite ✔. → P1, É6.
2. **Le compteur des 10 questions.** Il ne compte que le coach ✔ (pas les fiches, pourtant annoncées), ne prévient jamais avant, et le mur tombe APRÈS que l'élève a tapé sa 11e réponse, sans croix pour fermer. → É5.
3. **Le paiement famille : 8 étapes et une formule introuvable.** /tarifs affiche Élève 4,95 € et Famille 7,95 €, mais le paiement ne connaît qu'un seul tarif (mois ou année) ✔ ; et l'enfant doit d'abord créer un code que le parent recopie. → É7, É8.
4. **Le prof qui s'inscrit avec une adresse non académique reste bloqué sans le savoir.** Son tableau de bord lui dit « Crée ta classe » comme si tout allait bien, puis /prof/classes lui dit « écris-nous ». Aucun délai annoncé. Beaucoup de profs s'inscrivent ces jours-ci. → P2.
5. **De la fiche d'exercices au coach : le fil se perd.** Les fiches sont la porte d'entrée (moteurs de recherche), mais leurs liens mènent à la liste de toute la classe, pas à la série de la notion, et la plupart des fiches ne montrent pas leurs vidéos (correction du 05/12 après-midi : le bloc vidéo existe, mais il n'affichait que les vidéos rangées « notion », soit 68 fiches sur 427, alors que 278 ont des vidéos). → É2.

(Déjà lancé : É1, la démo du tableau de bord visible sans compte.)

---

# PARTIE 1 — L'ÉLÈVE, du premier clic au paiement

## Étape 1 : il arrive par un moteur de recherche, sur une fiche d'exercices

Vu sur « Fractions CE2 » (titre de l'onglet : « Fractions CE2 : 20 exercices corrigés… (PDF) », bon pour le référencement).

| Friction | Où |
|---|---|
| Bandeau « Ajoute EleveAI sur ton téléphone… Installer l'app » dès la 1re seconde, même sur ordinateur | toutes les pages, `components/InstallPwaModal.tsx` |
| Le clavier d'un CE2 propose « x π ≤ ≥ ≈ ° ; » | `components/fiches-exercices/ReponseExercice.tsx` |
| Un QCM se répond en TAPANT la lettre dans une case ; sur téléphone les choix A) B) C) sont à la suite dans la phrase | idem |
| Téléphone : le bouton flottant « Calculatrice » est au milieu du bas de l'écran et cache les dessins ; la fiche fait 19 650 px de haut, sans sommaire | `FicheExercicesClient.tsx` |
| Après « Valider » : « 1 sur 2 : relis le rappel de cours et retente », mais nulle part « 6 exercices faits sur 20 » | idem |
| Aucun lien vers la VIDÉO de la notion ; « Encore des exercices… avec le Coach » mène à `/coach-ia/maths?classe=ce2` (toute la classe) ; le lien du bas à `/coach-ia/maths?from=fiche` (sans la classe) | `FicheExercicesClient.tsx` l. 367 |
| Pied de page d'environ 100 liens : « Coach English IA », « Coach Français IA », « Loi de Pareto », « Entreprises : participez à l'aventure »… | pied de page |

## Étape 2 : ou il arrive sur l'accueil

| Friction | Où |
|---|---|
| Bonne première vue (« Le coach : choisis ta classe »). Mais la carte « La famille » finit par « S'inscrire » sans aucun prix | `components/accueil/CompteurFamille.tsx` (`PRIX_SUR_ACCUEIL = false`) |
| Téléphone : 10 680 px de haut ; 14 cartes de classe avant le témoignage | `app/accueil/AccueilCeo.tsx` |
| Le hub `/fiches-exercices` s'ouvre sur « STMG — 86 fiches » et déroule le lycée avant le primaire | `app/fiches-exercices/page.tsx` |

## Étape 3 : la liste du coach, puis la série

| Friction | Où |
|---|---|
| La liste montre à l'élève des réglages de prof : « Masquer » à chaque notion, cases « pour le contrôle », menu « Programme : France, Suisse romande… Côte d'Ivoire » | `app/coach-ia/[matiere]/page.tsx` |
| Onglet du coach : « Coach de maths gratuit » ; onglet d'une série : « EleveAI — exercices, coach et cahiers gratuits » (titre par défaut, le même pour toutes les séries). « Gratuit » est faux depuis le compteur, et c'est un mot interdit | `app/layout.tsx`, `app/coach-ia/[matiere]/layout.tsx` |
| À 800 × 600, la question commence à 350 px du haut (bandeau, en-tête, fil d'Ariane, sélecteur, barre « MODE MISSION ») | `app/coach/serie/TutorV4Client.tsx` |
| Écran « Préparation… » pendant environ 4 à 5 s au premier chargement (mesuré une fois, à confirmer) | idem |
| Réponse fausse : « Score 0/20 » s'affiche dès la 1re question ; l'explication est sous l'écran et le bouton « Calculatrice » passe dessus | `TutorSimpleView.tsx` |
| Réponse juste : la question suivante arrive en moins d'une seconde ; je n'ai pas vu de « bravo » (à confirmer avec un élève) | idem |
| Un lien sans `microId` donne l'écran « Prêt pour une question ? Commencer » (un clic de plus) | idem |

## Étape 4 : les 10 questions offertes, puis le mur

Vu à l'écran : après 10 réponses, à la 11e, une fenêtre « Bravo, tu as fait tes 10 questions offertes aujourd'hui ! Crée ton compte pour continuer. Ta séance est gardée : tu la retrouves juste après. » Boutons « Créer mon compte », « Se connecter », « Revenir à l'accueil ». Le retour vers la série est bien gardé (`next=`).

| Friction | Où |
|---|---|
| Aucun décompte avant : l'élève ne sait pas qu'il lui reste 3 questions | `lib/tutor-v4/questionsOffertes.ts`, `TutorV4Client.tsx` |
| Le mur tombe APRÈS que l'élève a tapé sa 11e réponse (elle n'est pas corrigée) | `TutorV4Client.tsx` l. 1622, 1898 |
| Pas de croix, pas de touche Échap, pas de « reviens demain » : la seule sortie est l'accueil | l. 682-701 |
| Le mur ne dit pas ce que le compte apporte (retrouver ses progrès, son tableau de bord) ni qu'il est offert | idem |
| ✔ Seul le coach est compté. /tarifs promet « un seul compteur : coach, exercices interactifs, calcul rapide, automatismes, QCM » | `lib/tarifs.ts` (`OFFRE.comptes`) |
| ✔ Un élève inscrit n'est plus jamais compté (`visiteur = pret && !eleve`). Or /parents dit « sans abonnement, il a 10 questions par jour » et l'espace parents « le compte Famille ajoute les questions sans limite » | `app/parents/page.tsx` l. 131, 353 ; `app/espace-parents/EspaceParentsClient.tsx` l. 373 |

Ce dernier point est une DÉCISION à prendre, pas seulement un texte : soit le compte seul suffit (alors on vend le suivi, et les pages parents se corrigent), soit l'inscrit non abonné est limité lui aussi (alors il faut le coder, hors codes de classe).

## Étape 5 : l'inscription

Vu : courriel, puis « Continuer ». Lu dans le code pour la suite : code à 6 chiffres sur un clavier mélangé, code retapé, puis profil (prénom, pays, classe, case « un adulte est d'accord », case lettre d'information). Quatre écrans, six à sept saisies.

| Friction | Où (`app/auth/signin/SignInClient.tsx`) |
|---|---|
| Le bouton « Créer mon compte » apparaît deux fois de suite (après le code, puis après le profil) | l. 1103, 1461 |
| Faute de frappe dans le courriel = compte créé sur une mauvaise adresse, sans moyen de le voir (aucun courriel envoyé, c'est voulu) → faire relire l'adresse à l'écran du code | `app/api/code-6-chiffres/route.ts` |
| Adresse déjà inscrite + autre code : « Email ou code incorrect. », sans « tu as déjà un compte » | l. 676 |
| Code oublié : « écris-nous depuis la page Contact » | l. 1129 |
| Mélange tu / vous sur la page de connexion ; « Merci de choisir ta classe » | l. 150, 747, 1520 |
| Avec la carte du prof : 3 champs (code établissement, code utilisateur, mot de passe) sous le titre « Connexion établissement » ; la carte imprimée dit « Établissement », la page du prof « Code de la classe » | l. 1520 ; `CartesClient.tsx` |
| Le rôle « Chef d'établissement » est encore proposé | `ColonneDroite.tsx` |
| Depuis `/dashboard-eleve`, « Se connecter » ne garde pas le retour : l'élève atterrit sur l'accueil | `DashboardEleveClient.tsx` l. 446 |

## Étape 6 : le tableau de bord élève (lu dans le code)

| Friction | Où (`app/dashboard-eleve/`) |
|---|---|
| Sans compte : carte « Dashboard élève — Tu dois être connecté » sur fond noir (vu à l'écran) → proposition É1, en cours | `DashboardEleveClient.tsx` l. 432-450 |
| Quatre noms pour la même page : « Dashboard élève », « Mon espace », « Tableau de bord élève », « Mon tableau de bord » | l. 439, 464, 565 ; `page.tsx` l. 23 |
| Élève qui vient de s'inscrire : le Cockpit et les récompenses disparaissent ; restent 7 tuiles « — » et 4 tableaux « Aucun… pour le moment » ; le bloc « Tu veux des exercices ? C'est ici ! » n'arrive qu'après une douzaine de cartes | l. 645-670, 728 |
| « Aller au coach » mène à la liste, pas à la dernière série ni à la notion du jour | bandeau du haut |
| Téléphone : tableaux de 560 à 760 px de large (défilement horizontal), avatar en 6 colonnes | l. 879-1100 ; `CarteAvatar.tsx` |
| Trois boutons différents mènent à `/parcours` | bas de page |

## Étape 7 : le paiement (lu dans le code ; la vente n'est pas ouverte)

Parcours prévu : /tarifs → /abonnement → connexion du parent → retour → mois ou année → 2 cases → Stripe → /abonnement/merci → « Relier le compte de mon enfant » → /suivi → saisie d'un code de 8 caractères que l'ENFANT a créé dans sa carte « Mes parents ». Environ 8 étapes, et deux personnes.

| Friction | Où |
|---|---|
| /tarifs : les cartes Élève et Famille n'ont aucun bouton (« Ouverture mi-décembre 2026 ») | `app/tarifs/TarifsClient.tsx` |
| ✔ Le paiement ne distingue pas Élève (4,95 €) et Famille (7,95 €) : il ne connaît que « mensuel » ou « année », à un seul tarif | `app/api/abonnement/checkout/route.ts` l. 16 ; `lib/tarifs.ts` l. 377 |
| ✔ Essai de 7 jours annoncé le 27/11, mais `essaiJours: 0` | `lib/tarifs.ts` l. 609 |
| Le parent paie AVANT de relier son enfant : s'il n'a pas le code, il a payé et ne voit rien | `/abonnement/merci`, `/suivi` |
| Page de remerciement : « L'accès s'ouvre dans quelques secondes », affiché sans vérifier | `app/abonnement/merci/page.tsx` |
| Paiement refusé : aucun message sur le site | `lib/stripe/webhook.ts` |
| ✔ Ce qui bloque l'ouverture : `VENTE.ouverte: false`, `MEDIATEUR = null` | `lib/legal/editeur.ts` l. 138-147 |

## Propositions — élève (classées par impact)

| N° | Proposition | Effort | Fichiers |
|---|---|---|---|
| **É1** | **Démo du tableau de bord sans compte** (Léa, CE2), fond clair, un seul nom : « Mon tableau de bord ». EN COURS. | 1 j | `app/dashboard-eleve/*` |
| **É2** | **Fiche → la bonne série du coach, déjà lancée, + bouton « Vidéo » et « Carte mentale »** en haut de la fiche. | ½ à 1 j | `FicheExercicesClient.tsx`, `lib/fiches/registre.ts` (lecture) |
| **É3** | **Coach : plus de « 0/20 » avant 5 questions** (« 0 juste sur 1 ») ; l'explication visible sans défiler ; la calculatrice hors du texte ; sélecteur et barre « MODE MISSION » repliés une fois la série lancée ; pas de bandeau « Installer » dans le coach. | ½ à 1 j | `TutorSimpleView.tsx`, `TutorV4Client.tsx`, `InstallPwaModal.tsx` |
| **É4** | **Fiches CP → CM2 : clavier d'enfant et QCM à cliquer** (gros boutons A B C) ; un choix par ligne sur téléphone ; calculatrice discrète (cachée CP → CE2) ; pastilles « ★ 1 à 8 / ★★ 9 à 16 / ★★★ 17 à 20 » ; barre « 6 faits sur 20 ». | 1 à 1,5 j | `ReponseExercice.tsx`, `FicheExercicesClient.tsx` |
| **É5** | **Le compteur, honnête et doux** : pastille « Il te reste 3 questions offertes » à partir de 7 ; le mur AVANT la 11e question (jamais après une réponse tapée) ; une croix ; « Reviens demain, ou crée ton compte : tu gardes tes progrès » ; et décider ce qui est compté (aligner le code OU le texte de /tarifs). | ½ j + décision | `questionsOffertes.ts`, `TutorV4Client.tsx`, `lib/tarifs.ts` |
| **É6** | **Décider : l'inscrit non abonné est-il limité ?** Puis mettre d'accord le code, /parents, l'espace parents et /tarifs. | décision + ½ j | `app/parents/page.tsx`, `EspaceParentsClient.tsx`, `TutorV4Client.tsx` |
| **É7** | **Paiement en 4 étapes, enfant relié AVANT de payer** : le parent s'inscrit, ajoute ses enfants (prénom, classe ; ou relie un compte existant par le code), choisit Élève ou Famille, paie. Formule Élève réellement encaissable ; essai de 7 jours ; message clair si le paiement échoue. | 2 à 3 j (chantier « comptes et abonnement », voir fin) | `app/abonnement/*`, `app/api/abonnement/*`, `app/suivi`, `lib/tarifs.ts` |
| **É8** | **/tarifs : « Prévenez-moi à l'ouverture »** (un courriel) sous les cartes Élève et Famille ; prix rappelés sur la carte Famille de l'accueil. | ½ j | `TarifsClient.tsx`, `CompteurFamille.tsx` |
| **É9** | **Inscription plus courte** : un seul bouton « Créer mon compte » (à la fin) ; l'adresse relue à l'écran du code ; « Tu as déjà un compte : connecte-toi » ; code oublié en libre-service pour les comptes par courriel (question à trancher : comment, sans courriel ?) ; tu / vous réglés ; « Chef d'établissement » retiré ; retour au tableau de bord gardé. | 1 j | `SignInClient.tsx`, `ColonneDroite.tsx`, `DashboardEleveClient.tsx` |
| **É10** | **Tableau de bord du nouvel inscrit** : un seul grand bloc « Commence ici : ta première série » (la notion d'où il vient, sinon la notion du jour) ; les tuiles « — » et tableaux vides cachés tant qu'il n'y a rien ; tableaux lisibles à 375 px. | 1 j | `DashboardEleveClient.tsx`, `CarteAvatar.tsx` |
| **É11** | **Titres et mots** : plus de « gratuit » dans les onglets ; un titre par série (« Nombres entiers 6e : exercices corrigés — Le Coach ») ; liste du coach sans « Masquer », cases ni menu « Programme » pour l'élève ; hub des fiches par classe, CP d'abord ; pied de page court. | 1 j | `app/layout.tsx`, `app/coach-ia/[matiere]/*`, `app/coach/serie/page.tsx`, `app/fiches-exercices/page.tsx`, pied de page |
| **É12** | **Mesurer** : 6 événements (`fiche_exercice_valide`, `fiche_vers_coach`, `coach_premiere_reponse`, `compteur_10_atteint`, `inscription_commencee`, `inscription_finie`), 14 jours avant / après chaque changement. | 2 à 3 h | fichiers ci-dessus |

---

# PARTIE 2 — LE PROF, de l'arrivée au paiement

Vu à l'écran : l'accueil (carte « Le prof »), /tarifs, /prof/classes sans compte. Tout le reste est lu dans le code.

## Étape 1 : il arrive

| Friction | Où |
|---|---|
| Trois promesses différentes : « Tes 2 classes sont offertes » (/prof/classes), « 10 € par mois, toutes vos classes » (/tarifs, /espace-profs), « Votre classe offerte toute l'année » (/espace-profs) | `MesClassesClient.tsx` l. 208 ; `TarifsClient.tsx` l. 164 ; `app/espace-profs/page.tsx` l. 133, 438 |
| ✔ « Vos élèves entrent avec votre code quand vous êtes connecté » : la connexion par code ne vérifie rien sur la présence du prof | `app/api/code-login/route.ts` |
| ✔ « Un devoir daté pour la maison » : aucune fonction de devoir n'existe (seulement un message à copier dans Pronote) | `TarifsClient.tsx` l. 60 ; `BlocsSuiviProf.tsx` |
| /prof/classes sans compte : 3 lignes de texte, aucune image du suivi en direct ni du bulletin ; tutoiement, alors que le reste vouvoie | `MesClassesClient.tsx` l. 207-226 |
| /espace-profs : « 0 note à saisir » (le bulletin se copie pourtant dans Pronote) ; la maquette du bulletin montre Espagnol et Français | `app/espace-profs/page.tsx` l. 84, 310 |

## Étape 2 : il s'inscrit

Courriel, code à 6 chiffres, code retapé, profil (nom, « Je suis : Professeur », pays, conditions, lettre d'information) : environ 5 écrans.

| Friction | Où |
|---|---|
| Adresse non reconnue : le compte attend une validation à la main. Le prof n'en est pas informé, aucun délai n'est annoncé | `lib/server/classesProf.ts` l. 30-81 ; `app/api/prof-a-valider/route.ts` |
| Son tableau de bord affiche quand même « Premiers pas : Crée ta classe » (l'erreur est avalée) ; puis /prof/classes : « Ton compte n'est pas encore un compte prof… écris-nous » avec un bouton vers /contact, alors que l'alerte est déjà partie | `BlocsSuiviProf.tsx` l. 116 ; `MesClassesClient.tsx` l. 263-273 |
| La case dit « conditions générales d'utilisation », l'erreur dit « Vous devez accepter les CGV » | `SignInClient.tsx` l. 751, 1431 |

Règle respectée : aucun texte ne parle de l'adresse académique. À garder ainsi : le message d'attente doit rester neutre (« Votre compte prof est en cours d'ouverture, sous 24 h »).

## Étape 3 : son tableau de bord

| Friction | Où (`app/dashboard-prof/DashboardProfClient.tsx`) |
|---|---|
| Dix blocs ; « Mes classes » n'arrive qu'en 6e position, après le pays, les tuiles, les onglets et le contact | ordre des blocs |
| Le bloc « Tous les élèves » est TOUJOURS vide pour un prof inscrit par courriel : « Aucun élève trouvé pour cet établissement. » + un champ « Vacances depuis » + quatre « Aucune… enregistrée » | l. 594 ; `lib/server/session.ts` l. 61 |
| Si une requête échoue, « Mes classes » disparaît avec le reste | l. 435-445 |

## Étape 4 : il crée sa classe et distribue les codes

Bon point : un formulaire, un clic, 28 comptes créés, cartes à imprimer (10 par page, QR).

| Friction | Où |
|---|---|
| Les prénoms se saisissent un par un ; pas de collage d'une liste (l'API l'accepte déjà, l'écran ne l'envoie pas) ; pas de suppression d'élève | `MesClassesClient.tsx` l. 150, 418 ; `app/api/prof/classes/route.ts` l. 128 |
| Le niveau reste « 6e » par défaut même si le nom tapé est « 4e B » | l. 518-614 |
| Trois mots pour la même chose : « Code de la classe », « Établissement », « Connexion établissement » | `CartesClient.tsx` l. 135 ; `MesClassesClient.tsx` l. 312 |
| À la 3e classe (quand la vente sera ouverte) : « Tu as déjà 2 classes actives. Archive une classe pour en créer une autre. » ✔ Aucun bouton n'archive, et aucun paiement prof n'existe : c'est une impasse | `classesProf.ts` l. 213 |

## Étape 5 : il suit ses élèves

Bons points : le direct se rafraîchit toutes les 15 s, signale trois erreurs de suite, montre la question ; le bulletin se copie en un clic.

| Friction | Où |
|---|---|
| Direct : les tuiles affichent le code (« 6A07 ») ; le prénom seulement s'il a été saisi ; peu lisible projeté ; une coupure réseau ne se voit pas | `EnDirectClient.tsx` l. 145 |
| « Micros cochées pour le contrôle » : rien n'est enregistré pour la classe, c'est seulement un lien | `app/coach-ia/[matiere]/page.tsx` l. 610 |
| Bulletin : une appréciation contenant un retour à la ligne décale tout le collage ; une appréciation corrigée par le prof n'est pas enregistrée ; un échec de copie est silencieux ; créneaux à l'heure de La Réunion même en métropole | `BulletinClient.tsx` l. 52, 102 |
| Message Pronote : 3 étapes (écrire, « Générer », « Copier ») | `BlocsSuiviProf.tsx` l. 359-439 |

## Étape 6 : il veut payer

✔ Il ne peut pas : « Prof 10 € par mois » n'est que de l'affichage. Pas de bouton, pas de route Stripe, pas de prix annuel, pas d'essai ; le code des classes en plus est à 7,95 €, pas 10 €.

## Propositions — prof (classées par impact)

| N° | Proposition | Effort | Fichiers |
|---|---|---|---|
| **P1** | **Ne promettre que ce qui existe, d'une seule voix.** Tout de suite : retirer de /tarifs, de la FAQ et de l'accueil « code quand vous êtes connecté » et « devoir daté » (ou les marquer « Bientôt »). Une phrase partout : « Vos 2 premières classes sont offertes. Au-delà : 10 € par mois. » Vouvoiement partout pour le prof. | 2 à 3 h | `TarifsClient.tsx`, `faq-tarifs`, `CompteurFamille.tsx`, `app/espace-profs/page.tsx`, `MesClassesClient.tsx` |
| **P2** | **Le prof en attente le sait** : dès l'inscription et sur son tableau de bord, « Votre compte prof est en cours d'ouverture (sous 24 h). En attendant, voici une classe d'exemple. » Plus de bouton vers /contact. Courriel à Frédéric à chaque demande, pas seulement dans la 1re heure. | ½ j | `BlocsSuiviProf.tsx`, `MesClassesClient.tsx`, `app/api/prof-a-valider/route.ts` |
| **P3** | **Coller la liste des prénoms** (28 lignes d'un coup, depuis Pronote ou un tableur) à la création et après ; supprimer un élève ; niveau déduit du nom de la classe. | ½ à 1 j | `MesClassesClient.tsx`, `app/api/prof/classes/route.ts` |
| **P4** | **Tableau de bord prof en 3 blocs** : « Mes classes » en premier (avec En direct, Bilan, Bulletin, Cartes), puis « À projeter aujourd'hui », puis le reste replié. Bloc « Tous les élèves » caché pour un prof par courriel. | 1 j | `DashboardProfClient.tsx` |
| **P5** | **/prof/classes sans compte : une classe d'exemple** (le direct, le bilan, le bulletin remplis), comme É1. | ½ à 1 j | `MesClassesClient.tsx`, `app/prof/classes/*` |
| **P6** | **Le direct, pensé pour être projeté** : prénom en grand (code en petit), mode plein écran, bandeau « connexion perdue ». | ½ j | `EnDirectClient.tsx` |
| **P7** | **Bulletin sûr** : retours à la ligne nettoyés avant la copie ; appréciations modifiées enregistrées ; « Copié ✔ » ou message d'échec ; fuseau du prof. | ½ j | `BulletinClient.tsx` |
| **P8** | **La 3e classe sans impasse** : un bouton « Archiver » ; et, à l'ouverture de la vente, « Passer à Prof (10 € par mois) » à la place du refus. Demande un vrai paiement prof → chantier lourd ci-dessous. | 1 j + paiement | `classesProf.ts`, `MesClassesClient.tsx`, `lib/tarifs.ts` |
| **P9** | **Un seul vocabulaire des codes** : « Code de la classe », « Mon code », « Mon mot de passe », sur la carte, la page du prof et la connexion ; titre « J'ai la carte de mon prof » à la place de « Connexion établissement ». | 2 à 3 h | `CartesClient.tsx`, `SignInClient.tsx`, `MesClassesClient.tsx` |

---

# Les deux chantiers lourds envisagés pour Fable

## A. Refonte de l'expérience prof (codes, suivi en direct, export Pronote)

Ce que l'audit montre : la base est bonne (une classe en un clic, direct, bulletin), mais trois promesses ne tiennent pas dans le code et le parcours s'arrête avant le paiement.

1. **Les codes** : trancher le modèle. Aujourd'hui un code d'élève marche tout le temps, partout. Décision du 22/11 : codes ouverts seulement quand le prof est connecté (onglet visible, fermeture environ 15 min après), sinon les familles n'ont pas de raison de s'abonner. À coder : signal de présence du prof, fenêtre d'ouverture, message à l'élève (« Ton prof n'a pas ouvert la classe ; à la maison, passe par le compte de tes parents »).
2. **Le devoir daté** : micros choisies + date limite + codes ouverts pour ce devoir seulement ; résultat dans le bilan. Réutilise les « micros cochées », enfin enregistrées pour la classe.
3. **Le direct** : P6, plus « qui est bloqué maintenant » en tête et la vidéo à projeter proposée quand une micro fait échouer la moitié de la classe.
4. **Pronote** : P7, plus un export par compétence (note sur 20 pondérée + appréciation), au format d'un collage dans la grille de saisie.
5. **Le paiement prof** : formule Prof dans Stripe (mois, année, essai), bouton à la 3e classe, archivage.

Ordre conseillé : P1 et P2 tout de suite (2 demi-journées), puis 1 → 2 → 5. Effort total : 6 à 8 jours.

## B. Architecture des comptes et de l'abonnement

Ce que l'audit montre : quatre sortes de comptes (élève par courriel, élève par carte de classe, parent, prof), un seul tarif encaissable, un rattachement parent-enfant par code APRÈS le paiement, et des textes qui ne disent pas la même chose que le code.

1. **Un tableau des droits, écrit une fois** (`lib/tarifs.ts` ou un fichier voisin) : visiteur, inscrit, Élève, Famille, code de classe, Prof → ce que chacun peut faire (questions par jour, tableau de bord, bilan du dimanche, aide de Ti Margo). Toutes les pages et le coach lisent ce tableau : plus d'écart entre /tarifs, /parents et le code.
2. **Le compte Famille d'abord** : le parent s'inscrit, crée ou relie ses enfants (jusqu'à 3, + 4 € au-delà), PUIS paie. Un enfant de CP n'a pas besoin de courriel : prénom + code à 6 chiffres donnés par le parent.
3. **Deux formules réellement vendues** (Élève, Famille), mois et année, essai de 7 jours, puis l'option Ti Margo (voir les prix ci-dessous).
4. **Élève de classe + famille** : un même enfant peut avoir le code de sa classe et le compte de ses parents ; relier les deux pour que les résultats ne soient pas coupés en deux.
5. **Avant l'ouverture** : médiateur de la consommation (`MEDIATEUR = null`), CGV datées, clés Stripe réelles, messages d'échec de paiement, export mensuel pour l'URSSAF.

Effort : 5 à 7 jours. À faire AVANT d'ouvrir la vente : le point 1 et le point 2 évitent de rembourser des parents perdus.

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

## Le Premium « l'aide de Ti Margo » : + 3 € sur Élève, + 4 € sur Famille

**Validé par Frédéric le 05/12 : + 3 € par mois sur Élève (7,95 €), + 4 € par mois sur Famille (11,95 €).** Noté dans `lib/tarifs.ts` (`PREMIUM`), ni affiché ni vendu. L'année est validée aussi : 79 € (Élève) et 119 € (Famille).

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

---

# Ce que disent les statistiques de visite (30 jours, vues par Frédéric le 05/12)

47 804 vues en 30 jours. Trois publics très différents, plus un quatrième à vérifier.

| Pays | Vues 30 j (7 j) | Ce qu'ils regardent | Lecture |
|---|---|---|---|
| France | 21 435 (6 428) | fiches d'exercices 14 101 (66 %) ; fiches de cours 2 161 ; coach (séries + coach) 1 285 (6 %) ; accueil 663 | Ils arrivent par un moteur de recherche sur une fiche, et repartent. Pour 100 vues de fiche, 9 vues de coach. Ni l'inscription ni le tableau de bord ne sont dans les 8 premières pages. |
| La Réunion | 10 940 (2 981) | accueil 3 150 ; coach 4 528 (41 %) ; inscription/connexion 662 ; tableau de bord 418 ; simulateurs 392 | Ce sont les classes : accueil → coach → connexion → tableau de bord. Le parcours marche quand un prof le montre. Public à qui on ne propose jamais d'offre. |
| Maroc | 492 (169) | fiches d'exercices 309 (63 %) ; fiches de cours 67 ; coach 14 | Même profil que la France, en petit : la fiche attire, le coach n'est pas trouvé. |
| Belgique | 386 (119) | fiches d'exercices 246 (64 %) ; fiches de cours 54 ; coach 35 | Même profil que la France, en petit. |
| Canada | (total non relevé) | fiches d'exercices 135 ; accueil 30 ; coach 43 ; fiches de cours 26 ; inscription/connexion 8 | Même entrée par les fiches, mais 32 vues de coach pour 100 vues de fiche (9 en France) et quelques passages par l'inscription. Petits nombres : un indice, pas une preuve. |
| États-Unis | 10 379 (7 809) | coach 3 833 ; /video 2 550 ; fiches de cours 1 021 | 75 % de ces vues datent des 7 derniers jours, sur des pages françaises, sans passer par l'accueil : très probablement des robots. À vérifier (voir ci-dessous). |

## Ce que cela change dans les priorités

1. **La proposition É2 (de la fiche au coach) passe en tête.** C'est là qu'est le public qui peut s'abonner : 14 101 vues de fiche en France, 1 285 vues de coach. Chaque fiche doit mener à la série de SA notion (pas à la liste de la classe) et à sa vidéo. Doubler le passage de 9 % à 18 % apporte plus de monde au coach que tout le reste réuni.
2. **Le mur des 10 questions (É5) touche peu de monde en France pour l'instant** (environ 40 vues de coach par jour). Il reste à corriger, mais après É2 : il ne sert que si les visiteurs arrivent jusqu'au coach.
3. **La démo du tableau de bord (É1, faite) ne sera vue que si une fiche ou l'accueil y mène.** En France, /dashboard-eleve n'est pas dans les pages visitées. Il faut un lien « Vois ce que ça donne : le tableau de bord de Léa » depuis les fiches et depuis le mur.
4. **Le hub des fiches doit s'ouvrir sur le primaire et le collège**, pas sur STMG : c'est la page la plus vue du site.
5. **Les fiches de cours pèsent 10 % des vues en France** (2 161) : assez pour y mettre le même pont vers le coach, pas assez pour y investir plus.
6. **Trafic américain à vérifier avant de s'en réjouir.** Deux questions : (a) ces visites déclenchent-elles des appels payants à l'IA sur la page « Coach » ? (b) faut-il les sortir des statistiques ? Sans elles, l'audience réelle est d'environ 37 000 vues par mois, dont 58 % en France.


---

# Ce qui a été codé le 05/12 après-midi (« fais dans l'ordre »)

Rien n'est poussé. Rien n'a pu être vu dans un navigateur ni compilé en entier (pas de serveur local, 1,5 Go de mémoire libre) : la syntaxe de chaque fichier est vérifiée, les types ne le sont pas. Le premier vrai contrôle sera le build du prochain push.

| Chantier | Ce qui change | Commit |
|---|---|---|
| Fiche → coach (É2) | Le bouton « avec le Coach » ouvre la série de LA notion (423 fiches de maths sur 427 ; les 4 autres gardent la liste de la classe). Un bouton en haut de fiche. Le bandeau du bas aussi. Les arrivées se lisent dans les statistiques sous la provenance « fiche ». Vérifié sur le site en ligne : l'adresse ouvre la bonne notion (CE2 et 6e). Script : `node scripts/verifier-liens-fiche-coach.mjs`. | 5d651b69e |
| Fiche → vidéo (É2) | Les vidéos rangées par micro s'affichent en liens à l'écran (cours en paysage, 8 au plus, sans QR, jamais à l'impression). | c65e7c33b |
| Hub des fiches | S'ouvre sur la 6e, ou sur la dernière classe choisie, plus sur STMG. Ordre et couleurs inchangés. | 71162c9d3 |
| Promesses (P1) | /tarifs, FAQ, pages parents, llms.txt : plus de « code quand vous êtes connecté », de « devoir daté », de compteur « sur tout le site ». | 6881d78d7, 81ab347f8, df92137d3 |
| Mur des 10 questions (É5) | S'ouvre AVANT la 11e réponse, prévient à 2 puis 1 question, se ferme par une croix, mène à l'exemple « Léa ». | 7fdfe23ad |
| Paiement (É7) | Formules Élève (1 enfant) et Famille (3, puis enfant en plus à 4 €) ; le plafond d'enfants reliés suit l'abonnement. | 76503b734 |
| Prof non validé (P2) | Le tableau de bord et /prof/classes disent « ton compte attend sa validation, tu n'as rien à faire ». | 50ba94f50 |
| Robots | Les robots qui se nomment ne sont plus comptés dans les statistiques. Les pages du coach n'appellent aucune IA à l'ouverture : le trafic américain ne coûte pas d'appels à l'IA. | ae5e0baf9 |

## Ce que Frédéric doit faire avant l'ouverture de la vente

1. **Passer `supabase/paiement-familles-27-11.sql` dans Supabase.** Vérifié en lecture le 05/12 : la colonne `abonnements.offre` n'existe pas en production. Sans elle, un abonné Élève pourrait relier 3 enfants (le paiement, lui, marche quand même).
2. **Tester un paiement Élève et un paiement Famille avec 4 enfants en mode test Stripe.** Ce code n'a jamais tourné.
3. ~~Trancher : l'inscrit non abonné est-il limité à 10 questions ?~~ **Tranché le 05/12 : oui.** Codé (`/api/coach/droits`) : un compte courriel d'élève sans abonnement a 10 questions par jour au coach, à partir de l'ouverture de la vente seulement ; jamais un élève de classe, un prof, un abonné ou un enfant relié. Limite : le compteur vit dans le navigateur (comme celui du visiteur), donc un autre appareil redonne 10 questions.
4. ~~Trancher : le code de classe doit-il marcher seulement quand le prof est connecté ?~~ **Tranché le 05/12 : non, le code marche toujours.** C'est déjà ce que fait le code ; les pages ne disent plus le contraire. Rien à coder.

## Suite du 05/12, fin d'après-midi (« continue dans l'ordre »)

| Chantier | Ce qui change | Commit |
|---|---|---|
| Inscrit sans abonnement | 10 questions par jour au coach, à partir de l'ouverture de la vente ; jamais un élève de classe. | f8e77841e |
| Premium | Prix validés et notés (`PREMIUM` dans `lib/tarifs.ts`) : Élève 7,95 € / 79 €, Famille 11,95 € / 119 €. Ni affiché ni vendu. | 3920a69f0, 6e6e88c19 |
| Clavier des fiches | Du CP au CM2 : plus de x, π, ≤, ≥, ≈, ° ; seulement < > ; puis × ÷, la fraction, les parenthèses selon la classe. | 50791c9dd |
| QCM des fiches | La réponse se touche (boutons A, B, C lus dans l'énoncé) : 308 réponses sur 397 dans le test ; la case à écrire reste pour les autres. | 50791c9dd |
| Calculatrice | Sur téléphone, le bouton se range dans le coin gauche au lieu du milieu du bas. | 50791c9dd |
| Coach | Pas de note sur 20 avant la 3e question ; titres d'onglet sans « gratuit ». | 447b9dcad, 31a2e1450 |

## Corrections à cet audit

- **« Masquer » et les cases à cocher de la liste du coach ne sont pas des réglages de prof** : « Masquer » replie les séries, les cases servent aussi à l'élève pour choisir ses séries. Rien à corriger.
- **La carte « La famille » sans prix sur l'accueil est une décision de Frédéric (23/11)**, pas un oubli. Rien à corriger.
- **Seul le coach compte les questions offertes** ; un « Valider » sur une fiche n'est pas compté, et c'est voulu (la fiche est la porte d'entrée).

## En attente de Frédéric

- Un mois offert au prof avec toutes ses classes, sans carte bancaire, puis retour aux 2 classes offertes (proposé le 05/12, pas décidé).
- La longueur de l'accueil sur téléphone (14 cartes de classe avant le témoignage).
- La classe d'exemple sur /prof/classes sans compte : confiée à la session « Démo du tableau de bord ».

## Pas fait

- É8 : raccourcir le parcours parent (l'enfant crée un code que le parent recopie).
- Le paiement de l'offre Prof et le paiement du Premium.
- Le compteur des questions offertes côté serveur (aujourd'hui dans le navigateur).
