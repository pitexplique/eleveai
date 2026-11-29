# Voix — série « FONCTIONS SINUS ET COSINUS », terminale spé (29/11/2026)

**4 épisodes PAYSAGE = les 4 micro-compétences du coach** de la notion
`fonctions_sinus_cosinus`, plus **4 SHORTS**, un par micro.
Le manifeste (titres, accroches, chapitres, questions) est dans
`manim/REPRISE-sinus-cosinus-terminale.md` § 9 : **c'est lui la référence**, ce
fichier-ci le met en voix.

> ✅ **ÉTAT : les 8 épisodes sont écrits — 60 clips de paysage + 24 clips de short = 84.**
> ⛔ **Et aucun WAV n'est enregistré, volontairement** : Frédéric relit d'abord les
> titres, les accroches et les planches. Un mot qui change après l'enregistrement coûte
> un WAV **et** un rendu ; le texte, lui, se corrige pour rien.
> Contrôle : `python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --voix`.

> ⛔ **Ce fichier est la source de vérité des voix.** Les JSON de `manim/voix/` en seront
> EXTRAITS. Après extraction, ⛔ ne plus éditer les JSON : on corrige ici, et on relance.
> ⚠️ L'extracteur de cette série n'existe pas encore : il se recopiera de
> `manim/poste2/voix-continuite-depuis-md.py`.

## Les règles d'écriture de cette série

- **Tout en toutes lettres pour les mots, en CHIFFRES pour les nombres entiers.**
  « cosinus de x », « pi sur 3 », « 2 pi », « moins 1 ». ⛔ Aucun symbole, aucun LaTeX :
  c'est une voix, elle est LUE à haute voix.
  ⭐⭐ **Les entiers en chiffres, et c'est une leçon payée par la série continuité.** Ses
  voix écrivaient « f de un vaut moins trois » ; l'audit `AUDIT=1`, qui cherche chaque
  nombre affiché dans le TEXTE de la voix, n'y reconnaissait rien, et il a fallu
  **désarmer l'audit sur toute la série** (`self.lettres`) puis repasser derrière. Ici les
  entiers sont écrits « 3 », « 2 pi », « moins 1 » dès le premier jet : la synthèse les
  prononce pareil, et l'audit reste armé.
  ⚠️ **Les fractions restent en mots** : « un demi », « racine de 2 sur 2 ». L'écran écrit
  « 1/2 » et « √2/2 », donc ces deux-là seulement portent `self.lettres()`, et c'est
  documenté dans chaque script.
- Un paysage = **15 clips** : `00-garde`, `01-situation`, `02-idee`, `03-theoreme`,
  `04-question`, `04b-reponse`, `05-appliquer`, `06-piege`, `07-question`, `07b-reponse`,
  `08-rediger`, `09-defi`, `09b-correction`, `10-finale`, `11-abonne`.
- Un short = **6 clips** : `00-accroche`, `01-image`, `02-question`, `02b-reponse`,
  `03-commentaire`, `04-abonne`.
- ⭐ **Trois lignes de question à l'écran au MAXIMUM** : à quatre, les cartes descendent
  sur Ti Margo et lui coupent la tête.
- ⭐ **La question dit à l'écran exactement ce que la voix dit, mot pour mot.**
- ⭐ Un clip de question finit toujours par « Mets pause, et choisis ! », un `09-defi` par
  « Mets pause, et cherche ! » : c'est sur ces mots que l'écran bascule.
- ⭐ Un clip de réponse commence par « Réponse A. », « Réponse B. » ou « Réponse C. », et
  **il explique au moins un leurre** : c'est là que l'erreur se travaille.
- Plafond de phrase : **30 mots de prose** (lettres seules et nombres non comptés).
- ⛔ **Jamais de degrés.** La série est en radians, d'un bout à l'autre.
- ⛔ Chaque nombre dit dans une CORRECTION ou dans la FINALE est **enseigné** : ils sont
  tous recalculés par `manim/poste2/controler-maths-sinus-cosinus.py`.

## Les lettres de bonne réponse

Tirées, pas choisies : `manim/poste2/tirage-lettres-sinus-cosinus.py` (graine 2911).

| épisode | `04` | `07` | short `02` |
|---|---|---|---|
| E1 · `trigo_equation_cos` | **A** | **B** | **C** |
| E2 · `trigo_inequation_cos` | **B** | **C** | **B** |
| E3 · `trigo_etude_fonction` | **A** | **C** | **A** |
| E4 · `trigo_primitives` | **C** | **A** | **B** |

A 4 · B 4 · C 4 sur 12 questions ; deux lettres différentes par paysage ; aucune lettre
plus de deux fois dans une même colonne ; jamais deux fois la même lettre de suite dans
l'ordre de production. ⚠️ Ces lettres sont **la référence** : l'écran Manim (la lettre qui
s'allume) et le manifeste doivent dire la même lettre que la voix.

---

# E1 · `terminale-trigo-equation-cos`

**Micro** : `trigo_equation_cos` — Résoudre cos x = a ou sin x = a sur un intervalle.
**Contexte** : Maëva, piste cyclable de Saint-Paul, le réflecteur sur un rayon de sa roue
— centre `sport`.
**Code couleur** : bleu = cosinus et axe horizontal, vert = sinus et axe vertical,
ambre = l'angle et le point mobile, rouge = l'erreur.

- **00-garde** : Résoudre cosinus de x égale a. Une équation trigonométrique, ça ne se calcule pas : ça se regarde. On trace une droite sur le cercle, et on lit les angles.
- **01-situation** : Voici Maëva. Elle s'entraîne sur la piste cyclable de Saint-Paul. Sur un rayon de sa roue, un réflecteur. À chaque tour il monte, il redescend, et il repasse deux fois par la même hauteur. Ce réflecteur, c'est un point qui tourne sur un cercle — et le cercle trigonométrique n'est rien d'autre que cette roue.
- **02-idee** : Le cercle a pour rayon 1. Le point M part de I, et il tourne d'un angle x. Son ombre sur l'axe horizontal, c'est cosinus de x. Son ombre sur l'axe vertical, c'est sinus de x. Cherchons les angles dont le cosinus vaut un demi, entre 0 et 2 pi. On place un demi sur l'axe horizontal, et on trace la verticale. Elle coupe le cercle en 2 points. Regarde le triangle qui apparaît : ses trois côtés valent 1, c'est un triangle équilatéral. Le pied de M est donc au milieu du rayon, et cosinus de pi sur 3 vaut un demi. Les 2 solutions sont pi sur 3, et 5 pi sur 3.
- **03-theoreme** : Retiens deux symétries, et rien de plus. Pour le cosinus, la droite est verticale, et les 2 points sont symétriques par rapport à l'axe horizontal : si x 0 est solution, moins x 0 l'est aussi. Pour le sinus, la droite est horizontale, et les 2 points sont symétriques par rapport à l'axe vertical : si x 0 est solution, pi moins x 0 l'est aussi. Et les valeurs remarquables, on les construit. Le carré du cercle donne cosinus de pi sur 4 égale racine de 2 sur 2. Le même triangle équilatéral, couché, donne sinus de pi sur 6 égale un demi. Un seul triangle, deux valeurs.
- **04-question** : Question ! Sinus de x égale racine de 2 sur 2, sur l'intervalle de 0 à pi. Les solutions sont : A : pi sur 4 et 3 pi sur 4. B : pi sur 4 seulement. C : pi sur 4 et moins pi sur 4. Mets pause, et choisis !
- **04b-reponse** : Réponse A. Le sinus vaut racine de 2 sur 2 en pi sur 4 : c'est le carré du cercle. La droite est horizontale, donc le second point est le symétrique par rapport à l'axe vertical : pi moins pi sur 4, c'est-à-dire 3 pi sur 4. Les deux sont dans l'intervalle. La réponse C applique au sinus la symétrie du cosinus — et moins pi sur 4 n'est même pas dans l'intervalle.
- **05-appliquer** : Appliquons. Cosinus de x égale moins racine de 3 sur 2, sur l'intervalle de moins pi à pi. Un cosinus négatif, c'est une ombre du côté gauche : la droite verticale passe à gauche du centre. Elle coupe le cercle en 2 points. L'angle de référence est 5 pi sur 6, et son symétrique par l'axe horizontal est moins 5 pi sur 6. Les 2 solutions sont 5 pi sur 6 et moins 5 pi sur 6.
- **06-piege** : Voilà le piège ! Cosinus de x égale 3 sur 2. La droite verticale passe au-delà du cercle : elle ne le rencontre nulle part. Aucune solution, parce qu'un cosinus reste toujours entre moins 1 et 1. Deuxième piège, et c'est le plus coûteux au bac : l'intervalle décide. Cosinus de x égale un demi n'a qu'une seule solution sur l'intervalle de 0 à pi, parce que 5 pi sur 3 n'y est pas. On résout sur le cercle, puis on trie.
- **07-question** : Question ! Sur l'intervalle de 0 à 2 pi, l'équation cosinus de x égale moins 1 a : A : deux solutions opposées. B : une seule solution. C : aucune solution. Mets pause, et choisis !
- **07b-reponse** : Réponse B. La droite verticale passe par moins 1 : elle est tangente au cercle, elle ne le touche qu'en un seul point. Cet angle, c'est pi. La réponse A est le réflexe du cosinus — 2 solutions opposées — mais l'opposé de pi, c'est moins pi, et moins pi désigne le même point du cercle que pi. Un seul point, une seule solution.
- **08-rediger** : Sur la copie, trois lignes suffisent. Cosinus de pi sur 3 vaut un demi. Le cosinus est symétrique par rapport à l'axe horizontal, donc les solutions sont pi sur 3 et moins pi sur 3, modulo 2 pi. Dans l'intervalle de 0 à 2 pi, on garde pi sur 3, et moins pi sur 3 plus 2 pi, c'est-à-dire 5 pi sur 3. On nomme l'angle de référence, la symétrie, puis l'intervalle.
- **09-defi** : À toi de jouer ! Résous sinus de x égale moins un demi, sur l'intervalle de moins pi à pi. Attention : un sinus négatif, c'est une ombre sous l'axe horizontal. Mets pause, et cherche !
- **09b-correction** : Correction. Sinus de pi sur 6 vaut un demi, donc l'angle dont le sinus vaut moins un demi est moins pi sur 6. La droite est horizontale : le second point est son symétrique par l'axe vertical, pi moins moins pi sur 6, c'est-à-dire 7 pi sur 6. Mais 7 pi sur 6 n'est pas dans l'intervalle. On retire 2 pi, et on trouve moins 5 pi sur 6. Les 2 solutions sont moins pi sur 6 et moins 5 pi sur 6.
- **10-finale** : Ce que tu as appris. Sur le cercle de rayon 1, l'ombre horizontale est le cosinus, l'ombre verticale le sinus. Une équation, c'est une droite qui coupe le cercle. Le cosinus est symétrique par rapport à l'axe horizontal, le sinus par rapport à l'axe vertical. Les valeurs remarquables viennent du triangle équilatéral et du carré, pas d'un tableau. Et l'intervalle décide à la fin de ce qu'on garde.
- **11-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# E2 · `terminale-trigo-inequation-cos`

**Micro** : `trigo_inequation_cos` — Résoudre cos x ≥ a ou sin x ≥ a sur [−π ; π].
**Contexte** : Inès relève la température à Saint-Denis heure par heure — centre
`meteo-climat`.
**Code couleur** : bleu = cosinus et axe horizontal, vert = sinus, l'arc solution et
l'intervalle, ambre = l'angle, rouge = le côté exclu.

- **00-garde** : Résoudre cosinus de x plus grand ou égal à a. La réponse n'est plus un angle : c'est un arc de cercle, et on le lit comme un intervalle.
- **01-situation** : Voici Inès. Elle relève la température à Saint-Denis, heure par heure. Sur une journée, sa courbe monte et redescend. Et la question du bulletin n'est pas « à quelle heure il fait 26 degrés » : c'est « pendant combien de temps il fait plus de 26 degrés ». Pas un instant, une tranche.
- **02-idee** : Cherchons les x de l'intervalle moins pi pi tels que cosinus de x soit plus grand ou égal à un demi. On commence par l'égalité : la verticale en un demi coupe le cercle en pi sur 3 et moins pi sur 3. Ces 2 angles sont les bords. Maintenant, de quel côté ? Un cosinus plus grand qu'un demi, c'est une ombre plus à droite : on garde l'arc à droite de la droite. Cet arc passe par le point I, et il se lit directement : l'intervalle de moins pi sur 3 à pi sur 3. Un seul intervalle.
- **03-theoreme** : La méthode tient en trois gestes. Un : on résout l'égalité, elle donne les bords de l'arc. Deux : on épaissit l'arc du côté où l'inégalité est vraie. Trois : on lit l'intervalle sur l'arc. Et une mise en garde : pour le cosinus la frontière est verticale, donc l'arc est centré sur I. Pour le sinus la frontière est horizontale, et l'arc n'est pas centré sur I du tout.
- **04-question** : Question ! Sinus de x plus grand ou égal à un demi, sur l'intervalle de moins pi à pi. La solution est : A : de moins pi sur 6 à pi sur 6. B : de pi sur 6 à 5 pi sur 6. C : de moins pi sur 3 à pi sur 3. Mets pause, et choisis !
- **04b-reponse** : Réponse B. L'égalité sinus de x égale un demi donne pi sur 6 et 5 pi sur 6, symétriques par l'axe vertical. Un sinus plus grand qu'un demi, c'est une ombre plus haute : on garde l'arc au-dessus de l'horizontale, celui qui passe par le haut du cercle. Il se lit de pi sur 6 à 5 pi sur 6. La réponse A applique au sinus l'arc centré du cosinus.
- **05-appliquer** : Appliquons, et le cas est plus retors. Cosinus de x plus petit ou égal à moins racine de 2 sur 2, toujours sur moins pi pi. L'égalité donne 3 pi sur 4 et moins 3 pi sur 4. Un cosinus plus petit, c'est une ombre plus à gauche : on garde l'arc à gauche. Mais cet arc passe par le point d'angle pi, qui est justement le bord de l'intervalle : les bornes le coupent en deux. On écrit donc 2 intervalles : de moins pi à moins 3 pi sur 4, et de 3 pi sur 4 à pi. Un seul arc, 2 intervalles.
- **06-piege** : Voilà le piège ! Un arc coupé par le bord de l'intervalle s'écrit en 2 morceaux, et ce n'est pas une faute : c'est la réponse. Deuxième piège, et il coûte un point : le crochet. Plus grand ou égal donne un crochet fermé, parce que la frontière est solution. Strictement plus grand donne un crochet ouvert. On regarde le signe de l'inégalité avant d'écrire le crochet.
- **07-question** : Question ! Sinus de x plus petit ou égal à moins un demi, sur l'intervalle de moins pi à pi. La solution est : A : de moins pi à moins 5 pi sur 6, et de moins pi sur 6 à pi. B : de pi sur 3 à 2 pi sur 3. C : de moins 5 pi sur 6 à moins pi sur 6. Mets pause, et choisis !
- **07b-reponse** : Réponse C. L'égalité donne moins pi sur 6 et moins 5 pi sur 6. Un sinus plus petit que moins un demi, c'est une ombre plus basse : l'arc est sous l'horizontale, en bas du cercle. Et cet arc, lui, ne touche pas les bords de l'intervalle : un seul morceau. La réponse A refait le découpage de l'exemple précédent, où c'était un cosinus — et le cosinus, lui, a son arc du côté de pi.
- **08-rediger** : Sur la copie, une ligne et sa justification. Cosinus de x plus grand ou égal à un demi équivaut à : x appartient à l'intervalle de moins pi sur 3 à pi sur 3. On écrit comment on l'a obtenu : on résout l'égalité, on lit l'arc à droite de la droite, on écrit l'intervalle. On n'écrit jamais « on voit que ».
- **09-defi** : À toi de jouer ! Résous cosinus de x plus grand ou égal à un demi — la même inéquation que tout à l'heure — mais sur l'intervalle de 0 à 2 pi. Attention : seul l'intervalle a changé. Mets pause, et cherche !
- **09b-correction** : Correction. L'arc est le même : celui qui entoure le point I, entre moins pi sur 3 et pi sur 3. Mais sur l'intervalle de 0 à 2 pi, le bord tombe en 0, et il coupe cet arc en deux. La première moitié se lit de 0 à pi sur 3. La seconde devient de 5 pi sur 3 à 2 pi. Réponse : 2 intervalles. Même inéquation, même arc, et une réponse différente — parce que c'est l'intervalle qui décide où l'arc est coupé.
- **10-finale** : Ce que tu as appris. Une inéquation trigonométrique se résout en trois gestes : l'égalité donne les bords, on épaissit l'arc du bon côté, on lit l'intervalle. Pour le cosinus la frontière est verticale, pour le sinus elle est horizontale. Un arc que le bord de l'intervalle coupe donne 2 intervalles. Le crochet suit le signe de l'inégalité. Et c'est l'intervalle d'étude qui décide du découpage.
- **11-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# E3 · `terminale-trigo-etude-fonction`

**Micro** : `trigo_etude_fonction` — Étudier une fonction construite avec sin et cos
(dérivée, variations, extremum).
**Contexte** : Thomas branche deux enceintes identiques dans la salle de répétition —
centre `musique`.
**Code couleur** : bleu = cosinus, vert = sinus et croissance, rouge = décroissance,
ambre = l'angle et l'extremum.

- **00-garde** : Étudier une fonction faite de sinus et de cosinus. Dériver, résoudre, lire le signe — et tout ce qu'on résout se lit sur le cercle.
- **01-situation** : Voici Thomas. Il branche deux enceintes identiques dans la salle de répétition. Chacune pousse une amplitude de 1. Le total devrait faire 2 ; il fait 1,41. Pourquoi ? Parce que les deux ondes ne sont pas au maximum en même temps. Et sur le cercle, ça se voit : le cosinus est l'ombre horizontale, le sinus l'ombre verticale.
- **02-idee** : Prenons g de x égale 2 cosinus de x plus 1, sur l'intervalle de 0 à 2 pi. Sa dérivée est moins 2 sinus de x. Son signe ne se calcule pas, il se regarde : le sinus est positif sur la moitié haute du cercle, négatif sur la moitié basse. Donc moins 2 sinus de x est négatif entre 0 et pi, et positif entre pi et 2 pi. La fonction g décroît de 3 à moins 1, puis remonte à 3. Le minimum est en pi, et il vaut moins 1.
- **03-theoreme** : Deux dérivées à connaître. La dérivée de sinus de x, c'est cosinus de x. La dérivée de cosinus de x, c'est moins sinus de x — attention au signe. Et pour une composée : la dérivée de sinus de a x plus b, c'est a fois cosinus de a x plus b. La méthode, elle, tient en trois gestes : on dérive, on résout l'équation dérivée égale 0 sur le cercle, et on lit le signe sur l'arc. Parce que le signe d'une dérivée, c'est une inéquation.
- **04-question** : Question ! Soit f de x égale sinus de x plus cosinus de x, sur l'intervalle de 0 à 2 pi. Son maximum est atteint : A : en pi sur 4. B : en pi sur 2. C : en 0. Mets pause, et choisis !
- **04b-reponse** : Réponse A. La somme des 2 ombres est la plus grande quand les 2 ombres sont égales — et sur le cercle, les 2 ombres sont égales en pi sur 4, sur la bissectrice. La réponse B est « là où le sinus est maximal », la réponse C « là où le cosinus est maximal » : les deux n'optimisent qu'un seul terme. Et en pi sur 4, la somme vaut racine de 2 sur 2 plus racine de 2 sur 2, c'est-à-dire racine de 2. Le 1,41 de Thomas.
- **05-appliquer** : Faisons l'étude complète de f de x égale sinus de x plus cosinus de x, sur 0 2 pi. La dérivée est cosinus de x moins sinus de x. Elle est nulle quand les 2 ombres sont égales : en pi sur 4, et en 5 pi sur 4. Sur le cercle, le cosinus dépasse le sinus avant pi sur 4 et après 5 pi sur 4 : la dérivée y est positive. Entre les deux, elle est négative. Donc f croît jusqu'à pi sur 4, décroît jusqu'à 5 pi sur 4, puis recroît. Et les valeurs : f de 0 vaut 1, f de pi sur 4 vaut racine de 2, f de 5 pi sur 4 vaut moins racine de 2, f de 2 pi vaut 1.
- **06-piege** : Voilà le piège ! Une dérivée nulle, ce n'est pas un extremum. Il faut qu'elle CHANGE de signe. Si elle s'annule sans changer de signe, la fonction continue de monter, et il n'y a aucun extremum. Deuxième piège : sur un intervalle fermé, le maximum peut être sur une BORNE, là où la dérivée ne s'annule pas du tout. On compare toujours les valeurs aux bornes.
- **07-question** : Question ! Soit h de x égale x plus 2 sinus de x, sur l'intervalle de 0 à 2 pi. Sa dérivée est 1 plus 2 cosinus de x. La fonction h est croissante : A : partout, car 1 plus 2 cosinus de x reste plus grand que 0. B : seulement de 2 pi sur 3 à 4 pi sur 3. C : de 0 à 2 pi sur 3, et de 4 pi sur 3 à 2 pi. Mets pause, et choisis !
- **07b-reponse** : Réponse C. La dérivée est positive quand cosinus de x est plus grand ou égal à moins un demi. Sur le cercle, l'égalité donne 2 pi sur 3 et 4 pi sur 3, et l'arc à droite de cette verticale est celui qui entoure le point I. Sur l'intervalle de 0 à 2 pi, le bord le coupe en deux : de 0 à 2 pi sur 3, et de 4 pi sur 3 à 2 pi. La réponse A oublie que le cosinus descend jusqu'à moins 1 : 1 plus 2 fois moins 1 fait moins 1, et c'est négatif. La réponse B donne exactement l'arc où h décroît.
- **08-rediger** : Sur la copie, on nomme le changement de signe. La dérivée de f s'annule en pi sur 4 en changeant de signe, du positif au négatif. Donc f admet un maximum en pi sur 4, et ce maximum vaut f de pi sur 4, c'est-à-dire racine de 2. Trois choses dans la phrase : où, le changement de signe, la valeur. On n'écrit jamais « la dérivée est nulle donc c'est le maximum ».
- **09-defi** : À toi de jouer ! Donne les variations de f de x égale x moins 2 sinus de x, sur l'intervalle de 0 à 2 pi. Attention au sens de l'inégalité quand tu liras le signe. Mets pause, et cherche !
- **09b-correction** : Correction. La dérivée est 1 moins 2 cosinus de x. Elle est positive quand cosinus de x est plus petit ou égal à un demi — et c'est l'inverse de tout à l'heure, voilà le piège. Sur le cercle, l'égalité donne pi sur 3 et 5 pi sur 3, et l'arc où le cosinus est plus petit qu'un demi est celui de GAUCHE. Donc f décroît de 0 à pi sur 3, croît de pi sur 3 à 5 pi sur 3, puis décroît de 5 pi sur 3 à 2 pi. Le minimum local est en pi sur 3.
- **10-finale** : Ce que tu as appris. La dérivée de sinus est cosinus ; la dérivée de cosinus est moins sinus. Le signe d'une dérivée trigonométrique est une inéquation, et une inéquation se lit sur un arc du cercle. Le signe du sinus, c'est haut ou bas ; celui du cosinus, droite ou gauche. Une dérivée nulle n'est un extremum que si elle change de signe. Et sur un intervalle fermé, on compare aussi les bornes.
- **11-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# E4 · `terminale-trigo-primitives`

**Micro** : `trigo_primitives` — Primitiver et intégrer sin(ax+b) et cos(ax+b).
**Contexte** : à l'infirmerie, Nadia souffle dans un spiromètre — centre `corps-sante`.
**Code couleur** : bleu = cosinus, vert = sinus et l'aire positive, rouge = l'aire
négative et l'erreur, ambre = la roue et le sens de rotation.

- **00-garde** : Primitiver sinus et cosinus. Quatre règles à retenir, ou un quart de tour sur le cercle. Je te montre le quart de tour.
- **01-situation** : Voici Nadia, à l'infirmerie. Elle souffle dans un spiromètre. L'appareil ne mesure pas l'air qu'elle a inspiré : il mesure le DÉBIT, la vitesse à laquelle l'air entre. Ce que le médecin lit, c'est le VOLUME — ce qui s'est accumulé, autrement dit l'aire sous la courbe du débit. Passer du débit au volume, c'est primitiver.
- **02-idee** : Posons quatre étiquettes sur le cercle. En 0, sinus. Un quart de tour plus loin, cosinus. Encore un quart, moins sinus. Encore un quart, moins cosinus. Maintenant regarde : dériver sinus donne cosinus, dériver cosinus donne moins sinus, dériver moins sinus donne moins cosinus, et dériver moins cosinus redonne sinus. Dériver, c'est AVANCER d'un quart de tour. Alors primitiver, c'est reculer. Pars de sinus, recule d'un quart de tour : tu tombes sur moins cosinus. Une primitive de sinus de x, c'est moins cosinus de x. Et on vérifie : la dérivée de moins cosinus de x, c'est bien sinus de x.
- **03-theoreme** : Avec un a x plus b, un facteur apparaît. La dérivée de sinus de a x plus b, c'est a fois cosinus de a x plus b : en dérivant, on FABRIQUE un a. Donc pour primitiver, il faut diviser par a, pour l'effacer d'avance. Une primitive de cosinus de a x plus b est 1 sur a, fois sinus de a x plus b. Une primitive de sinus de a x plus b est moins 1 sur a, fois cosinus de a x plus b. Le 1 sur a, et le moins.
- **04-question** : Question ! Une primitive de cosinus de 2 x, c'est : A : 2 sinus de 2 x. B : moins un demi sinus de 2 x. C : un demi sinus de 2 x. Mets pause, et choisis !
- **04b-reponse** : Réponse C. On primitive un cosinus, donc on arrive sur un sinus, et il n'y a pas de moins : le moins appartient à la primitive du SINUS. Et le a vaut 2, donc on divise par 2. La réponse A multiplie par 2 au lieu de diviser. Vérifie en dérivant : la dérivée de un demi sinus de 2 x, c'est un demi fois 2 cosinus de 2 x, c'est-à-dire cosinus de 2 x.
- **05-appliquer** : Appliquons. Soit f de x égale sinus de 3 x plus pi sur 4. On primitive un sinus : il y a un moins. Le a vaut 3 : on divise par 3. Donc F de x égale moins 1 tiers, fois cosinus de 3 x plus pi sur 4, plus une constante. Et on vérifie en dérivant : moins 1 tiers, fois moins 3 sinus de 3 x plus pi sur 4, c'est-à-dire sinus de 3 x plus pi sur 4. C'est bien f.
- **06-piege** : Voilà le piège ! Beaucoup de copies MULTIPLIENT par a au lieu de diviser. La dérivée le dit tout de suite : si tu dérives ta primitive et que tu trouves un facteur en trop, tu as multiplié du mauvais côté. Deuxième piège : le moins. Un quart de tour dans le mauvais sens donne plus cosinus — et plus cosinus se dérive en moins sinus, pas en sinus. Vérifier une primitive en la dérivant, c'est gratuit, et ça sauve une copie.
- **07-question** : Question ! L'intégrale de 0 à pi de sinus de x d x vaut : A : 2. B : 0. C : 1. Mets pause, et choisis !
- **07b-reponse** : Réponse A. Une primitive de sinus de x est moins cosinus de x. On évalue aux deux bornes : moins cosinus de pi, moins, moins cosinus de 0. Cosinus de pi vaut moins 1, donc moins cosinus de pi vaut 1. Cosinus de 0 vaut 1, donc moins cosinus de 0 vaut moins 1. Et 1 moins moins 1 fait 2. La réponse B est l'erreur de signe sur une des deux bornes. L'aire sous une arche de sinus vaut 2.
- **08-rediger** : Sur la copie, on écrit « une » primitive, pas « la ». La fonction F définie sur l'ensemble des réels par F de x égale un demi sinus de 2 x vérifie : F prime de x égale cosinus de 2 x. Donc F est une primitive de f sur l'ensemble des réels. On donne la fonction, on la dérive, on conclut. Et le « une » compte : il y en a une infinité, à une constante près.
- **09-defi** : À toi de jouer ! Calcule l'intégrale de 0 à pi sur 2 de cosinus de 2 x d x. Attention : regarde le signe de la fonction sur cet intervalle avant de conclure. Mets pause, et cherche !
- **09b-correction** : Correction. Une primitive de cosinus de 2 x est un demi sinus de 2 x. On évalue : un demi sinus de pi, moins un demi sinus de 0. Sinus de pi vaut 0, et sinus de 0 vaut 0. Donc l'intégrale vaut 0. Et l'aire le montre : cosinus de 2 x est positif de 0 à pi sur 4, négatif de pi sur 4 à pi sur 2, et les 2 lobes sont exactement symétriques. Ils s'annulent. Une intégrale nulle sans que la fonction le soit.
- **10-finale** : Ce que tu as appris. Sur la roue, dériver avance d'un quart de tour et primitiver recule : c'est de là que vient le moins de la primitive du sinus. Avec un a x plus b, on DIVISE par a, parce que dériver fabrique un a. Une primitive de cosinus de a x plus b est 1 sur a sinus de a x plus b ; une primitive de sinus de a x plus b est moins 1 sur a cosinus de a x plus b. On vérifie toujours en dérivant. Et une intégrale peut être nulle sans que la fonction le soit.
- **11-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# S1 · `terminale-trigo-equation-cos-short`

**Micro** : `trigo_equation_cos`. **Renvoie vers** `terminale-trigo-equation-cos`.
Ceinture **blanche**, 9:16.

- **00-accroche** : Combien de fois un point qui tourne passe-t-il à la même hauteur ?
- **01-image** : Voilà le cercle, et le point qui tourne. Sa hauteur, c'est le sinus. Traçons l'horizontale à un demi. Elle coupe le cercle en 2 points, symétriques par rapport à l'axe vertical : pi sur 6, et 5 pi sur 6. Et le un demi n'est pas tombé du ciel : c'est le triangle équilatéral, couché.
- **02-question** : Question ! Sinus de x égale un demi, sur l'intervalle de 0 à pi sur 2. Il y a : A : deux, comme toujours. B : aucune solution. C : une seule. Mets pause, et choisis !
- **02b-reponse** : Réponse C. 5 pi sur 6 est bien une solution de l'équation — mais il est en dehors de l'intervalle. Il ne reste que pi sur 6. On résout sur le cercle, puis on trie avec l'intervalle.
- **03-commentaire** : À toi. Sinus de x égale 1, sur l'intervalle de 0 à 2 pi : combien de solutions ? Réponds en commentaire !
- **04-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# S2 · `terminale-trigo-inequation-cos-short`

**Micro** : `trigo_inequation_cos`. **Renvoie vers** `terminale-trigo-inequation-cos`.
Ceinture **blanche**, 9:16.

- **00-accroche** : Une inéquation trigonométrique, sans un seul calcul.
- **01-image** : Le cercle, et la verticale en 0. À droite de cette droite, le cosinus est positif. À gauche, il est négatif. On épaissit l'arc de droite — et cet arc se lit directement comme un intervalle : de moins pi sur 2 à pi sur 2. Pas de calcul, un arc.
- **02-question** : Question ! Cosinus de x plus grand ou égal à 0, sur l'intervalle de moins pi à pi. La solution est : A : de moins pi à moins pi sur 2, et de pi sur 2 à pi. B : de moins pi sur 2 à pi sur 2. C : de 0 à pi. Mets pause, et choisis !
- **02b-reponse** : Réponse B. C'est l'arc à droite de la verticale, celui qui entoure le point de départ. La réponse A est l'arc de GAUCHE, là où le cosinus est négatif. La réponse C est le demi-cercle du haut : celui du sinus, pas celui du cosinus.
- **03-commentaire** : À toi. Sinus de x plus grand ou égal à 0, sur l'intervalle de moins pi à pi : quel intervalle ? Réponds en commentaire !
- **04-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# S3 · `terminale-trigo-etude-fonction-short`

**Micro** : `trigo_etude_fonction`. **Renvoie vers** `terminale-trigo-etude-fonction`.
Ceinture **blanche**, 9:16.

- **00-accroche** : Le moins de cette dérivée, tu peux le voir au lieu de l'apprendre.
- **01-image** : Le point part de la droite du cercle, et il monte. Regarde son ombre horizontale : elle RECULE vers le centre. Le cosinus diminue pendant que l'angle grandit. Une fonction qui diminue a une dérivée négative — et voilà le moins. En 0, l'ombre est au bout : le cosinus est maximal, et sa dérivée y vaut 0.
- **02-question** : Question ! La dérivée de cosinus de x, c'est : A : moins sinus de x. B : sinus de x. C : moins cosinus de x. Mets pause, et choisis !
- **02b-reponse** : Réponse A. La réponse B oublie le signe, et c'est l'erreur la plus fréquente du chapitre. La réponse C confond « dérivée » et « opposé » : dériver change de fonction, pas seulement de signe.
- **03-commentaire** : À toi. La dérivée de sinus de 2 x, qu'est-ce que ça donne ? Réponds en commentaire !
- **04-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.

---

# S4 · `terminale-trigo-primitives-short`

**Micro** : `trigo_primitives`. **Renvoie vers** `terminale-trigo-primitives`.
Ceinture **blanche**, 9:16.

- **00-accroche** : Quatre règles de primitives, ou un quart de tour.
- **01-image** : Quatre étiquettes sur le cercle : sinus, cosinus, moins sinus, moins cosinus. Dériver, c'est avancer d'un quart de tour. Sinus donne cosinus, cosinus donne moins sinus, et ainsi de suite. Alors primitiver, c'est reculer d'un quart de tour. Pars de sinus, recule : moins cosinus. Le moins qu'on oublie toujours, il se voit tourner.
- **02-question** : Question ! L'intégrale de 0 à pi sur 2 de cosinus de x d x vaut : A : 0. B : 1. C : pi sur 2. Mets pause, et choisis !
- **02b-reponse** : Réponse B. Une primitive de cosinus de x est sinus de x. On évalue : sinus de pi sur 2 moins sinus de 0, c'est-à-dire 1 moins 0. La réponse C confond la BORNE avec le résultat. L'aire sous ce quart d'arche vaut exactement 1.
- **03-commentaire** : À toi. Une primitive de sinus de 3 x, qu'est-ce que ça donne ? Réponds en commentaire !
- **04-abonne** : Entraîne-toi sur éleveai point fr. Et abonne-toi : arobase éleveai neuf cent soixante-quatorze.
