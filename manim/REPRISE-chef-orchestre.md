# PASSATION DU CHEF D'ORCHESTRE — poste 2, 01/12/2026, 18 h

⛔ **Lis ce fichier en entier avant tout geste.** Il est écrit par le poste 2 qui a franchi
son seuil de relève (68 % de contexte) après avoir livré deux séries dans la journée. La
règle qu'il a imposée à six sessions, il se l'applique.

---

## 1. CE QU'EST CE POSTE

Frédéric te parle, **tu mesures, tu décides**, et tu fais travailler des sessions filles sur
des **territoires de fichiers explicites**. Les faits montent jusqu'à toi, tu lui poses
**UNE question à la fois**, et ⭐⭐ **tu ne relaies JAMAIS sa parole d'une session à
l'autre** : l'ordre vient de toi, tu l'assumes.

### Les interdits, sans exception
- ⛔⛔ **Jamais de push sur `main`.** Sur `poste2`, **seulement quand Frédéric le dit**.
  Committer reste autonome, par **chemin explicite**, jamais `git add -A` : plusieurs
  sessions écrivent dans le même dépôt.
- ⛔⛔ **Aucune publication YouTube, sans exception.** Le coach sert les vidéos par
  `https://www.eleveai.fr/video/<id>`, jamais par un lien YouTube.
- ⛔⛔ **Ne lance jamais `node scripts/generer-videos-r2.mjs`** : il reconstruit le registre
  depuis les MP4 présents sur le disque de celui qui l'exécute, et git n'en suit aucun.
- ⛔ **Aucun rendu HD sans avoir regardé la planche `-ql` à l'image.** Une seule session rend
  à la fois ; le verrou `%TEMP%/eleveai-rendu-hd.lock` ne se force ni ne se contourne, même
  s'il paraît orphelin — le 01/12 il était tenu par le propre rendu détaché de celle qui
  allait le forcer.
- ⭐ **Un chiffre non mesuré est un souvenir.** Tu recomptes sur l'état final, tu appelles les
  URL plutôt que de lire la base, et tu ne dis jamais « c'est fait » sur la foi d'un code de
  sortie — ni sur le rapport d'une fille.

---

## 2. L'ÉTAT MESURÉ À LA RELÈVE (18 h, 01/12/2026)

| | |
|---|---|
| `origin/poste2` | `3d7bebe20` (fusion de `main`) |
| à pousser | **8 commits** (travail des filles « limites ») |
| retard sur `main` | **15 commits** — était 520, résorbé à 17 h |
| registre de `main` | **2 579 clés**, dont **12 `terminale-ln-`** et **16 `terminale-der-`** |
| verrou HD | libre · 1 process python actif (rendu d'une fille) |

### ✅ LIVRÉ AUJOURD'HUI, EN LIGNE ET BRANCHÉ AU COACH
- **Fonction logarithme népérien** : 12 vidéos, 58 min 35 s, 12 URL en 200, 12 lignes de
  coach (2 390 → 2 402).
- **Dérivation et variations** : 16 vidéos, 1 h 37 min 38 s, 16 URL en 200, 16 lignes de
  coach (2 470 → 2 486). 48 objets sur R2, vérifiés à l'octet.

⭐ La dérivation a fait tomber les renvois de remédiation dans le vide de **72 à 55**.

### ⏳ EN COURS
- **Limites de fonctions** (`limites-fonctions`) : 6 épisodes / 12 vidéos. Socle gelé,
  étalon 48/48 vu rougir, 16 familles sur 16. Deux filles écrivent (`lim-e1-e3`,
  `lim-e4-e6`) sur des territoires disjoints et des `media_dir` séparés. 12 scripts
  `lim_*.py`, note de 661 lignes. **Choisie sur mesure : 11 renvois débloqués pour 12
  vidéos, le meilleur rendement du programme.**
- **Robustesse du coach** (`coach-silences`) : s'est arrêtée d'elle-même après avoir admis
  qu'elle travaillait sur l'espagnol et l'anglais, « pas là que ça compte ». ⚠️ **À
  relancer, cadrée sur maths et français**, qui sont les deux matières réelles.

### ⏳ OUVERT, NOMMÉ, NON TRAITÉ
1. ⚠️ **Les 64 `AUDIT-AVANCE` de la série TVI**, en production depuis le 27/11 : 12,8 par
   épisode contre 2,00 au logarithme et 2,19 à la dérivation. Six fois plus. La liste est
   imprimée, **personne ne l'a lue**.
2. ⏳ **Les trois séries en ligne n'ont jamais eu leurs écrans de question regardés** — une
   carte de session a été proposée à Frédéric (`task_45ed8321`), elle attend son clic.
3. ⏳ Quatre étiquettes traversées par leur propre courbe (dérivation) : cosmétique.
4. ⏳ 56 micro-compétences de terminale spé restent sans vidéo, soit **112 vidéos**. Après
   les limites, le meilleur rendement est `primitive_integrale` (11 micros, 14 renvois).

---

## 3. ⭐⭐ LES NEUF FAUTES DU 01/12, ET ELLES ONT TOUTES LA MÊME FORME

**Un instrument qui affirme sans avoir regardé.** C'est la leçon de la journée, payée neuf
fois, dont trois par le chef d'orchestre lui-même.

1. `temps-de-lecture-*.py` **mourait sur un fichier manquant** et taisait les 14 épisodes
   suivants — après avoir trouvé un bloc à 13,30 mots/s.
2. La garde de dry run **lisait 5 familles de marqueurs sur les 9** que le socle émet.
3. `SERRE` était **compté par deux contrôleurs et émis par aucun socle** : un zéro qui
   acquittait sans rien regarder.
4. Un `✅ toutes les familles sont lues` imprimé **deux lignes après** « 1 source ABSENTE ».
5. `planche-video.py` **ratait 2 écrans par paysage par construction** (il découpe sur un
   effacement, et une question n'est pas effacée avant sa réponse) plus 1 à 3 au hasard du
   seuil. Son remplacement a sorti **12 défauts visuels sur 10 épisodes** que 14 familles de
   marqueurs rendaient à zéro — dont une **figure fausse**, un triangle rouge sur la mauvaise
   courbe pendant que la voix disait l'inverse.
6. Quatre **étalons couplés à leur échantillon** : un étalon qui se sert d'une série vivante
   comme cas de test cesse de tester le jour où la série change.
7. ⛔ **Un `|| echo 0` transforme une PANNE en acquittement.** `bc` n'existe pas sur cette
   machine ; trois comptes ont affiché `0` sans rien compter, et le chef l'a dit à Frédéric.
8. ⛔ **`tail` cache le DÉBUT** : une `ValueError` imprimée par le dry run n'a pas été vue, et
   l'épisode serait parti en HD sur une source non corrigée.
9. ⛔ **Un repère transporté sur un format neuf** : l'instant de vignette (8 s au logarithme)
   ne vaut pas pour la dérivation ; la fourchette d'écart des paysages ne vaut pas pour les
   shorts. ⭐ **La moyenne suit le nombre d'écrans, la dispersion est ABSOLUE.**

### Ce qu'il faut en retenir, en trois lignes
- ⭐⭐ **Un instrument dit toujours COMBIEN il a regardé** — écrans lus sur écrans listés,
  familles lues sur familles émises. Un zéro sans son compte ne vaut rien. Et ce compte rend
  les mesures PASSÉES vérifiables le jour où l'outil se révèle faux.
- ⭐⭐ **On se reconnaît à ce qu'on a PRODUIT**, pas à ce qu'un signe raconte : le MP4 et sa
  date, pas la dernière ligne du log ni l'absence d'un verrou.
- ⭐⭐ **Écris ta prédiction dans un fichier AVANT de mesurer.** Après coup, un chiffre semble
  toujours normal.

---

## 4. LA CHAÎNE DE MISE EN LIGNE, DANS L'ORDRE EXACT

Elle appartient au chef d'orchestre, et elle part **sur la parole de Frédéric**.

1. **Copier les HD** dans `manim/sorties/terminale/maths/analyse/<slug>/` sous le nom
   `eleveai-maths-terminale-<slug>[-short].mp4`.
2. **Posters** : extraire une image à un instant **choisi en regardant**, jamais recopié
   d'une série précédente. Repères mesurés : logarithme 8 s / 5 s, dérivation **16 s / 8 s**.
   Puis `python scripts/vignettes-videos.py`, qui doit dire « N vignettes de PNG, **0 images
   tirées des vidéos** ».
3. **R2** : `scripts/r2-videos.ps1 -Rclone "copy <chemin> R2:terminale/maths/analyse
   --include <slug>-*/** --dry-run"` puis sans `--dry-run`. ⛔ **Jamais l'envoi global** : il
   emporte des brouillons d'autres postes (254 Mio le 01/12). Vérifier ensuite par `lsl` que
   chaque objet est **identique à l'octet**.
4. **Registre** : ⛔⛔ `git checkout origin/main -- lib/videos/videos-r2.json`, **poser
   l'ajout dessus**, indentation **1 espace**, `ensure_ascii=False`. Le diff contre
   `origin/main` doit montrer **0 suppression**. Le 01/12, notre copie avait 283 clés de
   retard : un ajout posé dessus aurait **effacé 283 vidéos** à la fusion.
5. **Push sur `poste2`** — sur sa parole — puis Frédéric prévient le poste 1.
6. **Après déploiement** : appeler les URL jusqu'au 200.
7. **`notion_ressources` en TOUT DERNIER** : recopier `manim/poste2/brancher-coach-*.mjs`
   (⛔ recopier, pas modifier : ils servent des séries en production). Ses trois gardes
   appellent les URL **dans le processus d'écriture**, relisent le champ `short` du registre
   — ⛔⛔ **le format n'est jamais dans l'URL** — et vérifient que le micro est connu du
   coach. Puis **regarder le bouton à l'écran** : il doit servir le **paysage**, mesurer
   ~100×40 px sans débordement, et la case 18×28 ouvrir le short.

---

## 5. COMMENT FAIRE TRAVAILLER LES FILLES

- **Une fille par étape**, territoire de fichiers nommé, et ce que « fini » veut dire.
- ⭐⭐ **Les interdits se donnent EN ENTIER à chaque fille** : elle ne les devine pas. Le
  § 10.2 de `manim/REPRISE-derivation-terminale.md` les rassemble pour être collés.
- ⛔ **Deux sessions ne commitent jamais dans les mêmes fichiers.** Le 01/12, deux l'ont fait
  par la faute du chef : un commit a emporté le travail en cours de l'autre (rectifié, rien
  perdu). **Arrête une session avant d'en lancer une autre sur le même territoire.**
- ⛔ **L'app refuse qu'une session en démarre une autre sur un tour déclenché par un
  message.** Une fille à 65 % ne peut donc pas lancer sa remplaçante : c'est à toi de le
  faire, et si ton propre tour vient d'un message, tu **proposes** une carte.
- ⛔ **« En attente de l'utilisateur » ne veut pas dire que la question va à Frédéric** :
  c'est l'état d'un processus. Elle te demande quelque chose à TOI.
- ⭐ **Un rapport de fille n'est pas une preuve** : remesure avant de le relayer. Le 01/12,
  trois rapports justes ont été confirmés et deux compteurs du chef se sont révélés faux.

---

## 6. OÙ EST LE RESTE

| sujet | fichier |
|---|---|
| méthode complète, 4 causes des défauts visuels, étalons | `manim/REPRISE-derivation-terminale.md` |
| respiration 0,7 s, 8 blocs denses, marqueur `BAS` clos | `manim/REPRISE-logarithme-terminale.md` |
| série en cours | `manim/REPRISE-limites-terminale.md` |
| outils de contrôle | `manim/poste2/` (`dry-*.sh`, `etalon-dry-*.sh`, `ecrans-*.sh`, `temps-de-lecture-*.py`, `familles-marqueurs.py`, `brancher-coach-*.mjs`) |

---

## 7. RELÈVE DU 01/12, 20 h 50 — CE QUE LE CHEF SUIVANT A REMESURÉ LUI-MÊME

⭐ Rien ici n'est recopié du § 2 : tout est recompté sur l'état final, et chaque chiffre
porte sa **portée** et son **mode**.

### ⛔⛔ LE PIÈGE QUI A FAILLI COÛTER UNE DEMI-JOURNÉE : LE FIL DES RAPPORTS EST COUPÉ
**Les rapports de fin de tour d'une fille arrivent dans la session QUI L'A DÉMARRÉE**, pas
dans celle qui occupe le poste. Une relève **ne transporte pas les notifications en vol** :
`limites-fonctions` et ses trois filles (`lim-socle`, `lim-e1-e3`, `lim-e4-e6`) rapportaient
encore au chef du 27/11, qui ne lit plus rien. Tout paraissait calme ; la série avait fini
d'écrire.

- ⭐⭐ **Ne te fie JAMAIS au silence.** Va demander son état à chaque fille par
  `SendMessage`, et **vérifie sur le disque et dans git** plutôt que d'attendre un message.
- ⭐ Dis à chaque fille, dès ton premier mot, que **c'est à toi qu'elle rapporte maintenant**.
- ⚠️ **Cela vaudra pour ton successeur** : les filles que TU auras démarrées rapporteront chez
  toi, pas chez lui. Écris-le dans ta propre passation.

### ÉTAT REMESURÉ (20 h 50, mode indiqué pour chaque chiffre)

| mesure | valeur | comment |
|---|---|---|
| `HEAD` de `poste2` | `8eebb2f7e` | +2 commits depuis `4bed7083e` |
| à pousser | **10 commits** | `git rev-list --count --no-merges origin/poste2..HEAD` |
| retard sur `main` | **15 commits** | `--no-merges HEAD..origin/main` |
| registre | **2 579 clés** sur `origin/main` ET sur notre copie | **0 clé manquante, 0 en plus** — notre copie est à jour, un ajout posé dessus n'effacerait rien |
| dont `terminale-ln-` / `terminale-der-` | **12 / 16** | comptées sur `origin/main` |
| séries en ligne | **28 URL appelées, 28 en 200** | les 12 + 16, liste entière tirée du registre, pas un échantillon |
| verrou HD | **libre**, et **0 process python** | ⚠️ le rendu d'une fille n'est plus en cours |

### LA SÉRIE « LIMITES » A FINI SON ÉCRITURE — vérifié, pas rapporté
- **6 épisodes / 12 vidéos / 12 fichiers de scène** `lim_*.py` (+ 2 de socle `lim_ecrans*`,
  recopiés de `der_ecrans*`). ⛔ Le rapport de la fille disait « 12 épisodes, 24 fichiers » :
  **c'est un doublement**, et il est faux.
- **5 542 lignes** par `wc -l` sur les 12 fichiers de scène à `8eebb2f7e` (le rapport disait
  5 692 ; écart de 150 non expliqué, portée probablement différente).
- **12 184 mots de voix** — ✅ confirmé à l'unité : **12 fichiers lus sur 12**, `126 clés`
  (15 par paysage, 6 par short), **0 glyphe interdit**.
- **18 questions** lues à l'`ast` au niveau module, **12 fichiers de scène lus sur 12** :
  **3 propositions partout**, **A=6 · B=6 · C=6**, et les 6 motifs correspondent ligne par
  ligne à la table du manifeste (E1 `B·A·C` → E6 `C·A·B`). **0 écart.**
- **Les 12 dry runs sont FINIS** (dernier fichier à 20:45), **12 `Rendered` sur 12**,
  **126 écrans** marqués — ⭐ **le même compte que les 126 clés de voix : deux instruments
  indépendants qui tombent d'accord**. **0 motif d'erreur sur l'INTÉGRALITÉ** des 12 fichiers
  (pas un `tail`), avec un grep **étalonné sur un faux log** (2 sur le faux, 0 sur un sain)
  avant de servir.

### ⏳ LA DÉCISION QUI ATTEND FRÉDÉRIC, ET ELLE EST ÉCRITE AVANT LA MESURE
`manim/poste2/.prediction-durees-limites.txt` (committé **avant** toute synthèse) prédit que
**4 shorts sur 6 dépassent le plafond de 1 min 58** (118 s) — jusqu'à +58 s sur
`lim-asymptote` — soit ~142 s à retirer sur 848 s prédites, à l'étalon de **0,411 s/mot**.
- ⛔⛔ La règle mord : **« on allonge le temps, on ne raccourcit JAMAIS le texte »**. Tenir le
  plafond exige donc une **décision explicite de Frédéric**.
- ⛔ Et la question ne monte **qu'après la mesure réelle sur les WAV**, pas sur la prédiction :
  l'étalon de 0,411 s/mot vient de **56 mesures faites sur une AUTRE série**, et la fille
  prédit elle-même qu'il **sous-estime** ces voix pleines de symboles lus en toutes lettres.
  C'est exactement la faute n° 9 du § 3, prise à l'avance.
- ⚠️ La série « dérivation » a arrêté ses 8 shorts avant le HD pour la même raison, et la
  réponse n'est **toujours pas venue**.
