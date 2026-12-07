# Règles de création des vidéos Manim EleveAI

Une notion = une banque (source de vérité) = une fiche = **une vidéo**.
Cette procédure est la jumelle de la procédure fiches : même point de départ (la banque), même nommage (le notionId), même standard qualité (montrer, pas raconter).

## ⛔ La phrase de fin (Frédéric, 19/10/2026 ; pouce, commentaire et cloche ajoutés le 05/11/2026 ; ⛔⛔ PAYSAGES ET SHORTS changés le 26/11/2026)

**⛔⛔ RÈGLE ACTUELLE, 26/11/2026 : paysage ET short finissent par « eleveai.fr ou YouTube @eleveai974 ».** Frédéric : « On laisse juste Entraîne-toi sur eleveai.fr ou youtube @eleveai974, mémorise pour les autres vidéos » ; puis, pour les shorts, « pour la fin des shorts mettre » + la capture de la fin des paysages, et il l'a confirmé (« Comme les paysages »), après avoir hésité dans la journée.

- **Voix (clé `…-abonne`), paysage comme short :** « Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! »
- **Écran :** « Entraîne-toi sur » + « eleveai.fr » (encadré), puis « ou sur YouTube » + « @eleveai974 », avec Ti Margo pouce levé en dessous. Plus de pouce, de commentaire, d'abonne-toi ni de cloche.
- Dans un short, la question « Réponds en commentaire ! » juste avant la fin reste.
- Appliqué en premier aux 3 paysages CP nombres entiers (26/11) ; les 3 shorts CP nombres entiers gardent l'ancienne fin. Les vidéos déjà en ligne gardent leur fin : on ne les refait pas sans son accord.
- ⏳ `manim/fin_commune.py` (`ecran_fin`) et la fin Ti Margo (`prototypes/ti-margo/short.js`, `#fin`) écrivent encore l'ancienne fin. En attendant qu'on les change, chaque nouveau film doit surcharger son écran de fin. Il faut aussi recaler la coupe du lecteur (`COUPE_PAR_VIDEO`, `components/LecteurVideo.tsx`).

*Règle du 05/11 (remplacée le 26/11 pour toutes les NOUVELLES vidéos ; reste celle des vidéos déjà rendues) :* la voix finit par la clé `…-abonne` exactement ainsi :

- **Paysage :** « Entraîne-toi sur éleveai point f r. Et si ça t'a aidé : mets un pouce, laisse un commentaire, abonne-toi et active la cloche ! »
- **Short :** « Entraîne-toi sur éleveai point f r. Mets un pouce, abonne-toi et active la cloche ! » (le commentaire est déjà demandé juste avant, par la question « Réponds en commentaire ».)

Pas de « cœur » : sur YouTube, le spectateur ne peut pas en mettre, c'est le créateur qui en pose sur un commentaire.

L'écran de fin écrit ce que dit la voix : « Entraîne-toi sur » + « eleveai.fr » (encadré), « Abonne-toi ! » + « @eleveai974 », et les autres gestes écrits en plus (paysage : « Un pouce · Un commentaire · La cloche » ; short : « Un pouce · La cloche »), sans rien rogner. Plus de « va sur le coach » : l'accueil mène à tout (exercices, vidéos, coach). Les vidéos déjà rendues gardent leur fin (pas de re-rendu pour ça).

**⛔⛔ UNE SEULE FIN POUR TOUS (Frédéric, 21/11/2026 : « un script commun à tous pour la fin des shorts et vidéos paysage… ce serait fait »).** Toute nouvelle vidéo appelle `ecran_fin` de `manim/fin_commune.py` : on ne réécrit plus la fin. Paysage : `ecran_fin(self, "paysage", voix="12-abonne")`. Short : `ecran_commentaire(self, ["Combien vaut", "u₅ ?"], voix="04-commentaire")` puis `ecran_fin(self, "short", voix="05-abonne")` (un short qui dessine sa propre question n'appelle que `appel_commentaire(self)` pour « Réponds en commentaire ! »). Le module fige le style « parfait » du 24/10 avec les gestes du 05/11 (tailles et places de `suites_commun.py`, 11/11), cale chaque mot sur la voix, met Ti-Margo à sa place et le retire de l'écran commentaire (17/11). Pour changer la fin, on change ce module, avec Frédéric. Les vidéos déjà rendues ne se re-rendent pas ; les scripts existants ne sont pas migrés en masse.

⚠️ Le lecteur du site coupe 3,6 s avant la fin (`COUPE_FIN`, `components/LecteurVideo.tsx`) pour que les élèves n'entendent pas « abonne-toi ». Cette fin est plus longue : à la première vidéo rendue avec elle, mesurer la durée de la phrase et faire couper le lecteur au bon endroit pour ces vidéos, sans changer la coupe des anciennes.

---

## La procédure (dans l'ordre, à suivre à la lettre)

1. **Lire la banque du coach** : `lib/tutor-v4/questionBank/<classe>/maths/<notion>.bank.ts` → relever le `notionId` et TOUS les `microId`. Chaque micro-compétence doit être couverte par un écran de la vidéo (commentaire de mapping micro→écran en tête du script).
2. **Reprendre les exemples DE LA FICHE** (`lib/fiches/maths-<classe>-<notion>.tsx`) : mêmes nombres, mêmes méthodes, mêmes vérifications. L'élève qui lit la fiche puis regarde la vidéo doit reconnaître le même cours.
3. **Écrire le script** : `manim/scripts/<classe>/<notionId>.py` (underscores conservés), classe scène en PascalCase + classe (ex. `EntierCalculPose6e`). En tête du fichier :
   ```python
   import sys
   from pathlib import Path
   sys.path.insert(0, str(Path(__file__).resolve().parents[2]))  # dossier manim/
   from charte import *
   from mascotte import MascotteMargouillat
   ```
4. **Rendre en brouillon** pour vérifier : `-ql` (480p). Puis **rendu final** : `-qh` (1080p60).
   Le `-o` impose le **nom de fichier de sortie** (convention `eleveai-<matiere>-<classe>-<notionId en tirets>`, sans accent ni espace — voir « Conventions » plus bas) :
   ```
   python -m manim render -qh manim/scripts/<classe>/<notionId>.py <ClasseScene> \
     -o eleveai-<matiere>-<classe>-<notionId-en-tirets> \
     --media_dir manim/scripts/<classe>/media
   ```
   Ex. 6e calcul posé → `-o eleveai-maths-6e-entier-calcul-pose` → `eleveai-maths-6e-entier-calcul-pose.mp4`.
5. **Générer la miniature** : `python manim/miniature.py <nom>` (registre, voir plus bas).
6. **Publier sur YouTube** (chaîne eleveai) — le mp4 est **muet + texte**, publiable tel quel (voir « Muet + texte » ci-dessous). Voir conventions YouTube.
7. **Coller l'URL dans `/admin/ressources`** (clé = notionId) → badge « ▶ Vidéo » dans le coach. Ajouter l'entrée `VIDEOS_FICHES` du sitemap (`app/sitemap.ts`).
8. **Voix (OPTIONNELLE, plus tard)** : uniquement sur les notions phares, ou par les élèves. Voir « Workflow voix ». On n'attend PAS la voix pour publier.

---

## Standard qualité : MONTRER, pas raconter — et « PLUS C'EST VISUEL, MIEUX C'EST »

C'est un enfant qui regarde. Principe directeur de Frédéric (13/07) : **par défaut, ON DESSINE**, même là où une phrase suffirait.

- **Les objets bougent, ils portent le sens.** Les chiffres s'alignent, la retenue monte, la grille se colorie, les barres se comparent. Jamais un paragraphe figé.
- **Varier les animations** (retour Frédéric 13/07) — pas seulement `Write` (caractère par caractère). Utiliser la palette Manim : `FadeIn`/`GrowFromCenter`/`scale` (apparition), `.animate.scale()` (zoom sur l'élément clé), `Indicate`/`Flash`/`Circumscribe` (attirer l'œil), `Transform`/`TransformMatchingShapes` (une forme devient une autre), `.animate.shift()` (glisser), `Create` (tracer). Un zoom ou un surlignage sur le chiffre/la part qui compte vaut mille mots. Garder ça au service de la compréhension, jamais gratuit.
- **Un visuel par écran, et un visuel pour CHAQUE micro-compétence** quand elle se dessine (ne pas regrouper 2 micros dans un seul dessin). **Le défi a SON dessin**, pas seulement du texte.
- **Un seul concept par écran.** Deux idées = deux écrans.
- **Les `wait()` sont généreux** (1 à 2,5 s) : le temps de lire et de regarder.
- **Durée cible : 1 à 2 minutes.** Au-delà, découper en deux vidéos.

### Muet + texte (le mode par défaut) — ⚠️ RÈGLE INSISTÉE PAR FRÉDÉRIC
Les vidéos sont **muettes** (choix du 13/07 pour produire en volume sans goulot voix). **Comme il n'y a AUCUN son, le texte à l'écran doit tout expliquer, en détail et simplement. On n'est PAS pressé** — mieux vaut une vidéo un peu plus longue mais limpide qu'une vidéo rapide et sèche.
- **Le texte porte TOUTE l'explication.** À chaque étape : ce qu'on fait ET pourquoi, en mots simples d'enfant (ex. non pas « 4 + 7 = 11 » seul, mais « 4 + 7 = 11, j'écris 1 et je retiens 1 »).
- **Détaillé mais simple** : phrases courtes, une idée par ligne, vocabulaire d'un élève de la classe visée. Chaque écran doit se comprendre **seul, sans le son**.
- **Prendre son temps** : `wait()` généreux (2 à 3 s, plus sur les écrans denses) pour laisser lire. La durée n'est pas un problème ; la clarté prime. Si la notion est riche, faire 2 vidéos plutôt qu'une trop dense.
- La voix reste possible **par-dessus, plus tard** (notions phares ou voix d'élèves) sans rien refaire.

## Charte visuelle (constante, jamais renégociée par vidéo)

- **Couleurs** : importées de `manim/charte.py`, jamais redéfinies. Jaune = titres, bleu = calcul en cours, orange = retenues/pauses, vert = résultats justes et vérifications, rouge = erreurs/« impossible ».
- **Mascotte** : `MascotteMargouillat` de `manim/mascotte.py`, présente sur chaque écran (coin bas-droit, scale ≈ 0.5 ; plus grande sur l'écran d'accueil). ⚠️ **JAMAIS le π** (signature 3Blue1Brown/Manim). Le dessin est provisoire : quand le concours logo élèves donnera le margouillat officiel, on ne change QUE `mascotte.py`.
  - ⛔ **UNE exception, et une seule (Frédéric, 17/11/2026 : « Oui, retire-le là »)** : dans un SHORT, l'écran « Réponds en commentaire » n'a PAS de mascotte. Sa tête couvrait une lettre de « @eleveai974 » (on lisait « @elev◼i974 ») dans les 28 shorts de la série 4e+3e, pilote compris. Remonter le texte est impossible : il reste 0,55 d'unité libre pour un bloc qui en fait 0,852 — mesuré, pas estimé. On retire donc `margo_bas()` de ce seul écran ; le texte ne bouge pas d'un pixel, et Ti-Margo revient sur l'écran d'abonnement qui suit. ⚠️ Partout ailleurs la règle ne bouge pas : la mascotte est sur CHAQUE écran.
  - ⚠️ Pour vérifier qu'aucun texte ne lui tombe dessus, sans payer un rendu HD : `python manim/poste2/verifier-zone-margo.py <mp4>` (tourne sur un `-ql`). À vue, l'estimation est toujours optimiste : la boîte englobante de Ti-Margo s'arrête à y = −2,918 alors que ses pixels descendent à −3,02.
- **Structure des écrans** (signature EleveAI) :
  1. Page de garde : le NOM de la notion + sa QUESTION (+ la ceinture), puis tout de suite la situation CONCRÈTE (⛔ 12/10/2026 : ni formule ni « ce que tu sauras faire » au début ; le bilan va à la fin, et depuis le 13/10/2026 il s'intitule « Ce que tu as appris » — plus jamais « ce que tu sais / sauras faire »)
  2. 2 à 4 écrans de démonstration ANIMÉE (le cœur)
  3. Défi + pause orange (« Mets pause et cherche ! »)
  4. Correction
  5. À retenir (3 lignes max) + signature `SIGNATURE`
- **Fond noir** (défaut Manim), textes blancs, français partout.
- ⛔ **LYCÉE (2de → Tle) : voir `manim/CHARTE-LYCEE.md`** (07/12/2026) : carnet sur fond ARDOISE, socle `scripts/terminale/lycee_commun.py`.

## ⛔ Les CEINTURES de difficulté — RÈGLE DU 11/10/2026

Frédéric, 11/10/2026 : « à partir de maintenant il faudrait que apparaisse une étoile de difficulté ou de ceinture », et « tous les animaux ne montent pas de la même façon en haut de l'arbre ». Une même notion se décline du plus visuel au plus exigeant, et chaque élève y monte par son chemin.

- **L'échelle est celle du judo**, dans cet ordre : blanche, jaune, orange, verte, bleue, marron, noire.
- **Chaque vidéo affiche sa ceinture, sans exception.** En paysage, la page de garde montre l'échelle entière, avec la ceinture du jour grandie, en couleur, et nommée (« Ceinture verte ») ; les autres restent pâles. Dans un short aussi, c'est l'ÉCHELLE ENTIÈRE, sous le titre (⛔ 13/10/2026, Frédéric : « affiche l'ordre des ceintures pour que l'élève sache où se situe la sienne ») : `echelle_ceintures("blanche").scale_to_fit_width(config.frame_width * 0.7)`. Les miniatures (paysage et short) la dessinent aussi : `echelle()` de `miniature_short_expression.py`.
- **Les ceintures sont DESSINÉES** (bande, nœud, deux pans), jamais un emoji. Le code se trouve dans `scripts/seconde/signes_expression_2de.py` : `CEINTURES`, `ceinture()`, `echelle_ceintures()`. À importer de là, pas à recopier.
- **Repères** : la blanche, c'est le short visuel ci-dessous ; la verte, c'est la paysage complète du niveau de la classe (méthode, pièges, défi corrigé). Les autres ceintures se fixent avec Frédéric au fil des vidéos : on ne les invente pas seul.

### ⛔⛔ Les nouveaux shorts sont en DESSIN ANIMÉ (Ti Margo)

Directive de Frédéric, 07/11/2026 : « on va créer paysage normalement et short en mode dessin animé ». Les 6e ont adoré le film du mur, les 4e l'ont apprécié.

- **⛔⛔ CP → CM2 : la PAYSAGE aussi en dessin animé (Frédéric, 28/11/2026 : « jusqu'au CM2 on va faire pareil : tout en dessin animé paysage et short »).** Du CP au CM2, chaque micro a sa paysage ET son short, tous deux en dessin animé. Modèle : séries monnaie Idriss et nombres entiers CP (`prototypes/ti-margo/films/`). Les paysages Manim CP → CM2 déjà faites restent en ligne POUR COMPARER (Frédéric, 28/11) : ne pas les retirer. En 6e et au-delà, rien ne change. **Questions-pauses : 8 s de compte à rebours** dans ces vidéos CP → CM2 (Frédéric, 28/11 : « 8 secondes on garde aussi ! ») ; les films déjà faits gardent leurs 5 s.
- **⛔⛔ Quelles classes (Frédéric, 09/11/2026) :** le short en dessin animé, c'est pour la **6e, la 5e et les classes en dessous** (CP à CM2). À partir de la **4e** (4e, 3e, lycée), le short reste en **Manim**, avec ses règles habituelles (défi, ceinture, question-pause, question en commentaire). Les shorts en dessin animé déjà faits en 4e ou au-dessus restent tels quels.
- **Paysage :** rien ne change (Manim, méthode, pièges, défi corrigé).
- **Short :** film Ti Margo 3D, fait avec le socle commun (`prototypes/ti-margo/LISEZ-MOI.md`, `scripts/ti-margo-short.mjs`) : on ne copie plus de page entière. Même personnage et même style à tous les âges ; seul son jeu s'adapte à la classe.
- **Ce qui reste valable pour le short :** un défi et pas un mini-cours, sa ceinture, une question-pause, la question en commentaire, la paysage publiée avant lui, le script validé à deux.
- **Le gag porte sur les maths :** l'image concrète et l'objet mathématique restent synchrones (règle ci-dessous), le calcul n'est pas remplacé par l'histoire.
- **Shorts Manim déjà rendus ou en ligne :** on les garde, sans les refaire.
- **⛔ Miniature (Frédéric, 08/11/2026) :** toute miniature de short en dessin animé porte la mention **« Dessin animé »** dans le bandeau du bas (choix de Frédéric le 08/11, à la place de « Film d'animation 3D », qui reste celle des films Ti Margo 3D à part). Elle est posée par `window.tiMargoMiniature` dans le fichier commun de la série (`prototypes/ti-margo/films/<serie>.js`, classe `cv`) : toute nouvelle série la reprend. Un short sans cette mention n'est pas envoyé.
- **⛔ Miniature : GABARIT A, tout dans la zone sûre (Frédéric, 18/11/2026 : « gabarit A », puis « c'est ok »).** L'onglet Shorts de la chaîne montre chaque short dans une carte 2:3 : sur le PNG 1080 × 1920, il **coupe 150 px en haut et 150 px en bas** (mesuré le 18/11). Tout ce qui compte tient donc entre **y = 215 et y = 1700**. Le gabarit A comprend : la question dans une carte blanche en haut, le calcul en très gros sur une ardoise, l'échelle des ceintures, Ti Margo en petit médaillon et la pastille « Dessin animé ». Il est produit par `python scripts/miniatures-shorts-grille.py [filtre] --planche`, à partir de l'entrée du short dans `scripts/miniatures-shorts-grille.json`. Le script réécrit la miniature du manifeste et garde l'ancienne sous `-avant-grille.png`. ⚠️ Relancer `ti-margo-short.mjs … miniature` remet l'ancien style : il faut alors relancer ce script. Une fois le short en ligne, on repose la miniature avec `node scripts/publier-youtube.mjs --miniatures <id>`. Sans cela, la grille montre une image prise dans la vidéo (`oar2`), parfois noire. Les miniatures des shorts Manim (style « cahier ») tenaient déjà dans la zone sûre.
- **⛔ Miniatures des shorts : la relecture du 28/11/2026 (Frédéric : « on corrige tous les points »).**
  - **« TU PARIES ? » n'est pas obligatoire** (Frédéric, 28/11). C'est la ligne orange par défaut de la carte du gabarit A, mais une question qui colle mieux à la situation la remplace (« TU PRENDS QUOI ? » du restaurant, 111 vues) : champ `accroche` de `scripts/miniatures-shorts-grille.json`.
  - **L'affirmation fausse et chiffrée en gros** (« 1 centime doublé 20 fois = 40 c ? ») : c'est ce qui fait les vues. Pas une liste d'étapes, pas un simple nom de thème.
  - **La miniature pose la même question que le titre.** Un titre sur l'hypoténuse avec une miniature « Bonne résolution 2027 » trompe celui qui clique.
  - **La ceinture sans légende**, dans une bande fine : la ceinture du jour, grandie et en couleur, suffit (`echelle()` ne l'écrit plus ; la légende faisait 5 px dans la grille).
  - **Sous-titres d'au moins 46 px**, jamais rétrécis sous 40 (`miniature_short.py`).
  - **Pas de jaune sur le papier blanc** : il devient or foncé dans `miniature_short.py` ; ailleurs, orange.
  - **Rien ne doit chevaucher le titre** (lettre d'une figure, trait) : on regarde la miniature avant de l'envoyer.
  - **Titres : « … — 6e #Shorts »**, plus jamais « #maths #6e » (21 titres harmonisés le 28/11).
  - **Avant d'envoyer, chercher le titre sur la chaîne** : le 28/11, deux shorts étaient en ligne en double (tangram, « 2x + 3x = 15 »).

### ⛔ Le short CEINTURE BLANCHE : la règle

Premier modèle : `scripts/seconde/signes_short_dauphin.py`, le dauphin et le tableau de signes (11/10/2026). Frédéric : « un short simple : un dauphin qui saute en haut et le tableau de signes qui se remplit en bas ; le dauphin devient bleu dans l'air et d'une autre couleur dans l'eau ».

1. **Format 9:16, environ 45 s, une seule idée.** Aucun calcul : on VOIT la notion.
2. **En HAUT, l'image concrète qui bouge** (un animal, un objet, un lieu de La Réunion) ; **en BAS, l'objet mathématique qui se remplit EN MÊME TEMPS** (tableau, droite graduée, schéma).
3. **Le geste de l'image et la case qui se remplit sont SYNCHRONES.** L'œil doit pouvoir descendre tout droit de l'un à l'autre : par exemple, le dauphin passe exactement au-dessus de sa colonne, et un curseur relie les deux.
4. **Un code couleur partagé** entre l'image et les maths : le dauphin est bleu dans l'air, comme le « + » ; il est orange dans l'eau, comme le « − ». La paysage de la même notion garde ce même code.
5. **Une voix courte, validée à deux** (voir `script-video-se-valide-a-deux`), et chaque mot dit est écrit à l'écran.
6. **Le short finit par une question chiffrée à laquelle on répond en commentaire** (« Combien de secondes le dauphin est-il dans l'air ? »). Pas d'annonce d'objectifs.
7. **Il accompagne une paysage de la même notion**, qu'on publie AVANT lui.

## Workflow voix (téléphone) — OPTIONNEL, seulement notions phares / voix d'élèves

⚠️ Par défaut on publie **muet + texte** (voir plus haut). Ce workflow ne sert que si on veut ajouter une voix a posteriori.

1. Rendre la vidéo **muette** et la regarder une fois en entier.
2. Enregistrer au **téléphone** (app Dictaphone) en la regardant : mode avion, pièce calme, téléphone à ~20 cm. Dire **« top »** pile quand le titre d'accueil apparaît → point de synchro.
3. Transférer (câble ou Drive) → **Clipchamp** : glisser vidéo + audio, caler sur le « top », couper le « top », exporter.
4. Si la voix déborde sur un écran : **on ne recoupe pas l'audio** — on allonge le `wait()` dans le script et on re-rend. La vidéo s'adapte à la voix, jamais l'inverse.

## Convention de nommage du fichier vidéo

```
eleveai-<matiere>-<classe>-<notionId en tirets>.mp4
```
- **Toujours** ce format, même si le fichier vit déjà dans un dossier `6e/` : le nom doit rester auto-explicatif hors du repo (Téléchargements, Clipchamp, téléphone, YouTube).
- **Aucun accent, aucun espace, aucune majuscule** (`posé`→`pose`) : ça casse sur YouTube/URL/Windows.
- **Coller au notionId** (le nom de la banque), pas à une version raccourcie : c'est la colonne vertébrale banque → fiche → vidéo → coach. Ex. notion `entier_calcul_pose` → `eleveai-maths-6e-entier-calcul-pose.mp4`.
- Obtenu directement au rendu via `-o` (voir étape 4).

## Miniature YouTube (style « cahier », REGISTRE)

`manim/miniature.py` = un **registre** : chaque notion est une entrée `NOTIONS[<nom>]` (badge, titre, taille du titre, sous-titre, fonction `accroche`). Style figé « cahier » : fond papier à carreaux clair, badge bleu nuit `MATHS · <classe>`, titre bleu nuit (Arial Black), sous-titre, **accroche visuelle propre à la notion**, Ti-Margo à droite, **signature humaine** bas-gauche (photo ronde de Frédéric `public/images/avatar-frederic-Lacoste.jpg` + « Frédéric, ton prof » + `eleveai.fr`).
- `python manim/miniature.py` → génère **toutes** les miniatures du registre.
- `python manim/miniature.py <préfixe>` → seulement celles dont le nom contient `<préfixe>`.
- **Ajouter une notion** = ajouter une fonction `acc_xxx(d)` + une entrée dans `NOTIONS`.
⚠️ Miniature perso = **compte YouTube vérifié** (numéro de téléphone). Elle se change à tout moment, même après publication (Studio → Contenu → la vidéo → Miniature → Enregistrer).

## Production EN LOT (l'échelle — décidé le 13/07)

Une seule personne (Frédéric) doit couvrir toutes les classes. On sépare **la machine** (auto) de **l'humain** (upload). L'IA génère et rend des **classes entières** ; Frédéric ne garde que l'upload YouTube + un SQL.

1. **Générer une classe** (IA, en une passe) : lire toutes les banques `lib/tutor-v4/questionBank/<classe>/maths/*.bank.ts` → écrire toutes les fiches `lib/fiches/maths-<classe>-<notion>.tsx` + tous les scripts `manim/scripts/<classe>/<notionId>.py` + les entrées miniature (`NOTIONS`).
2. **Rendre en lot** (la nuit) : `python manim/render_all.py <classe>` rend TOUTES les vidéos de la classe en 1080p60 au bon nom. `--draft` pour vérifier vite, `<filtre>` pour une sous-partie.
3. **Miniatures en lot** : `python manim/miniature.py`.
4. **Upload** (Frédéric, depuis le téléphone possible) : publier les mp4 muets sur YouTube (playlist par classe).
5. **Brancher** : une entrée `VIDEOS_FICHES` par vidéo dans `app/sitemap.ts`, + une ligne `notion_ressources` par vidéo (`/admin/ressources` ou un INSERT SQL groupé).

**Prioriser par la data** : ne pas pré-produire 180 vidéos. Faire les notions les plus cherchées/utilisées, laisser le SEO + les stats du coach guider l'ordre.

## Conventions YouTube

- **Titre** : `Maths <classe> · <Titre de la notion> — EleveAI` (ex. `Maths 6e · Le calcul posé — EleveAI`)
- **Description** : 1 phrase d'accroche + lien vers la fiche (`https://www.eleveai.fr/fiches-cours/maths/<classe>/<notion>`) + lien vers le coach (`https://www.eleveai.fr/coach-ia/maths?classe=<classe>`) + « Fait à La Réunion 🌋 »
- **Playlist** : une par classe (`Maths 6e`, `Maths 5e`, …)
- **Visibilité** : publique (la machine à contenu = le marketing)

## Checklist finale

- [ ] Tous les `microId` de la banque couverts (mapping en tête du script)
- [ ] Mêmes exemples que la fiche
- [ ] **Un visuel par écran + le défi dessiné** (« plus c'est visuel, mieux c'est »)
- [ ] **Muet + texte** : le texte à l'écran porte l'explication (étapes + pourquoi)
- [ ] Margouillat sur chaque écran, couleurs de `charte.py`
- [ ] **La ceinture est affichée** (échelle sur la page de garde, badge dans un short)
- [ ] Rendu 1080p60 (`-qh` via `render_all.py`) + miniature générée
- [ ] Titre/description YouTube conformes (sans chevrons `< >`), playlist par classe
- [ ] URL dans `/admin/ressources` (badge ▶) + entrée `VIDEOS_FICHES` du sitemap

---

# Série « Les maths en vrai » (format terrain 974, HORS banques)

Deuxième format, distinct des vidéos de notions ci-dessus : des **simulations animées** d'un phénomène de La Réunion, avec les maths cachées derrière (l'eau → foehn + proportionnalité ; le lait → % + proportionnalité). **Pas de notionId, pas de banque, pas de fiche.** C'est la série marketing/culture, branchée sur l'accueil (`components/accueil/MathsEtReunion.tsx`), playlist YouTube **« Les maths en vrai »**.
⚠️ Ne PAS confondre avec « Maths Réel · 974 » (`/maths-974`) qui est le carnet de TERRAIN réel (vraies vidéos tournées sur place) — deux marques séparées.

## Le processus (idée → YouTube)

1. **L'idée** : un phénomène 974 + les maths derrière.
2. **Le script** : `manim/scripts/974/<sujet>.py`, DEUX scènes dans le même fichier — `Xxx974` (16:9 YouTube ~1 min 30) + `Xxx974Short` (9:16 Shorts/Insta). Le Short impose son cadre dans `__init__` : `config.frame_height = 8.0 ; config.frame_width = 4.5` AVANT `super().__init__()` (sinon `-r` ne change que les pixels, pas le cadre logique → texte qui déborde).
3. **Brouillon** `-ql` (480p) → **vérif visuelle** en extrayant des images (ffmpeg) à chaque écran → corriger chevauchements/débordements.
4. **Rendu final** `-qh` (1080p60), nom `eleveai-maths-974-<sujet>`.
5. **Miniature** : entrée dans le registre `manim/miniature.py` (badge « LA RÉUNION · EN VRAI »).
6. **Upload** (Frédéric) : playlist « Les maths en vrai ».
7. **Accueil** : coller l'URL dans `EPISODES` de `MathsEtReunion.tsx` (`url: null` = carte « bientôt »).

## Standard d'effets (validé par Frédéric le 15/07/2026)

Trois règles nées de ses retours — **la barre de qualité de la série** :

1. **Animations VARIÉES** — jamais tout en `Write` (lettre par lettre, ça lasse). Une palette qui **tourne** à chaque texte : glisse (gauche/droite), grossit (`GrowFromCenter`), pop (fade+scale), fondu (haut/bas). + emphase sur l'élément clé : `Indicate` / `Flash` / `Circumscribe` / `.animate.scale()` / `Transform`.
2. **Légendes DISTRIBUÉES** — jamais 3 phrases qui se réécrivent sur la même « 2ᵉ ligne » sous le titre. Chaque légende **change de place** (coins, bas…) ET d'animation, posée **près de l'action** qu'elle décrit. Exception : sous le titre (centré) si sa place auto tombe sur un dessin.
3. **VRAIS défis** — pas de calcul évident (×3, une division). Un problème **à 2 étapes** ancré 974 (lait : 250 L/jour + fromage 500 g → 50 fromages ; eau : toit 100 m² × 2 000 mm → 200 000 L → 40 citernes).

## Les helpers (dans la classe de base de chaque script)

Réutiliser tels quels d'un épisode à l'autre (présents dans `lait_reunion.py` et `circulation_eau.py`) :
- **`anim_entree(m, mode=None)`** → une animation d'apparition qui **change à chaque appel** (palette tournante). `mode="grow"` pour forcer.
- **`legende_mobile()`** → renvoie `dire(texte, size, couleur, mode=None, pos=None)` : une légende à la fois, **place qui tourne + anim qui varie**. `pos=(x,y)` force la position, `mode=` force l'anim.
- **`titre_ecran(texte)`** : les titres alternent aussi leur entrée (Write / glisse / grossit).

⚠️ **Pas d'emoji dans les `Text` Manim** (ex. ⏸) : la police ne les rend pas → petits carrés. Texte simple uniquement.

## Checklist « en vrai »

- [ ] 16:9 ET 9:16 rendus (Short = cadre imposé dans `__init__`)
- [ ] Animations variées (helpers `anim_entree` / `legende_mobile`), aucune légende qui chevauche titre/dessin
- [ ] Défi à 2 étapes, ancré 974, réponse dans la correction
- [ ] Miniature registre + margouillat sur chaque écran + couleurs `charte.py`
- [ ] URL collée dans `MathsEtReunion.tsx` (PAS dans `maths_974` — marque séparée)

## Code Python à l'écran (20/10)
- Police `font="Consolas"` (testée : bien plus lisible que Courier New, 0 barré).
- ⚠️ `Text` supprime les espaces de début de ligne : l'indentation disparaît. Une ligne = un Text, aligné à gauche, puis décalé de (nombre d'espaces) × la largeur d'un caractère Consolas.

## ⭐⭐ Les mathématiques sont TRANSVERSALES (Frédéric, 20/10/2026 — « je le répète »)
- Chaque vidéo montre que ces maths servent AILLEURS : musique, cinéma, culture, géographie, histoire, sport, santé, écologie, économie, numérique, sciences, agriculture, transports, La Réunion.
- Un MÉTIER porte la situation (évoquer des vocations), filles et garçons : ingénieure du son, monteur, géographe, historienne, vétérinaire, technicien, data analyst…
- ⭐ 08/11/2026 : LE MÉTIER SE PREND DANS LA MATRICE MÉTIERS (`lib/matrice/metiers.ts`). Avant d'écrire une voix : `npx tsx scripts/metiers-pour-video.ts <classe> <notion>` ; prendre un métier qui n'est PAS « déjà en vidéo », puis marquer `V` sur son lien dans `lib/matrice/metiers-college.ts` (6e, 4e). Le coach montre les mêmes métiers (« 💼 À quoi ça sert ? »).
- Un domaine, un métier et une problématique DIFFÉRENTS d'un épisode à l'autre dans un même lot (décider, prévoir, contrôler, choisir, juger une affirmation, évaluer un risque).
- **DONNER ENVIE** (le but, 20/10/2026) : beaucoup de jeunes doutent de leur avenir. Chaque vidéo ouvre une porte : un métier réel et accessible, des gens qui leur ressemblent, d'ici, et des maths qui servent à quelque chose qui compte. Ton concret, respectueux et plein d'élan, jamais moralisateur.
- **LES CENTRES D'INTÉRÊT, POUR CHAQUE NOUVELLE VIDÉO** (24/10/2026, Frédéric : « le plus important est de créer des vidéos en connaissant les centres d'intérêt multinationaux par tranche d'âge » ; « on oublie les anciennes, on applique la règle aux nouvelles »). Avant d'écrire la voix : choisir 1 à 3 centres dans la liste FERMÉE `lib/videos/centres-interet.ts` (18 centres, chacun avec ses tranches d'âge), adaptés à l'âge de la classe ; les noter dans le manifeste, champ `"centres": ["sport", "musique"]` ; varier les centres d'un épisode à l'autre dans un même lot. `npx tsx scripts/taguer-centres-interet.ts` les rassemble dans `lib/videos/centres-interet-videos.json` (pour l'accueil « choisis tes passions », plus tard).
- **⛔⛔ LE CENTRE SE VÉRIFIE PAR ÂGE, PAS SEULEMENT DANS LA LISTE** (Frédéric, 15/11/2026 : « les centres d'intérêts doivent être vérifiés par âge »). Un centre de la liste fermée n'est pas valable à tout âge : chaque entrée de `lib/videos/centres-interet.ts` porte ses `tranches` (`6-8` = CP-CE2, `9-11` = CM1-6e, `12-14` = 5e-3e, `15-18` = lycée). `reseaux-sociaux`, `cinema-series` et `argent-budget` n'ouvrent qu'à 12-14 ans ; `animaux` et `cuisine` se ferment au lycée ; `musique`, `jeux-video`, `meteo-climat` et `sciences` ne commencent qu'à 9-11 ans. Avant d'écrire une voix, et avant de valider un lot : **vérifier chaque centre contre la tranche de la classe** avec `node scripts/verifier-centres-age.mjs [manifeste.json …]` — il doit afficher « 0 centre hors tranche ». Le sujet lui-même se prend dans la réserve par âge `manim/centres-interet-par-age.md` (sujets, problématiques, métiers et ton de la tranche), jamais au hasard.
- **QUEL DÉCOR POUR QUEL ÂGE ET QUEL PAYS** (23/10/2026) : la réserve de sujets est dans `manim/centres-interet-par-age.md` (tranches d'âge, sujets communs aux pays qui enseignent en français, touche locale en variable, ce qu'on évite).

## ⭐⭐ Les QUESTIONS-PAUSES (Frédéric, 23/10/2026 — pour TOUTES les nouvelles vidéos)
Pourquoi : dans deux ans, une IA produira des vidéos en masse. EleveAI se distinguera par des vidéos qui font AGIR l'élève et qui sont reliées à son coach. On commence maintenant, avec chaque nouvelle vidéo.
- **Paysage : 2 ou 3 questions-pauses** réparties dans la vidéo (après la méthode, après le piège), EN PLUS de « À toi de jouer ». Chacune : un écran « ⏸ Question ! » avec la question courte et 3 choix A / B / C (un seul juste, les leurres = les erreurs typiques de la micro), la voix dit la question puis « Mets pause, et choisis ! », un compte à rebours visible de 5 s (3 s dans un short, décidé le 24/10), puis la bonne réponse s'allume (agrandir puis rétrécir) avec UNE phrase d'explication. Voix = écrit, comme toujours.
- **⛔ La bonne réponse change de place : A, B ou C, pas toujours B** (Frédéric, 09/11/2026). Le 09/11, sur les 899 questions du manifeste, la bonne réponse était B 512 fois (57 %), A 292 fois, C seulement 95 fois : un élève qui répond toujours B gagne trop souvent. Désormais, pour chaque question-pause (paysage ou short, Manim ou dessin animé) : **tirer au hasard la place de la bonne réponse** (A, B ou C) AVANT d'écrire la voix ; dans une même vidéo, pas deux fois la même lettre de suite ; sur une série, environ un tiers de A, un tiers de B, un tiers de C. Ne pas ranger les choix par ordre croissant (la bonne réponse finit souvent au milieu) : ordre des leurres au hasard aussi. La voix, l'écran (la lettre qui s'allume) et le champ `reponse` du manifeste (0 = A, 1 = B, 2 = C) disent la même lettre. Les vidéos déjà faites restent telles quelles.
- **Short : 1 question-pause** au milieu (jeu, surprise), compte à rebours de 3 s, en plus de la question en commentaire à la fin.
- **Manifeste** : chaque vidéo porte un champ `questions` = `[{ "t": "MM:SS" (début de l'écran question), "question": "…", "choix": ["…","…","…"], "reponse": 0|1|2, "explication": "…" }]`. Plus tard, le lecteur du site (R2) s'arrêtera tout seul à `t`, posera la question en boutons et enregistrera la réponse dans le suivi de l'élève : c'est ce qui rendra nos vidéos différentes d'une vidéo d'IA.
- Les questions reprennent les erreurs typiques de la micro (`microSkills.ts`) et le vocabulaire du coach : la vidéo prépare la série d'exercices.

## ⭐ La FICHE YOUTUBE à côté des vidéos (Frédéric, 23/10/2026)
Chaque dossier d'épisode de `manim/sorties/` contient `fiche-youtube.md` (paysage puis short : fichier, miniature, titre, description avec chapitres, tags), générée depuis le manifeste par `python scripts/fiches-youtube.py [filtre]`. À relancer dans la passe finale de chaque lot (après le manifeste) : plus besoin de refaire titre, description et tags au moment de publier.

## ⛔ « Ce que tu as appris » : titre EN HAUT ET CENTRÉ, toujours (Frédéric, 24/10/2026 : « ça sera toujours pareil »)
Dans toutes les vidéos (paysages et shorts), l'écran « Ce que tu as appris » a son titre en haut de l'écran, centré ; les points viennent dessous. Rien à moitié effacé ne traîne sur cet écran.

## ⛔ RIEN NE DOIT ÊTRE ROGNÉ (Frédéric, 24/10/2026 : « relis bien tes écrans pour ne pas rogner »)
Marge d'au moins 3 % de la largeur sur les QUATRE côtés pour tout ce qui est dessiné : cartes des figures (leurs coins arrondis compris), textes, boutons des questions, Ti-Margo. Contrôle obligatoire après chaque rendu : `python scripts/verifier-bords-video.py <video.mp4>` doit afficher « 0 instants qui touchent un bord » (le fondu noir ne compte pas). Le premier épisode lycée avait la carte du graphique collée au bord gauche (coins coupés).
L'écran de fin « Entraîne-toi sur eleveai.fr » est PARFAIT (24/10) : on garde son style, on y ajoute seulement les gestes de la phrase de fin du 05/11 (voir en tête de ce fichier). Depuis le 21/11, il est dans `manim/fin_commune.py` (`ecran_fin`) : on l'appelle, on ne le recopie plus.

## ⛔ SYNCHRO VOIX / ÉCRIT : 0 s D'AVANCE (Frédéric, 24/10/2026 : « pour plus tard, ne dépasse pas 0 »)
- Un nombre, une étiquette ou un mot n'apparaît JAMAIS avant que la voix le dise : avance tolérée = **0 s**. Les écarts relevés le 24/10 (étiquettes ~1 s en avance dans le lot J2) ne doivent plus exister.
- Retard toléré après le mot dit : **0,4 s au plus** (cas relevés : 0,3-0,4 s dans le lot G2).
- Pas de chevauchement, même bref (0,4 s dans un fondu du short 09 de 2de) : 0 s.
- Exception : les données d'une figure qu'on LIT (tableau, axes) peuvent être affichées d'un bloc — mais pas une réponse ou un résultat.
- Contrôle : le dry run ne doit signaler aucun RETARD ; vérifier sur la planche les écrans où un nombre apparaît.
- ⛔ PRÉVENIR AVANT DE RENDRE (Frédéric, 25/10 : « ça coûte beaucoup d'argent, les erreurs au départ ») : AVANT tout rendu HD, lancer l'audit automatique de synchro en dry run (modèle : section « AUDIT » de `manim/scripts/stmg/stats_lycee_j1_commun.py`, lancé par `AUDIT=1 python -m manim render --dry_run …`). Il doit afficher 0 ligne `AUDIT-AVANCE`. Chaque nouveau module commun (fractions, etc.) reprend cet audit dès le premier épisode. Corriger en brouillon coûte une minute ; refaire un rendu HD en coûte dix.
- Ordre de travail de chaque vidéo : voix + calage → dry run (0 RETARD, 0 AUDIT-AVANCE, BORDS=1 sans alerte) → planche basse définition → UN SEUL rendu HD → `verifier-bords-video.py` → planche finale.

## ⛔⛔ UN INSTRUMENT NE PROUVE RIEN TANT QU'ON N'A PAS REGARDÉ L'IMAGE (lot 4e/3e, 17/11/2026)
Trois fois le même jour, un outil a désigné un défaut qui n'existait pas, et les trois fois il aurait fait relancer des rendus HD. **Dix rendus évités en tout**, uniquement parce que quelqu'un a extrait l'image au lieu de croire le chiffre.

- ⭐⭐ **Le SOURCE n'est pas le RÉSULTAT.** « La surcharge manque dans le script » et « le MP4 est plus vieux que le commit » décrivent le source. « Le ✓ touche la dernière lettre » et « le MP4 ne correspond pas à ce qui a été rendu » décrivent le résultat. **Seul le résultat est un défaut, et il se mesure à l'image.** En 3e, neuf scripts n'avaient pas la surcharge du ✓ : sur les seize MP4, l'écart allait de 20 à 449 px, rien ne touchait. Zéro rendu nécessaire.
- ⚠️ **Trois valeurs qui se ressemblent trop sont un artefact, pas trois défauts.** Les faux chevauchements sortaient à −32, −33 et −37 px. Des défauts indépendants ne tombent pas si près.
- ⚠️ **Et le relevé fait À LA MAIN tombe sous la même règle.** Des quatre fausses alertes du jour, la plus coûteuse — sept MP4 déclarés périmés — ne venait d'aucun outil : c'était une comparaison de dates faite à la main, recopiée de bonne foi par trois sessions. Un raisonnement sur des métadonnées a l'air d'une vérification et n'en est pas une. La question reste la même, outil ou pas : **ai-je regardé la chose elle-même ?** Pour un défaut visible, c'est l'image. Pour la fraîcheur d'un MP4, ce sont le fichier et son log de rendu — pas une date de commit, qui n'est qu'un récit de plus sur le fichier. Une métadonnée n'est jamais la chose.

### ⛔ Un MP4 n'est pas périmé parce qu'un commit est plus récent que lui
Un commit **enregistre** un contenu, il ne l'écrit pas : huit shorts de 3e écrits en une passe à 07:18:40 ont été commités ensemble à 07:32:13, et les cinq rendus faits entre les deux paraissaient en retard. Sept MP4 déclarés périmés, les seize étaient bons.
La bonne référence est le **mtime du `.py`**, et la preuve tient en trois points, les trois nécessaires :
1. `mtime(.py) < mtime(.mp4)` ;
2. le `.py` sur le disque est identique à HEAD — ce qui est commité EST ce qui a été rendu ;
3. le `mtime` du MP4 **coïncide avec un log de rendu** : c'est un rendu, pas une copie. C'est le point qu'on oublie, et `cp`/`mv` rafraîchissent un mtime sans rien rendre.

`python -X utf8 -I manim/poste2/verifier-fraicheur-mp4.py --serie <classe>` — il sert aussi de **contrôle de fin de lot** : après un lot, il doit afficher « 0 douteux ». Un rendu sauté en silence y apparaît, alors qu'un compte de lignes dans un log ne le voit pas.

- ⛔ **Corollaire : on ne modifie pas le source d'un script déjà rendu si on ne le re-rend pas.** Une retouche cosmétique rend son MP4 « douteux » pour toujours, et la session suivante relancera le rendu pour rien. Aucun outil ne peut distinguer une retouche d'un vrai changement — c'est à nous de ne pas lui mentir. La correction s'ajoute le jour où le script repart en rendu pour une autre raison ; en attendant, on l'écrit dans le fichier qu'on lira ce jour-là.

### ⛔ La coche ✓ des questions-pauses
Sur la carte gagnante, le ✓ se pose à 0,4 du bord droit alors que le gabarit étire le libellé jusqu'à 0,4 : sur un libellé long il touche la dernière lettre (« en vraie grandeu✓r »). `BORDS=1` ne voit rien — rien ne sort du cadre.
- ⚠️ **Ce n'est pas la longueur du libellé qui décide, c'est la largeur de la carte** (étroite dans un short). On applique la réserve de place partout : les libellés courts ne bougent pas, et les libellés écrits plus tard sont couverts.
- ⛔⛔ **En PAYSAGE la carte vient de `_carte_choix`, dans un SHORT de `_carte`.** Surcharger l'une pour l'autre ne fait **rien du tout**, et ça ne se voit qu'à l'image.
- Mesure : `python -X utf8 -I manim/poste2/verifier-coche-carte.py <mp4> <seconde>` (⚠️ `-X utf8` en plus de `-I`, sinon les accents font planter l'outil). Instant : `02b-reponse + 4 s` pour un short, le milieu de l'écran de réponse pour un paysage, lus dans le `.hd.log`. Trop tôt, on mesure une carte sans ✓.
- ⚠️ L'outil refuse de mesurer un écran **sans carte** (les écrans « Correction » n'en ont pas) : il prenait un nombre écrit en vert pour une coche.

### ⛔ Un lot de rendus : le vol d'entrée standard
Dans un `while read`, **toute commande lancée hérite de l'entrée standard de la boucle**. `manim` lit stdin, avale le début de la ligne suivante, et le chemin arrive amputé : un lot est mort sur « ume_pyramide_short.py » — six caractères mangés à « 4e_vol ». La panne se présente comme un fichier introuvable alors que c'est un vol de stdin.
**Remède : `< /dev/null` sur chaque commande du lot.** Et avant de lancer : relire le lot sans rien rendre (chemins résolus, scènes trouvées). Dix secondes contre vingt-et-un rendus perdus.

## ⛔⛔ UN INSTRUMENT DOIT DIRE **COMBIEN IL A REGARDÉ**, pas seulement ce qu'il a trouvé (série sinus-cosinus, 29/11/2026)

**Un zéro qui vient de n'avoir rien regardé est PIRE qu'une alerte fausse : il clôt le
sujet.** Une alerte fausse se vérifie et se corrige ; un zéro est reçu comme une bonne
nouvelle, et on passe à la suite.

**Le cas qui l'a imposé.** Un outil neuf de contrôle du temps de lecture annonçait
« ✅ 0 bloc » sur les quatre shorts d'une série. Il ne lisait que les appels
`self.t("…")` — or les shorts écrivent leurs textes par `para([...])` et par un helper
de socle. Il n'avait donc rien mesuré du tout, et **ce zéro allait servir à valider trois
HD déjà rendus**.

⭐ **Ce qui l'a attrapé n'est pas le verdict, c'est le COMPTE** : l'outil affichait aussi
le nombre de blocs mesurés par épisode, et « 0 bloc » à côté d'un ✅ ne pouvait pas être
vrai pour un short qui a trois écrans de texte.

**La règle, pour tout instrument de cette maison :**
1. il affiche **le nombre d'objets qu'il a examinés**, pas seulement ses alertes ;
2. devant un zéro, on demande d'abord « sur combien ? », jamais « tant mieux » ;
3. un compte qui tombe à zéro, ou qui s'écarte de ce que le contenu laisse attendre, est
   une panne de l'instrument jusqu'à preuve du contraire.
4. ⭐⭐ **et le jour où on le RÉTRÉCIT pour tuer un faux positif, le rétrécissement se
   DÉMONTRE et se COMPTE.** C'est le cas symétrique, et il est plus dangereux que les
   trois premiers parce qu'il se présente comme une amélioration : une alerte gênante
   disparaît, le verdict passe au vert, et personne ne demande ce qui a cessé d'être
   regardé. Les deux gestes obligatoires, faits sur `temps-de-lecture-trigo.py` le 29/11
   (109 étiquettes de figure écartées d'une mesure de temps de lecture) :
   - **relire TOUTES les chaînes qu'on écarte avant de les écarter** — on écarte une
     famille entière parce qu'on a vérifié qu'elle ne contient pas ce qu'on cherche
     (ici : aucune des 109 n'est une phrase, la plus longue fait trois « mots »), jamais
     parce qu'une alerte dérange ;
   - **afficher le compte de ce qui est écarté, et avec quel nom**, à côté du verdict —
     et distinguer dans la sortie *« examiné »*, *« écarté pour cause connue »* et
     *« pas su lire »*. Confondre les deux derniers fait tomber la couverture et rend
     l'avertissement permanent ; un avertissement permanent ne se lit plus.

⚠️ C'est la même famille que l'audit qui ne voyait pas les `⩽` : l'instrument tourne, ne
trouve rien, et son silence est pris pour une garantie. Voir aussi le § ci-dessus :
un instrument ne prouve rien tant qu'on n'a pas regardé l'image.

## ⛔⛔ UNE MINIATURE NE DONNE PAS LA RÉPONSE — et c'est pire qu'un écran (29/11/2026)

La règle « un écran ne donne pas la réponse de sa question-pause » est connue. **Personne
ne l'avait appliquée à la MINIATURE**, et c'est pourtant là qu'elle mord le plus fort :
un écran fautif se lit *pendant* la vidéo, une couverture se lit **avant**. L'élève
rencontre la réponse sans avoir rien reçu en échange.

**La règle, pour toutes les miniatures du site :**
1. une vignette se relit **contre les bonnes réponses de sa vidéo**, une par une, avant
   d'être fabriquée — pas après ;
2. le critère n'est pas « aucun mot commun » mais **« aucune carte n'est réfutable depuis
   la couverture »**. ⭐ Une couverture qui pousse vers un **leurre** est bonne : elle
   installe le réflexe que l'épisode va casser. C'est le bon sens de l'erreur ;
3. ⛔ **et il faut compter la réponse qui est à UNE LIGNE DE CALCUL de la couverture**,
   pas seulement celle qui y est écrite.

⚠️ **Les trois cas qui ont fondé la règle**, sur la série sinus-cosinus :

- **E3** — la couverture allait porter « f '(x) = cos x − sin x ». La réponse de sa
  question est « en π/4 » : depuis cette dérivée, elle est à **une ligne**. Rien ne
  l'aurait signalé, puisque aucun mot n'est commun. Remplacée par le GESTE (« s'annuler
  ET changer de signe »), qui ne nomme aucune abscisse.
- **S2** — son écran `01-image` montre l'arc de `cos x ≥ 0`, c'est-à-dire **sa réponse**.
  ⭐ C'est assumé DANS la vidéo, et c'est juste : l'image enseigne en dix secondes, la
  question vérifie qu'on a regardé. ⛔ Sur une COUVERTURE ce n'est plus la même chose. La
  vignette dessine un autre cas, `cos x ≥ 1/2` : même geste, aucune carte réfutée.
- **E3 de la série continuité** (27/11, le précédent) — la couverture disait
  « STRICTEMENT » et la réponse était « strictement monotone ». **25 % de mots communs,
  donc sous le seuil de l'instrument**, et pourtant à corriger : un instrument qui compare
  des MOTS ne voit pas qu'une couverture *installe* une réponse. ⛔ Un chiffre sous le
  seuil n'innocente pas.

⭐ **Deux défauts de miniature que seul l'ŒIL a vus**, et qui valent pour tout le site :
- un **titre trop long est rétréci EN SILENCE**. Mesurés avant pose : « SANS APPRENDRE LE
  MOINS » sortait à **1152 px** pour un cadre de 880, « ÉTUDIER UNE FONCTION » à 1000.
  ⭐ Les modules de miniature portent déjà une sonde (`textlength` avant `construire`) :
  elle ne sert que si on la lit ;
- un texte posé dans le coin bas-droit tombe **derrière Ti-Margo**. Le « 1/2 » de S2 était
  écrit, présent dans le PNG, et **illisible**. ⛔ Aucune mesure de largeur ne le dit —
  c'est la famille du « un SVG coupe ce qui dépasse ». **On regarde les images, toutes.**

⚠️ Et deux champs DISTINCTS au registre, à remplir tous les deux : `poster` (le `.png`,
l'aperçu du lecteur) et `vignette` (le `.webp`, servi dans la galerie `/video` et les
listes — « la PREMIÈRE chose que l'élève lit, avant d'avoir cliqué »). ⛔ Rien à voir avec
une miniature YouTube : la publication n'est pas notre affaire.

## ⛔⛔ LES MATHS EN VRAI RENDU LaTeX (Frédéric, 06/12/2026)

Frédéric : « dans les vidéos il est important d'avoir rendu latex vrai ecriture de maths ! » — et : « il y a une commande sur manim ».

- Dans toute NOUVELLE vidéo Manim, une formule (intégrale avec ses bornes, fraction, exposant, exp, ln, dérivée) s'écrit avec
  `MathTex(...)` (ou `Tex(...)` pour du texte mêlé de maths), plus avec `Text` ni avec le `formule()` de `exp_commun.py`.
- **Il faut LaTeX sur le poste.** Poste 1 : MiKTeX installé le 06/12/2026. Sur un autre poste (le poste 2), l'installer une fois :
  `winget install MiKTeX.MiKTeX`, puis vérifier `latex --version` et `dvisvgm --version`. Sans LaTeX, `MathTex` plante au rendu :
  on le dit à Frédéric, on ne revient pas à `Text` en silence.
- ⚠️ L'audit de synchro (`AUDIT=1`) ne lit que les `Text` : il ne voit pas les nombres d'un `MathTex`. Le calage mot à mot reste
  fait à la main (`montrer`, un `MathTex` par morceau dit) et se vérifie sur les images.
- Les vidéos déjà rendues ne sont pas refaites pour cela.
