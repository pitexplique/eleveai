# Voix — série « ÉQUATIONS DIFFÉRENTIELLES », terminale spé (05/12/2026)

**TEST poste 1 contre poste 2** (Frédéric, 05/12) : 2 paysages + 1 short écrits en entier,
soumis ensemble. Le reste de la série suit après son « oui ».

> ⛔ **Statut : À VALIDER À DEUX.** Aucune image n'est faite tant que Frédéric n'a pas dit
> « oui » à ces voix.
> ⛔ Ce fichier est la source de vérité des voix. Les JSON de `manim/voix/` en seront
> extraits ; après extraction, on corrige ici et on relance, jamais dans les JSON.

## Inventaire du coach (`lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts`)

Notion `equation_differentielle` (banques `equations-differentielles.bank.ts`, 60 items, et
`equations-differentielles-concours.bank.ts`, 34 items ; fiche
`lib/fiches-exercices/maths-terminale-equation-differentielle.tsx`) :

| # | microId | intitulé du coach |
|---|---|---|
| E1 | `equadiff_reconnaitre` | Reconnaître une équation différentielle |
| E2 | `equadiff_y_prime_ay` | Résoudre y' = ay |
| E3 | `equadiff_y_prime_ay_b` | Résoudre y' = ay + b |
| E4 | `equadiff_solution_particuliere` | Vérifier une solution particulière |
| E5 | `equadiff_condition_initiale` | Déterminer la solution vérifiant une condition initiale |
| E6 | `equadiff_defi` | Exercice type bac |

Notion `equations_differentielles_second_ordre` (banque `equadiff-second-ordre.bank.ts`,
**hors programme français**) : `equadiff_second_ordre`, `equadiff_second_ordre_conditions`.
→ Proposition : pas de vidéo pour l'instant (hors programme) ; à décider par Frédéric.

## Plan de la série (proposition)

6 paysages Manim (une par micro) + 2 shorts Manim (règle 4e et au-dessus : short en Manim).

| | micro | ceinture | centre (15-18 vérifié) | métier · personne | situation |
|---|---|---|---|---|---|
| E1 | reconnaitre | orange | `meteo-climat` | météorologue · Chloé | la température d'un lac : l'inconnue est une FONCTION |
| **E2** | **y' = ay** | **verte** | **`technologie-ia`** | **analyste en cybersécurité · Nora** | **un virus se propage dans un réseau** |
| **E3** | **y' = ay + b** | **verte** | **`sport`** | **moniteur de parachutisme · Hugo** | **la vitesse limite d'une chute** |
| E4 | solution particulière | bleue | `nature-ecologie` | biologiste (matrice) · Théo | un polluant dans un étang (fiche : y' = −y + 10e^{−t}) |
| E5 | condition initiale | bleue | `corps-sante` | infirmière · Awa | une perfusion |
| E6 | défi bac | noire | `histoire-geographie` | archéologue · Lucas | datation au carbone 14 |
| **S1** | **y' = ay + b** (avec E3) | **orange** | **`sciences`** | barista (sans personnage) | **tous les cafés finissent à 20 °C** |
| S2 | y' = ay (avec E2) | orange | `nature-ecologie` | (sans personnage) | le nénuphar qui double chaque jour |

0 contexte La Réunion sur 8 (règle : environ 1 sur 25). Pas de « ln » avant E6 (le
logarithme peut venir après dans la progression des élèves).

## Les règles d'écriture (reprises de la série exponentielle, validées le 26/11)

- Gabarit terminale, 15 clips : `00-garde`, `01-situation`, `02-idee`, `03-theoreme`,
  `04-question`, `04b-reponse`, `05-appliquer`, `06-piege`, `07-question`, `07b-reponse`,
  `08-rediger`, `09-defi`, `09b-correction`, `10-finale`, `11-abonne`.
- Tout en toutes lettres dans la voix (« y prime », « e puissance a x », « moins b sur a »).
  Chaque nombre et formule dits sont écrits à l'écran, rien n'apparaît avant d'être dit.
- À l'écran : vraie puissance (exposant en petit et en hauteur) par `formule()` de
  `exp_commun.py`, jamais de « ^ » ; « y′ » avec le vrai prime.
- Deux questions-pauses QCM (04, 07) + le défi 09 ; compte à rebours 5 s ; la bonne réponse
  grandit puis rétrécit ; UNE phrase d'explication par leurre.
- Short : 1 question-pause (3 s), la question en commentaire, échelle des ceintures sous
  le titre, Ti-Margo sur chaque écran sauf « Réponds en commentaire ».
- Fin (règle du 26/11), paysage ET short : « Entraîne-toi sur éleveai point f r, ou sur
  YouTube : éleveai neuf sept quatre ! »

## ⛔ La place de la bonne réponse, tirée au hasard (graine 512)

| | E2 | E3 | S1 |
|---|---|---|---|
| `04` / `02` | **B** | **B** | **A** |
| `07` | **C** | **A** | — |

Deux lettres différentes dans chaque paysage, A 2 · B 2 · C 1 sur 5.

---

# E2 · `terminale-equadiff-y-prime-ay`

**Micro** : `equadiff_y_prime_ay` — Résoudre y' = ay. **Ceinture** : verte (proposée).
**Contexte** : Nora, analyste en cybersécurité — centre `technologie-ia`.
**Exemples de la fiche** : 3y′ = y (a = 1/3), y′ + 4y = 0 (a = −4), 2y′ − 5y = 0, y′ = −0,5y avec y(0) = 4.
**Code couleur** : bleu = la fonction y, orange = sa dérivée y′, ambre = le nombre a, vert = juste, rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Résoudre y prime égale a y. Quelles fonctions ont une dérivée proportionnelle à elles-mêmes ? | Titre « Résoudre y′ = ay », la question, l'échelle des ceintures (verte grandie). |
| 01-situation | Voici Nora. Elle est analyste en cybersécurité. Un virus informatique se propage dans un réseau. Plus il y a d'ordinateurs infectés, plus ils en infectent d'autres. À chaque instant, la vitesse de propagation, en ordinateurs par heure, vaut la moitié du nombre d'ordinateurs déjà touchés. | Nora devant un réseau d'ordinateurs (carrés reliés) qui virent au rouge de plus en plus vite. |
| 02-idee | Traduisons. On note y de t le nombre d'ordinateurs infectés au bout de t heures. La vitesse, c'est la dérivée, y prime. Elle vaut la moitié de y : y prime égale 0,5 y. L'inconnue n'est pas un nombre : c'est une fonction. On cherche toutes les fonctions dont la dérivée vaut 0,5 fois elles-mêmes. | « y(t) » (bleu), « y′(t) » (orange), puis « y′ = 0,5 y » encadré ; étiquette « l'inconnue : une FONCTION ». |
| 03-theoreme | Le théorème. Les solutions de y prime égale a y sont les fonctions x donne C fois e puissance a x, où C est un réel quelconque. Il y en a une infinité : une pour chaque valeur de C. Vérifions : la dérivée de C e puissance a x, c'est C fois a fois e puissance a x, soit a fois y. | Encadré « y′ = ay ⟺ y(x) = C e^{ax}, C réel » ; la famille de courbes (C = 2, 1, 0,5, 0, −1) qui apparaît ; ligne de vérification « (C e^{ax})′ = C·a·e^{ax} = a·y ». |
| 04-question | Question ! Quelles sont les solutions de y prime égale moins 2 y ? A : C fois e puissance 2x. B : C fois e puissance moins 2x. C : moins 2 fois e puissance x. Mets pause, et choisis ! | « ⏸ Question ! », « y′ = −2y », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse B. Ici a égale moins 2 : les solutions sont C fois e puissance moins 2x. La réponse A perd le signe moins. La réponse C met a devant, au lieu de le mettre dans l'exposant. | B grandit puis rétrécit (✓) ; « a = −2 » en ambre ; A et C barrées. |
| 05-appliquer | Revenons à Nora. y prime égale 0,5 y : ici a égale 0,5. Donc y de t égale C fois e puissance 0,5 t. Au départ, 100 ordinateurs sont touchés : en t égale 0, e puissance 0 vaut 1, donc C égale 100. Au bout de 2 heures, y de 2 égale 100 fois e, environ 272 ordinateurs. | « a = 0,5 » → « y(t) = C e^{0,5t} » → « y(0) = C = 100 » → courbe 100 e^{0,5t}, point (2 ; ≈ 272). |
| 06-piege | Voilà le piège ! On lit a seulement quand y prime est seul. Dans 3 y prime égale y, on divise d'abord par 3 : y prime égale un tiers de y. Donc a vaut un tiers, pas 3. Et dans y prime plus 4 y égale 0, on fait passer 4 y de l'autre côté : y prime égale moins 4 y, donc a égale moins 4. | « 3y′ = y » : « a = 3 » barré en rouge, puis « y′ = (1/3) y », « a = 1/3 » en vert ; même geste pour « y′ + 4y = 0 » → « a = −4 ». |
| 07-question | Question ! Quelles sont les solutions de 2 y prime moins 5 y égale 0 ? A : C fois e puissance 5x. B : C fois e puissance moins 2,5 x. C : C fois e puissance 2,5 x. Mets pause, et choisis ! | « 2y′ − 5y = 0 », cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse C. On isole y prime : 2 y prime égale 5 y, donc y prime égale 2,5 y. Ici a égale 2,5 : les solutions sont C fois e puissance 2,5 x. La réponse A oublie de diviser par 2. La réponse B se trompe de signe en faisant passer 5 y. | C grandit puis rétrécit ; « 2y′ = 5y » → « y′ = 2,5 y » ; A et B barrées. |
| 08-rediger | Au bac, trois lignes. Un : on écrit l'équation sous la forme y prime égale a y, et on donne a. Deux : on cite le cours : les solutions sont les fonctions x donne C e puissance a x. Trois : on précise que C est un réel quelconque. | Copie (feuille) : les trois lignes qui s'écrivent l'une après l'autre. |
| 09-defi | À toi de jouer ! Résous y prime égale moins 0,5 y. Puis trouve la solution qui vaut 4 en 0. Mets pause, et cherche ! | « y′ = −0,5 y » et « y(0) = 4 » ; pause orange « Mets pause et cherche ! ». |
| 09b-correction | Correction. Ici a égale moins 0,5 : les solutions sont C fois e puissance moins 0,5 x. En 0, e puissance 0 vaut 1, donc la solution vaut C. On veut 4 : C égale 4. La solution est 4 fois e puissance moins 0,5 x. Elle décroît, car a est négatif. | « y(x) = C e^{−0,5x} » → « y(0) = C = 4 » → « y(x) = 4 e^{−0,5x} » en vert ; courbe qui part de (0 ; 4) et descend vers l'axe. |
| 10-finale | Ce que tu as appris. Les solutions de y prime égale a y sont les fonctions C fois e puissance a x, avec C réel. On isole y prime avant de lire a. Et si a est positif, les solutions s'éloignent de 0 ; s'il est négatif, elles s'en rapprochent. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11 (`ecran_fin_2611`). |

## ✅ Passe MATHS de E2 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `03` | (C exp(ax))′ = a · C exp(ax) | dérivée de exp(u), u = ax | ✅ |
| `04b` | y′ = −2y ⟹ y = C exp(−2x) | a = −2 | ✅ |
| `05` | y(0) = C = 100 ; y(2) = 100e ≈ 272 | 271,83 | ✅ |
| `06` | 3y′ = y ⟹ a = 1/3 ; y′ + 4y = 0 ⟹ a = −4 | division par 3 ; passage de 4y | ✅ |
| `07b` | 2y′ − 5y = 0 ⟹ y = C exp(2,5x) | y′ = 5y/2 | ✅ |
| `09b` | y′ = −0,5y, y(0) = 4 ⟹ y = 4 exp(−0,5x) | C exp(0) = C = 4 | ✅ |
| `10` | a > 0 : les solutions (C ≠ 0) s'éloignent de 0 ; a < 0 : elles s'en rapprochent | |C| exp(ax) → +∞ ou → 0 en +∞ | ✅ (C = 0 : la fonction nulle, ni l'un ni l'autre ; la phrase reste vraie pour les autres) |

---

# E3 · `terminale-equadiff-y-prime-ay-b`

**Micro** : `equadiff_y_prime_ay_b` — Résoudre y' = ay + b. **Ceinture** : verte (proposée).
**Contexte** : Hugo, moniteur de parachutisme — centre `sport`.
**Exemples de la fiche** : y′ = 2y − 6 (constante 3, le piège du signe), y′ = −3y + 12 (droite y = 4), y′ = −y + 2x + 3 (second membre non constant).
**Code couleur** : bleu = la vitesse v, ambre = a et b, vert = la solution constante (la droite d'équilibre), rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Résoudre y prime égale a y plus b. Vers quelle valeur toutes les solutions se rapprochent-elles ? | Titre « Résoudre y′ = ay + b », la question, l'échelle des ceintures (verte grandie). |
| 01-situation | Voici Hugo. Il est moniteur de parachutisme. Quand il saute de l'avion, il accélère. Mais plus il va vite, plus l'air le freine. Au bout d'un moment, sa vitesse ne monte presque plus. Hugo veut savoir quelle vitesse il ne dépassera pas. | Hugo en chute ; une flèche « poids » vers le bas, une flèche « air » vers le haut qui grandit avec la vitesse ; un compteur de vitesse qui ralentit sa montée. |
| 02-idee | Le modèle : v prime égale moins 0,2 v plus 10. v est la vitesse, en mètres par seconde, et t le temps, en secondes. Le 10 fait accélérer ; le moins 0,2 v freine. C'est une équation de la forme y prime égale a y plus b, avec a égale moins 0,2 et b égale 10. | « v′ = −0,2 v + 10 » ; « +10 » souligné (accélère), « −0,2 v » souligné (freine) ; puis « a = −0,2 » et « b = 10 » en ambre. |
| 03-theoreme | Le théorème, quand a n'est pas nul. Les solutions de y prime égale a y plus b sont les fonctions C fois e puissance a x, moins b sur a, avec C réel. Le nombre moins b sur a est la solution constante : sa dérivée est nulle, et a fois moins b sur a, plus b, fait 0 aussi. | Encadré « a ≠ 0 : y(x) = C e^{ax} − b/a, C réel » ; « −b/a » en vert ; vérification « a × (−b/a) + b = 0 ». |
| 04-question | Question ! Quelle est la solution constante de y prime égale 2 y moins 6 ? A : moins 3. B : 3. C : 6. Mets pause, et choisis ! | « ⏸ Question ! », « y′ = 2y − 6 », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse B. Ici a égale 2 et b égale moins 6. Moins b sur a, c'est moins, moins 6, sur 2 : soit 3. On vérifie : 2 fois 3 moins 6 fait 0, comme la dérivée d'une constante. La réponse A oublie un signe moins. La réponse C oublie de diviser par a. | B grandit puis rétrécit ; « −(−6)/2 = 3 » ; « 2 × 3 − 6 = 0 » en vert ; A et C barrées. |
| 05-appliquer | Revenons à Hugo. a égale moins 0,2 et b égale 10. Moins b sur a, c'est moins 10 sur moins 0,2 : soit 50. Les solutions sont v de t égale C fois e puissance moins 0,2 t, plus 50. Au départ, Hugo ne tombe pas encore : v de 0 égale 0. Donc C plus 50 égale 0, et C égale moins 50. Donc v de t égale 50 moins 50 fois e puissance moins 0,2 t. | « −10/(−0,2) = 50 » → « v(t) = C e^{−0,2t} + 50 » → « v(0) = C + 50 = 0 » → « C = −50 » → « v(t) = 50 − 50 e^{−0,2t} » ; la courbe part de 0 et monte vers la droite verte v = 50. |
| 06-piege | Voilà le piège ! La formule ne marche que si b est une constante. Pour y prime égale moins y plus 2x plus 3, le second membre dépend de x : il n'y a pas de solution constante, et moins b sur a n'a plus de sens. On cherche alors une solution particulière. | « y′ = −y + 2x + 3 » ; « 2x + 3 » entouré en rouge « dépend de x ! » ; « −b/a » barré ; « → une solution particulière ». |
| 07-question | Question ! Toutes les solutions de y prime égale moins 3 y plus 12 se rapprochent d'une même droite. Laquelle ? A : y égale 4. B : y égale moins 4. C : y égale 12. Mets pause, et choisis ! | « y′ = −3y + 12 », quelques courbes solutions (sans la droite), cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse A. Moins b sur a, c'est moins 12 sur moins 3 : soit 4. Et comme a est négatif, C fois e puissance moins 3x tend vers 0 en plus l'infini. Toutes les solutions se rapprochent donc de la droite d'équation y égale 4. La réponse B se trompe de signe. La réponse C prend b, au lieu de moins b sur a. | A grandit puis rétrécit ; la droite verte y = 4 se trace, les courbes s'y couchent ; B et C barrées. |
| 08-rediger | Au bac, trois lignes. Un : on identifie a et b, et on vérifie que a n'est pas nul. Deux : on calcule la solution constante, moins b sur a. Trois : on écrit les solutions, C fois e puissance a x, moins b sur a, avec C réel. | Copie : les trois lignes. |
| 09-defi | À toi de jouer ! Vers quelle vitesse tend celle de Hugo ? Calcule la limite de 50 moins 50 fois e puissance moins 0,2 t, quand t tend vers plus l'infini. Puis sa vitesse au bout de 5 secondes. Mets pause, et cherche ! | « v(t) = 50 − 50 e^{−0,2t} », « limite en +∞ ? », « v(5) ? » ; pause orange. |
| 09b-correction | Correction. e puissance moins 0,2 t tend vers 0, donc v de t tend vers 50 mètres par seconde. C'est la solution constante : la vitesse limite, 180 kilomètres par heure. Au bout de 5 secondes, v de 5 égale 50 moins 50 fois e puissance moins 1 : environ 31,6 mètres par seconde. | « e^{−0,2t} → 0 » → « v(t) → 50 m/s » (= 180 km/h) ; point (5 ; ≈ 31,6) sur la courbe. |
| 10-finale | Ce que tu as appris. Les solutions de y prime égale a y plus b sont les fonctions C fois e puissance a x, moins b sur a. Moins b sur a est la solution constante. Et quand a est négatif, toutes les solutions s'en rapprochent. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de E3 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `03` | −b/a est solution constante | a(−b/a) + b = 0 = (constante)′ | ✅ |
| `04b` | y′ = 2y − 6 : constante 3 | −(−6)/2 = 3 ; 2·3 − 6 = 0 | ✅ |
| `05` | −10/(−0,2) = 50 ; C = −50 | v(0) = C + 50 = 0 | ✅ |
| `07b` | y′ = −3y + 12 : droite y = 4 | −12/(−3) = 4 ; exp(−3x) → 0 | ✅ |
| `09b` | v → 50 m/s = 180 km/h ; v(5) ≈ 31,6 | 50 × 3,6 = 180 ; 50 − 50 exp(−1) = 31,606 | ✅ |
| `01`/`09b` | vitesse limite de chute ≈ 50 m/s | ordre de grandeur réel d'un parachutiste à plat : 50-55 m/s | ✅ réaliste |

---

# S1 · `terminale-equadiff-cafe-short` (short Manim 9:16, avec E3)

**Micro** : `equadiff_y_prime_ay_b`. **Ceinture** : orange (proposée).
**Centre** : `sciences`. **Durée visée** : ~50 s. Publié APRÈS E3.
**Code couleur** : rouge = le café chaud, bleu = la pièce, vert = la droite θ = 20.

| clip | voix | écran |
|---|---|---|
| 00-accroche | Tous les cafés du monde, chauds ou tièdes, finissent à la même température. Laquelle ? Et pourquoi ? | Titre « Le café qui refroidit », échelle des ceintures sous le titre (orange grandie) ; deux tasses fumantes « 80 °C » et « 50 °C ». |
| 01-image | Le café refroidit d'autant plus vite qu'il est plus chaud que la pièce. En équations : thêta prime égale moins 0,1 fois, thêta moins 20. La pièce est à 20 degrés. Regarde les courbes : le café à 80 degrés, celui à 50, tous se couchent sur la même droite, thêta égale 20. C'est la solution constante : à 20 degrés, la dérivée est nulle, le café ne bouge plus. | En haut : les tasses dont la vapeur diminue ; en bas : le repère, les deux courbes qui se tracent EN MÊME TEMPS que les tasses refroidissent, et la droite verte θ = 20. Formule « θ′ = −0,1 (θ − 20) ». |
| 02-question | Question ! Une soupe à 90 degrés, dans la même pièce. Vers quelle température tend-elle ? A : 20 degrés. B : 0 degré. C : 90 degrés. Mets pause, et choisis ! | « ⏸ Question ! », cartes A / B / C, compte à rebours 3 s. |
| 02b-reponse | Réponse A. 20 degrés, comme tous les cafés : c'est la température de la pièce, la solution constante de l'équation. La réponse B croit que tout finit à 0. La réponse C oublie que la soupe refroidit. | A grandit puis rétrécit ; une 3e courbe part de 90 et se couche sur θ = 20. |
| 03-commentaire | Et une boisson glacée à 5 degrés, dans cette pièce : elle monte ou elle descend ? Et vers combien ? Réponds en commentaire ! | Écran commentaire (SANS Ti-Margo) : « Boisson glacée à 5 °C : elle monte ou elle descend ? Vers combien ? » |
| 04-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de S1 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `01` | θ′ = −0,1(θ − 20) : toutes les solutions tendent vers 20 | θ = 20 + C exp(−0,1t), C exp(−0,1t) → 0 | ✅ |
| `01` | « plus chaud que la pièce » ⟹ refroidit plus vite | |θ′| = 0,1 |θ − 20| | ✅ |
| `02b` | soupe à 90 °C → 20 °C | même équation, C = 70 | ✅ |
| `03` | (réponse attendue en commentaire) boisson à 5 °C monte vers 20 °C | C = −15 < 0 | ✅ |

⚠️ La couverture (miniature) ne devra PAS écrire « 20 °C » (c'est la réponse de 02) : elle
pose l'affirmation fausse « Un café à 80 °C finit à 0 °C ? » (règle du 29/11).

---

# SUITE DE LA SÉRIE (05/12 après-midi) — E1, E4, E5, E6, S2

> ✅ **VALIDÉES par Frédéric le 05/12 après-midi (« Oui, valide »).** Lettres tirées au hasard (graine 513) :
>
> | | E1 | E4 | E5 | E6 | S2 |
> |---|---|---|---|---|---|
> | `04` / `02` | **A** | **A** | **B** | **B** | **A** |
> | `07` | **C** | **C** | **C** | **A** | — |
>
> Sur toute la série (14 questions) : A 6 · B 4 · C 4. Deux lettres différentes dans chaque paysage.

---

# E1 · `terminale-equadiff-reconnaitre`

**Micro** : `equadiff_reconnaitre` — Reconnaître une équation différentielle. **Ceinture** : orange (proposée).
**Contexte** : Chloé, météorologue — centre `meteo-climat`.
**Code couleur** : bleu = la fonction, orange = sa dérivée, vert = « c'est bien une solution », rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Reconnaître une équation différentielle. Et si l'inconnue d'une équation n'était pas un nombre ? | Titre « Reconnaître une équation différentielle », la question, l'échelle des ceintures (orange grandie). |
| 01-situation | Voici Chloé. Elle est météorologue. Elle suit la température d'un lac. Elle ne connaît pas la formule de cette température. Mais elle sait comment elle change : plus le lac est chaud par rapport à l'air, plus il se refroidit vite. | Chloé, un lac, un thermomètre ; une flèche « se refroidit » qui grandit quand l'écart lac/air grandit. |
| 02-idee | Une équation différentielle relie une fonction inconnue y à sa dérivée y prime. Par exemple : y prime égale 2 y. Ici, l'inconnue n'est pas un nombre x : c'est une fonction tout entière. | « y » (bleu), « y′ » (orange) ; « y′ = 2y » encadré ; « x = ? » barré, « y = ? (une fonction) ». |
| 03-theoreme | La définition. Une fonction f est solution si, pour tout x, f prime de x est égal à ce que demande l'équation. Pour vérifier, trois gestes : on dérive, on remplace, on compare. Exemple : f de x égale e puissance 2x. Sa dérivée est 2 e puissance 2x, soit 2 fois f de x. Donc f est solution de y prime égale 2 y. | Encadré « f solution ⟺ pour tout x, f′(x) = … » ; les 3 gestes « dériver · remplacer · comparer » ; « f(x) = e^{2x} → f′(x) = 2 e^{2x} = 2 f(x) ✓ ». |
| 04-question | Question ! Laquelle de ces écritures est une équation différentielle ? A : y prime égale 2 y. B : 2 x plus 3 égale 0. C : x au carré moins 4 égale 0. Mets pause, et choisis ! | « ⏸ Question ! », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse A. Elle contient une fonction y et sa dérivée y prime. La réponse B est une équation du premier degré : son inconnue est un nombre. La réponse C aussi : c'est une équation du second degré. | A grandit puis rétrécit ; « y » et « y′ » entourés ; B et C barrées « inconnue : un nombre ». |
| 05-appliquer | Revenons à Chloé. Son modèle : thêta prime égale moins 0,1 fois, thêta moins 15. Elle propose thêta de t égale 15 plus 5 e puissance moins 0,1 t. On dérive : thêta prime égale moins 0,5 e puissance moins 0,1 t. On remplace : moins 0,1 fois 5 e puissance moins 0,1 t, ça fait aussi moins 0,5 e puissance moins 0,1 t. Les deux côtés sont égaux : c'est une solution. Le lac part de 20 degrés, et se rapproche de 15. | « θ′ = −0,1 (θ − 15) » ; « θ(t) = 15 + 5 e^{−0,1t} » ; « θ′(t) = −0,5 e^{−0,1t} » ; « −0,1 × 5 e^{−0,1t} = −0,5 e^{−0,1t} ✓ » ; courbe de 20 vers la droite θ = 15. |
| 06-piege | Voilà le piège ! L'égalité doit être vraie pour tout x, pas en un seul point. Prends f de x égale x au carré, et y prime égale 2 y. f prime de x vaut 2 x, et 2 f de x vaut 2 x au carré. En 0, les deux valent 0. Mais en 2, l'un vaut 4, l'autre 8. Donc f n'est pas solution. | « f(x) = x² » ; « f′(x) = 2x » / « 2 f(x) = 2x² » ; « x = 0 : 0 = 0 » puis « x = 2 : 4 ≠ 8 » en rouge ; « pas solution ». |
| 07-question | Question ! La fonction e puissance 3x est-elle solution de y prime égale 2 y ? A : oui. B : seulement en 0. C : non. Mets pause, et choisis ! | « f(x) = e^{3x} », « y′ = 2y ? », cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse C. Sa dérivée est 3 e puissance 3x, soit 3 fois f, et pas 2 fois f. La réponse A oublie de dériver l'exposant. La réponse B se trompe aussi : en 0, f prime vaut 3, et 2 f vaut 2. | C grandit puis rétrécit ; « f′(x) = 3 e^{3x} = 3 f(x) ≠ 2 f(x) » ; A et B barrées. |
| 08-rediger | Au bac, trois lignes. Un : on calcule f prime de x. Deux : on calcule l'autre membre de l'équation avec f. Trois : on conclut que, pour tout x, les deux sont égaux, donc f est solution. | Copie : les trois lignes. |
| 09-defi | À toi de jouer ! Montre que f de x égale 5 e puissance moins 3x est solution de y prime égale moins 3 y. Mets pause, et cherche ! | « f(x) = 5 e^{−3x} », « y′ = −3y » ; pause orange. |
| 09b-correction | Correction. f prime de x égale 5 fois moins 3 fois e puissance moins 3x, soit moins 15 e puissance moins 3x. Et moins 3 f de x, c'est moins 3 fois 5 e puissance moins 3x : moins 15 e puissance moins 3x. Pour tout x, c'est égal : f est solution. | « f′(x) = −15 e^{−3x} » ; « −3 f(x) = −15 e^{−3x} » ; « ✓ pour tout x » en vert. |
| 10-finale | Ce que tu as appris. Dans une équation différentielle, l'inconnue est une fonction. Pour vérifier une solution, on dérive, on remplace, on compare. Et l'égalité doit être vraie pour tout x. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de E1 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `03` | (exp(2x))′ = 2 exp(2x) | dérivée de exp(u), u = 2x | ✅ |
| `05` | θ = 15 + 5 exp(−0,1t) : θ′ = −0,5 exp(−0,1t) = −0,1(θ − 15) ; θ(0) = 20 | −0,1 × 5 = −0,5 ; 15 + 5 = 20 | ✅ |
| `06` | f = x² : f′(0) = 0 = 2f(0) ; f′(2) = 4, 2f(2) = 8 | | ✅ |
| `07b` | f = exp(3x) : f′ = 3f ; en 0 : 3 ≠ 2 | | ✅ |
| `09b` | f = 5 exp(−3x) : f′ = −15 exp(−3x) = −3f | 5 × (−3) = −15 | ✅ |

---

# E4 · `terminale-equadiff-solution-particuliere`

**Micro** : `equadiff_solution_particuliere` — Vérifier une solution particulière. **Ceinture** : bleue (proposée).
**Contexte** : Théo, biologiste — centre `nature-ecologie`.
**Code couleur** : bleu = la solution particulière g, ambre = C e^{ax}, vert = toutes les solutions, rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Vérifier une solution particulière. Une seule solution suffit-elle pour les trouver toutes ? | Titre « Vérifier une solution particulière », la question, l'échelle des ceintures (bleue grandie). |
| 01-situation | Voici Théo. Il est biologiste. Un polluant arrive dans un étang, de moins en moins vite, pendant que l'eau s'en débarrasse peu à peu. Théo veut prévoir la quantité de polluant dans l'eau, jour après jour. | Théo au bord d'un étang ; un tuyau dont le débit faiblit ; des particules qui entrent puis disparaissent. |
| 02-idee | Le modèle : q prime égale moins q plus 10 e puissance moins t. q est la quantité de polluant, en kilogrammes, et t le temps, en jours. Le moins q, c'est l'étang qui nettoie. Le 10 e puissance moins t, c'est le polluant qui arrive. Ce n'est pas une constante : la formule de y prime égale a y plus b ne marche pas. | « q′ = −q + 10 e^{−t} » ; « −q » souligné (nettoie), « 10 e^{−t} » souligné (arrive) ; « −b/a » barré « pas une constante ! ». |
| 03-theoreme | Le théorème. Si g est une solution particulière de y prime égale a y plus f, alors toutes les solutions sont les fonctions g plus C fois e puissance a x, avec C réel. Il suffit donc d'en trouver une seule, et d'y ajouter les solutions de y prime égale a y. | Encadré « g solution particulière ⟹ y = g + C e^{ax}, C réel » ; « g » en bleu, « C e^{ax} » en ambre. |
| 04-question | Question ! La fonction constante moins 3 est-elle solution de y prime égale 2 y plus 6 ? A : oui. B : non. C : seulement en 0. Mets pause, et choisis ! | « ⏸ Question ! », « f(x) = −3 », « y′ = 2y + 6 ? », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse A. La dérivée d'une constante est nulle. Et 2 fois moins 3, plus 6, fait 0 aussi. C'est égal pour tout x. La réponse B oublie de calculer. La réponse C ne voit pas que rien ne dépend de x. | A grandit puis rétrécit ; « f′(x) = 0 » ; « 2 × (−3) + 6 = 0 ✓ » ; B et C barrées. |
| 05-appliquer | Revenons à Théo. Il essaie g de t égale 10 t e puissance moins t. On dérive un produit : g prime égale 10 e puissance moins t, moins 10 t e puissance moins t. Soit moins g, plus 10 e puissance moins t : g est solution. Donc toutes les solutions sont q de t égale 10 t e puissance moins t, plus C e puissance moins t. | « g(t) = 10t e^{−t} » ; « g′(t) = 10 e^{−t} − 10t e^{−t} » ; « = −g(t) + 10 e^{−t} ✓ » ; « q(t) = 10t e^{−t} + C e^{−t} » en vert ; la courbe (C = 0) monte puis redescend. |
| 06-piege | Voilà le piège ! On ajoute C e puissance a x, avec le a de l'équation. Pas une simple constante C. Et pas C fois g. Pour Théo, a égale moins 1 : on ajoute C e puissance moins t. | « 10t e^{−t} + C » barré ; « C × 10t e^{−t} » barré ; « 10t e^{−t} + C e^{−t} » en vert ; « a = −1 » en ambre. |
| 07-question | Question ! La fonction x est une solution particulière de y prime égale moins y plus x plus 1. Quelles sont toutes les solutions ? A : x plus C. B : C fois e puissance x, plus x. C : C fois e puissance moins x, plus x. Mets pause, et choisis ! | « g(x) = x », « y′ = −y + x + 1 », cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse C. On vérifie : g prime vaut 1, et moins x plus x plus 1 vaut 1. Ici a égale moins 1 : on ajoute C e puissance moins x. La réponse A ajoute une simple constante. La réponse B se trompe de signe pour a. | C grandit puis rétrécit ; « g′ = 1 = −x + x + 1 ✓ » ; « a = −1 » ; A et B barrées. |
| 08-rediger | Au bac, trois lignes. Un : on calcule g prime. Deux : on montre que g prime égale a g plus f, pour tout x. Trois : on conclut que les solutions sont g plus C e puissance a x, avec C réel. | Copie : les trois lignes. |
| 09-defi | À toi de jouer ! Montre que g de x égale 2 x plus 1 est solution de y prime égale moins y plus 2 x plus 3. Puis donne toutes les solutions. Mets pause, et cherche ! | « g(x) = 2x + 1 », « y′ = −y + 2x + 3 » ; pause orange. |
| 09b-correction | Correction. g prime vaut 2. Et moins, 2 x plus 1, plus 2 x plus 3, fait 2 aussi. Donc g est solution. Ici a égale moins 1 : les solutions sont 2 x plus 1, plus C e puissance moins x. | « g′(x) = 2 » ; « −(2x + 1) + 2x + 3 = 2 ✓ » ; « y = 2x + 1 + C e^{−x} » en vert ; courbes qui se couchent sur la droite y = 2x + 1. |
| 10-finale | Ce que tu as appris. Pour vérifier une solution, on dérive et on remplace. Une solution particulière g suffit : les autres sont g plus C e puissance a x. Et on ajoute C e puissance a x, jamais une simple constante. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de E4 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `03` | y = g + C exp(ax) solution de y′ = ay + f | (y − g)′ = a(y − g) | ✅ |
| `04b` | −3 solution de y′ = 2y + 6 | 2(−3) + 6 = 0 | ✅ |
| `05` | g = 10t exp(−t) : g′ = 10 exp(−t) − 10t exp(−t) = −g + 10 exp(−t) | (uv)′ | ✅ |
| `07b` | g = x, y′ = −y + x + 1 : 1 = 1 ; a = −1 | | ✅ |
| `09b` | g = 2x + 1 : 2 = −(2x+1) + 2x + 3 ; a = −1 | | ✅ |
| `05` | (courbe C = 0) monte puis redescend | g′ = 10(1 − t) exp(−t) : max en t = 1, g(1) = 10/e ≈ 3,68 | ✅ |

---

# E5 · `terminale-equadiff-condition-initiale`

**Micro** : `equadiff_condition_initiale` — Solution vérifiant une condition initiale. **Ceinture** : bleue (proposée).
**Contexte** : Awa, infirmière — centre `corps-sante`.
**Code couleur** : gris = la famille de courbes, vert = LA solution choisie, ambre = C, rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Une condition initiale. Parmi une infinité de solutions, comment choisir la bonne ? | Titre « Condition initiale », la question, l'échelle des ceintures (bleue grandie). |
| 01-situation | Voici Awa. Elle est infirmière. Elle pose une perfusion : le médicament entre dans le sang à débit constant, pendant que le corps l'élimine peu à peu. Awa veut savoir combien il y en aura dans le sang au bout de 2 heures. | Awa, une poche de perfusion qui goutte ; une jauge « dans le sang » qui monte puis ralentit. |
| 02-idee | Le modèle : q prime égale moins 0,5 q plus 3. q est la quantité de médicament, en milligrammes, et t le temps, en heures. Ses solutions forment une famille : q de t égale C e puissance moins 0,5 t, plus 6. Une courbe pour chaque valeur de C. Laquelle est celle du patient ? | « q′ = −0,5 q + 3 » ; « q(t) = C e^{−0,5t} + 6 » ; la famille de courbes en gris (C = −6, −3, 0, 3). |
| 03-theoreme | La propriété. Pour une condition initiale, y de x zéro égale y zéro, il existe une seule solution. La méthode : on écrit les solutions, on remplace x par x zéro, et on en déduit C. | Encadré « y(x₀) = y₀ ⟹ une seule solution » ; les 3 gestes « solutions · remplacer · trouver C » ; une seule courbe devient verte. |
| 04-question | Question ! Les solutions de y prime égale moins y sont C e puissance moins x. Laquelle vérifie y de 0 égale 3 ? A : 3 e puissance x. B : 3 e puissance moins x. C : e puissance moins 3x. Mets pause, et choisis ! | « ⏸ Question ! », « y′ = −y », « y(0) = 3 », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse B. En 0, e puissance 0 vaut 1, donc y de 0 égale C. Donc C égale 3. La réponse A change le signe de l'exposant. La réponse C met le 3 dans l'exposant. | B grandit puis rétrécit ; « y(0) = C × 1 = C = 3 » ; A et C barrées. |
| 05-appliquer | Revenons à Awa. Au départ, il n'y a pas de médicament : q de 0 égale 0. Donc C plus 6 égale 0, et C égale moins 6. Donc q de t égale 6 moins 6 e puissance moins 0,5 t. Au bout de 2 heures : 6 moins 6 e puissance moins 1, environ 3,8 milligrammes. Et à long terme, la quantité se stabilise à 6. | « q(0) = C + 6 = 0 » → « C = −6 » → « q(t) = 6 − 6 e^{−0,5t} » en vert ; point (2 ; ≈ 3,8) ; droite pointillée q = 6. |
| 06-piege | Voilà le piège ! e puissance a x vaut 1 seulement en 0. Si la condition est en 1, par exemple y prime égale 2 y avec y de 1 égale 5, on obtient C e puissance 2 égale 5. Donc C égale 5 e puissance moins 2, et pas 5. | « y(1) = 5 » ; « C e^{2} = 5 » ; « C = 5 » barré en rouge ; « C = 5 e^{−2} » en vert. |
| 07-question | Question ! Les solutions de y prime égale moins y plus 4 sont C e puissance moins x, plus 4. Que vaut C si y de 0 égale 10 ? A : 10. B : 14. C : 6. Mets pause, et choisis ! | « y = C e^{−x} + 4 », « y(0) = 10 », cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse C. En 0 : C plus 4 égale 10, donc C égale 6. La réponse A oublie le plus 4. La réponse B ajoute 4 au lieu de l'enlever. | C grandit puis rétrécit ; « C + 4 = 10 → C = 6 » ; A et B barrées. |
| 08-rediger | Au bac, trois lignes. Un : on écrit les solutions générales. Deux : on traduit la condition initiale, et on trouve C. Trois : on conclut avec l'unique solution. | Copie : les trois lignes. |
| 09-defi | À toi de jouer ! Cette fois, le patient avait déjà 2 milligrammes dans le sang : q de 0 égale 2. Trouve q de t. Mets pause, et cherche ! | « q(t) = C e^{−0,5t} + 6 », « q(0) = 2 » ; pause orange. |
| 09b-correction | Correction. En 0 : C plus 6 égale 2, donc C égale moins 4. Donc q de t égale 6 moins 4 e puissance moins 0,5 t. La courbe part de 2, et monte aussi vers 6. | « C + 6 = 2 → C = −4 » ; « q(t) = 6 − 4 e^{−0,5t} » en vert ; courbe de (0 ; 2) vers la droite q = 6. |
| 10-finale | Ce que tu as appris. Une condition initiale choisit une seule solution dans la famille. On remplace x par x zéro, et on trouve C. Et e puissance a x ne vaut 1 qu'en 0. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de E5 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `02` | q′ = −0,5q + 3 : q = C exp(−0,5t) + 6 | −b/a = −3/(−0,5) = 6 | ✅ |
| `04b` | y′ = −y, y(0) = 3 ⟹ y = 3 exp(−x) | | ✅ |
| `05` | C = −6 ; q(2) = 6 − 6 exp(−1) ≈ 3,8 ; → 6 | 3,7927 | ✅ |
| `06` | y′ = 2y, y(1) = 5 : C exp(2) = 5 ⟹ C = 5 exp(−2) | ≈ 0,677 | ✅ |
| `07b` | C + 4 = 10 ⟹ C = 6 | | ✅ |
| `09b` | C + 6 = 2 ⟹ C = −4 ; q = 6 − 4 exp(−0,5t) | | ✅ |

---

# E6 · `terminale-equadiff-defi`

**Micro** : `equadiff_defi` — Exercice type bac. **Ceinture** : noire (proposée).
**Contexte** : Lucas, archéologue — centre `histoire-geographie`. Datation au carbone 14 (le logarithme arrive ici, en fin de série).
**Code couleur** : bleu = N, ambre = λ, vert = la demi-vie, rouge = le piège.

| clip | voix | écran |
|---|---|---|
| 00-garde | Défi bac : le carbone 14. Comment dater un os vieux de milliers d'années ? | Titre « Défi bac : le carbone 14 », la question, l'échelle des ceintures (noire grandie). |
| 01-situation | Voici Lucas. Il est archéologue. Il a trouvé un os dans une grotte. Tant qu'un être est vivant, il contient du carbone 14. Après sa mort, ce carbone disparaît peu à peu, et jamais d'un coup. En mesurant ce qu'il en reste, Lucas peut dater l'os. | Lucas dans une grotte, un os ; des points (atomes) qui s'éteignent un à un. |
| 02-idee | Le modèle : N prime égale moins lambda N. N de t est le nombre d'atomes de carbone 14, t en années, et lambda est un nombre positif. Plus il y a d'atomes, plus il en disparaît. C'est y prime égale a y, avec a égale moins lambda. Donc N de t égale N zéro e puissance moins lambda t. | « N′ = −λ N » ; « a = −λ » en ambre ; « N(t) = N₀ e^{−λt} » encadré. |
| 03-theoreme | La demi-vie T, c'est le temps au bout duquel il ne reste que la moitié. N de T égale N zéro sur 2, donc e puissance moins lambda T égale un demi. Avec le logarithme : lambda T égale ln 2, donc T égale ln 2 sur lambda. Elle ne dépend pas de N zéro. Pour le carbone 14, T égale 5730 ans. | « N(T) = N₀/2 » → « e^{−λT} = 1/2 » → « λT = ln 2 » → « T = ln 2 / λ » encadré ; « T = 5730 ans » en vert ; courbe avec paliers 1/2, 1/4. |
| 04-question | Question ! Au bout de 2 demi-vies, quelle part du carbone 14 reste-t-il ? A : rien. B : un quart. C : la moitié. Mets pause, et choisis ! | « ⏸ Question ! », « t = 2T », cartes A / B / C, compte à rebours 5 s. |
| 04b-reponse | Réponse B. Au bout d'une demi-vie, il reste la moitié. Au bout d'une deuxième, la moitié de la moitié : un quart. La réponse A croit que deux moitiés font le tout. La réponse C oublie la deuxième demi-vie. | B grandit puis rétrécit ; « 1 → 1/2 → 1/4 » ; A et C barrées. |
| 05-appliquer | Revenons à Lucas. T égale 5730 ans, donc lambda égale ln 2 sur 5730 : environ 0,000121 par an. Son os contient 30 % du carbone 14 de départ. e puissance moins lambda t égale 0,3. Donc t égale moins ln 0,3 sur lambda : environ 9950 ans. L'os a près de 10000 ans. | « λ = ln 2 / 5730 ≈ 0,000121 » ; « e^{−λt} = 0,3 » → « t = −ln 0,3 / λ » → « t ≈ 9 950 ans » en vert ; point sur la courbe à 30 %. |
| 06-piege | Voilà le piège ! Un logarithme ne s'applique qu'à un nombre strictement positif. On isole d'abord l'exponentielle, puis on prend le ln. Et comme 0,3 est plus petit que 1, ln 0,3 est négatif : le signe moins rend bien le temps positif. | « ln(N₀ e^{−λt}) » barré ; « e^{−λt} = 0,3 » d'abord ; « ln 0,3 < 0 → t > 0 » en vert. |
| 07-question | Question ! Un autre os contient 12,5 % du carbone 14 de départ. Quel est son âge ? A : 17190 ans. B : 11460 ans. C : 45840 ans. Mets pause, et choisis ! | « 12,5 % », « T = 5730 ans », cartes A / B / C, compte à rebours 5 s. |
| 07b-reponse | Réponse A. 12,5 %, c'est un huitième : un demi, puis un quart, puis un huitième. Trois demi-vies : 3 fois 5730, soit 17190 ans. La réponse B ne compte que deux demi-vies. La réponse C multiplie par 8, au lieu de compter les moitiés. | A grandit puis rétrécit ; « 1/2 → 1/4 → 1/8 = 12,5 % » ; « 3 × 5730 = 17190 » ; B et C barrées. |
| 08-rediger | Au bac, trois lignes. Un : on résout l'équation, N de t égale N zéro e puissance moins lambda t. Deux : on traduit la donnée par une équation en e puissance moins lambda t. Trois : on isole l'exponentielle, on prend le ln, et on conclut avec une unité. | Copie : les trois lignes. |
| 09-defi | À toi de jouer ! Un morceau de bois contient 80 % de son carbone 14. Quel est son âge, à 10 ans près ? Mets pause, et cherche ! | « 80 % », « λ = ln 2 / 5730 » ; pause orange. |
| 09b-correction | Correction. e puissance moins lambda t égale 0,8, donc t égale moins ln 0,8 sur lambda. Soit 5730 fois moins ln 0,8, sur ln 2 : environ 1840 ans. Moins d'une demi-vie, c'est logique : il reste plus de la moitié. | « e^{−λt} = 0,8 » → « t = −ln 0,8 / λ » → « t ≈ 1 840 ans » en vert ; point à 80 % sur la courbe, avant T. |
| 10-finale | Ce que tu as appris. Une décroissance radioactive suit N prime égale moins lambda N, donc N zéro e puissance moins lambda t. La demi-vie vaut ln 2 sur lambda, quel que soit N zéro. Et pour trouver un temps, on isole l'exponentielle, puis on prend le logarithme. | « Ce que tu as appris » en haut, centré ; 3 points. |
| 11-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de E6 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `02` | N′ = −λN ⟹ N = N₀ exp(−λt) | a = −λ | ✅ |
| `03` | exp(−λT) = 1/2 ⟹ T = ln 2 / λ, indépendant de N₀ | −λT = ln(1/2) = −ln 2 | ✅ |
| `04b` | 2 demi-vies : 1/4 | (1/2)² | ✅ |
| `05` | λ = ln 2 / 5730 ≈ 0,000121 ; 30 % ⟹ t ≈ 9 950 ans | 0,00012097 ; 9 952,8 | ✅ |
| `06` | ln 0,3 < 0 donc −ln 0,3 / λ > 0 | ln 0,3 ≈ −1,204 | ✅ |
| `07b` | 12,5 % = 1/8 : 3 × 5730 = 17 190 ; leurres 2 × 5730 = 11 460, 8 × 5730 = 45 840 | | ✅ |
| `09b` | 80 % ⟹ t = 5730 × (−ln 0,8) / ln 2 ≈ 1 840 ans (à 10 ans près) | 1 844,6 | ✅ |
| `01` | T(carbone 14) = 5730 ans | valeur de référence (5 730 ± 40 ans) | ✅ |

---

# S2 · `terminale-equadiff-nenuphar-short` (short Manim 9:16, avec E2)

**Micro** : `equadiff_y_prime_ay`. **Ceinture** : orange (proposée). **Centre** : `nature-ecologie`.
**Durée visée** : ~45 s. Publié APRÈS E2.
**Code couleur** : vert = le nénuphar, bleu = l'étang, ambre = les jours.

| clip | voix | écran |
|---|---|---|
| 00-accroche | Un nénuphar double sa surface chaque jour. Au bout de 30 jours, il couvre tout l'étang. Quand en couvrait-il la moitié ? | Titre « Le nénuphar qui double », échelle des ceintures sous le titre (orange grandie) ; un étang, un petit nénuphar ; « jour 30 : tout l'étang ». |
| 01-image | Sa vitesse de croissance est proportionnelle à sa surface : S prime égale a S. Donc S de t égale C e puissance a t. Ici, e puissance a vaut 2 : la surface double chaque jour. Regarde : presque rien pendant des jours, puis tout d'un coup. | Formule « S′ = a S » → « S(t) = C e^{at} », « e^{a} = 2 » ; le nénuphar grandit, la courbe exponentielle se trace en même temps, jours 25 à 30 en ambre. |
| 02-question | Question ! Quel jour couvrait-il la moitié de l'étang ? A : le jour 29. B : le jour 15. C : le jour 28. Mets pause, et choisis ! | « ⏸ Question ! », cartes A / B / C, compte à rebours 3 s. |
| 02b-reponse | Réponse A. Le jour 29 ! Il double en un jour : la moitié la veille, puis tout l'étang. La réponse B pense que la croissance est régulière. La réponse C recule d'un jour de trop. | A grandit puis rétrécit ; « jour 29 : 1/2 → jour 30 : tout » ; l'étang à moitié couvert. |
| 03-commentaire | Et le quart de l'étang, c'était quel jour ? Réponds en commentaire ! | Écran commentaire (SANS Ti-Margo) : « Le quart de l'étang : quel jour ? » |
| 04-abonne | Entraîne-toi sur éleveai point f r, ou sur YouTube : éleveai neuf sept quatre ! | Fin du 26/11. |

## ✅ Passe MATHS de S2 (recalculée)

| Clip | Ce que la voix affirme | Recalcul | Verdict |
|---|---|---|---|
| `01` | S′ = aS ⟹ S = C exp(at) ; doublement chaque jour ⟺ exp(a) = 2 | S(t+1) = S(t) exp(a) ; a = ln 2 ≈ 0,693 (non dit) | ✅ |
| `02b` | moitié au jour 29 | S(29) = S(30)/2 | ✅ |
| `03` | (réponse attendue) quart au jour 28 | S(28) = S(30)/4 | ✅ |

⚠️ La miniature ne doit pas écrire « jour 29 » : elle pose « La moitié au jour 15 ? ».
