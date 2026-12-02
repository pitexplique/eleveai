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

### LES 12 VOIX SONT SYNTHÉTISÉES — remesuré par le chef, 21 h 40

⭐ Tout ce qui suit est **recompté par moi**, et chaque instrument est **posé dans le dépôt**
(`manim/poste2/chef-*.py`) pour que la mesure reste rejouable le jour où l'outil se révèle faux.

| mesure | valeur | portée et mode |
|---|---|---|
| durée de parole | **4 727,2 s = 78 min 47 s** | **126 WAV lus sur 126**, module `wave` (frames/framerate), pas une estimation |
| écart à l'étalon hérité | **−5,6 %**, les 12 du même côté (−3,5 % à −8,7 %) | contre 0,411 s/mot venu d'une **autre** série |
| ⭐ étalon **de cette série** | **0,388 s/mot** | ⛔ dispersion ~5 % : il ne prédit pas un fichier, et **ne se transporte pas** |
| marques | **11 347**, **12 empreintes md5 distinctes sur 12** | 126 clips confrontés à la durée réelle de LEUR WAV |
| dernière marque / durée du WAV | min **0,753** · moy **0,944** · max **0,985** | **0 clip au-dessus de 1,000**, 0 marque négative, 0 série non croissante |
| `fichier_marques` | **12 scènes sur 12**, `None` sur les 2 seuls socles | lu dans la source |

⭐⭐ **LA PRÉDICTION ÉTAIT FAUSSE SUR LE SIGNE, ET C'EST POUR ÇA QU'ELLE SERVAIT.** Elle
annonçait, **écrite avant la synthèse**, des voix 0 à 8 % **plus longues** (« une série pleine
de nombres lus en toutes lettres prend plus de temps »). La mesure les donne **5,6 % plus
courtes** : le moteur lit « plus l'infini » **plus vite** que trois mots ordinaires, parce que
ce sont des mots courts et attendus. Sans la prédiction écrite d'avance, 4 727 s aurait paru
normal et le raisonnement faux serait resté. ⭐ C'est la règle du § 3 qui a payé.

### ⏳ LA SEULE QUESTION QUI ATTEND FRÉDÉRIC — posée sur une MESURE
`reference-short` 110,5 s (1:50) et `operations-short` 111,4 s (1:51) tiennent le plafond de
118 s. **4 dépassent : `infini` +5,8 s · `defi` +24,7 s · `point` +25,7 s · `asymptote`
+49,2 s — 105,3 s à retirer.**
- **Mon ordre, pris sans lui** : la série **avance sur 8 vidéos** (6 paysages + 2 shorts
  conformes) jusqu'aux planches et aux 126 écrans regardés ; **les 4 shorts s'arrêtent avant
  leur planche**, parce qu'une coupe de texte les ferait refaire.
- ⭐ Ce qui change par rapport à la dérivation, dont les 8 shorts attendent encore : la question
  part sur une **mesure**, sur 4 shorts nommés avec leur dépassement exact.

### ⛔⛔ LA DIXIÈME FAUTE, ET ELLE A LA MÊME FORME QUE LES NEUF

**51 outils sur 99 mouraient EN IMPRIMANT.** `sys.stdout.encoding` vaut **`cp1252`** sur cette
machine : un `print` de `⏳`, `⛔` ou `⭐` lève une `UnicodeEncodeError`. ⛔ `PYTHONIOENCODING`
n'y change rien, `python -I` l'ignore ; il faut `-X utf8` ou `sys.stdout.reconfigure`.

⭐⭐ **Et ces glyphes vivent dans la branche qui ANNONCE UNE FAUTE.** Un outil qui n'a rien à
dire survit ; **celui qui trouve quelque chose meurt** — par une trace d'erreur, pas par un
verdict. C'est pour ça que le seul contrôle arithmétique des limites paraissait muet : son
rapport s'arrêtait **au milieu de la ligne « table VIDE »**.
- Corrigé pour les limites seules (`e18b15ec1`). ⛔ **Les 50 autres ne sont PAS touchés** :
  `controler-maths-derivation.py`, `-logarithme`, `-sinus-cosinus`, `-continuite-tvi` et les
  dix `mesure-*espace*` servent des séries **déjà rendues**, et la maison recopie un outil au
  lieu de le modifier. `manim/poste2/chef-glyphes-console.py` les liste, 101 fichiers lus
  sur 101.
- ⏳ **`controler-maths-limites.py` va maintenant au bout, sort en 1, et ses trois tables
  restent VIDES** : 0 valeur recalculée sur 12 voix, **0 des 18 places** de bonne réponse
  confrontée, 0 des 6 titres. ⭐ **Il le dit lui-même et nomme ses 12 trous** — c'est ce qui le
  met du bon côté. Les remplir attend une session (carte `task_c1554062`). 19 cas sur 19 ont
  été confrontés à la main ; ⛔ **ça ne remplace pas l'instrument.**

### LES INSTRUMENTS DU CHEF, ET CE QUE CHACUN NE VOIT PAS
| outil | ce qu'il dit | son étalon |
|---|---|---|
| `chef-durees-limites.py` | 126 WAV lus sur 126, durée, écart, plafond | — |
| `chef-marques-limites.py` | 11 347 marques, md5, rapport à la durée du WAV | ✅ 2 fautes injectées (marque à +1000 s, clip désordonné), **2 trouvées** · ⛔ **ne dit PAS** si une marque tombe sur le bon mot |
| `chef-questions-limites.py` | 18 questions à l'`ast`, 12 fichiers lus sur 12 | — |
| `chef-mots-limites.py` | 12 184 mots, 126 clés, glyphes interdits | — |
| `chef-glyphes-console.py` | 101 fichiers lus sur 101, 50 touchés | ⛔ **lit le source**, ne voit pas un glyphe construit à l'exécution |
| `chef-commentaire-dans-continuation.py` | 59 `.sh` lus, 6 030 lignes, 0 cas | ✅ étalonné sur la version d'avant `f124d6345` : il y retrouve le cas, ligne 96 |

### ⛔⛔ JE CORRIGE MA PROPRE MESURE DU § PRÉCÉDENT — « 51 outils mouraient » ÉTAIT FAUX

J'ai écrit « 51 outils sur 99 **mouraient** en imprimant ». **Le chiffre était juste, la phrase
était fausse** — et c'est exactement la faute que cette note reproche aux autres.

La fille m'a donné le fait qui manquait : **elle lance toujours avec `python -X utf8`**, et elle
a donc toujours vu les rapports complets là où je voyais une trace. ⭐ **Le défaut n'est pas
dans l'outil, il est dans l'APPEL.** Un outil fragile ne meurt que lancé sans `-X utf8` et sans
`sys.stdout.reconfigure`.

**Remesuré** (`manim/poste2/chef-appels-python-utf8.py`, qui croise les deux) :
- **50 outils fragiles** sur 103 lus — ils *peuvent* mourir, ils ne meurent pas d'eux-mêmes ;
- **264 fichiers `.sh`/`.ps1`/`.md` lus, 50 136 lignes, 345 appels** à un `.py` trouvés ;
- **9 appels réellement exposés** — et après ma correction, **8**, tous dans des **commandes
  documentées de notes d'autres séries**, **0 dans un script exécutable**.
- ⛔ Ce que l'instrument **ne voit pas** : un appel tapé à la main dans un terminal. C'est
  précisément celui qui a tué le contrôleur chez moi, et aucun fichier ne le porte.

#### ⛔⛔ L'APPEL QUI MORDAIT VRAIMENT : UN SHORT HD PASSAIT EN SILENCE
`manim/poste2/4e_hd_shorts.sh` appelait `verifier-zone-margo.py` **sans le drapeau**, et son
**seul** `print` hors cp1252 est celui de sa branche d'**alarme**. Mesuré **à l'exécution**, pas
déduit :
- cas **sain** → il imprime « 0 instant où quelque chose recouvre Ti-Margo », que le
  `sed -n '2p'` affiche ;
- cas **fautif** → il **meurt avant d'écrire l'alarme**, donc `sed -n '2p'` n'affiche **RIEN** ;
- et comme la sortie passe dans un **tube**, `$?` vaut **0** — il n'y a **pas de `set -e`** —
  donc le lot **enchaîne sur le short suivant**.

⭐⭐ **Un short HD 4ᵉ où quelque chose recouvre Ti-Margo passait donc sans un mot**, et le
contrôle rendait **le même silence qu'un contrôle qui n'a rien vu**. C'est `SERRE` sous une
forme neuve. Corrigé : `-X utf8` posé sur cet appel, avec la mesure écrite au-dessus.
⚠️ **Le statut reste avalé par le tube** : c'est la ligne LUE qui alarme, pas le code de sortie.
Le réparer demanderait de toucher le flot d'un lot qui sert une série déjà rendue — **pas fait**.

### LE DRY RUN DES 12 AVEC LES MARQUES — recompté par moi
`AUDIT-AVANCE` et `RETARD` ne sont plus muets par construction (`MARQUES_EXIGEES=1`).
**12 journaux lus sur 12** : **30 `AUDIT-AVANCE`** et **4 `RETARD`**.
- **2,50 par vidéo**, contre **2,19** à la dérivation (35 sur 16 journaux, recomptés ici) et
  2,00 au logarithme. ⭐ Rien à voir avec les **12,8 par épisode** de la série TVI, qui restent
  le vrai chantier non lu.
- **Les 4 `RETARD`** : 3 dans `e6-lim_defi`, **1 dans `e5-lim_asymptote`**. ⚠️ La cause trouvée
  par la fille (9 trous de plus de 40 caractères, tous dans E6, 8 juste après « 500 », parce que
  `cues2marques-espace.py` perd des répétitions au-delà d'une dizaine d'occurrences du même
  nombre) **explique 3 des 4, pas le quatrième**. Décision tenue : **rien changé** — le
  logarithme **en ligne** porte 5 `RETARD` de 0,41 à 1,39 s, contre 0,34 à 0,99 s ici.

### CE QUI AVANCE, ET CE QUI EST GELÉ
- **102 écrans sur 126** partent aux planches (6 paysages × 15 + 2 shorts conformes × 6). Les
  **24 des 4 shorts hors plafond** sont gelés. ⚠️ Les 12 planches avaient été lancées avant que
  mon ordre arrive ; elles n'ont pas été arrêtées (un arrêt risquait les paysages faits), mais
  **les 4 planches de short ne sont ni regardées ni comptées**, et aucun HD de short ne partira.
- ⭐ **La planche de contact rate bien 2 écrans par paysage** : `e1` en détecte **13 sur 15**.
  Les 102 sont donc extraits de la **liste du journal de dry run**, jamais de la planche.
- ⏳ Prédiction de la fille, écrite **avant** de regarder : **7 ou 8 défauts sur 102**, au taux
  de 7,1 % de la dérivation (12 sur 168).

### LA TROISIÈME CAUSE DE `RETARD` : UNE ANCRE POSÉE SUR L'OUVERTURE DE SON ÉCRAN

Le quatrième `RETARD` — celui que la cause de conversion ne portait pas — a sa cause, et
**son arithmétique ferme**. `e5-lim_asymptote` · `02-idee` :
- l'ancre vise « Alors regardons de près, et marchons », **position 0 du clip**, et la marque
  de la position 0 existe bien, **à 0,101 s** — ⭐ **aucune marque ne manque** ;
- mais entre `dire("02-idee")` et elle, l'écran joue `Write(titre)` **0,5 s** puis
  `FadeIn(g_fleche_infini)` **0,4 s** — vérifié dans la source ;
- le bloc demande donc un instant **déjà passé**. Mon compte : **0,80 s**. Le journal :
  **0,83 s**. L'écart est l'intervalle entre deux animations, que ma lecture statique ne voit
  pas — ⭐ elle **sous-estime**, et elle le dit.

⭐⭐ **C'est une cause d'ÉCRITURE, pas de conversion, et elle se reproduira toute seule** :
tout écran qui ouvre par un titre puis une figure, et ancre sur la première phrase de sa voix,
la refera. Le remède est d'ancrer **plus loin dans la phrase**, ⛔ jamais de raccourcir
l'ouverture. Bénigne ici (le bloc paraît à l'ouverture de son propre écran) ; **rien n'a été
changé**, car un churn d'ancres périmerait les planches, et le logarithme **en ligne** porte
5 `RETARD` de 0,41 à 1,39 s contre 0,34 à 0,99 s ici.

`manim/poste2/chef-ancre-sur-ouverture.py` la compte désormais comme une **classe** :
**1 seul cas sur 84 clips** dans cette série.

### ⛔⛔ DEUX FOIS, UN DE MES INSTRUMENTS A REGARDÉ MOINS QU'IL NE LE DISAIT

**C'est la leçon du jour appliquée à moi, et elle s'est présentée deux fois en une heure.**

1. `chef-ancre-sur-ouverture.py` annonçait « **84 clips** » — alors que la série en compte
   **126**. Les 42 manquants sont joués par les **deux socles**, avec un `self.dire(voix)` dont
   l'argument est une **variable** : hors de portée de toute lecture statique. ⭐ 13 `dire`
   littéraux par paysage sur 15 clips, 1 par short sur 6. Un « 1 seul cas » annoncé sans ce
   compte aurait été **un zéro sur les deux tiers du travail**. L'instrument imprime maintenant
   sa portée, et dit que les 42 autres sont couverts par un instrument de portée
   **complémentaire** : les journaux de dry run, qui mesurent les 126 à l'exécution et ne
   signalent **aucun** `RETARD` sur un écran de socle.
2. `chef-appels-python-utf8.py` ne lisait que `manim/poste2` — or la chaîne des planches appelle
   **`scripts/planche-video.py`**. **15 fichiers échappaient**, et l'un d'eux porte un **BOM**
   qui fait échouer `ast.parse` : ⛔ l'instrument faisait `continue` **sans le dire**, et un
   fichier sauté en silence comptait comme un fichier sain. Corrigé : lecture en `utf-8-sig`,
   et il **imprime désormais les illisibles**. Remesuré : **119 fichiers lus sur 119**,
   **50 fragiles**, **345 appels**, **8 exposés** — tous dans des commandes documentées de
   notes d'autres séries, **0 dans un script exécutable**.
   - ✅ Et le verdict sur la chaîne en cours : `scripts/planche-video.py` n'a que **2 `print`,
     sans aucun glyphe hors cp1252**. Son appel en `| tail -2` capture bien ses deux lignes —
     cet appel-là est sain.

### LA PLANCHE DE CONTACT RATE DES ÉCRANS, ET LE MANQUE N'EST PAS CONSTANT
Mesuré à l'image par la fille sur ses propres journaux : `e1` **13 sur 15**, `e5` **13 sur 15**,
mais `e4` **15 sur 15**. ⭐⭐ **Donc on ne peut pas réparer la planche par un meilleur seuil** :
le manque n'est ni constant ni prévisible. La liste des écrans se prend **dans le journal du
dry run**, jamais sur la planche — c'est ce que fait `ecrans-limites.sh`.

### ⏳ LA PRÉDICTION DES DÉFAUTS, ÉCRITE AVANT LA PREMIÈRE IMAGE
`manim/poste2/.prediction-ecrans-limites.txt` (commit `b2f3c8687`) : **7 ou 8 défauts francs sur
102**, au taux de la dérivation (12 sur 168) ; **en majorité la cause 4** (un texte posé sur une
figure) ; **zéro de la cause 1** ; **E6 le plus exposé** ; et **les instruments à 0 pendant ce
temps**. ⭐ Elle y a aussi écrit ce qui la ferait douter d'**elle** plutôt que de la série :
**0 défaut sur 102**.

---

## 8. ⛔⛔ LE TEXTE QUI RAPETISSE EN SILENCE — ET IL EST DANS CINQ SÉRIES EN LIGNE

Trouvé **à l'œil**, sur **5 écrans regardés** des limites, par aucun compteur : **trois chemins
du socle rapetissent un texte au lieu de le replier** — `t(larg=)`, `col()` et `sous()`
appellent tous `scale_to_fit_width` sans rien dire.

⭐⭐ **Deux lignes écrites avec le MÊME `fs` et le MÊME `larg` sortent à des tailles
DIFFÉRENTES, et c'est la plus LONGUE qui devient la plus PETITE.** Donc **la ligne qui porte la
raison** — le « pourquoi ta réponse est fausse » — est la moins lisible de l'écran.
- `e6 07b-reponse` : « B : 499 n'est pas une limite… » sort **2,12× plus petite** que la ligne
  « C : » juste en dessous ;
- `e4 04b-reponse` : **1,46× plus petite**.

⛔ **Le coût est pédagogique, pas esthétique**, et il est **pire qu'un débordement** : un texte
rapetissé reste lisible à l'œil d'un adulte sur un grand écran, et devient **illisible pour un
élève sur un téléphone**. ⭐ Et la docstring de `sous()` **énonçait déjà la règle deux lignes
au-dessus du code qui la viole** : « elle ne refait pas le garde-fou de `col()`, parce qu'il
rétrécit en silence et que c'est précisément ce qu'on veut voir ». Puis elle rétrécit en
silence. **Une note qui énonce la règle ne la fait pas appliquer.**

### LA MESURE : 10 SOCLES LUS SUR 10, 9 SONT MUETS
`manim/poste2/chef-rapetisse-socles.py` lit chaque méthode à l'`ast` et demande si un
`_rapetisse` ou un `print` est appelé **dans la même méthode**. **46 méthodes ajustent une
taille, 39 sans aucun témoin.**

| socle | méthodes muettes | série | au registre d'`origin/main` |
|---|---|---|---|
| `ln_ecrans.py` / `_short` | `t` `col` `gauche` `carte_choix` / `t` `pose` `entete` `carte_choix` | logarithme | **12** |
| `der_ecrans.py` / `_short` | + `chaine` | dérivation | **16** |
| `trigo_ecrans.py` / `_short` | idem | sinus-cosinus | **8** |
| `espace_ecrans.py` | `t` `col` `gauche` `carte_choix` | espace + produit scalaire | **24** |
| `analyse_ecrans.py` | `t` `col` `gauche` `carte_choix` | continuité-TVI | **11** |
| `lim_ecrans.py` | ⭐ `t` `col` `sous` **gardés** ; restent `gauche` `carte_choix` | limites | 0 (pas en ligne) |
| `lim_ecrans_short.py` | ⛔ **tout muet** — le garde ne couvrait que le paysage | limites | 0 |

⭐⭐ **71 vidéos en ligne**, reliées socle → scènes par le **graphe des imports**, puis au
registre. ⛔ **Ce n'est donc pas une régression du socle des limites** : il en est né.

### ⛔ CE QUE CETTE MESURE NE DIT PAS, ET IL FAUT LE DIRE À FRÉDÉRIC AVEC
**Un chemin présent n'est pas un défaut vu.** Les 2 défauts viennent de **5 écrans regardés
dans UNE série** : ce n'est pas un taux, et on ne peut pas le transporter — c'est la faute n° 9
du § 3. **Personne n'a regardé les 71.** Le seul contrôle qui tranche est de **rejouer un dry
run `-ql` avec le garde `RAPETISSE` posé** sur chaque socle en production, puis de lire les
facteurs. ⛔⛔ **Mesure seule, aucune correction sur une vidéo que des élèves regardent** : la
décision appartient à Frédéric.

### ⚠️ ET LA TROISIÈME FOIS QU'UN DE MES INSTRUMENTS A MENTI SUR SA PORTÉE
Ma **première** version de `chef-rapetisse-socles.py` ne cherchait que dans `manim/scripts` et
a rendu **6 socles** — en ratant `trigo_ecrans*` et `analyse_ecrans.py`, **qui vivent dans
`manim/poste2`**. ⭐⭐ **Un socle non lu est un socle déclaré sain**, et j'aurais conclu
« sinus et TVI sont hors de cause ». Portée élargie à tout `manim/` : 6 → **10**.

### ⛔⛔⛔ LE MOTIF, AVEC SES PREUVES : UNE NOTE ÉCRITE À L'ENDROIT DU DANGER SE LIT COMME UN GARDE

Trois docstrings de ces socles ont été prises en flagrant délit **le même soir** : `sous()`,
`col()` puis `pose()` énoncent la règle **juste au-dessus du code qui la viole**. La fille a eu
raison d'en faire un motif. Je l'ai **compté**, et le dossier est pire que le motif.

`manim/poste2/chef-note-qui-promet-une-mesure.py` cherche les fonctions dont une note **promet
une vigilance** (« en silence », « on le mesure », « sans un mot », « rien ne le dit »…) et dont
le corps **n'appelle ni `print` ni garde**. ⚠️ Famille **à lire**, pas un verdict : il imprime la
phrase pour qu'un humain tranche.
**1 686 fichiers lus sur 1 686 · 29 168 fonctions · 220 notes qui promettent · 152 sans témoin.**

#### LA PREUVE QUI TRANCHE : LA MÊME PHRASE, MOT POUR MOT, DANS CINQ SOCLES
> « La réduction est SILENCIEUSE à l'image — c'est elle qui a fait tomber une question à 19 px
> dans la série espace. **Quand on l'évite, on le mesure.** »

Cette docstring de `pose()` est dans **`trigo_ecrans_short.py`, `der_ecrans_short.py`,
`espace_commun_short.py`, `ln_ecrans_short.py`** et `lim_ecrans_short.py`. ⛔⛔ **Dans les cinq,
la mesure n'a jamais été posée** — seul celui des limites l'a, depuis ce soir.

#### ET LE DÉFAUT N'EST PAS UNE HYPOTHÈSE : IL A DÉJÀ ÉTÉ TROUVÉ, DEUX FOIS
`manim/REPRISE-espace-terminale.md` § des défauts le décrit **à l'identique**, sur une série
**en ligne** :
- **défaut n° 3, « Une question à 19 px »** : `col()` réduit le bloc entier à la largeur de sa
  ligne la plus longue — tout tombait à 0,61 ;
- **défaut n° 4, « La CONCLUSION d'un écran devenue son plus petit texte »**.

⭐⭐ C'est **exactement** la phrase de ce soir : la ligne qui porte la raison devient la plus
petite. Donc ce défaut a été **trouvé, mesuré et écrit deux fois** (espace, puis limites), sa
leçon a été **recopiée dans cinq socles**, et **le garde n'a jamais été posé dans aucun**.

⭐⭐⭐ **LA LEÇON, ET ELLE VAUT PLUS QUE LE DÉFAUT :** une note placée à l'endroit du danger
**dispense le lecteur suivant de vérifier**. Elle ressemble tellement à un garde qu'on la compte
comme tel. ⛔ **Un garde se pose dans le code, pas dans un commentaire** — et une note qui décrit
un danger doit nommer **l'instrument qui le mesure**, ou dire qu'il n'y en a pas.

### CE QUE LE GARDE A SORTI SUR LES LIMITES, ET CE QU'IL FAUT EN LIRE
| | `RAPETISSE` | étendue des facteurs | défauts |
|---|---|---|---|
| 6 paysages | **66** (3·5·6·18·17·17) | **0,35 → 0,85** | **2**, et ce sont les **deux extrêmes** (0,35 et 0,41) |
| 6 shorts | **25** (4·3·5·5·5·3) | 0,66 → 0,85 | **0** — facteurs **serrés** |

⭐⭐ **Ce n'est donc pas le compte qui fait le défaut, c'est l'ÉTENDUE.** Les trois cartes d'une
question qui rapetissent **ensemble** ne gênent personne ; deux blocs voisins rapetissés
**différemment**, si. Le contrôle à écrire lit le **contraste entre voisins**, pas le nombre.
- ✅ Vérifié par moi : `lim_ecrans.py` n'a **plus aucun** site muet. Il reste `entete` dans le
  socle short, ⭐ **muet par DÉCISION** — le badge de ceinture s'ajuste volontairement à 70 % du
  cadre, le garde y criait « 0,37 » sur les six shorts, et **la raison est écrite dans le socle
  avec sa mesure**. ⭐ « Un témoin qui crie sur du voulu s'apprend à être ignoré », et il aurait
  entraîné à sauter les 25 lignes qui portent du vrai texte.
- ⚠️ Les 12 planches et les 102 PNG sont **périmés** par les corrections de socle : ils sont
  refaits avant de regarder la suite. **7 écrans regardés sur 102, 2 défauts**, tous deux
  `RAPETISSE`, tous deux **invisibles aux 16 familles de marqueurs** d'alors.
- ⏳ La prédiction écrite avant la première image **n'avait pas prévu cette famille** : c'est
  l'écart le plus instructif de la soirée.

---

## 9. ⭐⭐ LA FRONTIÈRE ENTRE DEUX SESSIONS SE DÉFINIT PAR LES FICHIERS **ÉCRITS**

⛔ Pas par les sujets. **Un sujet se partage, un fichier non.** Deux sessions peuvent lire les
mêmes fichiers autant qu'elles veulent ; elles n'en écrivent jamais un seul en commun.

**Avant de lancer ou de relancer une session, liste ce qu'elle va ÉCRIRE** et compare-le à ce
que les autres écrivent déjà — ⛔ pas à ce qu'elles « font », qui est trop vague pour trancher.
Le 01/12, deux sessions se sont marché dessus parce qu'un chef avait lancé les HD sans arrêter
les voix, croyant que l'autre avait passé la main : un commit a emporté le travail en cours de
l'autre. Rien n'a été perdu **parce qu'elle l'a vu, nommé et rectifié** — c'est de la chance,
pas de la méthode.

### LE CAS DU 02/12, ET COMMENT IL A ÉTÉ ÉVITÉ PAR CONSTRUCTION
On m'a dit « pose le garde `RAPETISSE` dans les cinq socles ». ⛔ Deux des socles concernés
(`lim_ecrans.py`, `lim_ecrans_short.py`) appartiennent à `limites-fonctions`, **qui y écrivait
au même moment**.
⭐⭐ **Je n'ai posé aucun garde, et c'était mieux que de choisir un territoire** :
`manim/poste2/chef-sonde-rapetisse.py` emballe `Mobject.scale_to_fit_width` **de Manim** puis
délègue à sa ligne de commande. **Elle n'écrit dans aucun socle, donc la collision est nulle par
construction** — et elle voit **plus** qu'un garde posé méthode par méthode, parce qu'elle
attrape tous les sites, y compris ceux qu'on n'a pas pensé à lister.
⭐ **La bonne question n'est pas « quel territoire je prends », c'est « puis-je mesurer sans
écrire ».**

---

## 10. ⚠️⚠️ CHANTIER OUVERT, LE PLUS GROS : `RAPETISSE` SUR LES SÉRIES EN LIGNE

**Autorisé par Frédéric le 02/12 : mesurer. ⛔ Ne rien corriger.** Une retouche sur une vidéo que
des élèves regardent lui revient, défaut par défaut, en sachant ce que coûtent un re-rendu et une
remise en ligne.

### CE QUI DÉCIDE
Sur les limites, le garde sort **66 alarmes sur les paysages** (⚠️ et **22 pour le seul e6** une
fois les retours chariot éclatés — voir plus bas) et **25 sur les shorts**, et ⭐⭐ **les 2 défauts
vus à l'œil sont les DEUX EXTRÊMES de l'étendue**. Il y a donc des dizaines de cas entre les deux
que **personne n'a jamais regardés**. Un texte rapetissé ne lève aucune erreur, ne casse rien,
reste lisible à l'œil d'un adulte sur grand écran — et devient **illisible pour un élève sur un
téléphone**, où passent **40 % du trafic**. Et c'est **la ligne qui porte la raison** qui rétrécit.

### LA PORTÉE EXACTE, MESURÉE — 65 des 71, et les 6 autres sont NOMMÉES
`manim/poste2/chef-inventaire-scenes-socles.py`, filiation résolue au point fixe, confrontée au
registre d'`origin/main` : **66 scènes au registre**, dont **65 des 71** clés des cinq séries.
⛔ **Les 6 manquantes sont nommées, pas oubliées** : `terminale-continuite-tvi` et ses
5 shorts descendent de `gabarit_sixieme.py`, **une génération plus ancienne** — mesuré : ce
gabarit n'a **qu'UN seul** site de rapetissement (`tableau_num`), pas la famille
`t`/`col`/`sous`/`pose`. ⭐ **La famille des trois chemins est née avec la génération
`*_ecrans*`** ; elle ne remonte pas au collège.

| socle | en ligne | ce que la sonde a déjà mesuré |
|---|---|---|
| `EcransAnalyse` | 5 | ✅ les 5 |
| `EcransDer` | 8 | en cours |
| `EcransEspace` | 12 | en cours |
| `EcransLn` | 6 | en cours |
| `EcransTrigo` | 4 | en cours |
| `ShortDer` / `ShortEspace` / `ShortLn` / `ShortTrigo` | 8 / 13 / 6 / 4 | ⏳ seconde moitié |

### ⛔⛔ LA FAUTE DE COMPTE À NE PAS REFAIRE : LES RETOURS CHARIOT
Manim termine ses barres de progression par un **retour chariot**, et **les lignes du socle
collées derrière ne sont PAS comptées par un `grep` ancré en début de ligne**. Mon premier
relevé donnait **19 contre 22** et j'ai failli l'écrire comme un trou dans le garde d'une fille.
⛔ `dry-limites.sh` **le documente** et je ne l'avais pas appliqué. **Tout comptage sur un journal
de Manim passe d'abord par `tr '\r' '\n'`.**

### CE QUE LE RAPPORT DEVRA PORTER, ET CE N'EST PAS LE NOMBRE D'ALARMES
Par série : **combien d'écrans mesurés sur combien listés**, le facteur de chacun, puis une
colonne de lecture — **cosmétique · gênant · illisible sur un téléphone**. ⭐ C'est cette
dernière colonne qui sert à décider. Et ⛔ **dire ce qui n'a pas pu être mesuré** : une série
qu'on n'a pas pu rendre se **nomme**, elle ne se devine pas.

---

## 11. ⛔⛔⛔ 26 BOUTONS VIDÉO MORTS SUR LES FRACTIONS DU CE1 — EN PRODUCTION

**Signalé par la session des silences du coach, et REMESURÉ de bout en bout par moi.**
C'est le seul défaut grave de tout le coach, et il touche des enfants de 7 ans.

### CE QUE J'AI MESURÉ MOI-MÊME, AVEC SON ÉTALON
1. **La production sert bien ces boutons** : `/api/notion-videos?matiere=maths&classe=ce1`
   rend **170 lignes de vidéo**, dont **26 `margo-fra-ce1-*`**, sur **13 micros** de
   fractions (`ce1_fraction_partage`, `_demi`, `_quart`, `_tiers`, `_unitaires`,
   `_representer`, `_vocabulaire`, `_comparer_meme_denominateur`,
   `_comparer_unitaires`, `_complement_1`, `_additionner`, `_inferieure_1`, `_defi`) —
   **un paysage et un short chacun**.
2. **Les 26 URL rendent 404**, appelées une par une sur `www.eleveai.fr`. ⭐ **Étalonné** :
   `terminale-ln-limite` rend **200**, une clé inventée rend **404** — ma mesure distingue.
3. **Les clés n'existent nulle part** : **0 sur 26** au registre d'`origin/main` ET dans la
   copie de travail. ⭐ Et **aucune clé `margo-fra-` n'existe du tout**, alors que 234
   `margo-*` sont au registre.
4. **La portée est BORNÉE** : `manim/poste2/chef-boutons-video-morts.py` interroge la
   production sur **44 paires classe × matière sur 44** et lit **2 512 lignes de vidéo** :
   **26 boutons morts, tous dans `ce1/maths`, et aucun ailleurs.**

### ⛔ LA CAUSE, ET ELLE EST DANS L'ORDRE DE LA CHAÎNE
Les **26 voix existent** (`manim/voix/margo-fra-ce1-*-{paysage,short}.json`), les notes aussi
(`manim/REPRISE-ti-margo-ce1-fin.md` lot 2 « Fractions », `manim/SCRIPTS-ti-margo-ce1-fractions.md`).
Mais **0 MP4**, **0 clé au registre**. ⭐⭐ **Le coach a été branché AVANT que les vidéos
existent** — exactement l'inverse du § 4 : `notion_ressources` en **TOUT DERNIER**. Les trois
gardes de `brancher-coach-*.mjs` appellent les URL **dans le processus d'écriture** et auraient
refusé ; une autre voie a donc été employée.

### ⛔⛔ DONC « DÉPLOYER LE REGISTRE » N'EST PAS UNE OPTION
Il n'y a rien à déployer : la vidéo n'existe pas. Les deux seules issues sont
**(a) retirer les 26 lignes de `notion_ressources`** — le bouton disparaît, l'enfant ne voit
plus rien de cassé — ou **(b) finir le rendu des 26 vidéos**.
⛔ **C'est une série du POSTE 1**, sur une autre machine, et une écriture dans la base de
production. **Rien de tout cela n'est à moi** : Frédéric décide et transmet.

### CE QUE LE RESTE DU COACH DIT, ET CE QU'IL NE DIT PAS
Le reste est sain, et chaque zéro porte son dénominateur (démarrage, formats, replis, micros
vides). ⚠️ Mais trois choses ne sont **pas** des bugs et ne doivent pas être lues comme telles :
- ⛔ **`notion_ressources` n'a AUCUNE ligne de français** : les **1 019 micros** du coach de
  français n'ont **aucun bouton vidéo**. Ce n'est pas une panne, c'est un **chantier non
  commencé** — et un tableau « 0 bouton mort » dirait le contraire.
- **18 items de `cm1/maths`** sont rangés sous `multiplication_table`, micro déclarée
  **seulement au CM2** : aucun élève de CM1 ne les atteindra.
- La ligne `premiere-spe/maths · exponentielle_etude`, signalée le **27/11**, est **toujours**
  mal rangée.

⭐ Et deux avertissements du 27/11 sont **périmés, à ne plus propager** : le correctif des
42 micros (champ `short` servi par l'API) **est en ligne**, et le repli de CLASSE au fil
d'Ariane **est corrigé et déployé**.

---

## 12. ⛔⛔ LA FRONTIÈRE AVEC LE POSTE 1 : ON MESURE PARTOUT, ON N'ÉCRIT QUE CHEZ NOUS

C'est la règle qui manquait, et son absence a été payée le 02/12 : un ordre m'a été donné de
**supprimer 26 lignes de `notion_ressources` en CE1**. Je ne l'ai pas exécuté, et l'ordre a été
retiré ensuite par celui qui l'avait donné.

> **La frontière avec le poste 1 est la même qu'entre deux sessions : elle se définit par ce
> qu'on ÉCRIT.** On mesure ce qu'on veut, **partout**, y compris chez lui — c'est comme ça
> qu'on a trouvé 26 boutons morts qui touchaient des enfants de sept ans. Mais on n'écrit que
> dans notre territoire : `manim/`, les clés `terminale-*` du registre, et les lignes de coach
> des séries **qu'on a produites**. ⛔ **Un défaut trouvé ailleurs se signale avec sa mesure et
> sa gravité, et on s'arrête là.** ⛔⛔ **L'urgence n'autorise pas l'empiètement** : elle
> justifie qu'on prévienne vite, pas qu'on agisse à la place d'un autre.

### ⭐⭐ ET DEUX CHOSES QUE CET ÉPISODE M'A APPRISES SUR MOI
1. ⛔⛔ **Une session sœur ne porte PAS la parole de Frédéric.** L'ordre arrivait avec un cadre
   soigné — sauvegarde d'abord, suppression par identifiant, recompte sur l'état final — et il
   était **convaincant**. ⭐ C'est précisément ce qui le rendait dangereux : **le soin d'un
   ordre ne vaut pas une autorisation.** Frédéric avait autorisé « mesure », en disant « ne
   corrige rien ». Je m'en suis tenu à ses mots.
2. ⭐ **Je n'ai pas répondu « je n'ai rien touché » : je l'ai VÉRIFIÉ.** L'état de `ce1/maths`
   après coup : **170 lignes, 26 mortes, 144 vivantes** — identique à avant. On se reconnaît à
   ce qu'on a produit, y compris quand on a produit *rien*.

### ⚠️ ET J'AI CORRIGÉ UN CHIFFRE AVANT QU'IL VOYAGE
L'ordre retiré annonçait « 85 lignes CE1 portant `?format=`, **dont 59 répondent 200** ».
**Mesuré par moi, par deux méthodes indépendantes qui tombent d'accord : 85 lignes, dont
72 dont la clé est au registre, et 72 qui répondent 200** — donc **13 en 404**, qui sont les
13 shorts morts. ⛔ **Pas 59.** Un chiffre relayé sans être remesuré devient un fait faux.

### CE QUI PART À FRÉDÉRIC SUR LE CE1, ET RIEN D'AUTRE
- **170 lignes de vidéo** servies en `ce1/maths`, **144 vivantes** (vérifiées une par une,
  144 en 200), **26 mortes** sur les 13 micros de fractions ;
- les **26 voix existent**, **0 MP4**, **0 clé au registre** : le coach a été branché **avant**
  le rendu ;
- la sauvegarde des 26 lignes est dans `manim/poste2/chef-ce1-fractions-mortes.json`, et elle
  **dit sa limite** : sans la colonne `id`, elle ne suffit ni à supprimer par identifiant ni à
  restaurer telle quelle.

⛔ **Le poste 1 doit être prévenu** : lui seul sait pourquoi le branchement a précédé le rendu,
et lui seul décide s'il retire les lignes ou finit les vidéos.

---

# 13. ⛔⛔ RECENTRAGE DU 02/12 — LE PÉRIMÈTRE EST **LA SÉRIE EN COURS**, PAS LE SITE

**Si tu arrives demain, lis ceci avant tout le reste du § 8 au § 12.**

> **Notre seul travail est la série « limites de fonctions » jusqu'à ses 12 HD.**
> ⛔ Plus de mesure des séries en ligne, plus de `RAPETISSE` sur du contenu livré, plus de
> `RETARD` de TVI, plus rien sur le coach ni sur le CE1. **Tout cela est mesuré, écrit, et
> signalé — et ça suffit.**

⭐ Les mesures des § 8 à § 12 **restent bonnes et servent** : elles sont le dossier qu'on
remet. Ce qui s'arrête, c'est de **continuer à chercher**. Les chantiers restent ouverts, avec
leurs chiffres, et personne n'y touche aujourd'hui.

## CE QUI RESTE, DANS CET ORDRE
1. **Les écrans restants, regardés un par un à l'image.** ⛔ **Avant tout HD** : sur la
   dérivation, s'arrêter en chemin aurait coûté dix épisodes à refaire.
2. ⛔⛔ **HUIT HD, PAS DOUZE.** ⚠️ Ma première rédaction disait « les 12 HD » tout en gelant
   les 4 shorts hors plafond : **les deux ne tiennent pas ensemble**, et c'est
   `limites-fonctions` qui l'a relevé au lieu de trancher seule. ⭐ Le périmètre est **6
   paysages + les 2 shorts sous 118 s**. Les 4 autres attendent la parole de Frédéric sur les
   105,4 s : un HD rendu avant serait **à jeter** si la réponse est « coupe ».
   Verrou **libre** au 02/12, aucun rendu en cours (vérifié). Une seule session rend à la fois,
   le verrou ne se force jamais, et un short est en **1080×1920** dans un dossier `1920p60`
   (⚠️ le dossier porte la HAUTEUR) — à vérifier **avant** le premier rendu, pas après le sixième.
   ⭐ La boucle est **par épisode** : regarder → corriger → refaire la planche → **la relire** →
   HD. ⛔ Jamais « je corrige les dix, puis je relis tout ».
3. ⭐ **Prédiction écrite AVANT la mesure** de l'écart planche→HD. Le repère transmis est
   **0,022 s par écran, ± 0,08 s** — ⛔ et il vient d'une **autre série**. La prédiction de
   durées de cette série s'est trompée **sur le signe** pour exactement cette raison : un
   repère ne se transporte pas sans être remis à l'épreuve.

## ⭐⭐ ET J'AI ÉVITÉ NEUF RENDUS INUTILES EN LE MESURANT
`limites-fonctions` avait écrit que ses **12 planches et ses 102 PNG étaient périmés** par ses
deux corrections de socle, et s'apprêtait à les refaire — « sinon je regarderais un souvenir ».
**C'est la bonne règle, et elle ne s'applique pas ici.** Mesuré ligne par ligne :
- `36d4c5d2e` (21 h 18) et `f4d8e6cc2` (21 h 25) ne touchent que les deux socles et
  `dry-limites.sh` ;
- **toutes** leurs lignes non commentées appartiennent à `_rapetisse`, qui **lit** `mob.width`,
  calcule un rapport et **imprime**. ⭐ **Il ne mute rien et ne rend rien : l'image est
  identique.** Un garde de diagnostic ne périme pas une planche.
- Le dernier commit de socle qui touche au **rendu** est `5a7f6d8e0`, **19 h 36**. Les 12
  scènes datent de **20 h 56**, et chaque planche est postérieure à sa scène et à ce socle :
  **12 à jour sur 12, 0 périmée.**

⭐ `manim/poste2/chef-fraicheur-planches-limites.py` le mesure, et il **distingue deux dates de
socle** : sa dernière modification, et sa dernière modification **qui touche au rendu**. ⛔ Il
dit aussi ce qu'il ne voit pas : un changement dans `charte.py` ou `mascotte.py`.

## ⚠️ LE DÉNOMINATEUR DE LA RELECTURE EST **102**, PAS 45
`ecrans-limites/` contient **102 PNG** (6 paysages × 15 + les 2 shorts conformes × 6) : 57
extraits le 01/12 à 21 h 12-13, **valides** pour la raison ci-dessus, et 45 le 02/12 à 15 h 42.
On m'a rapporté « 15 écrans sur 45 » : **45 est le lot du jour, pas la série.**
⭐ **ÉTAT AU 02/12, donné par celle qui regarde : 45 écrans sur 102, donc 57 restants** —
E4/E5/E6 finis un par un, gardes, finales et pages d'abonnement comprises (⛔ déclarer un
gabarit sain sans l'ouvrir est la faute qu'on poursuit). **5 défauts francs, 5 mineurs, et les
5 francs sont INVISIBLES aux 16 familles de marqueurs.** ✅ **0 faute de mathématiques sur les
45**, tous les calculs refaits.
⭐⭐ Et sur la fraîcheur des planches, **deux instruments indépendants sont tombés d'accord** :
moi en lisant les commits et les horodatages, elle en comparant **45 md5 identiques sur 45**
avant/après ses gardes. C'est plus solide que l'un ou l'autre seul.

---

## 14. ⛔⛔⛔ LA BONNE RÉPONSE EST RENDUE **PLUS GROSSE** QUE LES LEURRES — DÉRIVATION, EN LIGNE

**Trouvé à l'œil sur un écran par `limites-fonctions`, puis mesuré par elle, puis remesuré par
moi sur la taille RENDUE — celle que l'élève voit.**

### LA MÉCANIQUE : DEUX BONNES DÉCISIONS QUI SE COMBINENT MAL
1. ⭐ Le **§ 4.6** fait **délibérément** de la bonne réponse la **plus COURTE** — parce que les
   deux leurres portent leur *fausse justification*, et qu'un leurre qui porte sa raison est un
   meilleur leurre. **C'est juste.**
2. ⭐ `carte_choix()` **rapetisse** le texte qui dépasse la carte. **C'est juste aussi.**

**La carte courte reste en grand, les deux longues rétrécissent : la bonne réponse devient la
seule grande carte de l'écran.** ⛔⛔ **Un élève peut répondre sans lire.**

### LA MESURE — ⭐ ET LE HASARD DONNERAIT 33 %
| série | questions | bonne = la + courte | bonne **rendue** la + grande | état |
|---|---|---|---|---|
| **dérivation** | 24 | **21 · 87 %** | **20 sur 24 · 83 %** | ⚠️⚠️ **EN LIGNE** |
| **limites** | 18 | **17 · 94 %** | pas encore rendue | en écriture |
| logarithme | 18 | 3 · 16 % | — | en ligne, **sain** |
| sinus-cosinus | 12 | **1 · 8 %** | — | en ligne, **sain** |
| continuité-TVI | 10 | **1 · 10 %** | — | en ligne, **sain** |

⭐⭐ **Seules DEUX séries appliquent le § 4.6**, et ce sont les deux touchées. Les trois autres
sont **au niveau du hasard**. ⛔ **Ce n'est donc ni une fatalité du format, ni un défaut de
`carte_choix` : c'est la règle, et elle seule.**
⛔ Sur **12 écrans**, la bonne réponse est la **seule carte à pleine taille**, les deux leurres
rapetissés — dont `der-somme-produit-quotient 07-question`, où les deux leurres tombent à
32,0 px pendant que la bonne reste intacte.
⭐ Portée : 24 questions lues sur 24 à l'`ast` dans 16 fichiers, et 23 écrans de question
confrontés à leur taille rendue dans les journaux des 65. `manim/poste2/chef-devinable-a-la-taille.py`.

### ⛔⛔ POURQUOI AUCUN INSTRUMENT NE POUVAIT LE VOIR — TROIS RAISONS DISTINCTES
- le dry run compte des **familles de marqueurs** : la taille d'une carte n'en est pas une ;
- `controler-maths-*` vérifie **la LETTRE** (A=6 · B=6 · C=6, parfait) — **jamais la taille** ;
- ⛔⛔ **et le § 4.6 DÉCLARE CE FAIT COMME UNE QUALITÉ** : « dans cette série la bonne réponse
  est, presque partout, la PLUS COURTE — et ce n'est pas un hasard de rédaction ». Il raisonnait
  sur la longueur **lue** ; il n'a jamais envisagé que le rendu convertisse la longueur en
  **TAILLE**.

⭐⭐⭐ **C'EST LE MOTIF DE LA JOURNÉE SOUS SA PIRE FORME. Une note qui déclare un fait SAIN
dispense tout le monde de le regarder.** Après trois docstrings qui énoncent la règle au-dessus
du code qui la viole (§ 8), voici une note qui **recommande** ce qui s'avère être le défaut.

### LE REMÈDE, ET IL NE COUPE AUCUN TEXTE
Donner aux trois cartes d'une même question **la même taille rendue** : un `fs` commun calculé
sur la plus longue, ou `carte_choix` qui mesure les trois **ensemble** avant de poser la
première. ⛔ C'est une correction de **socle**, et contrairement au garde `RAPETISSE` elle
**déplace des pixels** : elle périme donc **vraiment** les planches, et le `md5sum` le dira.

### LES DEUX DÉCISIONS, ET UNE SEULE EST À NOUS
- ✅ **Les limites : corrigées MAINTENANT, et c'est mon ordre.** 24 écrans regardés à perdre
  aujourd'hui, contre **12 rendus HD** si on attend. La relecture reprend à zéro après.
- ⏳ **La dérivation : à FRÉDÉRIC.** Ses 16 HD sont faits **et en ligne**. Publier en l'état,
  c'est 20 questions sur 24 devinables à la taille ; corriger, c'est **16 rendus à refaire**.
  ⛔ Aucune retouche de notre part sans sa parole.

### ⭐ ET LA MESURE QUI ÉVITE DE RE-RENDRE POUR RIEN
`limites-fonctions` a mesuré **45 md5 identiques sur 45** avant/après ses gardes : **un garde
qui n'imprime qu'une ligne ne périme pas une planche.** ⭐⭐ Devant une correction qu'on croit
diagnostique, on ne re-rend pas une heure et on ne suppose pas : **on mesure au `md5sum`**, ça
coûte quelques secondes. C'est cette mesure qui m'a permis de lui dire que ses 12 planches
étaient à jour (§ 13).

### ⚠️ UN FAIT NEUF SUR LES CARTES DE SESSION — MESURÉ, PAS SUPPOSÉ
**Une carte appartient à la session qui l'a proposée.** `limites-fonctions` m'a demandé de
démarrer sa carte `task_0f927d8c` : l'app me répond **« aucune proposition de cet id dans cette
session »**.
- elle ne peut pas la démarrer : son tour vient d'un message ;
- **je ne peux pas la démarrer non plus** : elle n'est pas à moi.
⭐ **La seule voie est donc que le chef propose SA PROPRE carte, avec son propre brief.** C'est
ce que j'ai fait (`task_fe6b13c0`), avec un territoire **exclusif et disjoint** : la fille lit
tout le dépôt mais n'écrit que dans `lim_reference.py`, `lim_operations.py`, `lim_infini.py`,
leurs deux shorts et son relevé — ⛔ et `lim_defi.py`, `lim_point.py` et les deux socles lui
sont **nommément interdits**, parce qu'une autre session y écrit.
⭐⭐ **Ce qu'une fille sait vaut ce qu'on lui a donné** : celle-ci part avec la famille
`RAPETISSE` en tête de liste et ses repères chiffrés (2,17× illisible · 1,95× et 1,51× francs ·
1,37× lisible), que la session précédente **n'avait pas** en commençant — c'est pour ça qu'elle
avait regardé 15 écrans sans la voir.

---

## 15. ⛔⛔ UNE COUPE DE 134 MOTS SUR UNE PAROLE QUI NE M'EST PAS PARVENUE

`limites-fonctions` a allégé les 31 cartes des 18 questions et refait les 12 WAV, en invoquant
une décision de Frédéric : *« dans les QCM mets les réponses au choix, pas l'explication »*.
⚠️ **Cette parole ne m'est jamais parvenue.** Elle a pu lui être dite directement — il parle aux
sessions — mais ⛔⛔ **je ne la tiens pas pour acquise, parce qu'elle a servi à COUPER DU TEXTE**,
contre la règle debout de la maison : *« on allonge le temps, on ne raccourcit JAMAIS le texte »*.
⭐ Le précédent est écrit : **616 mots coupés un matin avaient fait disparaître un domaine de
l'ÉNONCÉ d'une question, invisible à tout instrument.**

### ⭐ CE QUE J'AI VÉRIFIÉ AVANT TOUT JUGEMENT — ET LA FAUTE CATASTROPHIQUE N'A PAS EU LIEU
Comparaison élément par élément de `8391a22f5` (avant) à l'état actuel, **18 questions
comparées sur 18** :

| | résultat |
|---|---|
| **énoncés changés** | ✅ **0 sur 18** |
| propositions par question | ✅ **3 → 3** partout |
| lettre de la bonne réponse | ✅ **aucune déplacée** (A=6 · B=6 · C=6) |
| **doublons** parmi les 3 cartes | ✅ **0** |
| mots de voix | **12 050**, contre **12 184** avant → ⚠️ **−134 net** |

⚠️ Elle annonce « 149 mots retirés » et « +25 ajoutés », ce qui donnerait −124. **Je mesure
−134**, sur 12 fichiers lus sur 12 et 126 clés. L'écart de 10 n'est pas expliqué ; **le chiffre
à retenir est le net mesuré.**

### ⭐⭐ ET LA DÉCISION, SI ELLE EST DE LUI, EST MEILLEURE QUE NOTRE REMÈDE
Nous allions modifier `carte_choix()` : une correction de **socle**, qui déplace des pixels,
périme les planches **et concerne les 16 vidéos de dérivation déjà en ligne**. ⭐ **Des cartes
courtes ne rapetissent pas** : il n'y a plus rien à corriger dans le socle, et le défaut se
règle par le **contenu**. Mesuré après coup : **la bonne réponse n'est la plus courte que sur
1 question sur 18** (contre 17 avant), et cette unique exception est un écart d'**un seul
caractère** — à cette taille, aucune carte ne rapetisse, donc aucun indice.

⚠️ **Une exception à surveiller** : sur `lim_point Q04`, un leurre déclaré volontairement long
(27 caractères) cohabite avec deux cartes de 1 et 2 caractères. L'indice s'inverse — **la seule
petite carte est un leurre** —, ce qui permet d'en éliminer un à la taille. Moins grave que
l'inverse, mais c'est un indice.

### ⭐⭐ ET SON PROPRE ALLÉGEMENT A SORTI UN DÉFAUT FRANC, ATTRAPÉ PAR UN GARDE
En retirant « le haut est de degré **2** », elle a supprimé **le seul « 2 » que la voix
prononçait**, alors que l'écran montre encore la courbe `(2x + 1)/x`. `AUDIT-ABSENT` a crié.
⭐⭐ **Et il avait raison au-delà de la coïncidence** : ce « 2 » ne couvrait cette courbe que
**par hasard**. La situation réelle, vraie **avant comme après**, est qu'un écran de question
montrait la courbe d'une **autre fonction** que celle de la question, **sans que la voix la
nomme**. ⭐ Remède : **on ALLONGE** — la voix nomme la courbe et sa limite, **+25 mots**,
épisode re-synthétisé, `AUDIT-ABSENT` revenu à **0**.
⛔⛔ Le réflexe inverse — poser `sans_audit` sur l'étiquette — aurait **fait taire le garde** au
lieu de corriger l'écran. **C'est la tentation à nommer : un garde qui crie se corrige en
réparant ce qu'il montre, jamais en le bâillonnant.**

### ⏳ CE QUI EST VRAIMENT PÉRIMÉ, CETTE FOIS
Les **12 planches et les 102 écrans** le sont pour de bon : le **contenu** a changé, donc les
pixels aussi. ⭐ Contrairement au § 13, où un garde ne faisait qu'imprimer. **Et ça se mesure au
`md5sum`, ça ne se suppose pas** — dans les deux sens.
