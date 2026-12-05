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
| S2 | y' = ay (avec E2) | à voir | à voir | | plus tard |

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
