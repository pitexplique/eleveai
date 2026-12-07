# Série « Limites de fonctions » — terminale spé

> **État au 01/12/2026, ~17:00 : l'écriture n'a pas commencé.** 0 socle, 0 épisode,
> 0 WAV, 0 planche, 0 rendu. Rien n'est poussé.
>
> ⭐⭐⭐ **LIS D'ABORD `manim/REPRISE-derivation-terminale.md`** — la série livrée le
> jour même, 16 vidéos, méthode complète et éprouvée. Son § 10.2 porte les interdits,
> son § 12.1bis les **quatre causes** des défauts visuels, son § 14 la règle des
> étalons, son § 12.0 la trouvaille qui change tout (la planche de contact rate deux
> écrans par paysage **par construction**). ⛔ Cette note-ci ne les recopie pas en
> entier : elle dit ce qui est PROPRE aux limites.
>
> ⭐ Puis le § 4 (le manifeste des 12), le § 5 (le socle et ses objets neufs), le § 10
> (le mandat, les interdits, la relève à 65 %).

---

## 1. Le trou, mesuré — et c'est lui qui a choisi ce chantier

En terminale spé, **147 micro-compétences existent, 91 ont une vidéo**, et **55 renvois
de remédiation tombent dans le vide** : quand un élève échoue, le coach le renvoie vers
un prérequis qui n'a rien à lui montrer.

`limite_fonction` concentre **11 de ces 55 renvois pour seulement 6 micros à produire** —
le meilleur rendement du programme, presque le double de n'importe quelle autre notion.

| micro | renvois qui tombent dedans |
|---|---|
| `limite_fonction_operations` | **4** |
| `limite_fonction_point` | **3** |
| `limite_fonction_asymptote` | **2** |
| `limite_fonction_reference` | 1 |
| `limite_fonction_infini` | 1 |
| `limite_fonction_defi` | 0 |

⭐⭐ **ET CES ONZE SONT REMESURÉS ICI, AVEC LEUR DÉNOMINATEUR ET LEUR MODE**, parce
qu'un chiffre repris d'un brief est un souvenir :
`lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts`, **147 micros lus sur 147**
(comptés trois fois : `notionId:` → 147, `id:` → 147, et la lecture ligne à ligne → 147)
et **147 lignes `prerequis` lues sur 147**. Résultat : **11 renvois tombent dans
`limite_fonction`, sur 165 renvois de prérequis dans tout le programme de terminale
spé** — soit **un renvoi sur quinze du programme, pour 6 micros sur 147**.
⚠️ **Le MODE, et il compte** : ce comptage est celui des **renvois déclarés dans le
fichier**, qui est local et vérifiable. La part « 91 micros ont une vidéo, donc 55 de
ces renvois tombent dans le VIDE » dépend de la table `notion_ressources` (Supabase),
**qui ne se lit pas depuis ce poste** : elle vient de la mesure du chef et elle est
citée comme telle, pas remesurée. ⛔ Ne pas l'écrire ailleurs comme si elle avait été
remesurée ici.
⚠️ Et une première version de ce comptage a lu **146 micros sur 147** (un bloc dont
l'accolade de fin n'a pas la forme attendue par l'expression régulière) : le total
était le même par chance. ⭐ C'est le compte imprimé qui a montré le trou, pas le
total — **un instrument qui ne dit pas combien il a regardé ne peut pas être pris en
défaut.**

⭐ `limite_suite` a déjà ses 12 vidéos ; `limite_fonction` n'en a **aucune**, alors
qu'elle est prérequis de l'étude d'asymptotes, de la continuité, et de `ln_limite`
livré le matin même.

⭐ **L'ordre d'arbitrage si le temps manque : E2 (`operations`), E4 (`point`), E5
(`asymptote`) d'abord.** Les trois plus demandés en remédiation.

---

## 2. Le patron à suivre, et il est à côté

`manim/scripts/terminale/der_formules.py` (604 l.) est **la forme exacte d'un épisode
qui marche** : son bandeau, sa table `Q04`/`Q07`, ses 15 méthodes d'écran, ses ancres.
`der_formules_short.py` (151 l.) est celle d'un short. ⛔ On les LIT, on ne les importe
pas, on ne les modifie pas : ils servent une série en production depuis cet après-midi.

L'ordre des 6 épisodes **est lu** dans
`lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts`, où chaque micro déclare son
prérequis — ce n'est pas un choix de style :

```
limite_fonction_reference → limite_fonction_operations → limite_fonction_infini
                                                       → limite_fonction_point
limite_fonction_asymptote ← (infini ET point)          → limite_fonction_defi
```

---

## 3. Les règles qui ne se discutent pas

1. ⛔⛔ **TROIS propositions par question, jamais quatre.** `q_tete` boucle sur
   `zip("ABC", choix)` et **`zip` tronque en silence** : une quatrième carte ne serait
   jamais affichée et rien ne le dirait. `q_montrer_choix` va de même chercher
   `"A : "`, `"B : "`, `"C : "` dans le texte de la voix.
2. ⭐⭐ **≤ 2,6 mots/s de temps de lecture par bloc, visé DÈS L'ÉCRITURE.** La
   dérivation y est arrivée avant son premier rendu ; le logarithme a coûté **six
   épisodes refaits en HD**. ⛔ Le seuil de l'outil est 3,0 : entre 2,6 et 3,0 il
   affiche un ✅ sur un bloc hors règle. **La conformité se lit sur le CHIFFRE, pas
   sur la pastille.**
3. ⛔⛔ **On allonge le temps, on ne raccourcit JAMAIS le texte.** 616 mots coupés un
   matin ont fait disparaître le domaine `]0 ; +∞[` de l'**énoncé** d'une question, et
   aucun instrument ne l'a vu.
4. ⛔ **`≤` et `≥`** (U+2264 / U+2265). `⩽` et `⩾` (U+2A7D / U+2A7E) sortent en carré
   vide ; le socle les REFUSE. ⚠️ `≠`, `∞`, `ℝ`, `√`, `⟹` sont vérifiés bons.
5. ⭐ **Les titres sont des questions concrètes**, ancrées dans le réel, et chacun passe
   le contre-contrôle « le titre ne contient pas la réponse d'une question de
   l'épisode » (§ 4.3). L'accroche paraît à l'écran vers 8 s.
6. ⭐ **`RESPIRATION = 0.7` est gardée telle quelle** — décision de Frédéric du 30/11,
   sur une mesure (108 écrans sur 126 se fermaient entre 0,2 et 0,6 s après la dernière
   syllabe). ⛔ Ce n'est pas un réglage à ajuster.
7. ⛔ **Les entiers en chiffres, les fractions en MOTS dans la voix** : l'écran écrit
   `1/2`, la voix dit « un demi ». ⚠️ Et pour cette série : l'écran écrit `+∞`, la voix
   dit « plus l'infini » ; l'écran écrit `x → 2⁺`, la voix dit « x tend vers 2 par
   valeurs supérieures ».
8. ⭐ **Les chapitres de réponse nomment le GESTE, jamais le verdict** : ils partent
   verbatim dans la description YouTube, et « Réponse : 3 » se lirait sans ouvrir la
   vidéo.
9. ⭐ **`02-idee` traite un AUTRE cas que `04-question` et que `07-question`**, et **le
   paysage ne rejoue jamais l'exemple de son short**. ⛔ Aucun instrument ne le voit :
   table de contrôle au § 4.4.

---

## 4. LE MANIFESTE DES 12 VIDÉOS

### 4.1 La décision de visuel, prise AVANT le premier épisode

⭐⭐ **CE QUE LA SÉRIE DOIT FAIRE COMPRENDRE : une limite n'est pas une valeur que la
fonction PREND, c'est la direction où elle VA — et ça se lit en MARCHANT sur la
courbe.** Tant que l'élève n'a pas vu un point marcher sur la courbe et une hauteur
s'approcher d'un niveau sans l'atteindre, « lim f(x) = 3 » n'est qu'une notation.

D'où les **trois objets centraux du socle**, et ils tiennent les six épisodes :

| l'objet | ce qu'il montre |
|---|---|
| ⭐⭐ `g_marcheur` | **le geste de la série** : un point violet marche sur la courbe, ses deux pointillés lisent où va x (en abscisse) et où va f(x) (en ordonnée) |
| ⭐⭐ `g_couloir` | **le couloir ambre** : la bande y = L ± e que la courbe finit par ne plus quitter. C'est « la limite est L », vue — et c'est l'asymptote horizontale de E5 |
| ⭐⭐ `g_mur` | **le mur ambre** : la verticale x = a le long de laquelle la courbe s'envole. C'est « la limite est infinie en a », vue — et c'est l'asymptote verticale |

C'est l'équivalent, pour ce chapitre, du MIROIR du logarithme et du TRIANGLE DE PENTE de
la dérivation : un seul geste visuel, repris d'un épisode à l'autre avec une marche de
plus à chaque fois.

**LE CODE COULEUR, et il tient les douze vidéos :**

| couleur | ce qu'elle porte |
|---|---|
| bleu (`BLEU_CALCUL`) | la courbe de f — ce qu'on observe |
| **ambre** (`ORANGE_RETENUE`) | **la LIMITE, vue** : le couloir, la droite y = L, le mur x = a |
| violet (`VIOLET_ACCENT`) | **le marcheur** — le x qui avance, et le trajet qu'il fait |
| vert (`VERT_OK`) | le résultat juste |
| rouge (`ROUGE_ERREUR`) | **la forme indéterminée**, et le piège |
| gris pointillé | les lectures (projections, niveaux) |

⛔ **ET LA DÉCISION QUI VA AVEC, écrite une fois pour toutes : ce socle n'impose PAS
l'orthonormalité**, pour la même raison que celui de la dérivation : le propos est une
DIRECTION, pas un angle. ⚠️ La contrepartie est absolue : **la série ne dit JAMAIS
« la courbe devient horizontale », ni « regarde l'angle ».** Elle dit toujours « elle ne
quitte plus le couloir », et elle montre le couloir.

⚠️⚠️ **ET UNE SECONDE DÉCISION, PROPRE AUX LIMITES, qui évite la faute de maths la plus
fréquente du chapitre** : une courbe **peut couper son asymptote**. ⛔ Donc aucun écran
ne dit « elle s'en approche sans jamais la toucher » comme une règle : E5 `06-piege` le
montre explicitement sur une courbe qui la traverse. **Le couloir se referme, il
n'interdit rien.**

### 4.2 Le gabarit — 15 clips pour un paysage, 6 pour un short

**Paysage** (16:9, ceinture VERTE) : `00-garde` · `01-situation` · `02-idee` ·
`03-theoreme` · `04-question` · `04b-reponse` · `05-appliquer` · `06-piege` ·
`07-question` · `07b-reponse` · `08-rediger` · `09-defi` · `09b-correction` ·
`10-finale` · `11-abonne`.

**Short** (9:16, 1080×1920, ceinture BLANCHE) : `00-accroche` · `01-image` ·
`02-question` · `02b-reponse` · `03-commentaire` · `04-abonne`.

⭐ **Trois lignes de question à l'écran au MAXIMUM** — à quatre, le bas des cartes
descend sur Ti Margo et lui coupe la tête.
⭐ **La question dit à l'écran exactement ce que la voix dit, mot pour mot.**
⭐ Un `04-question` finit par « Mets pause, et choisis ! », un `09-defi` par « Mets
pause, et cherche ! » : c'est sur ces mots que l'écran bascule.

### 4.3 Les six titres, les six accroches, et leur contre-contrôle

| | micro | titre (la question concrète) | accroche (vers 8 s) | centre d'intérêt |
|---|---|---|---|---|
| **E1** | `limite_fonction_reference` | **« Il arrive encore des invités : quelle taille fait ta part ? »** | six courbes, six destinations | `cuisine` |
| **E2** | `limite_fonction_operations` | **« Deux compteurs s'emballent : le score aussi ? »** | deux limites connues, et une somme qui résiste | `jeux-video` |
| **E3** | `limite_fonction_infini` | **« La sonde s'éloigne : son signal arrive-t-il encore ? »** | très loin, un seul terme commande | `espace` |
| **E4** | `limite_fonction_point` | **« Le robinet goutte à goutte : combien de temps pour remplir ? »** | un trou dans le domaine, et deux côtés | `nature-ecologie` |
| **E5** | `limite_fonction_asymptote` | **« La batterie se charge : atteindra-t-elle vraiment 100 % ? »** | une droite que la courbe ne quitte plus | `technologie-ia` |
| **E6** | `limite_fonction_defi` | **« Combien de poissons le lagon peut-il nourrir ? »** | un exercice de bac, du début à la fin | `animaux` |

**LE CONTRE-CONTRÔLE, fait un par un** — aucun titre ni aucune accroche ne contient la
réponse d'une des deux questions-pauses de son épisode :

| | réponse de `04` | réponse de `07` | le titre les contient-il ? | l'accroche ? |
|---|---|---|---|---|
| E1 | `+∞` (pour √x) | `0` (pour eˣ en −∞) | non | non — ⚠️ « une part qui rétrécit vers zéro » écarté : il donnait `0` |
| E2 | `+∞` | `+∞` | non | non — ⚠️ « quand ∞ − ∞ ne vaut pas 0 » écarté : c'est la réponse de `06-piege`, et l'accroche annonçait le geste |
| E3 | `3` | `2` | non | non |
| E4 | `+∞` | `−∞` | non | non — ⚠️ « plus le débit est faible, plus c'est long » écarté : il donnait l'idée de `02` trop tôt |
| E5 | `y = 2` | `x = 3` | non | non |
| E6 | `les limites aux bornes, puis l'asymptote` | `500` | non | non — ⚠️ « un plafond que le lagon ne dépasse pas » écarté : `500` est la réponse de `07`, et « plafond » la nomme |

### 4.4 Les cas traités, écran par écran — ⛔ AUCUN INSTRUMENT NE LE VÉRIFIE

Règle : `02-idee` traite un AUTRE cas que `04` et que `07`, et le paysage ne rejoue
jamais l'exemple de son short.

| | `02-idee` | `04-question` | `05-appliquer` | `06-piege` | `07-question` | `09-defi` | le short |
|---|---|---|---|---|---|---|---|
| **E1** | `1/x` en +∞ : la part de gâteau, 1 puis 2 puis 5 puis 20 invités → 0, le couloir | lim `√x` en +∞ | `eˣ` en +∞, et `ln x` en +∞ | ⛔ `ln x` en 0⁺ vaut **−∞**, pas 0 ; et `1/x` en 0⁻ vaut −∞ | lim `eˣ` en −∞ | `x³` en −∞ ; `√x + 1/x` en +∞ | `1/x²` en +∞ ; et la question : lim `x²` en −∞ |
| **E2** | la SOMME : `x² + 3` en +∞, puis le produit, puis le quotient | lim `x² + 1/x` en +∞ | `(3 − 1/x)(2 + x)` en +∞ | ⛔⛔ **∞ − ∞** : `x² − x` en +∞ ne vaut **pas 0** — on factorise `x(x − 1)` | lim `x − √x` en +∞ | `(1/x) × x²` en +∞ ; `(x + 1)(1/x − 2)` en +∞ | `x² − 3x` en +∞ ; et la question : lim `2 + 1/x` en +∞ |
| **E3** | le signal en `1/d²` → 0 ; puis `(2x + 1)/x` en +∞ | lim `(3x² − x)/(x² + 1)` en +∞ | `(5x + 2)/(x² − 1)` en +∞ | ⛔ `(x² + 1)/(x + 1)` en +∞ vaut **+∞**, pas 1 : les degrés diffèrent | lim `(2x + 3)/(x − 4)` en −∞ | `(x² − 4x)/(2x² + 1)` en −∞ ; `eˣ/x²` en +∞ | `(4x − 1)/(2x + 5)` en +∞ ; et la question : lim `3/x + 7` en +∞ |
| **E4** | `t(d) = 120/d` quand d → 0⁺ : le MUR | lim `1/(x − 2)²` quand x → 2 | `1/(x − 2)` à gauche puis à droite de 2 | ⛔⛔ **0/0** : `(x² − 4)/(x − 2)` en 2 vaut **4**, pas l'infini — on factorise | lim `3/(x − 1)` quand x → 1⁻ | `(x² − 9)/(x − 3)` en 3 ; `1/(x + 1)` en −1⁺ et −1⁻ | `2/(x − 5)²` en 5 ; et la question : lim `1/(x − 4)` en 4⁺ |
| **E5** | `C(t) = 100 − 80e^(−0,4t)` : le couloir se referme sur y = 100 | l'asymptote horizontale de `2 + 1/x` | les DEUX asymptotes de `(3x + 1)/(x − 1)` | ⛔⛔ une courbe **PEUT couper** son asymptote : `2 + (sin x)/x` la traverse ; et un 0/0 ne donne **pas** d'asymptote verticale | l'asymptote verticale de `5/(x − 3)` | les deux asymptotes de `(2x − 1)/(x + 2)` | l'asymptote horizontale de `(x + 2)/(x + 1)` |
| **E6** | `N(t) = 500t/(t + 4)` : le lagon, la lecture du graphe | quelles étapes pour cet exercice | les limites aux bornes de N | ⛔ « N(t) < 500 pour tout t » ne se LIT pas sur le graphe : ça se démontre | lim `N(t)` en +∞ | l'exercice entier sur `g(t) = 300 + 200e^(−0,2t)` | lire une asymptote sur un graphe donné |

### 4.5 ⭐ La place de la bonne réponse

⛔ **Elle n'est pas tirée au sort, elle est RÉPARTIE À LA MAIN et comptée** — une place
tirée à chaque écriture donne, sur 18 questions, des paquets que l'élève sent.

| | `04` | `07` | | short |
|---|---|---|---|---|
| E1 | **B** | **A** | S1 | **C** |
| E2 | **A** | **C** | S2 | **B** |
| E3 | **B** | **C** | S3 | **A** |
| E4 | **C** | **B** | S4 | **A** |
| E5 | **A** | **B** | S5 | **C** |
| E6 | **C** | **A** | S6 | **B** |

**Compte attendu : A = 6 · B = 6 · C = 6**, sur 18 questions.
⛔⛔ **CE COMPTE N'EST PAS UNE MESURE TANT QUE LES 18 QUESTIONS N'EXISTENT PAS.** Il
devient un constat le jour où `controler-maths-limites.py` les a toutes lues, et son
rapport doit dire **combien de questions il a trouvées** à côté du compte — jamais le
compte seul. C'est la faute que la série voisine a écrite puis corrigée (son § 4.5).

### 4.6 ⭐ La devinabilité par la LONGUEUR

Le piège : si la bonne réponse est systématiquement la plus longue, l'élève gagne sans
rien savoir. ⭐ **Dans cette série la bonne réponse est, presque partout, la PLUS
COURTE** (`+∞`, `3`, `0`, `y = 2`) — parce que les deux leurres portent leur **fausse
justification**, celle qu'un élève écrit vraiment :
« 0, parce que la racine écrase » · « 1, parce que les deux sont de même degré » ·
« 0, l'un annule l'autre » · « 1, parce que e⁰ = 1 ».
⭐ Un leurre qui porte sa raison est un meilleur leurre **et** il est plus long que la
bonne réponse.
⛔ Et ce que la mesure ne voit pas : elle compte des caractères, pas de la plausibilité.
Un leurre court et absurde reste un mauvais leurre même quand la longueur est bonne.

---

## 5. Le socle — ⛔⛔ RECOPIÉ, JAMAIS IMPORTÉ

Deux fichiers, **recopiés** de `der_ecrans.py` (1 216 l.) et `der_ecrans_short.py`
(441 l.) :

| fichier | ce qu'il est |
|---|---|
| `manim/scripts/terminale/lim_ecrans.py` | le socle des 6 paysages, classe `EcransLim` |
| `manim/scripts/terminale/lim_ecrans_short.py` | le socle des 6 shorts, classe `EcransLimShort` |

⛔⛔ **POURQUOI RECOPIÉS :** `der_ecrans.py` sert les seize épisodes de la dérivation,
**rendus en HD cet après-midi**. Un rendu lit son socle **à l'import** : modifier
celui-là changerait ce que servent seize vidéos, **sans un mot**. Même raison pour
`ln_ecrans*`, `trigo_ecrans*`, `analyse_*`, `espace_*`.

**Ce qui est JETÉ** (un socle qui garde ce qu'il ne sert pas ment sur ce qu'il fait) :
toute la boîte de la DÉRIVÉE — `g_fp`, `g_tangente`, `g_secante`, `g_triangle_pente`,
`_g_bornes_droite`, `rect_produit`, `chaine`.
⚠️ **GARDÉS** : `graphe`, `plan_axes`, `courbe`, `g_etiq_courbe`, `_g_etiq`, `g_pt`,
`g_pt_nomme`, `g_valeur_axe`, `g_frontiere`, `g_effacer`, `bande`, `niveau`,
`pointilles`, `tab_variations`, toute la colonne de texte, toute la machinerie de
question (`q_tete`, `carte_choix`, `q_pause`, `q_reponse`, `q_montrer_choix`), les
ancres (`au_mot`, `au_fin`, `au_pos`, `t_pos`), `RESPIRATION`, `GLYPHES_INTERDITS`.

### 5.1 Ce qui est NEUF — et les signatures sont décidées ici, pas par la fille

| méthode | ce qu'elle fait, et le garde-fou qu'elle porte |
|---|---|
| ⭐⭐ `g_marcheur(G, xs, color=VIOLET_ACCENT, lire=True)` | **le geste de la série.** `xs` est la LISTE des abscisses successives ; rend un objet adressable (`M.pt`, `M.proj_x`, `M.proj_y`, `M.etiq_x`, `M.etiq_y`) et une méthode `M.vers(x)` qui rend les animations du pas suivant. ⛔ Les deux valeurs lues sont posées par `_g_etiq`, jamais à la main |
| ⭐⭐ `g_couloir(G, L, demi, color=ORANGE_RETENUE, depuis=None)` | la bande y = L ± `demi` **plus** la droite y = L. `depuis=x0` ne dessine la bande qu'à droite de x0 — c'est ce qui fait voir « à partir d'un moment, elle ne la quitte plus ». ⛔⛔ Garde `HORS-FENETRE` : si L ± demi sort de la fenêtre, on CRIE avec la valeur |
| ⭐⭐ `g_mur(G, a, color=ORANGE_RETENUE, pointille=True)` | la verticale x = a, l'asymptote verticale. ⛔ Garde : si `a` est hors de `G.xr`, on crie — un mur hors fenêtre est un mur invisible |
| ⭐ `g_fleche_infini(G, axe, sens)` | la flèche « on continue » au bout d'un axe, pour dire « et ça ne s'arrête pas ». ⚠️ Bornée au cadre |
| ⭐ `tab_limites(familles, y=0.0)` | la table des opérations de E2 : les cases ordinaires en blanc, **les quatre formes indéterminées en `ROUGE_ERREUR`**. ⚠️ Largeur bornée et MESURÉE, jamais devinée |

### 5.2 ⛔⛔ LES QUATRE CAUSES DE LA SÉRIE VOISINE SONT DES RÈGLES ICI — ET DEUX SE CORRIGENT DANS LE SOCLE

Le § 12.1bis de `REPRISE-derivation-terminale.md` nomme les quatre causes des 12 défauts
visuels de la dérivation. ⭐⭐ **La dérivation n'a pu en corriger aucune dans son socle**
(seize planches déjà regardées auraient été périmées). **Ici le socle est neuf : c'est
le jour où il rouvre.**

1. ⛔⛔ **RÈGLE 1 — UN OBJET HORS REGISTRE RESTE À L'ÉCRAN.** Chez la dérivation,
   `g_tangente()` et consorts rendaient un mobject et ne l'inscrivaient nulle part ;
   `g_effacer(G)` ne connaît que `G.ax`, `G.etiq`, `G.courbes`, `G.etiquettes`. Deux
   défauts sur douze viennent de là. ⭐⭐ **ICI : `g_marcheur`, `g_couloir`, `g_mur` et
   `g_fleche_infini` s'inscrivent ELLES-MÊMES** dans `G.courbes`, dans le socle. ⛔ Pas
   un `FadeOut` ajouté à la main dans un épisode : « un contournement par épisode est un
   contournement qu'un épisode oubliera ».
2. ⛔⛔ **RÈGLE 2 — UN ÉCRAN DE RÉPONSE HÉRITE DE SA QUESTION, FIGURE COMPRISE.** Un
   `b-reponse` ne fait jamais de `clear()` (voulu : il garde les cartes), donc il garde
   aussi tout ce que la question a posé à gauche. ⭐ **La règle d'écriture, sans
   exception : une `question_*()` REND ses objets à son appelant**
   (`return cartes, pause, rebours, fig_q`), et la réponse les efface avant de tracer.
   ⚠️ Vérification sans rendre : tout objet ajouté dans un `question_*()` hors d'un `G`
   doit apparaître dans son `return`.
3. ⛔⛔ **RÈGLE 3 — PAS UNE COTE EN DUR DANS UN `reponse_*()`.** Six des douze défauts
   venaient d'un nombre écrit à la main là où il fallait interroger le mobject que le
   socle venait de poser. ⭐ La forme juste, et elle tient en deux lignes :
   `bas = min(float(c.get_bottom()[1]) for c in cartes)` ·
   `xm = min(float(c.get_left()[0]) for c in cartes) - 0.25`.
   ⛔⛔ Et **un commentaire qui annonce une mesure sans la faire coûte plus cher qu'un
   silence** : trois shorts de la dérivation portaient « sa cote est mesurée sur la pile
   de cartes de ce short » — elle ne l'était pas, et la phrase a dispensé trois lecteurs
   de vérifier.
4. ⛔⛔ **RÈGLE 4 — DEUX OBJETS CHACUN DANS LE CADRE.** `BORDS=1` surveille ce qui
   dépasse, `RECOUVREMENT` ne compare que des **blocs de texte entre eux** : un texte
   posé sur une figure, ou un tableau posé sur une courbe, n'est vu par **personne**.
   ⭐ **Il n'y a pas de remède automatique, et c'est le point : la seule mesure qui voit
   la règle 4 est l'œil sur les 126 écrans.** Les trois autres se vérifient en lisant le
   code, sans rendre.
5. ⚠️ **La cinquième, mineure** : le garde `BAS` vit dans `sous()`. Un bloc qui ne passe
   pas par `sous()` — **tous ceux des shorts** — n'est jamais mesuré, et `BAS` rend 0.

### 5.3 ⭐ Et la correction de cadre que le socle short apporte, à GARDER en recopiant

`ln_ecrans_short.py` faisait `_dans_cadre = EcransLn._dans_cadre`, dont les bornes
`±7,1 / ±4,0` sont celles du **16:9** : en 9:16 la marge utile s'arrête à **x = ±2,115**,
donc une étiquette à x = 3 passait le test « dans le cadre » tout en étant **hors de
l'image**, et un SVG coupe ce qui dépasse sans un mot.
⭐ `der_ecrans_short.py` le réécrit sur `bord_x` / `bord_y`, qui lisent le cadre réel.
⛔ **Recopier cette version-là**, et vérifier qu'elle est bien là après la copie.

---

## 6. Les instruments — ⛔ TOUS RECOPIÉS, AUCUN IMPORTÉ

Treize outils de la dérivation se recopient en `*-limites*`. ⛔ La convention de
terminale est de recopier, jamais de modifier l'outil d'une série déjà servie.

| l'outil de la dérivation | ce qu'il devient | ce qui change |
|---|---|---|
| `dry-derivation.sh` | `dry-limites.sh` | la table des 12 couples, `media-lim`, les tags `e1..e6`/`s1..s6`, `SOURCES_FAMILLES` → `lim_*` |
| `etalon-dry-derivation.sh` | `etalon-dry-limites.sh` | ⛔ doit rendre **34/34** ou mieux, et **`essai_incr`** se garde (§ 7, règle 4) |
| `temps-de-lecture-derivation.py` | `temps-de-lecture-limites.py` | les voix `terminale-lim-*` |
| `ancres-derivation.py` | `ancres-limites.py` | idem |
| `ordre-ancres-derivation.py` | `ordre-ancres-limites.py` | ⛔ sa table `LUS_ET_CLOS` repart **VIDE** |
| `verifier-marques-derivation.py` | `verifier-marques-limites.py` | idem |
| `fraicheur-derivation.py` | `fraicheur-limites.py` | idem |
| `controler-maths-derivation.py` | `controler-maths-limites.py` | ⛔ sa table `VALEURS_VOIX` repart **VIDE**, et son rapport dit **combien de fichiers sur 12** elle couvre |
| `controler-hd-derivation.py` | `controler-hd-limites.py` | idem |
| `planches-derivation.sh` | `planches-limites.sh` | avec sa **quatrième garde** (l'extraction des écrans de question) |
| ⭐⭐ `ecrans-derivation.sh` | `ecrans-limites.sh` | **l'outil le plus important du lot** (§ 7) |
| `hd-derivation.sh` | `hd-limites.sh` | ⛔ le verrou `%TEMP%/eleveai-rendu-hd.lock` est **partagé** : on n'y touche pas |
| `voix-derivation-tous-les-wav.sh` | `voix-limites-tous-les-wav.sh` | ⛔⛔ **`-Debit -6` AUX DEUX ÉTAPES** |

**La commande de dry run :**

```
bash manim/poste2/dry-limites.sh            # les douze
bash manim/poste2/dry-limites.sh paysages   # les 6
bash manim/poste2/dry-limites.sh shorts     # les 6
bash manim/poste2/dry-limites.sh e4         # un seul, par son TAG
bash manim/poste2/dry-limites.sh --familles # les familles émises vs la table
RELIRE=1 bash manim/poste2/dry-limites.sh   # recompter sans relancer Manim
```

**Les instruments, et ⛔ TOUS avec `-X utf8`** :

```
python -X utf8 manim/poste2/temps-de-lecture-limites.py       # le debit, MODE PAROLE
python -X utf8 manim/poste2/temps-de-lecture-limites.py --muet # le MODE REEL (bornes ECRAN)
python -X utf8 manim/poste2/ancres-limites.py                 # + --etalon
python -X utf8 manim/poste2/ordre-ancres-limites.py           # + --etalon
python -X utf8 manim/poste2/verifier-marques-limites.py
python -X utf8 manim/poste2/fraicheur-limites.py
python -X utf8 manim/poste2/controler-maths-limites.py
bash manim/poste2/etalon-dry-limites.sh                        # doit rendre 48/48
bash manim/poste2/voix-limites-tous-les-wav.sh                 # + --refaire [voix]
bash manim/poste2/planches-limites.sh tout                     # + shorts | e1 | ...
bash manim/poste2/ecrans-limites.sh                            # les 126 ecrans, un par un
```

⛔⛔ **`-X utf8` N'EST PAS DÉCORATIF, ET LE 01/12 L'A PROUVÉ.** `sys.stdout.encoding`
vaut **cp1252** sur ce poste : un `print` qui porte ⏳ ou ⛔ lève une
`UnicodeEncodeError` et l'outil **meurt au milieu de son rapport**, par une trace et
non par un verdict.
⭐⭐ **Et le piège est dans le SENS de la faute** : ces pictogrammes vivent dans les
branches qui **annoncent un défaut**. Un outil qui n'a rien à dire survit ; **celui
qui trouve quelque chose meurt.** Un instrument qui ne peut pas crier sans mourir
rend donc le même silence qu'un instrument qui n'a rien vu.
⚠️ Mesuré par le chef : **50 outils sur 101** de `manim/poste2` sont dans ce cas.
Seul `controler-maths-limites.py` a été corrigé (commit `e18b15ec1`) ; les autres
servent des séries déjà rendues. ✅ Revérifié par moi après le correctif : il va au
bout de son rapport **avec `-X utf8` comme sans**, et sort 1 avec ses 12 alarmes.
⛔ Le drapeau reste la règle : il protège des 50 autres.

⛔⛔ **Le `--media_dir` est `manim/scripts/terminale/media-lim`**, et il n'est partagé
avec aucune autre série : deux Manim dans le même `media_dir` corrompent le cache
texte→SVG (`ParseError: no element found`) et l'épisode sort à 5 écrans sur 15 — un
échec franc qu'on prend pour un défaut du code. ⭐ Vrai **entre séries**, ⛔ **faux à
l'intérieur** d'une série : un seul Manim à la fois par `media_dir`, et le palliatif
`MEDIA_SUFFIXE=-a` / `-b` ne sert QUE pendant l'écriture.

---

## 7. ⭐⭐⭐ LA LEÇON QUI VAUT PLUS QUE LA SÉRIE : ON NE REGARDAIT QUE 12 À 14 ÉCRANS SUR 15

`scripts/planche-video.py` garde la dernière image de chaque écran et détecte la coupure
sur la chute de pixels d'un `clear()`. Or :

1. ⛔⛔ **un écran de QUESTION n'est jamais effacé avant sa réponse** — la réponse hérite
   de sa figure, c'est le principe de ces épisodes. Les deux sont vus comme **UN SEUL**,
   et l'image gardée est celle de la **RÉPONSE** : l'énoncé et ses trois propositions ne
   paraissent sur **aucune planche**. **−2 par paysage, −1 par short**, systématiquement ;
2. ⛔ **et l'écart n'est pas constant** : 12, 13 ou 14 écrans là où il y en a 15, 5 ou 6
   là où il y en a 6. Un `clear()` partiel coupe en trop, un fondu lent ne coupe pas
   assez.

⭐⭐ **Une planche de contact ne prouve pas qu'on a vu les écrans. Elle prouve qu'on a vu
ceux qu'un seuil de luminance a bien voulu couper.** Et elle a l'air complète : rien, sur
l'image, ne dit qu'il en manque deux.

⭐ **Le remède n'est pas de régler le seuil** — un meilleur seuil reste une devinette.
`ecrans-limites.sh` (recopié de `ecrans-derivation.sh`) prend la liste des écrans **dans
le JOURNAL du dry run**, qui la connaît, et en extrait **un par un à l'image pleine**. Il
refuse si le MP4 **ou le journal** est plus vieux que le script, et il dit **combien
d'images sur combien d'écrans attendus**.

**Sur la dérivation, c'est lui qui a sorti 12 défauts visuels sur 10 épisodes que
quatorze familles de marqueurs rendaient à zéro.**

⛔⛔ **ET LE COMPTE D'ÉCRANS DE CETTE SÉRIE EST 126, PAS 72.** Le brief de départ disait
« les 72 écrans » : **6 × 15 = 90 écrans de paysage + 6 × 6 = 36 écrans de short = 126**.
⭐ Le chiffre est recompté ici parce qu'un dénominateur faux rend tous les « n sur n »
faux sans qu'aucun instrument ne le dise — et c'est la faute que cette note reproche
partout ailleurs. Signalé au chef.

### ⭐⭐ Les quatre règles de mesure qui encadrent tout le reste

1. ⛔⛔ **Un instrument dit toujours COMBIEN il a regardé** — écrans lus sur écrans
   listés, familles lues sur familles émises, blocs mesurés sur blocs écrits. **Un zéro
   sans son compte ne vaut rien**, et un `|| echo 0` transforme une panne en
   acquittement.
2. ⛔⛔ **Un garde conditionné à une donnée absente rend un zéro qui ressemble à une
   bonne nouvelle.** `AUDIT-AVANCE`, `RETARD` et `au_pos` sont **muets par
   construction** tant qu'il n'y a pas de marques : leurs zéros ne valent **rien** avant
   les WAV. Le signe à chercher : un `print` derrière un `if` dont la condition n'est
   jamais vraie dans l'état du jour.
3. ⭐⭐ **Un repère ne se transporte pas sans être remis à l'épreuve.** ⛔ **Écris ta
   prédiction dans un fichier AVANT de mesurer** (`manim/poste2/.prediction-*.txt`) :
   après coup, un chiffre semble toujours normal. Les repères connus viennent d'une
   AUTRE série, donc ils sont des **prédictions**, pas des faits :
   · rendu HD ≈ **1,00 min de machine par min de vidéo** ;
   · queue audio **+2,05 à +2,07 s** en paysage, **+1,65 à +1,67 s** en short ;
   · écart `-ql`/HD ≈ **0,022 s par écran, ± 0,08 s** (⛔ la DISPERSION est absolue :
     elle ne se contracte pas quand la vidéo raccourcit — repère déjà corrigé une fois
     par la mesure).
4. ⭐⭐ **Un étalon ne se sert JAMAIS d'une série vivante comme cas de test** (§ 14 de
   la note voisine, payé quatre fois le 01/12). Il **FABRIQUE** sa faute, à partir de
   l'état du jour. Le test : *« si quelqu'un répare le défaut sur lequel ce cas
   s'appuie, que dit mon étalon ? »* — « il reste vert » et « il devient rouge » sont
   tous les deux mauvais ; « il ne peut pas être réparé, je le fabrique » est le bon.

---

## 8. ⛔ CE QUI N'EXISTE PAS, ET QU'IL NE FAUT PAS CROIRE FAIT

- **0 socle, 0 épisode écrit, 0 WAV, 0 marque, 0 planche, 0 écran regardé, 0 HD.**
- **0 fichier sur R2, 0 clé dans `lib/videos/videos-r2.json`, 0 ligne dans
  `notion_ressources`, rien sur YouTube.**
- **Rien n'est poussé.** Tout est sur `poste2`, en local.

---

## 9. L'ÉTAT EXACT — ⭐⭐ COMMENCE PAR ICI

> ⚠️ Cette section est tenue au fil de l'eau. Les chiffres sont **mesurés sur l'état
> final**, jamais repris d'un journal de travail, et chacun porte **sa portée et son
> mode**.

### 9.1 ✅ LE SOCLE ET L'OUTILLAGE SONT POSÉS — 01/12, ~17:40, commit `7d4486715`

⛔ **Les chiffres ci-dessous sont les MIENS**, pas ceux du rapport de la fille : je les
ai recomptés sur l'état du dépôt et relancé chaque instrument moi-même (règle du
§ 10.1, point 10).

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| fichiers du commit **hors territoire** | **0** | 16 fichiers |
| `lim_ecrans.py` | **1 562 l.**, **60** méthodes | 57 chez `der_ecrans.py` : **7 jetées + 10 neuves** |
| `lim_ecrans_short.py` | **480 l.**, **22** méthodes | 22 chez `der_ecrans_short.py` |
| les 7 méthodes de dérivée | **0 définition** (`g_fp`, `g_tangente`, `g_secante`, `g_triangle_pente`, `_g_bornes_droite`, `rect_produit`, `chaine`) | les 2 socles |
| les 4 objets de dessin neufs | **4 sur 4** passent par `_g_inscrire` → `G.courbes` | `g_marcheur`, `g_couloir`, `g_mur`, `g_fleche_infini` |
| `_dans_cadre` du socle short | **réécrit sur `bord_x`/`bord_y`**, pas emprunté | vérifié après la copie (§ 5.3) |
| instruments | **14**, tous exécutés par moi | 13 demandés + `banc-objets-limites.py` |
| `dry-limites.sh --familles` | **15 familles déclarées, 15 émises, 0 hors table** | **6 fichiers de source lus**, compte imprimé |
| `etalon-dry-limites.sh` | ⭐ **46 cas au vert sur 46**, et son journal est **FABRIQUÉ** | 46 — ⛔ relancé par moi, pas repris |
| les 6 instruments Python | **6 sur 6** refusent de laisser passer leur zéro | « 0 sur 126 attendus » · « 0/12 épisode lu, RIEN à conclure » |
| poussé | **rien** : 3 commits d'avance sur `origin/poste2` | — |

⭐⭐ **LA FAMILLE NEUVE EST `FORMES`** : le socle sait désormais crier sur une forme
indéterminée mal rangée, et elle est **déclarée dans la table du dry run** — donc le
garde n° 3 (« une famille émise et non déclarée fait crier ») reste au vert pour la
bonne raison, et non parce que personne ne l'a ajoutée.

⏳⏳ **ET LE SEUL POINT OUVERT DU SOCLE, écrit par la fille elle-même à
`lim_ecrans.py:1019` :** `g_marcheur.vers()` fait un `Transform` entre deux textes de
longueurs différentes (« 2,5 » → « 2,667 »), qui **morphe glyphe par glyphe**, et
**personne ne l'a vu à l'image**. Le socle a été exercé sans rendu (banc d'essai :
32 essais, 0 KO) — ⛔ et un banc d'essai ne voit pas un morphe.
⛔⛔ **Le problème n'est pas le défaut, c'est le CALENDRIER** : le socle gèle dès qu'un
épisode est mesuré sur lui. Si le morphe est illisible, le remède est **dans le socle**,
donc c'est avant les douze épisodes ou jamais. ⭐ C'est exactement ce que la dérivation
a payé : quatre causes nommées, **aucune corrigeable**, parce que seize planches étaient
déjà regardées. **Mesuré à part, au `-ql`, AVANT de lancer l'écriture**, prédiction
écrite d'abord dans `manim/poste2/.prediction-marcheur.txt`.

### ⛔⛔ 9.1bis ET LA MESURE A DIT NON — LE MORPHE EST ILLISIBLE (01/12, ~18:10)

Banc rendu en `-ql` dans son propre `media-lim-banc`, **21 instants sortis** (25 %,
50 %, 75 % de chaque morphe), **42 images** (pleine + zoom ×3), et **regardées**.
⭐ L'instrument ne devine aucun instant : il les lit dans les lignes
`MORPHE <nom> debut= duree= milieu=` que la scène imprime à chaque `play`. ⛔ Ni la
planche de contact ni `ecrans-limites.sh` ne peuvent montrer ça : **les deux gardent
une image où tout est déjà propre.**

**Le verdict, vu par moi sur 3 images au zoom** (`pas2-50`, `pas3-25`, `pas1-50`) :
`pas2 50 %` affiche « 2₌6≈ᵵ » et « 2₌66 ᵽ ». **Ce n'est pas une animation, c'est un
texte corrompu** — un élève qui met pause là lit un bug.

⛔⛔ **ET DEUX CAUSES FAUSSES ONT ÉTÉ ÉCARTÉES EN CHEMIN, LES DEUX PAR UNE SECONDE
IMAGE.** Elles valent plus que le verdict :

| la cause crue | ce que la seconde image a dit |
|---|---|
| « le morphe fabrique un nombre **propre et FAUX** » (vu « 2,625 » bien formé à `pas3-25`) | ⛔ faux : **f(2,667) = 2,625 exactement**, c'est la valeur de DÉPART du pas, à peine entamée. Le morphe ne fabrique **pas** de fausse valeur lisible |
| « la cause est le **changement de nombre de glyphes** » (3 → 5) | ⛔ faux : `pas1-50` morphe « 2,5 » → « 2,6 », **même longueur**, et sort « 2, ▪ » — un moignon. ⭐ La cause est **l'interpolation point à point du contour d'un glyphe vers un autre** : un chiffre qui se déforme en un autre passe par une tache, **toujours** |

⭐⭐ Et l'écart avec la prédiction est le point : elle attendait « un 6 bavé, pas un
signe de bug ». **C'est pire que prédit**, et c'est cet écart-là qui valait le rendu —
un banc d'essai sans image (32 essais, 0 KO) ne pouvait pas le voir.

**LA DÉCISION, prise par cette session :**
1. ⭐ **Le morphe des LECTURES devient un deux-temps** (effacer au départ, reposer à
   l'arrivée). ⛔ **Seulement les lectures** : le point, le chemin sur la courbe et les
   deux pointillés gardent leur mouvement continu — c'est le geste de la série, et les
   pointillés morphent proprement (regardés). ⛔ Pendant le pas, **aucun nombre** vaut
   mieux qu'un nombre en bouillie. La durée d'un pas ne change pas.
2. ⏳ **Ce qui est REFUSÉ aujourd'hui, et pour une raison mesurable** : une lecture qui
   recompte la vraie valeur à chaque image (`DecimalNumber` + `add_updater`) serait plus
   belle *et* plus juste — c'est la pédagogie même du chapitre. ⛔ Elle impose un nombre
   de décimales FIXE, donc « 2,60 » là où toute la série écrit « 2,6 », et elle
   changerait le format des nombres sur 12 épisodes **sur la foi d'un seul banc**.
   **Candidate pour le jour où le socle rouvre.**

### ⛔⛔ 9.1ter UN SECOND DÉFAUT DE SOCLE, TROUVÉ AU PASSAGE — `g_effacer` PEUT NE RIEN FAIRE

`g_effacer` saute tout objet qui n'est pas dans `self.mobjects`. Un épisode qui écrit
`self.add(G)` au lieu de `self.add(G.ax, G.etiq)` rend les axes **enfants** de `G` :
aucun des quatre registres n'est alors au premier plan, la liste rendue est **vide**, et
`self.play(*[])` n'efface **rien, sans un mot**. ⭐ Le banc de la fille est tombé dedans
**au premier geste** — les filles d'écriture y tomberaient aussi.
**Corrigé dans le socle**, et avec le garde qui manquait : quand `g_effacer` ne rend
aucune animation alors que `G` porte des objets, elle **CRIE**, avec une famille neuve
déclarée dans la table de `dry-limites.sh` et **son cas dans l'étalon**.
⭐⭐ La règle derrière, et elle est générale : **un garde qui ne regarde rien doit se
taire, mais un GESTE qui ne fait rien doit crier.**

### ✅ 9.1quater LES DEUX CORRECTIONS SONT POSÉES, ET LE SOCLE EST GELÉ (01/12, ~18:30)

Commit `5a7f6d8e0`, **9 fichiers, 0 hors territoire, rien de poussé**. Remesuré par moi,
pas repris de son rapport :

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| `etalon-dry-limites.sh` | ⭐ **48 cas au vert sur 48** (46 avant), **vu rougir à 45/48** | relancé par moi |
| familles déclarées vs émises | **16 = 16**, `EFFACEMENT-VIDE` dans la table | 6 fichiers de source lus |
| le morphe, revu à l'image | `pas2 50 %` : **plus aucune valeur en bouillie** — point et pointillés en mouvement continu, **aucun nombre** pendant le pas | 3 images au zoom, relues par moi |
| les lectures reviennent | `pas3 25 %` : « 2,625 » et « 2,667 » **nets** | — |

⛔⛔ **À PARTIR D'ICI LES DEUX SOCLES SONT GELÉS.** Ils ont été mesurés, rendus **et
regardés à l'image** : toute correction de socle périme ce qui a été vu. Une fille qui
croit en avoir besoin **s'arrête et pose UNE question**.

### ⏳ 9.3 LES FILLES D'ÉCRITURE, ET LEUR TERRITOIRE

| fille | ce qu'elle porte | son suffixe |
|---|---|---|
| `lim-e1-e3` | E1 `lim_reference`, E2 `lim_operations`, E3 `lim_infini` + S1, S2, S3 | `MEDIA_SUFFIXE=-a` |
| `lim-e4-e6` | E4 `lim_point`, E5 `lim_asymptote`, E6 `lim_defi` + S4, S5, S6 | `MEDIA_SUFFIXE=-b` |

Les deux ont reçu **en entier** : le manifeste de leurs trois épisodes écran par écran,
les places de réponse, les neuf règles, les quatre causes des défauts visuels, les
interdits, leur boucle de travail et la définition de « fini ».
⚠️ Et l'avertissement qui compte à ce stade : **sans WAV, `AUDIT-AVANCE` et `RETARD`
sont muets PAR CONSTRUCTION** — leurs zéros ne valent rien, et les annoncer comme un
acquittement serait une faute. Le temps de lecture est en **mode PRÉDICTION**.

### ✅ 9.4 LES DOUZE SONT ÉCRITS (01/12, ~20:40) — commits `86129c934` et `6e13106b2`

24 fichiers, **0 hors territoire** sur les deux commits, rien de poussé.
⛔ **Ce que j'ai remesuré moi-même**, pas repris de leurs rapports :

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| ⭐ **les questions, relues à l'`ast`** | **3 propositions partout · 0 écart au manifeste** | **12 épisodes sur 12 · 18 questions sur 18, 0 manquante** |
| la place de la bonne réponse | **A = 6 · B = 6 · C = 6** | 18 — le compte du § 4.5 devient un **constat** |
| fichiers de voix | clés dans l'ordre du gabarit (15 et 6) | **12 sur 12** |
| glyphes interdits dans la voix | **0** `⩽` `⩾` · **0** « ∞ » (la voix dit « plus l'infini ») | 12 fichiers |
| mots de voix | **12 184** | 6 paysages (1 555 à 1 911) · 6 shorts (283 à 429) |

⛔⛔ **ET MON PREMIER CONTRÔLE DES 18 QUESTIONS ÉTAIT FAUX, DANS LES DEUX SENS.**
Il annonçait « 14 fichiers lus sur 12 » et **28 fautes** — toutes imaginaires. Deux
causes, chez moi :
· un `split('/')` sur des chemins **Windows** : le filtre des socles n'a pas pris, et
  chaque nom d'épisode portait « terminale\ » devant, donc **aucune** clé ne
  correspondait au manifeste → « hors manifeste » 12 fois ;
· un comptage de **parenthèses** au lieu des cartes : un `(x + 1)` dans un énoncé
  devenait une quatrième proposition → « 4 propositions » 6 fois.
⭐⭐ **Ce qui l'a montré, c'est le DÉNOMINATEUR IMPRIMÉ** : « 14 sur 12 » est
impossible, et c'est la seule ligne qui ne pouvait pas mentir. Sans elle, j'aurais
renvoyé 28 fausses fautes à deux filles qui n'avaient rien fait de mal.
⭐ Refait à l'`ast`, qui **lit la structure** au lieu de la deviner : un contrôle qui
re-parse du texte à la main est une seconde implémentation du langage, et deux
implémentations divergent en silence.

### ⏳ 9.5 LA PRÉDICTION DES DURÉES, ÉCRITE AVANT LA PREMIÈRE SYNTHÈSE

`manim/poste2/.prediction-durees-limites.txt`, commit `8eebb2f7e`.
⚠️ **Au repère de 0,411 s/mot — qui vient d'une AUTRE série, donc c'est une
prédiction, pas une mesure — 4 shorts sur 6 dépasseraient le plafond de 1 min 58**
que Frédéric veut, de 11 s à 58 s. Tenir le plafond demanderait de couper ~345 mots,
⛔ ce que la règle n° 3 interdit sans sa parole.
⭐ **La question ne monte au chef qu'APRÈS la mesure réelle** : une question posée sur
une prédiction est une question posée deux fois. C'est ce qui a arrêté les 8 shorts de
la dérivation avant leur HD, et la réponse n'est jamais venue.
⭐ Et une prédiction sur l'étalon lui-même est écrite à côté : je le crois
**sous-estimateur de 0 à 8 %** ici (une série pleine de nombres lus en toutes
lettres). **Si la mesure tombe EN DESSOUS, c'est l'étalon qu'il faut refaire, pas la
série.**

### ✅ 9.6 LES 12 WAV, LEURS MARQUES, ET LE DRY RUN AVEC LE GARDE RÉARMÉ (01/12, ~21:30)

Commit `b9a8d0a74`. ⛔ `-Debit -6` **aux deux étapes**, vérifié ligne à ligne AVANT de lancer.

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| clips | **126 sur 126**, 0 échec | module `wave` (frames/framerate), jamais estimé |
| durée de parole | **4 727,1 s = 1 h 18 min 47 s** | les 126 |
| marques | **11 347**, **12 md5 distincts sur 12** | aucun fichier n'est la copie d'un autre |
| rapport « dernière marque / durée du WAV » | min 0,753 · moy. 0,944 · **max 0,985** | 126 clips, **jamais > 1** |
| fautes de marques | **0** | 126 clips contrôlés |
| `fichier_marques` posé + garde réarmé | **12 scènes sur 12**, `MARQUES_EXIGEES=1` | **dans le même geste** |
| dry run **avec marques** | **126/126 écrans · 0 défaut franc · 35 lignes à lire** | 12 journaux · **16 familles sur 16** |

⭐⭐ **ET C'EST LA PREMIÈRE MESURE OÙ `AUDIT-AVANCE` ET `RETARD` NE SONT PAS MUETS.**
Leurs zéros d'avant ne valaient rien : **30 `AUDIT-AVANCE` et 4 `RETARD`** sont
apparus dès que les marques ont été chargées, sans qu'une ligne de scène ait changé.

### ⚠️ 9.6bis LES 4 `RETARD` : LA CAUSE EST MESURÉE, ET ELLE N'EST PAS L'ORDRE DES ANCRES

Chez la dérivation, les 2 `RETARD` étaient de vraies fautes d'ordre (26,07 s et
4,48 s). ⛔ **Ici, non** — les ancres sont dans l'ordre de la voix, vérifié à la
source. La cause est l'autre que le socle nomme : **une marque manquante**, sur
laquelle `au_mot` recule jusqu'à la dernière marque AVANT la position visée.

**Mesuré sur la distribution des intervalles entre marques**, contre la série livrée :

| | médiane | 99ᵉ centile | MAX | intervalles > 40 car. |
|---|---|---|---|---|
| **limites** | 5 car. | 13 | **58** | **9** (0,08 %) |
| dérivation, **livrée** | 5 car. | 13 | **18** | **0** |

⭐ Le gros de la distribution est **identique** (densité 1 marque / 5,6 car. contre
1 / 5,3) : les 180 avertissements du convertisseur n'ont donc **pas** coûté la
couverture. C'est la **queue** qui diffère, et elle est bornée : **9 trous**.

⛔⛔ **ET LES 9 SONT DANS LE SEUL ÉPISODE E6, DONT 8 COMMENCENT JUSTE APRÈS « 500 »** —
le nombre que cet épisode répète d'un bout à l'autre (N(t) → 500). `cues2marques-espace.py`
a justement été choisi parce qu'il GARDE les répétitions de chiffres que le convertisseur
commun jette ; **au-delà d'une dizaine d'occurrences du même nombre dans un clip, il en
perd quand même.** ⚠️ Fait neuf, non documenté ailleurs.

**LA DÉCISION, et elle est de ne RIEN changer aujourd'hui :**
| | RETARD | étendue | état |
|---|---|---|---|
| **limites** | **4** | **0,34 à 0,99 s** | ici |
| logarithme | **5** | 0,41 à **1,39 s** | ⚠️ **EN LIGNE, vu par des élèves** |
| dérivation | 0 | — | après correction |

### ⛔⛔ ET MA CAUSE N'EN COUVRAIT QUE TROIS — LE QUATRIÈME EST AILLEURS

Les 9 trous sont **tous dans E6**, qui porte **3** des 4 `RETARD`. **Le quatrième est
dans `e5-lim_asymptote`, et il n'avait pas de cause** : ma phrase le laissait couvert
par une explication qui ne le portait pas. ⭐ Relevé par le chef, et c'est
« mesure juste, phrase fausse » — la faute que je venais d'écrire sur mes 5 692 lignes.

**Mesuré, et l'arithmétique tombe sur le chiffre du journal :** dans `02-idee`,
l'ancre vise les **premiers mots du clip** (position 0, prononcés à **0,101 s**). Mais
entre `dire("02-idee")` et elle, l'écran joue `Write(titre)` (0,5 s) et
`FadeIn(g_fleche_infini)` (0,4 s), plus la mascotte : **~0,93 s d'animation
d'ouverture**. Le bloc demande donc un instant **0,83 s dans le passé** — et le journal
dit **0,83 s**.

⭐⭐ **C'est donc une TROISIÈME cause, et elle est d'écriture, pas de conversion :**
**une ancre posée sur les premiers mots d'un clip, derrière des animations
d'ouverture, ne peut pas être attendue.** Aucune marque ne manque ici.
⚠️ Elle est bénigne — le bloc paraît à l'ouverture de son propre écran — mais elle se
reproduit toute seule : un écran qui commence par un titre et une figure, puis ancre
sur la première phrase de sa voix, la refera. ⭐ Le remède d'écriture est d'ancrer sur
un mot **plus loin** dans la phrase, pas de raccourcir l'ouverture.

⭐ **Moins nombreux et plus petits que ceux d'une série que Frédéric a livrée.** La
conséquence est qu'un bloc paraît jusqu'à 1 s avant son mot, sur 4 écrans sur 126.
⛔ Et le remède n'est PAS dans le convertisseur : `cues2marques-espace.py` sert des
séries en production, on ne le touche pas. Il serait dans l'écriture — déplacer
l'ancre sur un mot voisin qui porte une marque, ce qui ne coupe aucun texte.
⏳ **Noté, pas fait** : les 126 écrans à regarder valent plus qu'une seconde
d'avance invisible, et un churn d'ancres périmerait les planches. **À reprendre si
les planches rouvrent E6 pour une autre raison.**

### ⛔⛔⛔ 9.7 LA CINQUIÈME CAUSE — UN TEXTE N'EST PAS REPLIÉ, IL EST RAPETISSÉ (01/12, ~23:00)

> ⭐⭐ **Trouvée à l'ŒIL sur 5 écrans regardés, par aucun compteur.** C'est la
> démonstration que l'étape « regarder les écrans » n'est pas une formalité : les
> 16 familles du dry run rendaient **0 défaut franc sur 126 écrans** pendant que deux
> lignes étaient illisibles.

**LA MÉCANIQUE.** `t(larg=)`, `col()`, `sous()`, `gauche()`, `carte_choix()` et, dans
le socle short, `t`, `pose`, `entete` appellent tous `scale_to_fit_width`. **Un texte
trop long n'est jamais replié ni signalé : il est mis à l'échelle.** Deux lignes
écrites avec le MÊME `fs` et le MÊME `larg` sortent donc à des tailles DIFFÉRENTES, et
**c'est la plus LONGUE qui devient la plus petite**.
⛔ **Le coût est pédagogique, pas esthétique** : la ligne la plus petite est celle qui
porte **la raison pour laquelle la réponse de l'élève est fausse**. La phrase la plus
utile de l'écran est la moins lisible.

**LE GARDE, posé dans les DEUX socles** (commits `36d4c5d2e` et `f4d8e6cc2`) : famille
`RAPETISSE`, **à lire et non défaut franc**, qui imprime **le facteur** et pas un
verdict. Seuil 0,85. ✅ Vérifié : **0 site `scale_to_fit` encore muet** dans les deux
socles · **17 familles déclarées = 17 émises**, 18 fichiers de source lus.

| | RAPETISSE | pire facteur | avant le garde |
|---|---|---|---|
| **6 paysages** | **66** (3 · 5 · 6 · 18 · 17 · 17) | **0,35** | — |
| **6 shorts** | **25** (4 · 3 · 5 · 5 · 5 · 3) | **0,66** | ⛔ **0** |

⭐⭐ **ET LA LECTURE JUSTE N'EST PAS LE COMPTE, C'EST L'ÉTENDUE.**
· **Shorts : 0,66 à 0,85, serré** — les trois cartes d'une question rapetissent
  **ensemble**, donc aucun contraste : **25 lignes à lire, 0 défaut**.
· **Paysages : 0,35 à 0,85** — c'est l'**étendue** qui fait le défaut. Un bloc seul
  rapetissé ne gêne personne ; deux blocs voisins rapetissés *différemment*, si.

**LES 4 CLIPS À CONTRASTE ≥ 1,35×, mesurés sur les FACTEURS RÉELS du dry run** (91
lignes `RAPETISSE` lues dans 12 journaux, 49 clips concernés) :

| | contraste | la plus petite | la plus grande |
|---|---|---|---|
| **e6 `07b`** | **2,17×** | 0,35 « B : 499 n'est pas une limite… » | 0,76 « C : 500t/(t + 4)… » |
| **e6 `04b`** | **1,95×** | 0,41 « A : deux valeurs ne disent rien… » | 0,80 « les limites aux bornes » |
| **e4 `04b`** | **1,51×** | 0,41 « A : un carré rend PLUS petit… » | 0,62 « B : c'est 1/(x − 2)… » |
| **e4 `07b`** | **1,37×** | 0,59 « A : le signe du numérateur… » | 0,81 « C : 3/0 n'est pas… » |

⛔ **ET MON PREMIER INSTRUMENT N'EN VOYAIT QUE DEUX.** Il estimait la largeur par le
nombre de caractères (`0,0195 × fs × nchar`) et rendait **53 appels « réduits » sur
53** — une calibration absurde que seule la confrontation à l'image a démasquée. ⭐ Sur
les **facteurs réels**, il en trouve **4**. *Un instrument qui estime là où il peut
mesurer est une seconde implémentation, et deux implémentations divergent en silence.*

### ⚠️ ET UN FAUX TÉMOIN RETIRÉ DANS LE MÊME GESTE
Gardé, `entete()` criait « facteur 0,37 » sur **les six shorts** — pour le **badge de
ceinture**, dont l'ajustement à 70 % du cadre est **voulu**. ⛔ Un témoin qui crie sur
du voulu s'apprend à être ignoré, et il aurait entraîné à sauter les 25 lignes qui
portent du vrai texte. **Retiré, avec sa raison écrite dans le socle.**

### ⭐⭐⭐ ET LE MOTIF QUI DÉPASSE CETTE SÉRIE : TROIS DOCSTRINGS EN FLAGRANT DÉLIT
| le socle | ce que la docstring dit | ce que le code fait |
|---|---|---|
| `sous()` | « elle ne refait PAS le garde-fou de `col()`, parce qu'il **RÉTRÉCIT en silence** et que c'est précisément ce qu'on veut voir » | il rétrécit en silence, deux lignes plus bas |
| `col()` | « le garde-fou Ti-Margo » | rétrécit deux fois, sans un mot |
| `pose()` (short) | « la réduction est **SILENCIEUSE** à l'image — c'est elle qui a fait tomber une question à **19 px** dans la série espace. **Quand on l'évite, on le mesure.** » | elle ne le mesurait pas |

⭐⭐ **Ce n'est plus une anecdote, c'est un motif : une note écrite DANS le code, à
l'endroit du danger, se lit comme un garde et n'en est pas un.** Pire, elle **dispense
le lecteur suivant de vérifier** qu'un garde existe — c'est exactement ce que le § 6.1
de la note voisine avait fait pour `RECOUVREMENT`, déclaré orphelin alors qu'il criait.
**Trois fois le même soir.**

### ⏳⏳ 9.8 LES ÉCRANS REGARDÉS — 12 SUR 45, ET CE QUE ÇA A DONNÉ (02/12, ~00:15)

⛔ **La portée d'abord :** ✅ **LES 45 ÉCRANS DE E4, E5, E6 SONT REGARDÉS, UN PAR UN,
À L'IMAGE PLEINE — 45 sur 45.** Et **0 sur les 57** de E1, E2, E3, S1, S2, qui
attendent une fille (`task_0f927d8c`).
⭐ Aucun écran n'a été « déclaré sain par gabarit » : les `00-garde`, `10-finale` et
`11-abonne` ont été ouverts comme les autres — déclarer un gabarit sain sans le
regarder est exactement la faute que cette note poursuit.

| | écran | ce qu'on voit | vu par un marqueur ? |
|---|---|---|---|
| ⛔ **1. FRANC** | **e6 `07b-reponse`** | « B : 499 n'est pas une limite… » sort **2,17× plus petite** que la ligne « C : » sous elle. **Illisible.** | ⛔ **non** |
| ⛔ **2. FRANC** | **e6 `04b-reponse`** | les deux lignes rouges sont **minuscules** à côté de la liste numérotée. Contraste **1,95×** | ⛔ **non** |
| ⛔ **3. FRANC** | **e4 `04b-reponse`** | « A : un carré rend PLUS petit… » nettement plus petite que la ligne « B : ». Contraste **1,51×** | ⛔ **non** |
| ⛔ **4. FRANC** | **e4 `05-appliquer`** | ⛔⛔ **la lecture « 1,8 » du marcheur est TRAVERSÉE par le mur ambre de x = 2**, et se cogne à la graduation « 2 » : **trois objets au même endroit**, le nombre se lit « 1 \| 8 ». ⭐ **C'est la CAUSE 4** | ⛔ **non** |
| ⛔⛔ **5. FRANC, et le pire** | **les 18 questions de la série** | **la bonne réponse est rendue en PLUS GROS que les deux leurres** — vu à l'image sur `e5 04-question`, `e5 07-question`, `e6 07-question`, et **mesuré 17 fois sur 18**. Voir § 9.8bis | ⛔ **non** |
| ⚠️ 6. mineur | e4 `07b-reponse` | contraste **1,37×**, mais les deux lignes **restent lisibles** | non |
| ⚠️ 7. mineur | e4 `01-situation` | l'étiquette d'axe « temps (min) » est **traversée par le point orange** du marcheur | non |
| ⚠️ 8. mineur | e4 `02-idee` | « 120 » et « 100 » se touchent presque sur l'axe des ordonnées | non |
| ⚠️ 9. mineur | **e5 `04b` · e5 `05-appliquer` · e4 `06-piege`** | ⚠️ **le NIVEAU CLÉ de l'écran n'est pas étiqueté sur l'axe** (y = 2 · y = 3 · y = 4), alors que `e5 02-idee` étiquette bien son 100 et E6 son 500. **Incohérence interne**, 3 occurrences | non |
| ⚠️ 10. mineur | `08-rediger` et `10-finale` des trois | variations de taille douces dans les listes (famille `RAPETISSE`, facteurs serrés) — **toutes les lignes restent lisibles** | ⭐ **oui**, comptées par `RAPETISSE` |

✅✅ **ET 0 FAUTE DE MATHÉMATIQUES SUR LES 45** — tous les calculs refaits à la main :
C(t) = 100 − 80e^(−0,4t) en 2, 5, 8, 11 min · N(t) = 500t/(t + 4) en 1, 4, 16, 36 ans ·
t(d) = 120/d · les limites des 18 questions · les factorisations de 0/0 ·
500 − N(t) = 2000/(t + 4) · les deux asymptotes de (3x + 1)/(x − 1) et de (2x − 1)/(x + 2).

⭐⭐⭐ **LE CHIFFRE QUI RÉPOND À LA QUESTION DU CHEF : 5 défauts francs sur 5 sont
INVISIBLES aux marqueurs.** Le dry run rend **0 défaut franc sur 126 écrans** et
**17 familles sur 17** — et il est juste : aucun des cinq n'est de son ressort.
**L'œil était nécessaire, et il l'était pour la TOTALITÉ des francs.**
⭐ Le seul mineur qu'un instrument ait vu (n° 10) est celui que **j'ai dû construire
en cours de route**, après avoir trouvé sa famille à l'œil.

⭐ **Et les 6 écrans propres ne sont pas rien** : E4 `07-question` (une question qui ne
montre PAS son graphe, pour ne pas donner la réponse), E5 `06-piege` (la courbe qui
COUPE son asymptote, la décision de série du § 4.1, démontrée à l'image), E6 `06-piege`
(« une inégalité ne se LIT pas : elle se DÉMONTRE », avec 500 − N(t) = 2000/(t + 4) > 0)
et les trois `09b` sont justes, lisibles et bien composés. **Les calculs des 12 écrans
ont été refaits : 0 faute de mathématiques.**

### ⛔⛔⛔ 9.8bis LA BONNE RÉPONSE EST RENDUE EN PLUS GROS QUE LES DEUX AUTRES — 17 FOIS SUR 18

> ⭐⭐⭐ **C'est le défaut le plus grave de la série, et il est plus grave que les
> quatre francs réunis.** Trouvé en regardant `e6 07-question` : la carte A
> (« 500 ») est **grande**, les cartes B et C sont **visiblement plus petites**.

**LA MÉCANIQUE, et elle naît de DEUX bonnes décisions qui se combinent mal :**
1. ⭐ le § 4.6 fait **délibérément** de la bonne réponse **la plus COURTE** — parce que
   les deux leurres portent leur *fausse justification*, et qu'un leurre qui porte sa
   raison est un meilleur leurre ;
2. ⭐ `carte_choix()` **rapetissit** silencieusement le texte qui dépasse la carte.
**Résultat : la carte courte reste en grand, les deux longues rétrécissent.** La bonne
réponse est **la seule grande carte de l'écran**.

**MESURÉ, 18 questions lues sur 18, dans 12 fichiers sur 12 :**
**la bonne réponse est la SEULE carte la plus courte dans 17 cas sur 18** — et
l'écart n'est pas subtil : **1 à 5 caractères contre 20 à 39**.
⛔⛔ **Un élève peut donc faire 17/18 sans connaître une seule limite : il choisit la
carte la plus grande.**

**ET CE N'EST PAS PROPRE À CETTE SÉRIE — MESURÉ SUR LES VOISINES, EN LECTURE SEULE :**

| série | bonne réponse seule la plus courte | état |
|---|---|---|
| **limites** (ici) | **17 / 18 — 94 %** | en écriture |
| **dérivation** | **21 / 24 — 88 %** | ⚠️⚠️ **16 vidéos RENDUES EN HD aujourd'hui** |
| **logarithme** | **3 / 18 — 17 %** | en ligne, et **sain** |

⭐⭐ **Le logarithme prouve que ce n'est PAS une fatalité du format** : c'est la règle
du § 4.6, adoptée par la dérivation et recopiée par moi. ⛔ **Signalé au chef : la
décision appartient à Frédéric, et elle concerne une série sur le point d'être
publiée.** Je ne touche à rien dans la dérivation.

**⛔⛔ ET AUCUN INSTRUMENT NE POUVAIT LE VOIR, pour trois raisons distinctes :**
· le dry run compte des familles de marqueurs — **la taille d'une carte n'en est pas une** ;
· `controler-maths-limites.py` vérifie la **LETTRE** (A = 6 · B = 6 · C = 6, parfait) —
  pas la taille ;
· ⛔⛔ **et le § 4.6 lui-même DÉCLARE CE FAIT COMME UNE QUALITÉ** : « dans cette série
  la bonne réponse est, presque partout, la PLUS COURTE — et ce n'est pas un hasard de
  rédaction ». Il raisonnait sur la longueur **lue**, jamais sur le fait que le
  **rendu** convertit la longueur en **TAILLE**.
⭐⭐⭐ **C'est le motif de la soirée sous sa pire forme : une note qui déclare un fait
SAIN dispense tout le monde de le regarder.** Après `RECOUVREMENT` « surveillé par
personne » (qui criait), après trois docstrings qui énonçaient la règle au-dessus du
code qui la viole, voici une note qui **recommande** ce qui s'avère être le défaut.

**LE REMÈDE, et il ne coupe aucun texte** (règle n° 3) : donner aux trois cartes d'une
même question **la même taille rendue** — soit en imposant un `fs` commun calculé sur
la plus longue, soit en laissant `carte_choix` mesurer les trois **ensemble** avant de
poser la première. ⏳ C'est une correction de **socle**, donc une décision ; elle
périmerait les planches, et le `md5sum` dira alors qu'elle n'est **pas** diagnostique.

### ✅✅✅ 9.8ter LE DÉFAUT N° 5 EST FERMÉ — PAR LE CONTENU, PAS PAR LE SOCLE (02/12)

⭐⭐ **Frédéric a tranché, et sa décision vaut mieux que le remède que le chef et moi
envisagions** : « **dans les QCM mets les réponses au choix, pas l'explication** ».
Nous parlions de modifier `carte_choix()` — une correction de **socle**, qui déplace
des pixels, périme les planches **et concerne aussi les 16 vidéos de dérivation**.
**Des cartes courtes ne rapetissent pas** : il n'y a plus rien à corriger dans le socle.

**FAIT** : 31 cartes allégées sur 31 · 16 clips de voix sur 16, **149 mots retirés** ·
18 questions sur 18 gardent **trois cartes**, **0 doublon**, et les 18 clips portent
toujours les « A : / B : / C : » que `q_montrer_choix` va chercher.
⛔ **Deux exceptions, et elles sont voulues** : `lim_point Q04 B` (« −∞ d'un côté,
+∞ de l'autre » — la virgule fait partie de **la réponse**) et `lim_defi Q04` (la
question porte sur **les étapes**, donc les trois cartes *sont* les réponses).

**MESURÉ SUR L'ÉTAT CORRIGÉ**, 12 journaux sur 12 :

| | avant | après |
|---|---|---|
| cartes rapetissées | beaucoup, écart large | **3 sur 54**, toutes sur `e6 04-question` |
| leurs facteurs | la bonne réponse seule en grand | **0,59 · 0,61 · 0,62 — écart 1,05×** |
| ⭐ **questions devinables à la taille** | **17 sur 18** | ✅ **0 sur 18** |
| clips à contraste > 1,35× | 4 | **2** |

⭐ Les 3 cartes qui rapetissent encore sont celles de la question « quelles étapes ? »,
gardées entières : **elles rapetissent ENSEMBLE**, à 5 % près. Rien ne dépasse.
⭐ Et les 2 contrastes restants ne sont **pas** des fuites : `e6 04-question` compare
une carte à un bloc de texte voisin (familles différentes), et `e4 07b` est le mineur
connu, **lisible**.

### ⛔⛔ ET L'ALLÉGEMENT A SORTI UN DÉFAUT FRANC, QUE L'AUDIT A ATTRAPÉ
En retirant « le haut est de degré **2** » de la voix de `e3 04-question`, j'ai
supprimé **le seul « 2 » que la voix prononçait** — alors que l'écran affiche encore
la courbe de rappel `(2x + 1)/x`. `AUDIT-ABSENT` a crié : **un nombre à l'écran que
la voix ne dit jamais**.
⭐⭐ **Et l'instrument avait raison au-delà de la coïncidence** : ce « 2 » ne couvrait
la courbe de rappel que **par hasard**. La vraie situation, vraie **avant comme
après**, c'est qu'un écran de question montrait la courbe d'une **autre** fonction
que celle de la question, et que **la voix ne la nommait pas**. Un objet muet à côté
d'un énoncé est une confusion, pas un décor.
⭐ **Remède : on ALLONGE** (règle n° 3) — la voix nomme désormais la courbe de rappel
et sa limite, **+25 mots**. Épisode re-synthétisé, et `AUDIT-ABSENT` revient à **0**.
⛔ Le réflexe inverse — poser `sans_audit` sur l'étiquette — aurait **fait taire le
garde** au lieu de corriger l'écran. C'est la tentation que toute cette note combat.

### ⚠️ L'ÉCART À MA PRÉDICTION, ET IL EST INSTRUCTIF
`manim/poste2/.prediction-ecrans-limites.txt` (commit `b2f3c8687`, écrite **avant** la
première image) annonçait **7 ou 8 francs sur 102**, « en majorité la cause 4 (un texte
par-dessus une figure) », **zéro de la cause 1**, et **E6 le plus exposé**.
· ✅ **E6 le plus exposé** : vrai, 2 des 3 francs.
· ✅ **Zéro de la cause 1** (objet hors registre) : vrai sur 12 écrans — **`_g_inscrire`
  fait ce que je crois**, et c'est le test de mon correctif de socle.
· ⛔ **« en majorité la cause 4 » : FAUX.** **0 sur 3.** Les trois francs sont tous de
  la **cinquième cause**, `RAPETISSE` — celle que **ma prédiction ne connaissait pas
  encore**, puisque je l'ai trouvée en regardant.
· ⏳ Le taux (7-8 sur 102) n'est pas jugeable : 3 francs sur 12 écrans, c'est 25 %,
  mais sur l'échantillon **le plus risqué** de la série. ⛔ Ne pas l'extrapoler.
⭐⭐ **La leçon : une prédiction de défauts ne peut nommer que les causes DÉJÀ connues.**
Son utilité n'est pas d'avoir raison, c'est de rendre visible la cause qu'elle n'avait
pas pu prévoir — ici, celle qui a produit **100 %** des francs.

### ⏳ CE QUI RESTE, ET DANS QUEL ORDRE
1. ⏳ **Regarder les 33 écrans restants de E4/E5/E6**, puis les 57 de E1-E3/S1-S2.
2. ⏳ **Corriger les 3 francs.** ⭐ Le remède n'est PAS de couper le texte (règle n° 3) :
   c'est de **donner à ces lignes la largeur qu'elles demandent** (`larg=4.1` est la
   largeur de la colonne de cartes, pas celle de la colonne de gauche) **ou** de poser
   un `fs` uniforme et plus petit pour les trois lignes « A : / B : / C : » d'un même
   écran, pour qu'elles rapetissent **ensemble** — ce que font déjà les shorts, dont les
   facteurs sont serrés et sans défaut.
3. ⏳ **Les 4 shorts hors plafond attendent Frédéric** (⛔ ~~105,4 s~~ → **92,6 s** à
   retirer : chiffre faux, corrigé par la mesure du 03/12, voir § 13.3).
4. ⛔ **Aucun HD** tant que le chef ne l'a pas dit.

### ⚠️ ET UNE MESURE QUI RESTE À FAIRE, DONT LE RÉSULTAT CHANGE LA SUITE
J'ai relancé les planches de E4/E5/E6 en croyant mes deux corrections de socle
« périmantes ». ⭐ **Or le garde `RAPETISSE` ne fait qu'IMPRIMER : il ne déplace aucun
pixel.** Les PNG d'avant devraient donc être **identiques au bit près** à ceux d'après.
✅✅ **MESURÉ, ET C'EST OUI : 45 images sur 45, IDENTIQUES AU BIT PRÈS.** Les md5 des
45 écrans de E4/E5/E6 extraits **avant** mes deux corrections de socle et **après** le
re-rendu complet sont les mêmes, un par un. **Mon re-rendu d'une heure n'a rien
changé.**

⭐⭐ **LE FAIT, ET IL VAUT POUR TOUTE LA MAISON : un garde qui n'imprime qu'une ligne
ne périme PAS une planche.** `scale_to_fit_width` est appelé exactement comme avant ;
`_rapetisse` ne déplace aucun mobject. Donc une correction de socle **purement
diagnostique** n'oblige à rien.
⚠️ **Mais le garde de fraîcheur a raison de refuser quand même** : il compare des
horodatages, il ne peut pas savoir qu'un changement est print-only. ⭐ **La bonne
pratique est donc la troisième voie** : devant une correction de socle qu'on croit
diagnostique, on ne choisit pas entre « je re-rends une heure » et « je suppose que
c'est pareil » — **on MESURE au `md5sum`**, ce qui coûte quelques secondes. Si les
empreintes tombent, les planches et les écrans restent valides et on ne rend rien.
⛔ Et dans l'autre sens : si une seule empreinte diffère, le changement n'était pas
diagnostique, et c'est l'auteur qui se trompait — pas la planche.

### 9.2 L'état, au fil de l'eau
⛔ **INSTANTANÉ DU 01/12 — PÉRIMÉ.** Il reste vrai à sa date : ⛔ on le date, on ne le réécrit pas. ⭐ L'état vivant est `manim/poste2/CHEF-06-12-ETAT-MESURE.md`.

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| socles recopiés | ✅ **2** | 2 |
| outils recopiés | ✅ **14** | 13 demandés |
| socle **gelé** | ✅ oui, après 2 corrections **vues à l'image** | — |
| épisodes écrits | ✅ **12** | 12 |
| questions conformes au manifeste | ✅ **18** | 18 |
| WAV | ✅ **126 clips**, 4 727,1 s | 126 |
| fichiers de marques | ✅ **12**, 11 347 marques, 0 faute | 12 |
| planches `-ql` | ✅ **12**, puis E4/E5/E6 refaites | 12 |
| écrans regardés à l'image | ✅ **45** sur 45 pour E4·E5·E6 (**5 francs, 5 mineurs, 0 faute de maths**) | ⏳ 45 sur les 102 autorisés |
| HD | ⏳ 0 | 12 |

---

## 10. LE MANDAT, ET LES INTERDITS À DONNER EN ENTIER À CHAQUE FILLE

Cette série va **de bout en bout** : écriture → les 12 WAV et leurs marques → contrôle
des marques étalonné → 12 planches `-ql` → **les 126 écrans regardés un par un à
l'image** → 12 HD un par un. Puis on prévient le chef : **la mise en ligne est sa
chaîne, et elle part sur la parole de Frédéric.**

⭐⭐ **Chaque étape est une SESSION FILLE**, avec un territoire de fichiers nommé et une
définition de « fini » qui lui est propre. **Celle qui tient cette note est le point de
passage** : les faits des filles montent à elle, ses décisions descendent, et c'est elle
qui rapporte au chef.

### 10.1 LES INTERDITS — ⛔ À DONNER EN ENTIER À CHAQUE FILLE, ELLE NE LES DEVINE PAS

1. ⛔ **Rien en ligne, rien de poussé.** Aucun `git push`, rien sur R2, aucune clé dans
   `lib/videos/videos-r2.json`, aucune ligne de coach, rien sur YouTube.
2. ⛔ **Le territoire, et rien d'autre** : `manim/scripts/terminale/lim_*`,
   `manim/voix/terminale-lim-*.json`, `manim/poste2/*limites*` et cette note. ⛔ Pas un
   fichier `der_*`, `ln_*`, `trigo_*`, `analyse_*`, `espace_*` (séries **en
   production**), rien dans `lib/`, `app/`, `scripts/`.
3. ⛔ **Les deux socles `lim_ecrans.py` et `lim_ecrans_short.py` sont GELÉS** dès qu'un
   épisode est mesuré sur eux : une correction de socle périme toutes les planches
   faites. Une fille qui croit en avoir besoin **s'arrête et pose UNE question**.
4. ⛔ **Commits par chemin explicite, jamais `git add -A`** : plusieurs sessions
   travaillent dans ce dépôt en même temps. Si git râle sur `index.lock`, attendre et
   refaire.
5. ⛔ **Les neuf règles du § 3** (trois propositions, ≤ 2,6 mots/s, on allonge le temps
   sans jamais couper le texte, `≤`/`≥` seulement, les titres sont des questions
   concrètes, la respiration, les fractions en mots, les chapitres nomment le geste,
   `02-idee` ≠ `04` ≠ `07` ≠ le short).
6. ⛔⛔ **On ne pose JAMAIS de question à Frédéric.** Il parle au chef, le chef parle à
   cette session, cette session parle à ses filles. Tout remonte **à cette session**,
   **une question à la fois**, et seulement quand la décision lui appartient vraiment.
   ⚠️ Une fille qui finit son tour « en attente de l'utilisateur » demande quelque chose
   **à sa mère**, pas à Frédéric.
7. ⛔⛔ **DEUX MANIM EN MÊME TEMPS CORROMPENT LE CACHE** — une seule fille rend à la
   fois. Le palliatif `MEDIA_SUFFIXE=-a` / `-b` ne vaut **que pour l'écriture**, jamais
   pour les planches ni pour les HD.
8. ⛔⛔ **LE VERROU DE RENDU HD N'EST JAMAIS FORCÉ, JAMAIS CONTOURNÉ** —
   `%TEMP%/eleveai-rendu-hd.lock`, mutex `mkdir`/`rmdir`. On ne le supprime pas « parce
   qu'il traîne », on n'en fabrique pas un second. ⚠️ Il est **partagé avec les autres
   séries de terminale**, et c'est voulu : vérifié le 01/12, un verrou qui paraissait
   orphelin était son propre rendu.
9. ⛔ **Aucun rendu HD sans sa planche regardée à l'image.**
10. ⭐ **Un rapport de fille n'est pas une preuve** : on ne réécrit pas son chiffre dans
    cette note sans l'avoir **remesuré soi-même**.

### 10.2 ⛔⛔ LA RÈGLE DE RELÈVE EST UN ORDRE, PAS UN CONSEIL

**Dès que le contexte dépasse 65 %, on arrête de produire.** On écrit cette note jusqu'à
ce qu'une inconnue puisse reprendre sans elle, on la commite, et **on prévient le chef**
pour qu'il démarre la remplaçante — l'app refuse de la démarrer soi-même sur un tour
déclenché par un message.

⛔ Pas « bientôt », pas « après ce dernier épisode » : **à 65 %**. La raison est écrite
pour qu'on ne la rediscute pas : une session qui continue au-delà écrit des notes de plus
en plus pauvres, et **c'est la note qui porte le travail, pas la session**.

---

## 11. LE PROCHAIN GESTE, DANS L'ORDRE EXACT

1. **Le socle et les outils** (fille `lim-socle`) : recopier les deux socles et les
   treize outils, jeter la boîte de la dérivée, écrire les cinq objets neufs du § 5.1
   **avec leur inscription au registre**, et faire **crier** l'étalon du dry run.
2. **L'écriture** : deux filles, E1→E3 / S1→S3 (`MEDIA_SUFFIXE=-a`) et E4→E6 / S4→S6
   (`MEDIA_SUFFIXE=-b`). « Fini » = **15/15** et **6/6** écrans, 0 défaut franc, 0 bloc
   au-dessus de 2,6 mots/s **avec le compte de blocs et d'écrans**.
3. **Les 12 WAV et leurs marques** — ⛔⛔ `-Debit -6` **AUX DEUX ÉTAPES**, et le
   vérificateur de marques à 0 faute avec le rapport « dernière marque / durée du WAV »
   jamais > 1.
4. **Les 12 planches `-ql`**, puis ⭐⭐ **les 126 écrans extraits et regardés un par un**
   — les écrans de question **au ZOOM**, pas à la vignette.
5. **Les 12 HD, UN PAR UN**, cinq contrôles entre chaque, et ⛔⛔ la fraîcheur porte sur
   le `-ql` **autant que** sur le HD : un HD comparé à une planche périmée est comparé à
   un souvenir.
6. **Prévenir le chef.** ⛔ R2, le registre et les lignes de coach sont **hors de cette
   série** tant que Frédéric ne l'a pas dit.

---

# ⭐⭐⭐ 12. LA PASSATION (02/12/2026) — ⛔ LIS CE § AVANT TOUT LE RESTE

> La session qui portait cette série s'arrête ici, à la règle des 65 %. Tout est
> commité sur `poste2`, **rien n'est poussé, aucun HD n'a été rendu**, le verrou
> `%TEMP%/eleveai-rendu-hd.lock` est libre et intact.

## 12.1 L'ÉTAT, MESURÉ SUR DOUZE JOURNAUX FRAIS ET COMPLETS
⛔ **INSTANTANÉ DU 02/12 — PÉRIMÉ.** Il reste vrai à sa date : ⛔ on le date, on ne le réécrit pas. ⭐ L'état vivant est `manim/poste2/CHEF-06-12-ETAT-MESURE.md`.

`python manim/poste2/fraicheur-journaux-limites.py` → **12 sur 12 · 0 périmé ·
0 incomplet**, donc les chiffres ci-dessous valent. ⛔ **N'en cite aucun si cet
instrument ne rend pas 0 partout** : un journal mort n'est pas une mesure, et dans un
total **un plantage ressemble exactement à une correction**.

| | |
|---|---|
| écrits · sonorisés | **12 vidéos** · 126 clips · 11 201+ marques, 0 faute |
| **défauts francs restants** | **6**, tous `COULOIR-VIDE` |
| · lesquels | `e1 02-idee` · `e3 04-question` et `05-appliquer` · `e6 07b` · **`s5` et `s6` `01-image`** |
| écrans relus à l'image | **102 sur 102 livrables** — ⛔ les 24 autres sont aux 4 shorts GELÉS, hors périmètre |
| fautes de mathématiques | **2 trouvées, 2 corrigées** (e5), **0 restante** |

## 12.2 ⛔ LE PÉRIMÈTRE EST DE 8 HD, PAS 12

⛔⛔ **PÉRIMÉ LE 06/12 — LE PLAFOND PORTE SUR LA VIDÉO, Frédéric l'a dit.** Les six chiffres
ci-dessous sont des **sommes de voix**, justes et justement étiquetées : c'est l'OPÉRATION qui
était fausse, on les comparait à un plafond de vidéo. **Les SIX shorts dépassent, pas quatre**,
et le périmètre HD est de **6 paysages**. ⭐ État vivant : **§ 15**.

**6 paysages + les 2 shorts sous le plafond** (`s1` 105,8 s · `s2` 106,5 s).
⛔ **`s3`, `s4`, `s5`, `s6` sont GELÉS** : leurs voix font 118,8 · 139,6 · 164,7 ·
141,4 s, au-dessus du plafond de **1 min 58 (118 s)** que Frédéric veut. ⛔ ~~105,4 s à
retirer en tout~~ — **FAUX, c'est 92,6 s** (0,8 + 21,6 + 23,4 + 46,7 = 92,5), remesuré et
confirmé par le chef le 03/12 : voir § 13.3. ⭐⭐ Et surtout `s3` ne rate le plafond que de
**0,8 s** : il devient la NEUVIÈME vidéo, en dernier (§ 13.5.4). Sa réponse n'est pas venue. ⛔ Aucun HD de short gelé : s'il dit
« coupe », ils repartent à l'écriture et leur planche est à refaire.

## 12.3 ⛔⛔ LES SHORTS GELÉS : ON POSE UN PANNEAU, ON NE RÉPARE PAS

Une alarme trouvée dans `s3`–`s6` **ne se corrige pas**. Trois raisons, la 3ᵉ est la
vraie :
1. une correction qu'on ne peut pas **re-rendre** est une correction qu'on ne peut pas
   **vérifier** — et le 02/12, **4 francs et 1 mineur** sont nés de correctifs non
   remesurés ;
2. leur texte changera de toute façon ;
3. ⛔⛔ **elle mentirait dans les comptes** : l'alarme quitterait le total et l'épisode
   compterait comme assaini **alors qu'aucun œil ne l'aurait vu**. Une baisse qui ne
   vient pas d'un progrès.

⭐ À la place : un **panneau dans la SOURCE, à l'endroit exact**, avec l'alarme, son
facteur et le remède pour le jour du dégel. Modèle posé : `lim_point_short.py`,
`02b-reponse`. ⛔ Pas dans un journal — **un relevé annexe ne sera jamais relu ; un
commentaire au-dessus de la ligne, si.**

## 12.4 ⭐⭐ LE REMÈDE D'UN `COULOIR-VIDE`, ET IL N'Y EN A QUE DEUX

⛔ **JAMAIS élargir la bande.** Le demi-couloir **EST** l'epsilon qu'on illustre ;
l'élargir pour y faire entrer la courbe, c'est **changer l'énoncé pour qu'il colle à
la figure**.

1. ✅ **Déplacer `depuis`** là où la courbe entre vraiment — c'est littéralement la
   définition, « à partir d'un certain moment ». Prendre un nombre **rond et vrai**
   (entrée à 8,21 → écrire **9**), et **aligner l'écran ET la voix**.
2. ✅ **Retirer la figure** quand l'entrée est **hors de la fenêtre** et qu'**aucune
   parole ne l'appelle**. Vérifié sur `e5 05-appliquer` : la voix ne mentionnait
   aucune bande, elle était décorative **et** fausse. ⭐ **Une figure qui n'illustre
   aucune parole et qui ment doit disparaître, pas être rafistolée.**

## 12.5 LES LOTS QUI RESTENT — ⭐ L'UNITÉ EST L'ÉPISODE, PAS LE GESTE

⛔ **Tous les défauts d'un épisode, puis son rendu, puis sa relecture entière.** Six
cycles au lieu de vingt, et la même sûreté : la relecture de l'épisode attrape aussi
ce que le lot aurait cassé.

| lot | quoi | ⚠️ |
|---|---|---|
| ✅ **A** | `e5` — **fait** : les 2 fautes de maths, `COULOIR-VIDE` 2 → 0 | le seul lot qui a demandé un WAV |
| **B** | `e6` + `s1` + `s2` — 10 francs sur 9 écrans + le `COULOIR-VIDE` de `07b` | relevé : `.relecture-e6-s1-s2.txt` |
| **C** | `e3` + `e2` — 3 francs + les 2 `COULOIR-VIDE` de `e3` | `.relecture-e2-e3.txt` |
| **D** | `e4` — sa part des 6 francs | `.relecture-e4-e5.txt` |
| **E** | `e1` — 3 mineurs + son `COULOIR-VIDE` **marginal (4 %)** | `.relecture-102-limites.txt` |
| ⛔ | `s5`, `s6` | **panneau, aucune correction** |

**Et un franc d'`e5` reste, que le garde ne voit pas** : sur l'écran « Le couloir se
referme », la bande fait **~11 px** (4,6 % du repère, contre 24 px pour le même objet
sur `04b`). ⛔ Ce n'est pas l'epsilon, c'est la **fenêtre en y** (0 → 110) qui l'écrase.
⭐ **Arbitrage du chef : zoomer l'axe des ordonnées, 80 → 110.** La bande passe à ~1/7
du repère **sans toucher à ±3**. Le départ à 20 sort du cadre et **c'est accepté** :
le sujet de cet écran est ce qui se passe **loin à droite**, et la colonne donne déjà
« 2 min → 64 % ». ⚠️ **Regarder à l'image avant de conclure** : si l'entrée par le coin
bas-gauche est laide, le repli est d'**annoter** la bande (accolade ou flèche « ±3 »),
⛔ surtout pas d'ajouter des lignes à 97 et 103 — trois traits à onze pixels feraient
une bouillie.

## 12.6 ⭐⭐⭐ CE QUE CETTE JOURNÉE A APPRIS, ET QUI VAUT PLUS QUE LA SÉRIE

> **Un garde ne fait pas que refuser : il trouve les sœurs du défaut qu'on lui a
> montré.** Une lectrice a vu **deux** couloirs vides à l'œil ; le garde bâti sur sa
> trouvaille en a sorti **huit, sur six épisodes**.

- ⛔⛔ **Une note qui décrit une faute ne l'empêche pas.** Trois de nos notes
  décrivaient le `ParseError` des deux Manim simultanés, avec le symptôme exact — **et
  il a été refait**. Pareil pour le commentaire dans une continuation, les sauts de
  ligne devenus littéraux dans un patch, le `&` qui tue un rendu détaché, l'étalon
  couplé à un compte absolu. **Les notes ne les ont pas empêchés ; les portes, si.**
- ⛔⛔ **Dans un total, un plantage ressemble à une correction.** 53 → 44 alarmes
  voulait dire « 14 non mesurées », pas « 9 corrigées ». D'où la porte de complétude
  de `fraicheur-journaux-limites.py`, et ses **trois** codes de sortie.
- ⛔⛔ **Une alarme sur un objet jamais affiché est pire qu'une alarme manquée** : elle
  fait travailler sur du vide et **apprend à ne plus croire la ligne**.
- ⛔ **Une correction non remesurée en crée une autre.** 4 francs nés du correctif des
  accroches, un mineur de celui d'`e1 04b`, et **le même écran corrigé quatre fois** —
  la cause ne bougeant jamais : des **ordonnées écrites en dur** à côté de blocs dont
  la hauteur change.
- ⭐ **Un relevé qui sert à décider doit porter sa vérification, pas son impression.**
  Deux fois ce jour-là, une observation non vérifiée au zoom a failli coûter des
  rendus — dont un **geste à vide** sur un couloir qui n'occultait rien.
- ⭐ **La plus large n'est pas celle qui a le plus de caractères** quand les corps
  diffèrent : 20 caractères en `fs=38` battent 26 en `fs=32`.
- ⭐ **`git commit` ne touche pas les mtimes**, et `grep -l` répond « qui en parle »,
  pas « qui l'appelle ».

---

# ⭐⭐⭐ 13. L'ARRÊT DU 03/12/2026 — ORDRE DE FRÉDÉRIC, ET TROIS CHOSES À NE PAS REPERDRE

> **Frédéric, 03/12 au matin, en direct dans la session** : « on va s'arreter jusqu'a
> samedi matin met en previeiw toutes les videos en basse definition que je les teste une
> par une ». ⛔ **Rien n'est repris avant samedi matin.** Aucune correction n'a été
> appliquée ce jour-là : la série est exactement dans l'état du § 12.

## 13.1 L'ÉTAT, REMESURÉ LE 03/12 — ⭐ IDENTIQUE À LA PASSATION, DONC RIEN N'A POURRI
⛔ **INSTANTANÉ DU 03/12 — PÉRIMÉ.** Il reste vrai à sa date : ⛔ on le date, on ne le réécrit pas. ⭐ L'état vivant est `manim/poste2/CHEF-06-12-ETAT-MESURE.md`.

`fraicheur-journaux-limites.py` → **12/12 · 0 périmé · 0 incomplet**.
`MARQUES_EXIGEES=1 dry-limites.sh` → **126 écrans lus sur 126**.

| | |
|---|---|
| francs instrumentés | **6** `COULOIR-VIDE`, les mêmes qu'au § 12.1 |
| alarmes à lire | **44** `RAPETISSE` + **30** `AUDIT-AVANCE` |
| les familles muettes | 0 BORD · 0 RECOUVREMENT · 0 HORS-CADRE · 0 AMBIGU · 0 BAS · 0 EFFACEMENT-VIDE |
| planches | 11/12 à jour · `s4` périmée — **attendu** : son panneau est un COMMENTAIRE, aucune image n'a bougé |
| HD | **0 sur 8**, verrou libre et intact |

⛔ **Et « 6 » est le compte de l'INSTRUMENT, pas celui du chantier** : les quatre relevés
portent **~19 francs** sur les 8 vidéos du périmètre, dont **aucun** n'est visible d'une
famille. Citer 6 sans cette phrase, c'est annoncer une série presque finie.

## 13.2 ⭐⭐ DEUX DÉCISIONS DE FRÉDÉRIC, PRISES EN DIRECT CE MATIN

1. ⭐⭐ **LE ROUGE DES BLOCS D'ERREUR PASSE AU CORAIL `#FF6B6B`.** Sa phrase, en voyant
   `e6 07b-reponse` au zoom : « par contre ce rouge sur le noir pas », puis, devant les
   trois rouges côte à côte : **« Le corail »**.
   · **La mesure qui lui donne raison** : `ROUGE_ERREUR = #FF0000` fait **5,25:1** sur
     noir — il passe le seuil et s'éteint quand même sur un empattement fin. Le corail
     monte à **7,57:1**, le saumon à 11,06:1.
   · ⛔⛔ **ET LA DÉCISION N'EST PAS APPLIQUÉE, PARCE QU'ELLE N'EST PAS DANS MON
     TERRITOIRE.** `ROUGE_ERREUR` vit dans `manim/charte.py`, importé par `from charte
     import *` dans **toutes** les séries — dérivation, logarithme, espace, trigo, toutes
     en production, plusieurs déjà rendues en HD. Le changer globalement fabriquerait un
     écart de couleur entre ce qui est déjà publié et ce qui suivra.
   · ⭐ **La forme juste, et elle tient en trois gestes** : `ROUGE_LIM = "#FF6B6B"` dans
     `lim_ecrans.py` (socle des limites, territoire), ajouté aux imports explicites
     `from lim_ecrans import …` des 14 `lim_*.py`, puis `ROUGE_ERREUR` → `ROUGE_LIM` dans
     les épisodes. ⛔ **Pas une redéfinition après `from charte import *`** : l'étoile
     écrase, et la couleur reviendrait au rouge sans un mot.
   · ✅ **TRANCHÉ PAR LE CHEF LE 03/12 : LE CORAIL RESTE CONFINÉ AUX LIMITES.** On fait le
     `ROUGE_LIM` ci-dessus, **et rien d'autre**. ⛔ `manim/charte.py` ne se touche pas.
   · ⭐⭐ **SA MESURE, ET ELLE TRANCHE SEULE** : `ROUGE_ERREUR` est lu par **4 198
     occurrences dans 949 fichiers**, de la 3ᵉ à la terminale, **la plupart déjà rendues et
     EN LIGNE**. Changer `charte.py` ne changerait aucune vidéo publiée — ce sont des
     fichiers, ils ne bougent pas — mais **tout rendu futur de tout le catalogue** sortirait
     dans une autre couleur que ses sœurs déjà servies. ⛔ **Ce n'est pas une correction,
     c'est un changement de charte**, et il touche le travail du poste 1.
   · ⭐ **La limite, dite en une phrase** : *on mesure partout, on n'écrit que dans son
     territoire.* C'est la même qui a AUTORISÉ la CAUSE D (§ 13.5.2) — `lim_ecrans_short.py`
     ne sert aucune vidéo en ligne, `charte.py` est le cas inverse.
   · ⏳ **La PORTÉE est une question pour Frédéric, et le chef la lui porte** avec les deux
     contrastes et les 949 fichiers. ⛔ **Pas pour nous, et pas une deuxième fois** : il a
     jugé une couleur sur un écran ; décider que tout le catalogue bascule est une décision
     de **marque**, et elle fabrique **deux rouges dans le catalogue** le temps que les
     anciennes séries soient re-rendues.
   · ⛔⛔ **ET LE `ROUGE_LIM` N'EST PAS FAIT NON PLUS** : le message suivant du chef dit
     *« Ne touche aucune source, aucun socle, aucun rendu »* d'ici samedi. Entre deux de ses
     messages, **le plus récent gagne**. C'est le premier geste de samedi.

2. ⭐ **TOUT S'ARRÊTE JUSQU'À SAMEDI MATIN, ET IL TESTE LES 12 LUI-MÊME.**

## 13.3 ⭐⭐ LA TROUVAILLE QUI AJOUTE UNE VIDÉO AU PÉRIMÈTRE : `s3` EST À 0,8 s

`chef-durees-limites.py`, mesuré le 03/12 : **92,6 s à retirer** pour tenir le plafond, et
non 105,4 s comme l'écrit le § 12.2 — ⛔ ce chiffre-là était faux, il ne se recopie pas.

| short | durée | écart au plafond de 118 s |
|---|---|---|
| `s1` · `s2` | 105,8 s · 106,5 s | **sous** |
| **`s3`** | **118,8 s** | **+0,8 s — une respiration** |
| `s4` | 139,6 s | +21,6 s |
| `s6` | 141,4 s | +23,4 s |
| `s5` | 164,7 s | +46,7 s |

⭐ **Le périmètre peut passer à 9 HD pour une coupe d'une seconde.** `s3` est gelé pour
0,7 % de sa durée. ⛔ Décision du chef, pas de la session.

## 13.4 ✅ LA PAGE DE TEST, ET LE PIÈGE QUI LUI A COÛTÉ DEUX ESSAIS

`manim/poste2/apercu-limites.html` — les 12 `-ql` **existaient déjà** (rendues le 02/12,
17:42 → 18:54, toutes avec leur piste `aac`) : rien n'a été re-rendu, seulement servi.
La page porte, par épisode, **ce qui est déjà connu cassé**, pour que son œil ne le
cherche pas ; ses notes et ses « vue » tiennent dans le `localStorage`.

⛔⛔ **ET ELLE NE S'OUVRE PAS EN `file://` NI DANS L'APERÇU DU VOLET.** Les deux la
rendent en `data:`, et une page `data:` ne résout **aucun chemin relatif** : les douze
`<video>` restent noires et **rien ne dit pourquoi** — ni erreur, ni console. ⭐ Il faut
un serveur :

```
python -X utf8 -m http.server 8777 --bind 127.0.0.1
http://127.0.0.1:8777/manim/poste2/apercu-limites.html
```

⭐ **Le contrôle qui le prouve en une ligne**, et qui vaut pour toute page d'aperçu à
venir : `curl -s -o /dev/null -w "%{http_code}"` sur les 12 MP4 — **12 fois 200** le
03/12. Un aperçu dont on n'a pas mesuré les sources est un aperçu qui dira « défaut » sur
une vidéo absente.

## 13.5 ⭐⭐ LES ARBITRAGES DU CHEF, REÇUS LE 03/12 — ⛔ DÉJÀ TRANCHÉS, NE PAS LES REDEMANDER

> ⚠️ **Ils sont arrivés APRÈS l'arrêt et sans le mentionner** : son message répondait à ma
> question sur l'ordre des 8 HD, écrite avant que Frédéric n'arrête tout. **Les deux se
> sont croisés.** Je ne les ai donc PAS exécutés — on ne choisit pas en silence entre deux
> consignes qui se contredisent — mais ils valent, et samedi reprend dessus.
>
> ✅ **Et le chef a confirmé, puis ANNULÉ son ordre de reprise** : *« Vas-y : lot B, puis
> les rendus d'e6, s1 et s2 » est annulé. Pas suspendu, annulé : quand on reprendra samedi,
> ce sera sur un ordre neuf, écrit après ce qu'il aura dit des douze — pas sur celui-là
> repêché.* ⛔⛔ **Ne pas repêcher cet ordre-là samedi.** Sa cause, dans ses mots : sa
> propre condition (c) interdisait ce que son message autorisait, et il ne l'avait pas
> appliquée à l'arrêt qu'il venait d'apprendre.
>
> ⭐⭐⭐ **ET LA PORTE QU'IL EN A TIRÉE, QUI VAUT POUR TOUTES LES SÉRIES** : *« un ordre que
> j'écris porte désormais l'heure de ce que j'avais lu en l'écrivant »*. Un brief se périme
> **entre sa rédaction et sa lecture**, et celui qui l'a écrit n'apprend jamais qu'il a été
> sauté — **sauf si celui qui le reçoit signale au lieu de choisir**.

1. ⭐⭐ **UN ÉPISODE PART AU HD DÈS QU'IL REMPLIT TROIS CONDITIONS**, sans attendre que les
   autres lots soient finis : (a) tous ses défauts corrigés ; (b) **ses écrans relus à
   l'image sur l'état corrigé** ; (c) **aucune décision en attente ne peut encore le
   toucher**. La machine tourne pendant qu'on écrit le lot suivant.
   · ⭐ **Ce qui rend ce choix sûr, c'est l'instrument de fraîcheur** : si un lot ultérieur
     touchait le socle paysage, il DIRAIT que les HD déjà rendus sont périmés, au lieu de
     nous laisser livrer du vieux. Sans cette porte, la réponse aurait été non.
   · ⚠️ **Et la condition (c) a mordu le jour même** : Frédéric regardant les douze une par
     une, **chaque** épisode est sous décision en attente jusqu'à samedi. Son œil a trouvé
     le rouge en trente secondes là où quatre lectrices étaient passées.

2. ✅ **LA CAUSE D SE CORRIGE — ET VOICI POURQUOI LE GEL DU SOCLE NE S'Y APPLIQUE PAS.**
   ⛔⛔ *Cette raison s'écrit, sinon la prochaine lira une règle violée sans son motif.*
   · **Mesure du chef** : 7 fichiers dépendent de `lim_ecrans_short.py` — les six shorts de
     `lim_*` et le socle lui-même. **Aucune autre série. Aucune vidéo en ligne.**
   · ⭐⭐ **Un socle gelé protège des vidéos SERVIES. Celui-ci n'en sert aucune.** Le gel ne
     protégeait que nos propres planches, et les seules qu'il périmerait sont celles de
     `s3`–`s6`, gelés et non rendus.
   · **Ce qu'on corrige** : le badge ceinture qui chevauche le titre, franc sur
     `s2 00-accroche` et doux sur `s1 00-accroche` — **l'écran d'accroche, celui qui décide
     si le spectateur reste**, sur deux vidéos du périmètre. Cause lue dans la source :
     `lim_ecrans_short.py:131`, `Y_TITRE, Y_BADGE = 3.50, 2.86` — un écart FIXE de 0,64 à
     côté d'un badge dont rien ne mesure la hauteur réelle.
   · ✅ `s1` et `s2` sont donc **libérés** de la condition (c).

3. ⚠️ **`e5` N'EST PAS LIBÉRÉ** : il attend l'arbitrage du zoom en y du § 12.5 (« Le couloir
   se referme », bande à 11 px). Le corriger, relire ses 15 écrans, puis rendre.

4. ⭐ **`s3` EST LA NEUVIÈME, ET IL PASSE EN DERNIER.** Le chef confirme la trouvaille et le
   calcul (0,8 + 21,6 + 23,4 + 46,7 = 92,5) : *« une neuvième vidéo pour une respiration
   d'une seconde, c'est le meilleur rapport de tout le chantier »*. ⛔ **Mais après les
   huit, jamais avant** : il ne retarde la livraison d'aucune minute.
   · ⛔⛔ **Et ses 6 écrans n'ont JAMAIS été relus** — la relecture des 102 ne couvrait que
     les huit du périmètre. Retirer la respiration, refaire sa planche, **relire les 6**,
     puis rendre.
   · ⭐ Le plafond n'est pas arbitraire : **118 s, c'est 1 min 58**, le chiffre de Frédéric.
   · ⛔ `s4`, `s5`, `s6` restent gelés : 21,6 à 46,7 s sont de vraies réécritures, pas des
     respirations. **Panneau, pas correction.**

5. ⭐⭐⭐ **« 6 INSTRUMENTÉS · ~19 À L'ŒIL », TOUJOURS LES DEUX, TOUJOURS AVEC LEUR SOURCE.**
   ⛔ Ne jamais les fusionner, ne jamais donner l'un sans l'autre : *un lecteur qui lit
   « 6 francs » croit la série presque finie.* C'est la forme imposée de tout rapport.

## ⭐⭐⭐ 13.5bis LA PHRASE DE FIN — UNE ALARME DU POSTE 1, ET 58 SŒURS (05/12)

> Le poste 1 a signalé **un** fichier `der_*` dont la fin ne portait pas la formule
> décidée le 26/11. Le même contrôle, passé sur les **2 238** JSON de voix du dépôt, en
> sort **58**. ⭐⭐ *Un garde ne fait pas que refuser : il trouve les sœurs du défaut
> qu'on lui a montré* — deux couloirs vus à l'œil contre huit, un fichier vu à l'œil
> contre cinquante-huit. **C'est la même phrase, deux fois en quatre jours.**

### Ce que la mesure dit, avec son dénominateur

**1 702 des 2 238 JSON portent un écran `abonne`** (les 536 autres n'en ont pas : ni
conformes ni fautifs — ⛔ un zéro sans son compte ne vaut rien). Trois formulations
coexistent, et **leurs dates les classent sans ambiguïté** :

| n | la fin | ce que la date en dit |
|---|---|---|
| 1 200 | « …point f r. Mets un pouce, abonne-toi et active la cloche ! » | plus rien après le **23/11** → l'ANCIEN standard, clos |
| **436** | « …point f r, **ou sur YouTube : éleveai neuf sept quatre !** » | du **26/11 au 01/12** → **LE STANDARD** |
| 66 | formulations diverses | 06/09 → 02/12 → les restes, **et nos 12 dedans** |

⛔⛔ **58 fichiers commités le 26/11 ou après ne le portent pas** : dérivation 16 ·
**limites 12** · logarithme 12 · trigo 8 · TVI 4 · CP entiers 3 · PS espace 2 ·
continuité 1.

### ⛔⛔ ET 46 SONT DÉJÀ SERVIES — LES 12 QUI NE LE SONT PAS SONT LES NÔTRES

Confrontés au registre que sert `origin/main` (**2 695 clés lues**) :

    DEJA SERVIES AUX ELEVES : 46   der 16 · ln 12 · trigo 8 · tvi 4 · cp 3 · espace 2 · continuite 1
    pas encore servies      : 12   -> EXACTEMENT NOS LIMITES, ET AUCUNE AUTRE

⭐⭐ **Les 12 limites sont les seules rattrapables sans un seul re-rendu, parce que rien
n'a été poussé ni mis sur R2.** L'interdit du brief — *rien en ligne, rien de poussé* —
vient de valoir quelque chose de mesurable. ⛔ Les 46 autres sont une décision de
Frédéric et une remise en production : **aucun fichier `der_*`, `ln_*`, `trigo_*`,
`espace_*` n'est touché ici.**

⭐ **Et la cause est unique, pas 58 étourderies** : `terminale-ln-limite-short.json`
porte notre fin **mot pour mot**. Les séries se recopient entre elles, donc **la faute se
recopie avec elles** — c'est la même mécanique que les quatre docstrings périmés.

### ⚠️ LA CONSÉQUENCE QUE NI LE CHEF NI MOI N'AVIONS VUE : `s3` N'EST PLUS À 0,8 s

La fin corrigée est **plus longue**, et `s3` ne ratait le plafond que de 0,8 s.
⭐ **Deux instruments indépendants, et c'est ce qui les rend croyables** : le chef a
mesuré les clips existants (**+4,9 s → 5,3 s à couper**), j'ai prédit par l'étalon de la
série, 0,387 s/mot (**+4,64 s → 5,4 s à couper**). **0,1 s d'écart.**

⛔ **Et mon soupçon de départ était FAUX** : je pensais que la phrase YouTube pèserait
lourd en plus du renvoi. Elle ne fait que **+2 mots** sur notre fin actuelle. **Tout le
coût est le renvoi.** Le chiffre du chef tenait sans ma correction, et je l'écris parce
qu'une vérification qui confirme vaut d'être notée autant qu'une qui infirme.

    s1  105,8 +5,42 = 111,2 s   sous le plafond
    s2  106,5 +5,03 = 111,5 s   sous le plafond
    s3  118,8 +4,64 = 123,4 s   ⛔ 5,4 s a couper, et non 0,8

⭐ **Arbitrage du chef, rouvert puis retranché** : on garde le renvoi **et** on coupe les
5,4 s. *Si on répare l'incohérence, `s3` ne doit pas en devenir le seul survivant.*
⛔ Les paysages `e1 e2 e3` prennent +6,2 s chacun : aucun plafond, aucun problème.
⚠️ La prédiction est écrite dans `manim/poste2/.prediction-fin-limites.txt` — **avant**
les WAV, pour qu'elle soit vérifiable et non rationalisée après coup.

### ⭐⭐ LA RÈGLE DU GROUPE « AVEC », ET IL N'Y A RIEN À INVENTER

Le chef a d'abord classé **4 avec / 8 sans** — faux : sa regex ignorait « les six
épisodes de la série », la formule de `defi`. ⭐⭐ **Ce qui l'a trahi, c'est la LONGUEUR
imprimée à côté du verdict** : une fin de 196 caractères rangée avec des fins de 95 ne
tient pas debout. *Un classificateur qui connaît moins de variantes qu'il n'en existe* —
la même faute que la garde qui lisait cinq familles sur neuf. Le partage exact est **6/6**,
et c'est celui des deux territoires d'écriture (`lim-e1-e3` · `lim-e4-e6`) :

    un short        -> « Tu y trouveras l'episode complet sur <son sujet> »
    le short defi   -> « ... les six episodes de la serie sur les limites de fonctions »
    un paysage      -> « ... les autres episodes de cette serie, et de quoi t'entrainer sur <sujet> »

⭐ Les six muettes n'ont jamais reçu la règle : **on l'applique, on n'invente rien.**

### ✅ LA PORTE EST POSÉE — `manim/poste2/chef-fin-standard-voix.py` (05/12)

Le chef a ouvert son territoire : l'instrument ne fait que **lire**, son nom ne porte
aucune série. ⭐ *On mesure partout, on n'écrit que dans son territoire* — lire partout
en fait partie.

⭐⭐ **ET SA VRAIE LEÇON N'EST PAS LA FIN DES VIDÉOS, C'EST POURQUOI DEUX MESURES JUSTES
ONT DIVERGÉ.** Le chef comptait 713 « ancien standard », moi 1 200. **Aucun des deux
n'avait tort** : il exigeait « active la cloche », j'acceptais « Mets un pouce ».
⛔⛔ **Nos deux compteurs ne disaient pas ce qu'ils savaient RECONNAÎTRE** — et il n'y
avait alors aucun moyen de savoir lequel croire. Le vocabulaire relevé sur les données
en compte **huit**, pas trois, **dont une en anglais** :

    436  STANDARD 26/11  « ...point f r, ou sur YouTube : eleveai neuf sept quatre ! »
    713  ancien standard « ...Mets un pouce, abonne-toi et active la cloche ! »
    387  fin breve       « ...point f r. Et abonne-toi ! »
    100  fin coach       « ...va sur le coach... abonne-toi a la chaine ! »
     53  fin AROBASE     « ...point fr. Et abonne-toi : arobase eleveai... »   <- NOS 12
     11  fin coach (point fr colle)  ·  1  fin nue  ·  1  fin ANGLAISE
    ----
   1702  = exactement les 1 702 ecrans `abonne` des 2 238 JSON. Rien ne tombe dehors.

⭐ Ce que l'instrument imprime, et qui est non négociable : **les formulations qu'il
sait lire**, une par une, avec leur compte — **et un seau NON CLASSÉ affiché même à
zéro**, parce qu'*un fichier qu'on ne sait pas ranger n'est pas un fichier conforme*.
Un JSON illisible se compte et se nomme : il ne disparaît pas du dénominateur.

**Trois codes de sortie**, et le troisième est le plus important :
`0` tout au standard · `1` des écarts **mesurés** · `2` **je n'ai pas pu mesurer**.
⛔ Confondre 1 et 2, c'est lire une panne comme un acquittement — c'est le 53 → 44 du
§ 12.6, en une seule ligne de verdict.

⭐⭐ **L'étalon vit DANS le fichier** (`--etalon`), et c'est voulu : un étalon rangé à
côté dérive de son instrument sans que personne ne le voie. Il **fabrique** ses trois
cas à partir de l'état du jour, sans s'appuyer sur un seul défaut réel — 3 joués,
0 échec le 05/12. Le cas qui compte : un vocabulaire périmé ferait tomber 713 fichiers
dans le seau, et un instrument naïf annoncerait « 713 écarts » **(code 1)** au lieu de
« je ne comprends plus mon échantillon » **(code 2)**.

⚠️ **ET L'ÉPREUVE A TROUVÉ UN TROU DANS L'INSTRUMENT LUI-MÊME** : une copie lancée
d'ailleurs résolvait sa racine sur un autre dossier, listait **0 JSON**, et serait allée
annoncer « aucun écart ». ⭐ *Un instrument dit COMBIEN il a regardé* : **0 regardé, ça
se REFUSE**, et c'est maintenant une garde explicite. ⛔⛔ C'est la démonstration que
l'étalon n'est pas une formalité — il a trouvé la faute du garde, pas celle des données.

### ⭐⭐ CE QUE L'INTERDIT DU BRIEF A VALU, EN CHIFFRES

> *« Rien en ligne, rien de poussé. Aucun `git push`, rien sur R2, aucune clé dans
> `lib/videos/videos-r2.json`. »*

**58 fins fautives. 46 déjà servies. 12 rattrapables — et ce sont les nôtres, toutes les
nôtres, et aucune autre.** Les 46 demandent voix + HD + R2 ; les 12 demandent
**12 clips et 0 pixel**. ⭐ **Une règle qu'on respecte sans en voir l'utilité finit par
en avoir une**, et celle-ci vient de se chiffrer.

### ⏳ CE QUI RESTE OUVERT, ET QUI FABRIQUERA LA 59ᵉ

✅ **RÉGLÉ LE JOUR MÊME** : la porte est posée (ci-dessus). ⭐ *Une note qui décrit une
faute ne l'empêche pas ; une porte, si* — les 58 l'avaient redémontré quatre jours après
qu'on l'ait écrit au § 12.6, et cette fois la note n'a pas suffi : il a fallu le script.
⛔ **Reste ouvert, et ce n'est pas à nous** : les 46 déjà servies.

### ⚠️ Et le quatrième docstring périmé

`lim_ecrans_short.py:540` — *« La page d'abonnement, identique aux **quatre** shorts »*.
Il y en a **six**. ⛔ À corriger **dans le même commit** que la fin, pas à part.

## 13.6 ⛔ CE QUE SAMEDI REPREND, ET DANS CET ORDRE

1. **Les retours de Frédéric sur les 12** — ils passent devant les relevés : son œil voit
   ce que quatre lectrices n'ont pas vu, et il a déjà sorti le rouge.
2. **Le corail** (§ 13.2), une fois la réponse du chef sur la PORTÉE (les autres séries
   suivent-elles ?). La couleur, elle, est tranchée.
3. **Les lots B → E du § 12.5**, par ÉPISODE : tous ses défauts, puis son rendu, puis sa
   relecture entière — avec la CAUSE D désormais à corriger (§ 13.5.2).
4. ⭐⭐ **LA FIN DES DOUZE** (§ 13.5bis) : le standard du 26/11 **plus** le renvoi de la
   règle du groupe « avec », sur les douze — **12 clips de voix, 0 pixel** — et le
   docstring de `fin_short()` dans le même commit. ⛔ Avant les HD : un épisode rendu
   avec l'ancienne fin serait à re-rendre.
5. **Les HD au fil de l'eau** dès qu'un épisode remplit les trois conditions (§ 13.5.1),
   `e5` seulement après son arbitrage, puis **`s3` en neuvième et en dernier** — avec
   **5,4 s à couper**, et non 0,8.

---

# ⭐⭐⭐ 14. LE LOT B — 06/12/2026, ET CE QU'IL A APPRIS

⛔ **L'arrêt du 03/12 est levé** : le chef a posé SA question dans SA session et
Frédéric lui a répondu « Oui, lance ». ⛔ Son oui ne couvre **aucun `git push`** : la
question ne parlait pas de pousser.

## 14.1 ⛔⛔ DEUX DÉFAUTS DU RELEVÉ DU 02/12 NE SE REPRODUISENT PAS

⭐⭐ **Et la cause est la même pour les deux : ils ont été lus sur une
planche-contact.** Un écart de **+0,158** en coordonnées Manim fait **38 px** dans un
cadre rendu de 1920 de haut — donc **~4 px** sur une vignette de planche. À cette
taille, un badge blanc 38 px sous un titre clair **se lit comme collé**.
⭐ **Une planche sert à TROUVER un défaut, jamais à le mesurer.**

**CAUSE D (le badge des ceintures chevauche le titre)** — mesure du 06/12 sur les
objets réels (`manim/poste2/mesure-entete-margo-short.py`), écart titre_bas −
badge_haut, badge de 3,150 × 0,544 :

| short | titre | lignes | écart |
|---|---|---|---|
| `s1` | « Où va 1/x² ? » | 1 | **+0,158** libre |
| `s2` | « ∞ − ∞ fait 0 ? » | 1 | **+0,186** libre |
| `s3` | « Qui commande, / très loin ? » | **2** | ⛔ **−0,205** |
| `s4` | « Un mur, et ça s'envole » | 1 | +0,202 libre |
| `s5` | « La droite qu'elle / ne quitte plus » | **2** | ⛔ **−0,193** |
| `s6` | « Lire une asymptote » | 1 | +0,176 libre |

⛔ Le relevé le posait sur `s1` et `s2`, **les deux shorts du lot B**. Il est sur `s3`
(la **neuvième** vidéo) et `s5` (**gelé**) : les deux titres de **deux lignes**, les
seuls que la correction `BORD` du 02/12 redescend — `haut = +3,865`, exactement le bord
utile, et leur bas tombe alors à +2,93, sous le haut du badge à +3,132.
⭐⭐ **La correction du 02/12 a donc fabriqué celle-là**, et personne ne l'a vu parce
qu'aucun garde ne regardait cet objet.

**CAUSE A, site 3 (`e6`, « ② les limites aux bornes »)** — ⛔⛔ **CELUI-LÀ EST RÉEL,
et c'est MA mesure qui était fausse pendant une heure.** Le texte fait **4,272** à
fs=28. J'ai lu la cote `larg=4.6` et conclu « facteur 1,000, aucun rapetisse ».
⚠️ **Le même texte existe DEUX fois dans `lim_defi.py`, avec DEUX cotes** : à
`larg=4.6` dans `correction()` (`09b`, il passe) et à **`larg=3.4`** dans
`reponse_1()` (`04b`, facteur **0,80**). Le relevé disait `04b` et il avait raison ;
j'ai mesuré `09b`.
⭐⭐ **Un défaut nommé par « écran + texte » n'est PAS localisé : il faut la LIGNE DE
CODE.** C'est l'instrument qui a tranché, en imprimant `RAPETISSE 04b-reponse
t(larg=) facteur 0.80`. ✅ Corrigé en coupant la ligne (« les limites » / « aux
bornes », ~2,1 chacune), cote non touchée.

## 14.2 CE QUI EST CORRIGÉ, PAR CHEMIN

| quoi | où | mesure |
|---|---|---|
| le **corail** | `lim_ecrans.py` (`ROUGE_LIM`) + 11 épisodes | **77** occurrences de code · 5,25:1 (AA) → **7,57:1 (AAA)** |
| `COULOIR-VIDE` d'`e6 07b` | `lim_defi.py` + `terminale-lim-defi.json` | `depuis` 50 → **70** ans, **écran ET voix** |
| **CAUSE B** (deux blocs rouges inégaux) | `lim_defi.py`, `07b` | ligne de 37 car. coupée en **17 + 19** |
| **CAUSE A** × 3 | `lim_defi.py` (`03-theoreme`, `08-rediger`, `09b`) | lignes coupées, **aucun mot retiré** |
| **CAUSE C** (Ti-Margo sur le texte) | `lim_reference_short.py`, `lim_operations_short.py` | mordait de **0,303** et **0,252** → écart **+0,148** |
| les **12 fins** | 12 `manim/voix/terminale-lim-*.json` | 58 écarts → **46**, et les 46 ne sont pas à nous |
| le **docstring** `fin_short` | `lim_ecrans_short.py` | « quatre shorts » → **SIX** |

⭐ **Le corail ne touche PAS `charte.py`** : `ROUGE_ERREUR` y est lu par 4 198
occurrences dans 949 fichiers, la plupart déjà en ligne. ⛔ Et surtout pas une
**redéfinition** de `ROUGE_ERREUR` : l'étoile de `charte` l'écraserait sans un mot.
✅ Vérifié **à l'exécution** : les 14 modules importés rendent `ROUGE_LIM = #FF6B6B`,
et `ROUGE_ERREUR` y vaut **toujours** `#FF0000`.

## 14.3 ⭐⭐ DEUX ZÉROS MUETS FERMÉS, ET LES DEUX ÉTAIENT ÉCRITS DEPUIS LE 01/12

1. **`BAS` ne mesurait AUCUN bloc de short.** Il vit dans `EcransLim.sous()`, et aucun
   bloc de short n'y passe — la table de `dry-limites.sh` le disait **mot pour mot**.
   ⛔ Il a fallu **deux Ti-Margo posés sur du texte, sur deux livrables**, pour que ce
   zéro coûte quelque chose. Il lit maintenant le **haut réel** de Ti-Margo (−2,918
   mesuré en 9:16), et non le −2,15 du socle paysage où le cadre fait 8 × 14,2.
2. **Rien ne mesurait le badge contre le titre.** `Y_BADGE = 2.86` est une cote FIXE.

⛔ **Les deux CRIENT, ils ne déplacent rien** : remonter un bloc d'office le pousse
dans celui du dessus, et déplacer le badge périmerait les planches des six shorts dont
quatre sont hors périmètre. ⭐ **Les seuils sont posés ENTRE les deux populations
mesurées** (0,10 entre 0,303/0,252 et −2,17 ; 0,08 entre +0,158 et −0,193) : ni un
chiffre rond, ni une marge devinée.

⭐⭐ **Et la règle générale, que le chef a tirée de la seconde : quand on pose une
porte, on se demande ce qu'elle apprend EN TROP, pas seulement ce qu'elle empêche.**
Les trois bandeaux « instantané périmé » du § 9.2 / 12.1 / 13.1 enseignent « récent =
vivant » — juste sur une DATE, **faux sur un CHIFFRE** : le « 11 201+ » est le compte
le plus récent des trois et le seul imprécis. ⭐ **Le plus récent n'est pas le plus
mesuré.** D'où « il reste vrai à sa date » dans le libellé, et non « ne pas s'y fier ».

## 14.4 ⛔⛔ « 12 CLIPS DE VOIX, 0 PIXEL » N'EXISTE PAS

Le rendu d'`e6` est **mort sur la nouvelle fin**, en code 1, **après avoir compté ses
15 écrans** — le journal disait « ecr 15/15 » et la vidéo n'existait pas.

    ValueError: « abonne-toi » absent de la voix : Entraîne-toi sur éleveai point f r…

L'écran d'abonnement **synchronise ses animations sur des MOTS de la voix** :
`au_mot("abonne-toi")` dans les deux socles, `au_mot("sur éleveai point fr")` dans
celui des shorts. Le standard du 26/11 ne dit plus « abonne-toi », et « point fr » y
est épelé « point f r » — ⭐ **deux mots identiques pour l'oreille, deux chaînes
différentes pour `find`.**

⚠️⚠️ **ET C'EST UN COÛT CACHÉ POUR LES 46 DÉJÀ SERVIES** : les passer au standard
cassera leurs ancres de la même façon, série par série. ⛔ À dire avant de promettre
que c'est « 46 clips de voix ».

## 14.5 L'ÉTAT MESURÉ À LA FIN DU LOT B

`fraicheur-journaux-limites.py` et les trois journaux lus en entier :

| | état | écrans | francs | `RAPETISSE` | autres |
|---|---|---|---|---|---|
| `e6` | **OK** | 15/15 | **0** | 5 | `RETARD` 1 · `AUDIT-AVANCE` 2 |
| `s1` | **OK** | 6/6 | **0** | 2 | `AUDIT-AVANCE` 2 |
| `s2` | **OK** | 6/6 | **0** | 1 | `AUDIT-AVANCE` 1 |

⭐ `COULOIR-VIDE` d'`e6` : **1 → 0**. `BAS` : **0 franc**, 1 frôlement mesuré (+0,055).
⭐ **Les 5 `RAPETISSE` d'`e6` se lisent, ils ne s'additionnent pas** : 3 sont les
`carte_choix` **déjà tranchées** (0,59 · 0,61 · 0,62 — trois MÉTHODES, écart maximum
1,05x), 1 est `page_finale(commun)` à 0,71 qui **attend le lot C** (point 8 de
l'ordre : appel commun à `e3 e4 e5 e6`), 1 est le titre de `00-garde` à 0,84.
⛔ **Aucune alarme actionnable sous 0,75 ne reste dans le lot B.**

⭐⭐ **ET `e6` N'EST PAS LIBÉRÉ POUR LE HD**, par la condition (c) du § 13.5.1 : une
décision en attente peut encore le toucher — le geste de `page_finale(commun)`, qui
ferme quatre alarmes d'un coup et se remesure **sur les quatre** paysages. `s1` et `s2`
n'ont aucune décision en attente.

## 14.6 ⛔⛔⛔ LE PLAFOND DES 118 s A ÉTÉ COMPTÉ SUR LA VOIX, ET LA VIDÉO FAIT 9,85 s DE PLUS

⭐⭐ **Un étalon neuf, mesuré sur SIX vidéos : `durée de la vidéo = somme des clips de
voix + 9,85 s`**, et l'écart ne bouge pas de plus de 0,04 s.

| short | vidéo (`ffprobe`) | voix | écart |
|---|---|---|---|
| `s3` infini | 128,67 | 118,8 | +9,87 |
| `s4` point | 149,47 | 139,6 | +9,87 |
| `s5` asymptote | 174,53 | 164,7 | +9,83 |
| `s6` defi | 151,27 | 141,4 | +9,87 |
| `s1` reference **(06/12)** | **118,93** | 109,1 | +9,83 |
| `s2` operations **(06/12)** | **119,27** | 109,4 | +9,87 |

⛔⛔ **Or les six chiffres du § 12.2 — « infini 118,8 · point 139,6 · defi 141,4 ·
asymptote 164,7 · reference 105,8 ✅ · operations 106,5 ✅ » — sont des SOMMES DE
CLIPS DE VOIX**, pas des durées de vidéo. Ils tombent au centième sur mes sommes de
voix, donc il n'y a aucun doute sur ce qu'ils mesurent.

**Si le plafond de Frédéric (« 1 min 58 ») porte sur la VIDÉO**, ce qu'un plafond de
short veut dire partout ailleurs, alors le compte entier change :

| short | vidéo mesurée ou prédite | au-dessus de 118 s |
|---|---|---|
| `s1` | **118,93** (mesurée) | ⛔ **+0,93** |
| `s2` | **119,27** (mesurée) | ⛔ **+1,27** |
| `s3` | 131,1 (121,2 + 9,85) | ⛔ +13,1 |
| `s4` | 147,6 | ⛔ +29,6 |
| `s5` | 172,8 | ⛔ +54,8 |
| `s6` | 149,5 | ⛔ +31,5 |

⛔ **Six shorts au-dessus du plafond, pas quatre**, et **131 s à couper**, pas 89,4 ni
92,6 ni 105,4.

⭐ **Et c'est le renvoi qui a fait basculer `s1` et `s2`** : avant lui leurs vidéos
faisaient 115,7 et 116,4 — **sous le plafond**. Le geste ordonné au point 6 les a
mises dessus. ⚠️ `s1` et `s2` étaient les deux seuls shorts marqués ✅ dans la note.

⛔⛔ **CE N'EST PAS À MOI DE TRANCHER** : « 1 min 58 » est le chiffre de Frédéric, et
seul lui sait s'il parlait de la vidéo ou de la parole. La réponse change le périmètre
(4 shorts → 6) et le volume de coupe (89 s → 131 s). ⏳ **Porté au chef, rien n'est
coupé, aucun HD n'est lancé sur `s1` ni `s2`.**

## 14.7 LA RELECTURE À L'IMAGE — 27 ÉCRANS SUR 27

`ecrans-limites.sh` a extrait **15 + 6 + 6 = 27 images sur 27 attendues, 0 échec**, et
les trois planches sont faites. ⛔ **Des PNG produits ne sont pas des PNG regardés** :
les 27 ont été ouverts.

**Ce que l'image confirme :**
- ✅ `e6 03-theoreme` — les **quatre** étapes sont à la même taille ; ③ ne se lit plus
  comme une annotation de ②.
- ✅ `e6 04b-reponse` — « les limites / aux bornes » à pleine taille, alignée sur
  ①③④.
- ✅ `e6 07b-reponse` — les **deux blocs rouges sont enfin de la même taille**, et le
  **corail** porte « 499 n'est pas une limite » sans s'éteindre.
- ✅ `e6 08-rediger` et `09b-correction` — la ligne d'INTERPRÉTATION, celle que l'élève
  recopie, n'est plus la plus petite de son écran.
- ✅ `s1 01-image` et `s2 01-image` — **Ti-Margo est franchement sous le texte.**
- ✅ `s1 00-accroche` et `s2 00-accroche` — **le badge est franchement sous le titre**,
  ce qui confirme à l'œil les +0,158 et +0,186 du § 14.1.
- ⚠️ `s2 02b-reponse` — la tête de la mascotte monte près de « A oublie le 2 », **sans
  toucher**. C'est le frôlement à +0,055, et le relevé du 02/12 le classait MINEUR.
  L'image donne raison au relevé **et** au seuil : ni franc, ni muet.

**Ce que l'image a trouvé, et qu'aucune alarme ne disait :**
⛔⛔ Sur `e6 07b`, la correction du `COULOIR-VIDE` avait rendu l'écran **vrai et
illisible** : avec `depuis=70` dans une fenêtre qui s'arrêtait à 84, la bande ne
faisait plus que **13,5 % de la largeur** — un liseré ambre au bord droit, pendant que
le texte dit « le couloir se referme ». ✅ Fenêtre portée à 144 ans : la bande court
sur **45 %** et le marcheur y entre sous l'œil. ⛔ La bande elle-même n'a pas bougé.
⭐ **Une correction juste peut dégrader l'écran, et seule l'image le dit.**

**Les mineurs revus, non corrigés, et pourquoi :**
`e6 01-situation` (« poissons » près de « 500 ») · `e6 09b` (le bloc de droite aligné
sur ① alors qu'il répond à ②) · `s1 01-image` (la bande couvre l'axe et mord « 10 »)
· `s1`/`s2 02-question` (l'arc du compte à rebours mord le « ! » — ⛔ `CompteARebours`
vient de `scripts/stmg/`, objet partagé **hors de ce chantier**).

⚠️ **ET UNE OBSERVATION ÉDITORIALE, qui n'est pas un défaut** : l'écran de fin affiche
« Abonne-toi ! » et « @eleveai974 », et le standard du 26/11 **ne dit plus
« abonne-toi »**. L'écran et la voix ne se contredisent pas (la poignée EST la chaîne
YouTube), mais ils ne se répondent plus. ⛔ Changer l'appel à l'action d'une page de
fin est une décision de maison, pas une correction de série : **signalé, non touché**.

## 14.8 ⛔ LE 5ᵉ SITE DE LA CAUSE A N'EST PAS UN RAPETISSE — C'EST UN `fs=` CHOISI

`e6 05-appliquer`, relu à l'image : « ÷ t en haut et en bas » **est bien la plus petite
ligne de l'écran**, et c'est la FORME UTILE, l'étape 3 de la méthode. Le relevé du
02/12 avait raison sur le CONSTAT.

⛔⛔ **Mais la cause n'est pas la colonne, c'est la source** : les cinq lignes ne sont
pas écrites à la même taille — `t ≥ 0` et `domaine` à **fs=32**, `N(0) = 0` à **34**,
`N(t) = 500/(1 + 4/t)` à **32**, et « ÷ t en haut et en bas » à **fs=28**. Aucune
n'est rapetissée : `RAPETISSE` ne dit rien sur cet écran, et il a raison.

⚠️ **Et `fs=28` n'est pas un oubli, c'est une cote contrainte.** Largeur naturelle
mesurée : 4,203 à fs=28, donc **4,80 à fs=32** — pour une colonne qui offre ~4,5 avant
`BORD_X = 6,6`. Le commentaire du socle le dit déjà pour son voisin : un battement de
`insister()` à 1,06 sur `b5` poussait son bord droit à **6,7**, et le dry run du 01/12
avait sorti `BORD 05-appliquer Text x[2.1, 6.7]`.
⛔ **Monter la taille fabriquerait un `BORD`** — un SVG coupe ce qui dépasse sans un
mot. Le remède serait de déplacer la colonne entière, pas d'agrandir une ligne.

⏳ **Non corrigé, et c'est dit** : `e6` sera rouvert au geste de `page_finale(commun)`
(point 8), qui touche de toute façon ses blocs ; c'est là que la colonne se redessine,
avec sa remesure. ⭐ Un défaut qu'on laisse en nommant **sa raison** et **son rendez-
vous** n'est pas un défaut oublié.

## 14.9 ⭐⭐ LES DEUX GARDES NEUFS ONT SORTI 3 FRANCS, ET TOUS SUR `s3` ET `s5`

Les douze journaux refaits après le lot B (⛔ mes changements de socle les avaient
tous périmés sauf les trois du lot) — **12 sur 12, 126 écrans sur 126** :

    BAS          s3 01-image    : bloc à −3,231, Ti-Margo à −2,918 — RECOUVRE de 0,313
    RECOUVREMENT s3 00-accroche : badge +3,132, titre +2,927  (écart −0,205)
    RECOUVREMENT s5 00-accroche : badge +3,132, titre +2,938  (écart −0,193)

⛔ **La série porte donc 8 francs instrumentés, et non 6.** Ce n'est pas une
régression : **−1** (le `COULOIR-VIDE` d'`e6`, fermé) **+3 que rien ne pouvait voir
avant**. ⭐ *Un garde ne fait pas que refuser : il trouve les sœurs du défaut qu'on lui
a montré.*

⭐⭐ Les deux `RECOUVREMENT` tombent **exactement** là où la mesure du matin les
annonçait : les deux seuls titres de DEUX lignes, ceux que la correction `BORD` du
02/12 redescend. **Cette correction-là a fabriqué celles-ci**, et il a fallu six mois
d'écart… non : quatre jours, et un garde.
⛔⛔ Et le `BAS` de `s3 01-image` mord **plus fort** que les deux que l'œil avait vus
(0,313 contre 0,303 et 0,252) — sur un short dont **les 6 écrans n'ont jamais été
relus**, parce que la relecture des 102 ne couvrait que les huit du périmètre.

`RAPETISSE` sur la série : **40, dont 12 sous 0,75** (était 44 / 13).

| | e1 | e2 | e3 | e4 | e5 | e6 | s1 | s2 | s3 | s4 | s5 | s6 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| total | 2 | 3 | 2 | 8 | 9 | 5 | 2 | 1 | 2 | 4 | 1 | 1 |
| sous 0,75 | 0 | 0 | 1 | 4 | 1 | 4 | 1 | 0 | 0 | 1 | 0 | 0 |

⛔ Les 4 d'`e6` ne sont pas à faire : **3 sont les `carte_choix` déjà tranchées**
(0,59 · 0,61 · 0,62) et la 4ᵉ est `page_finale(commun)` à 0,71, qui attend le lot C.
Celle de `s1` (0,72) est l'énoncé de `02-question`, et la mesure dit de la laisser.

## 14.10 ⏳ CE QUI ATTEND, ET POURQUOI

1. ✅ **RÉPONDU LE 06/12 : « La vidéo »** — voir **§ 15**. ⛔ Les six shorts dépassent,
   le périmètre HD est de 6 paysages, et `s3` devient une réécriture de 15 s.
1. ⛔⛔ **« 1 min 58 », c'est la vidéo ou la voix ?** Porté au chef le 06/12. La réponse
   change le périmètre (4 shorts → 6) et le volume de coupe (89 s → 131 s). ⛔ **Aucun
   HD n'est lancé tant qu'elle n'est pas tombée.**
2. ⛔ **`e6` n'est pas libéré** par la condition (c) du § 13.5.1 : `page_finale(commun)`
   le touchera au lot C.
3. ⏳ Les **3 francs neufs** de `s3` et `s5` — `s3` est la neuvième vidéo, `s5` est gelé.
4. ⏳ `e6 05-appliquer`, la FORME UTILE à `fs=28` : voir § 14.8, rendez-vous au geste
   de `page_finale(commun)`.
5. ⚠️ **Le coût caché des 46 déjà servies** : changer leur fin cassera leurs ancres de
   voix, comme elle a cassé les nôtres (§ 14.4).

---

# 15. ⭐⭐⭐ LA RÉPONSE DE FRÉDÉRIC : « LA VIDÉO ». CE QUE LE PLAFOND DEVIENT (06/12, chef)

## 15.1 LA PAROLE, REÇUE EN PREMIÈRE MAIN

Question posée par le chef, en un mot, le 06/12 :

> « Ton "1 min 58" pour un short, c'est la durée de la vidéo ou celle de la voix ? »

Réponse de Frédéric, en un mot :

> **« La vidéo »**

⭐⭐ **L'étalon du § 14.6 n'est plus une hypothèse, c'est la règle de la série :**
`durée de la vidéo = somme des clips de voix + 9,85 s` (±0,04 s sur six mesures).
Donc **le plafond équivalent sur la voix est de 108,15 s**, et non de 118.

## 15.2 ⛔⛔ LE « PÉRIMÈTRE = 8 HD » DU § 12.2 EST MORT

Recompté sur les voix d'aujourd'hui (⚠️ post-renvoi : celles du § 12.2 sont d'avant) :

| short | voix | vidéo | écart au plafond | à couper, marge 2 s comprise |
|---|---|---|---|---|
| `s1` reference | 109,08 | **118,93** | ⛔ +0,93 | **−2,9 s** |
| `s2` operations | 109,44 | **119,29** | ⛔ +1,29 | **−3,3 s** |
| `s3` infini | 121,18 | 131,03 | ⛔ +13,03 | −15,0 s |
| `s4` point | 137,75 | 147,60 | ⛔ +29,60 | −31,6 s |
| `s5` asymptote | 162,89 | 172,74 | ⛔ +54,74 | −56,7 s |
| `s6` defi | 139,59 | 149,44 | ⛔ +31,44 | −33,4 s |

⛔ **Les SIX shorts dépassent. Aucun n'est livrable en l'état.**
⭐ **Nouveau périmètre HD : les 6 paysages.** ⛔ Aucun short en HD avant que sa coupe
soit mesurée **deux fois** : voix ≤ 106,15 s **et** vidéo ≤ 118,0 s à l'`ffprobe`.

⚠️ **`s1` a pourtant été rendu en HD à 13:56 le 06/12**, sur une parole de Frédéric
reçue en première main dans la session de production. Il est **hors périmètre** et sera
refait après sa coupe : voir **§ 16**, qui dit aussi pourquoi on le garde.

**Et le `s3` « neuvième » n'existe plus comme geste.** Il demandait « 5,3 s » ; sur la
vidéo c'est **15,0 s, soit 12 % du texte parlé**. Ce n'est plus une coupe, c'est une
réécriture : ⏳ **elle revient à Frédéric**, elle ne se décide pas en production.
`s4`, `s5`, `s6` : 31,6 · 33,4 · 56,7 s — hors d'atteinte, panneau, pas de réparation.

## 15.3 ⭐⭐ LA MÊME MESURE ÉTAIT FAUSSE DE DEUX FAÇONS DIFFÉRENTES, DANS DEUX FICHIERS

C'est le point à retenir, parce que les deux fautes ne se corrigent pas pareil.

- **§ 12.2 de cette note dit « leurs voix font 118,8 · 139,6 · … ».** L'étiquette est
  JUSTE, le chiffre est JUSTE. ⛔ **C'est l'OPÉRATION qui est fausse** : on a comparé
  une somme de parole à un plafond qui porte sur une vidéo. Rien à réécrire dans la
  phrase — il fallait une mesure de plus, celle que personne n'avait prise.
- **`PASSATION-CHEF-06-12.md` dit « Durees mesurees : infini 118,8 · … ».** Là
  l'étiquette est FAUSSE : ce ne sont pas des durées, ce sont des sommes de clips.
  ⛔ Et c'est cette phrase-là que le chef entrant a lue et recopiée dans son périmètre.

⭐⭐ **Un chiffre juste sous une étiquette fausse voyage plus loin qu'un chiffre faux.**
Personne ne vérifie une « durée mesurée ». Les deux instruments de la série — le
plafond du § 12.2 et le garde de fin — comptaient tous les deux la voix, donc aucun
des deux ne pouvait voir l'écart : **deux mesures d'accord entre elles ne font pas une
vérification, quand elles mesurent la même chose.**

## 15.4 ⚠️ ET LE RENVOI ORDONNÉ PAR LE CHEF EST CE QUI A FAIT BASCULER LES DEUX BONS

Avant le renvoi, les vidéos de `s1` et `s2` faisaient **115,7 et 116,4 s** — sous le
plafond. C'étaient **les deux seuls shorts marqués ✅** de la série. Le geste du
point 6 (renvoi vers l'épisode complet, règle 6/6) leur a coûté ~3 s chacun et les a
mises dessus. ⛔ **Le renvoi ne se supprime pas** : la règle 6/6 est une décision, et
c'est l'entonnoir vers l'épisode. Il se raccourcit ; la coupe se prend ailleurs.

⭐ **Un ordre du chef se mesure comme un correctif de production.** Celui-là a été
donné sans qu'on mesure ce qu'il coûtait en secondes, sur l'objet où la seconde est
précisément la contrainte.

## 15.5 ⭐ UN COMPTE DE CARACTÈRES PRÉDIT UNE COUPE, IL NE LA MESURE PAS

Débit mesuré clip par clip sur `s1` : **de 10,80 à 14,30 car/s, moyenne 13,1** — la
ponctuation et les pauses font varier le débit de 30 % d'un clip à l'autre.

⛔ Donc on ne valide pas une coupe sur un nombre de caractères retirés. On coupe, on
re-synthétise, on mesure la somme des `.wav`, on re-rend en `-ql`, **et on mesure la
vidéo à l'`ffprobe`**. Deux portes, pas une.

## 15.6 L'ORDRE EN COURS (06/12, après la réponse)

Confié à la productrice unique, rapport après **chaque** lot :

1. **Lot C** — `e3` + `e2` · 2. **Lot D** — `e4` · 3. **Lot E** — `e1`
4. Le **zoom en y d'`e5 02-idee`** (80 → 110, ⛔ sans toucher aux ±3), puis ses 15
   écrans relus à l'image — `e5` n'est pas libéré avant.
5. **CAUSE D** dans `lim_ecrans_short.py` (⛔ `LARG = 3.90` est l'étalon de la maison).
6. **`page_finale(commun)`** — appel COMMUN : remesuré sur **tous** les épisodes où il
   est appelé, qu'elle relève dans les journaux (⛔ le chef ne les lui énumère pas,
   il ne les a pas mesurés), et relu **à l'image** : `_rapetisse` imprime sans rien
   déplacer, un journal propre ne prouverait que la mesure. ⚠️ Le § 14.5 le plaçait
   « au lot C » ; il est reporté après le lot E pour qu'il se remesure sur des
   paysages déjà corrigés — **un seul ordre, celui-ci.**
7. **Les coupes de `s1` et `s2`**, et de ceux-là seulement (§ 15.2, § 15.5).
8. ⛔ **Aucun HD, pas même un paysage, sans le mot du chef.** Commits par chemin
   explicite sur `poste2`, ⛔ jamais `git add -A`, ⛔ aucun push.
9. ⏳ Gardé pour Frédéric, ⛔ pas traité en production : la réécriture de `s3`, le
   panneau de `s4`/`s5`/`s6`, et les 3 francs neufs — qui tombent tous sur des shorts
   désormais hors périmètre et **ne bloquent donc plus rien**.

⭐ **Et le constat de la productrice vaut d'être gardé** : le correctif `BORD` du 02/12
a **fabriqué** les deux `RECOUVREMENT`, sur les deux seuls titres à deux lignes de la
série. Un correctif juste coûte à une autre mesure.

---

# 16. ⭐⭐⭐ LE PREMIER HD, ET LA VRAIE LOI DE L'ÉCART (06/12, 14 h, chef)

## 16.1 LE FAIT : `s1` EST RENDU EN HD, ET IL EST HORS PÉRIMÈTRE

Frédéric a écrit **« lance le hd »** directement dans la session de la productrice.
Elle a lancé `s1` : parti 13:55:05, fini 13:56:33, `rc=0`, verrou pris et rendu
proprement. Puis elle s'est arrêtée — ⛔ **pas par discipline, par absence de cible** :
le périmètre du § 15 sort `s1` et `s2`, et `e1` `e2` `e3` `e4` ne sont pas corrigés.

⭐ **Elle avait le droit de lancer** : elle a reçu sa parole en **première** main. La
règle interdit la parole de **seconde** main, pas celle qu'on reçoit soi-même.

**`manim/scripts/terminale/media-lim/videos/lim_reference_short/1920p60/s1-hd.mp4`**,
7,15 Mo. ⛔ **Il ne s'efface pas.** Mesuré : la série a **0 entrée** dans
`lib/videos/videos-r2.json` (les 20 clés contenant « lim » sont d'autres séries), et
`media-lim/` est **hors dépôt**. Rien ne peut le servir. Il reste comme **étalon de
chaîne des 6 paysages**, et il sera refait après la coupe du § 15.2.

## 16.2 ⭐⭐ LA LOI N'EST PAS « + 9,85 s » : C'EST `écrans × pause du socle`

Décomposition de quatre rendus (`ffprobe`, piste audio comprise) :

| rendu | vidéo | audio | voix | silences | queue | écart | écrans | /écran |
|---|---|---|---|---|---|---|---|---|
| `e6` défi | 716,80 | 714,75 | 683,78 | 30,97 | 2,05 | 33,02 | 15 | **2,201** |
| `s1` réf `-ql` | 118,93 | 117,33 | 109,08 | 8,25 | 1,60 | 9,85 | 6 | **1,642** |
| `s2` opé `-ql` | 119,27 | 117,61 | 109,44 | 8,17 | 1,66 | 9,83 | 6 | **1,638** |
| `s1` réf **HD** | 119,03 | 117,38 | 109,08 | 8,30 | 1,66 | **9,95** | 6 | **1,659** |

⭐⭐ **La pause inter-écran est une constante du SOCLE** : ~1,65 s chez
`lim_ecrans_short.py`, ~2,21 s chez `lim_ecrans.py`. Et **la queue vaut exactement une
pause**. D'où :

> **écart = nombre d'écrans × pause du socle** — 6 × 1,65 = 9,90 ✓ · 15 × 2,21 = 33,15 ✓

⛔⛔ **Donc le « + 9,85 s » ne se transporte à aucun paysage**, et il tomberait avec le
moindre short qui changerait de nombre d'écrans. Il vaut pour la population où il a été
mesuré : les six shorts à six écrans.

⚠️ **Et l'échantillon qui l'a produit confondait deux facteurs** : les six shorts ont
tous SIX écrans, donc on ne pouvait pas y distinguer « 6 écrans » de « socle short ».
C'est `e6` qui les sépare, et il tranche contre le nombre d'écrans seul : **1,642 s par
écran chez le short contre 2,201 chez le paysage, 34 % d'écart.**

⭐ Ça ne change **rien** au tableau du § 15.2 — les six shorts y sont tous à six
écrans. Ça change ce qu'on a le droit d'en faire.

## 16.3 ⚠️ L'ÉTALON EST UN ÉTALON DE `-ql` : LE HD AJOUTE 0,10 s

Sur `s1`, le même objet : écart **9,85 en `-ql`**, **9,95 en HD**. ⛔ Donc un short
mesuré à 118,0 s en `-ql` peut sortir à 118,1 en HD. **La marge de 2 s du § 15.2 n'est
pas du confort, elle absorbe cet écart-là** — et la coupe se valide aux **deux** portes,
la somme des `.wav` et l'`ffprobe` sur le rendu.

## 16.4 ⛔ ET LE TEMPS MACHINE NE S'EXTRAPOLE PAS DEPUIS `s1`

88 s de machine pour 119 s de vidéo, soit **0,74× le temps réel**. ⛔ Un paysage a 15
écrans, des courbes et des points qui marchent : **le temps de rendu suit l'animation,
pas la durée**. L'extrapoler serait refaire la faute même qu'on vient de corriger —
sortir une mesure de la population où elle a été prise. Les 6 paysages se chronomètrent
sur le premier.

## 16.5 ⛔⛔ CINQ CONTRÔLES VERTS QUI N'EXISTENT QUE DANS UN MESSAGE

Les cinq contrôles de `s1` (durée, résolution, piste aac, fraîcheur, bords) ont été
annoncés verts. **Le fichier qui les porte n'existe pas.** `hd-s1-lim_reference_short.log`
est le journal de **rendu** : « File ready at », 62 animations, 65 Ko, et une recherche
de `controle|bord|fraich|rc=|OK|ECHEC` y rend **zéro occurrence**.

Quatre des cinq ont été **remesurés par le chef** et tombent au centième (§ 16.2, et la
fraîcheur : 13:56:33 postérieur au script 12:24:03, au socle 12:22:05, au json de voix
12:04:00 et aux WAV 12:08:19). ⛔ Le « 0 bord », non.

⭐⭐ **Un outil hors dépôt meurt avec sa session ; une mesure qui ne vit que dans un
message meurt avec elle.** Le rapport des cinq contrôles du **premier** HD de la série
est l'étalon de chaîne des six paysages : il s'écrit dans un fichier de
`manim/poste2/`, ⛔ pas dans une conversation.

## 16.6 ⛔⛔ ET UN `find` QUI NE TROUVE RIEN NE DIT PAS QUE RIEN N'EXISTE

Pour vérifier ce HD, le chef a lancé
`find manim/scripts/terminale -path '*1920p60*' -name 'lim_*.mp4'` → **zéro résultat**,
et a failli répondre que le rendu n'existait pas. **Le symétrique exact de la faute
reprochée sur `e6` une heure plus tôt** (§ 12.3 de `CHEF-06-12-ETAT-MESURE.md`).

Le fichier s'appelle `s1-hd.mp4` : **le dossier porte la notion, le fichier porte le
numéro** — convention déjà lue sur les chemins des `-ql`, donc connue.

⛔⛔ Un zéro d'instrument ne dit pas « rien n'existe », il dit « mon motif n'a rien
matché », **et il ne dit pas combien il a regardé**. ⭐ Un zéro se vérifie sur un cas
qu'on sait présent, avant d'être rapporté.

---

# 17. LOT C — `e3` ET `e2` À 0 FRANC, ET LE CRITÈRE DU COULOIR (06/12, 14 h 30)

## 17.1 L'ÉTAT, RECOMPTÉ PAR LE CHEF SUR LES 12 JOURNAUX

`manim/poste2/dry-limites/`, `fraicheur-journaux-limites.py` → 12/12, 0 périmé,
0 incomplet, `rc=0`, 126 écrans, 4 socles sur 4.

| famille | avant lot C | après |
|---|---|---|
| `COULOIR-VIDE` | 5 | **3** (e1 · s5 · s6) |
| `RECOUVREMENT` | 2 | 2 (s3 · s5) |
| `BAS` | 1 | 1 (s3) |
| **défauts francs** | **8** | **6** |
| `RAPETISSE` | 40 dont 12 | **37 dont 12** |
| `AUDIT-AVANCE` · `RETARD` | 30 · 2 | 30 · 2 |
| **lignes à lire** | 72 | **69** |

Par épisode : `e1` 2 · `e2` 1 · `e3` 1 · `e4` 8 · `e5` 9 · `e6` 5 · `s1` 2 · `s2` 1 ·
`s3` 2 · `s4` 4 · `s5` 1 · `s6` 1.

⭐ **Les trois alarmes ôtées étaient toutes AU-DESSUS de 0,75** : le total descend, le
jeu d'action ne bouge pas. C'est le second chiffre qu'il faut lire, pas le premier.

⚠️ Et une correction d'horodatage : les journaux d'`e3` et `e2` sont à **14:12:04** et
**14:12:27**, pas à 14:13 / 14:14 — ces deux-là sont les `-ql`. ⛔ **C'est le journal qui
date la mesure** ; lui prêter l'heure du rendu le fait paraître plus frais qu'il est.

## 17.2 ⭐⭐ LE REMÈDE DU COULOIR : LE POINT FRANCHIT LE BORD GAUCHE, PAS LE TOIT

Le réflexe est de déplacer `depuis`. ⛔ **Sur `05-appliquer` c'était le pire des deux** :
la courbe n'entre dans une bande de 0,30 qu'à x = 17,11, soit après le dernier pas du
marcheur (x = 20) et 17 % de largeur utile. Vrai et illisible — le piège d'`e6 07b`, en
pire. Le geste juste a donc été **d'élargir la tolérance et de garder le moment que la
voix nomme**.

Entrées résolues (chef) :

| écran | fonction | L | `depuis` | ε | entrée de la courbe | |
|---|---|---|---|---|---|---|
| `e3 04-question` | (2x+1)/x | 2 | 3,0 | 0,25 | x = **4,00** | ⛔ après |
| | | | | **0,40** | x = **2,50** | ✅ avant |
| `e3 05-appliquer` | (5x+2)/(x²−1) | 0 | 10,0 | 0,30 | x = **17,11** | ⛔ après |
| | | | | **0,60** | x = **8,82** | ✅ avant |

> ⭐ **Le critère n'est pas « la tolérance est assez large ». C'est : l'entrée de la
> courbe doit tomber AVANT `depuis`**, pour que le point pénètre la bande par son bord
> gauche en marchant — ce que la voix appelle « elle entre dans la bande ambre et elle
> n'en sort plus ». Entrée après `depuis` : le point entre par le dessus, plus tard,
> ailleurs, et le couloir est vide à l'instant où on le montre.

⭐ Vérifié avant de toucher : les deux tolérances sont à `lim_infini.py:299` et `:423`,
`g_couloir` n'imprime qu'au `stdout`, aucune voix n'énonce la tolérance (le seul
« 0,25 » de la voix d'`e3` est le « 0,256 » dit de f(20)), et les trois nombres dits
restent exacts — f(2) = 4,000 · f(6) = 0,9143 · f(20) = 0,2556.

## 17.3 ⛔⛔ UN COULOIR A DEUX CONDITIONS, ET L'INSTRUMENT N'EN VOIT QU'UNE

1. ✅ **La courbe est dedans à `depuis`** — instrumenté, famille franche `COULOIR-VIDE`.
2. ⛔ **La bande couvre assez de largeur pour qu'on la voie commencer** — *aucune
   famille ne le voit.* C'est la découverte des 17 %.

⚠️ **Et le seuil de la seconde n'est pas établi** : deux observations seulement, 17 % =
illisible et 50-59 % = bon. ⛔ Donc pas de garde codée là-dessus, et ⛔ **pas de
pourcentage cité comme s'il était étalonné.** Pour `e1` au lot E, les deux conditions
s'appliquent à la main.

## 17.4 ⭐⭐ 0 FRANC INSTRUMENTÉ, 4 DÉFAUTS À L'ŒIL — ET ILS NE SE FUSIONNENT PAS

Les deux portes ne trouvent pas la même chose, et le total les mélangerait :

- **Instrumentés** : les 2 `COULOIR-VIDE` (famille franche).
- **À l'œil** : 3 lignes rapetissées que l'instrument **nommait sans les qualifier** —
  0,84 · 0,80 · 0,84, **toutes au-dessus du seuil de 0,75**, donc hors du jeu d'action.
  Et chacune pour une raison que la mesure ne porte pas : sur `e3 08-rediger` la ligne
  rapetissée était **la règle de l'épisode**, visiblement plus petite que ses quatre
  sœurs — une emphase à l'envers ; sur `e2`, deux énoncés touchaient le bord droit alors
  que `lim_infini.Q04` écrivait déjà le sien sur deux lignes à taille pleine — **le
  geste existait dans la série, il manquait à `e2`**.
- Le 4ᵉ est le § 18, et il **n'est pas réparé**.

⚠️ **Et `Q04`/`Q07` servent AUSSI les deux écrans de réponse** : 4 écrans changés, pas
2. Les 30 écrans d'`e3` et `e2` ont été relus à l'image.

## 17.5 `page_finale` : SIX APPELANTS, RELEVÉS DANS LES SOURCES

`lim_reference` · `lim_operations` · `lim_infini` · `lim_point` · `lim_asymptote` ·
`lim_defi`. Mesures déjà au journal : `e2` 0,75 · `e3` 0,73, **uniformes et lisibles en
854 px**. ⛔ Le geste du § 15.6 point 6 porte donc sur **la taille**, pas sur un écran
cassé ; `e4`, `e5`, `e6` se remesurent au moment du geste.

## 17.6 ⚠️ CE QUI EST VU, SIGNALÉ, ET NON RÉPARÉ — DU SOCLE, DONC DE MAISON

- ⛔ **Une graduation qui se lit une seconde comme « −1 » là où la valeur est « +1 »**
  (`e3 02-idee`, recadré pour en être sûr : c'est bien le tiret de graduation).
  ⭐ **Ce n'est pas un nit : c'est un risque de lecture FAUSSE**, la même classe qu'un
  nombre faux, par une autre porte.
- Les étiquettes de courbe touchent la courbe (`e3 06-piege`, `e2 06-piege`).

⛔⛔ Les deux sont **dans le socle**, et le socle sert `der_` et `ln_`, **déjà servies**.
Ils se signalent, ils ne se réparent pas en production. ⏳ Chantier de maison.

---

# 18. ⭐⭐⭐ L'ÉCRAN DE FIN DÉMENT LA VOIX, ET L'ANCRE LES A MARIÉS (06/12)

## 18.1 LA MESURE

Dans les séries **DÉJÀ SERVIES** (`der_ecrans.py`, `ln_ecrans.py`), l'écran et la voix
disaient **mot pour mot la même chose** :

> écran : « Entraîne-toi sur / eleveai.fr / **Abonne-toi !** / @eleveai974 »
> voix : « Entraîne-toi sur éleveai point fr. **Et abonne-toi : arobase** éleveai neuf
> cent soixante-quatorze. »

Le standard du 26/11 a changé la voix :

> « Entraîne-toi sur éleveai point f r, **ou sur YouTube** : éleveai neuf sept quatre ! »

⛔ Il ne dit plus « abonne-toi », ne dit plus « arobase », et dit **« YouTube »** — que
l'écran n'écrit nulle part. **Le standard a changé la voix sans son écran.**

## 18.2 ⛔⛔ ET CE N'EST PAS « UN MOT PÉRIMÉ » : L'ANCRE LES REND SIMULTANÉS

`manim/scripts/terminale/lim_ecrans.py:1835-1836` :

```python
self.au_mot("ou sur YouTube")
self.play(FadeIn(abonne, shift=UP * 0.15), run_time=0.4)   # abonne = « Abonne-toi ! »
```

⛔ **L'écran fait apparaître « Abonne-toi ! » exactement sur les mots « ou sur
YouTube ».** Le mot dit et le mot écrit ne sont pas seulement différents : ils sont
**simultanés**, par construction. Un élève lit « Abonne-toi ! » pendant qu'il entend
« ou sur YouTube ».

⭐⭐ **Changer un mot de la voix change le CODE de l'écran** — c'est déjà ce qui a tué
le rendu d'`e6` (`au_mot` lève sur un extrait absent). Ici l'ancre n'a pas levé : elle a
trouvé son extrait et affiché **l'autre** texte. ⛔ **Une ancre qui tient n'atteste pas
que l'écran dit la même chose que la voix** : elle atteste qu'un mot existe.

## 18.3 CE QUE ÇA CHANGE POUR LA DÉCISION N° 2 DE FRÉDÉRIC

Les **12 limites** portent déjà la voix neuve, donc elles portent déjà la contradiction,
**et elles sont dans le périmètre HD**. Les **46 déjà servies** la porteront le jour où
on refera leur voix.

⛔ Donc la décision n° 2 (« on refait les 46, ou on les laisse ? ») **coûte un écran de
fin en plus de la voix**, pas seulement un re-rendu.

⏳ **Question portée à Frédéric le 06/12, et elle est de MAISON, pas de production** :
on corrige **l'écran** (il suit la voix : « ou sur YouTube » à la place de
« Abonne-toi ! », 1 ligne de source, rien à resynthétiser), ou on corrige **la voix**
(« abonne-toi » y revient : 12 resynthèses + 12 fichiers de marques) ?

⛔ `page_abonnement` est dans le territoire des limites, mais le choix engage les
**quatre** séries et l'entonnoir : la production **signale et ne touche pas**.
⛔ **Aucun HD des 6 paysages avant la réponse** : l'écran de fin est sur les douze, et
le corriger après coûterait les 6 rendus entiers.

---

# 19. LOT D — `e4` À 0 FRANC, ET LE DÉFAUT QU'AUCUNE DES 18 FAMILLES NE VOYAIT (06/12, 15 h)

## 19.1 ⭐⭐⭐ LA COURBE TRAVERSAIT L'ÉTIQUETTE, ET L'INSTRUMENT DISAIT « OK »

Sur `e4 01-situation`, la légende « temps (min) » était posée à la hauteur 66, et
t(d) = 120/d y passe en **d = 120/66 = 1,818** : le tracé coupait « (min) » en deux, et
le premier point (2 ; 60) se posait juste dessous.

⛔⛔ **Aucune des 18 familles ne pouvait le voir.** `_g_etiq` ne compare qu'aux
**textes**, jamais aux **tracés** — donc `dry-limites.sh` rendait `e4` « OK » avant
comme après. **La seule porte était l'image.** C'est la classe de défaut la plus
coûteuse de la série : rien ne la signale, et elle ne se trouve qu'en regardant.

⭐ Remède (`lim_point.py:259`) : `mnt.next_to(G.ax.c2p(0, 72), UP, buff=0.12)` — la
légende monte **au-dessus du repère**, où le tracé ne va pas (`trace=(1.75, 6.2)`, et
t(1,75) = 68,571 < 72). ⭐⭐ **Et elle y devient surveillée** : là-haut elle ne peut plus
croiser qu'un texte, et un texte a ses gardes. Le remède ne contourne pas l'angle mort,
il sort l'objet de l'angle mort.

## 19.2 ⭐⭐⭐ ET LA CAUSE ÉTAIT DÉJÀ ÉCRITE DANS LA DOCSTRING DE `cuve()`

> « `_g_etiq` ne compare qu'aux textes, jamais aux tracés (§ 5.1 du socle) »

La note existait, à trois lignes du code fautif, et **la faute a été commise quand
même**. ⛔⛔ **Une note qui nomme un manque n'empêche pas la faute** — deuxième fois
dans la même journée (voir aussi § 18.2, où l'ancre tenait et montrait l'autre texte).

⛔ **Donc on n'y répond pas par une troisième note.** La réparation durable est la
règle de placement : ⛔ **ne jamais poser une légende dans la zone qu'un tracé peut
atteindre** — ce qui se vérifie, puisque la zone d'un tracé se calcule.

## 19.3 L'ÉTAT, RECOMPTÉ PAR LE CHEF

| | avant lot D | après |
|---|---|---|
| défauts francs | 6 | **6** (inchangé : les 3 restants sont `e1`, `s5`, `s6`) |
| lignes à lire | 69 | **67** |
| `RAPETISSE` | 37 dont 12 | **35 dont 10** |
| `e4` | 8 dont 4 | **6 dont 2** · **0 franc** |

`e1` 2(0) · `e2` 1(0) · `e3` 1(1) · `e4` 6(2) · `e5` 9(1) · `e6` 5(4) · `s1` 2(1) ·
`s2` 1(0) · `s3` 2(0) · `s4` 4(1) · `s5` 1(0) · `s6` 1(0). Journal d'`e4` : **14:23:11**.

## 19.4 ⭐⭐ LES `AUDIT-AVANCE` D'`e4` : UN NOMBRE ÉCRIT DEUX FOIS, PAS DEUX CHOSES

Lu dans le journal :

```
AUDIT-AVANCE 04-question « 2 » (La limite de 1/(x − 2)²)     0.78 s
AUDIT-AVANCE 04-question « 2 » (quand x tend vers 2 vaut :)  0.78 s
AUDIT-AVANCE 07-question « 1 » (La limite de 3/(x − 1))      0.59 s
AUDIT-AVANCE 07-question « 1 » (quand x tend vers 1⁻ vaut :) 0.59 s
```

`canvas_proportion.py` compte **un NOMBRE par texte**, pas un texte : c'est le même
nombre, écrit aux **deux lignes du même énoncé**. ⭐ Rien à faire — une demi-seconde
d'avance sur un énoncé que la voix lit. Et ça explique l'absence de paire chez `e2` :
son second vers d'énoncé ne porte aucun chiffre.

⚠️ **Correction d'une version antérieure, qui disait « l'énoncé et sa ligne de
réponse ».** Elle était fausse, et elle avait été **recopiée dans l'ordre du chef**
avant d'être corrigée : une faute d'analyse remonte dans la consigne qui s'appuie
dessus. ⛔ Le plus gros `AUDIT-AVANCE` de la série n'est pas là : c'est
`e2 09b-correction « 0 » à 22,10 s`. Noté, non touché.

## 19.5 ⭐⭐⭐ LES DEUX ÉNONCÉS : TROIS LEVIERS, ET LE TROISIÈME EST UNE LIGNE DE PLUS

`04-question` 0,76 et `07-question` 0,73 — l'énoncé y est le **plus petit texte de sa
colonne** alors que les cartes sont grandes, et « Mets pause, et choisis ! » passe à la
ligne, ce qu'il ne fait sur aucun autre épisode.

**Deux leviers écartés, et bien écartés :**
- ⛔ **Élargir la colonne.** `xm = min(cartes.left) − 0.25` — vérifié identique dans
  `lim_point.py:174`, `lim_asymptote.py:158`, `lim_defi.py:127`. Passer la question de
  4,1 à 6,0 et de `xl` 2,2 à 0,6 ferait tomber la bande du milieu de 4,26 à 2,70,
  **−37 %** : on déplacerait le rapetisse de la question vers la correction, dont la
  bande porte déjà deux notes de deux lignes.
- ⛔ **Baisser la police.** 28 × 0,834 = 23,35 contre 32 × 0,730 = 23,36 : **la taille
  rendue est la même.** Ce n'est pas une mesure, c'est **forcé par le mécanisme** — la
  réduction est bornée par la largeur disponible, donc `police × facteur` est constant.
  ⭐ « C'est la réduction qui décide, pas la police. »

**⭐⭐ Le troisième levier, que personne n'avait nommé : une TROISIÈME ligne.**

```python
Q07 = (["La limite de 3/(x − 1)", "quand x tend vers 1⁻ vaut :"], …)   # 2 lignes
      → ["La limite de 3/(x − 1)", "quand x tend vers 1⁻", "vaut :"]   # 3 lignes
```

La seconde ligne est la plus longue et c'est elle qui fixe la réduction : la couper
fait tomber la plus longue de 27 à 23 caractères. **Aucun mot retiré, ni le texte ni la
voix touchés.**

⭐⭐ **Et c'est le geste réussi QUATRE fois le même jour** — `e3 08-rediger`, `e2 Q04`,
`e2 Q07`, `e4 06-piege` — qui n'a pas été essayé la cinquième. La raison probable :
l'énoncé étant **déjà** sur deux lignes, « couper en deux » paraissait fait.
⛔ **Le geste n'est pas « couper en deux », c'est « couper en PLUS de lignes ».**

⚠️ Il se mesure : une ligne de plus rend la tête plus haute, donc `BAS` et
`RECOUVREMENT` se remesurent et les deux écrans se relisent **à l'image**.
⭐ Et seul **`07-question` (0,73) est sous le seuil** ; `04-question` (0,76) est
au-dessus, donc hors du jeu d'action.

## 19.6 CE QUI RESTE SOUS 0,75 SUR `e4` APRÈS LE LOT D

`07-question` **0,73** (le § 19.5) et `10-finale` **0,70** — ce dernier est le
`page_finale` commun, et c'est **le pire des trois mesurés** : 0,70 sur `e4` contre 0,73
sur `e3` et 0,75 sur `e2`, texte « 5 points à la MÊME échelle ». Il est déjà dans le
geste du § 15.6 point 6.

⭐ Si la troisième ligne passe, `e4` tombe à **une** alarme sous le seuil, et elle est
dans un geste prévu.

---

# 20. LOT E — LES SIX PAYSAGES À ZÉRO FRANC (06/12, 15 h 30)

## 20.1 LE SEUIL EST FRANCHI, RECOMPTÉ PAR LE CHEF

| | |
|---|---|
| défauts francs de la série | **5** (était 6) |
| **sur les six paysages** | **0** |
| les 5 restants | `s3` RECOUVREMENT + BAS · `s5` RECOUVREMENT + COULOIR-VIDE · `s6` COULOIR-VIDE |
| lignes à lire | 67 · `RAPETISSE` 35 dont 10 sous 0,75 |
| `e1` | **0 franc** · 2 rapetisses, toutes deux au-dessus du seuil (07b 0,84 · `page_finale` 0,76) |

⭐ **Les cinq francs restants sont tous sur des shorts hors périmètre**, donc tous dans
ce qui attend la décision de Frédéric (§ 15.2). `fraicheur` : 12/12, 0 périmé,
0 incomplet, et le plus ancien journal est désormais `e5` à 12:34:39 — le prochain geste.

⭐ Et les 15 écrans d'`e1` **n'avaient jamais été relus dans l'état courant** : son `-ql`
datait du 02/12.

## 20.2 ⭐⭐⭐ LE CRITÈRE DU COULOIR A TRANCHÉ ENTRE DEUX REMÈDES ÉGALEMENT VERTS

`e1 02-idee`, le dernier `COULOIR-VIDE`, **raté de cinq millièmes** : INV(8) = 0,125
pour une demi-bande de 0,12, entrée réelle à x = 8,333. ⛔ Raté de peu reste raté — la
voix dit « à partir d'un certain nombre d'invités, la courbe entre dedans et elle n'en
ressort plus jamais ».

Deux remèdes éteignaient l'alarme, et l'instrument était **indifférent** entre eux :

| remède | entrée de la courbe | marge en y à `depuis` | |
|---|---|---|---|
| demi 0,12 → **0,15** | x = 6,667, soit **1,333 avant** `depuis` | **0,025** | ✅ retenu |
| `depuis` 8 → 9 | x = 8,333, soit 0,667 avant | **0,0089** | ⛔ le point longe le toit |

⭐⭐ **C'est là que le critère gagne sa place** : il ne confirme pas l'instrument, il
décide **là où l'instrument ne dit plus rien**. Un critère qui ne fait que redire une
famille d'alarmes ne sert à rien.

Retenu : `lim_reference.py:249` → `g_couloir(G, 0.0, 0.15, depuis=8.0)`. Les deux
conditions du § 17.3 sont tenues — entrée avant `depuis`, et bande de 0,786 u (47 px en
480p, 106 en 1080p) courant de 8 à 21, donc commençant bien avant le dernier pas du
marcheur (x = 20).

## 20.3 ⭐⭐⭐ « 1 FRANC INSTRUMENTÉ · 0 DÉFAUT À L'ŒIL » — ET C'EST LE RELEVÉ QUI COMPTE

Pour la première fois de la journée, l'image n'a **rien** ajouté sur un épisode. La
productrice l'a dit elle-même, et avec sa raison :

> « Trois lots de suite où l'œil trouve ce que les 18 familles ne voient pas, ça
> pourrait vouloir dire que je cherche jusqu'à trouver. »

⭐⭐ **C'est la question qu'un instrument ne se pose jamais sur lui-même**, et elle a été
posée en rapportant un **zéro**. ⛔ **Un relevé qui ne rend jamais zéro n'est pas une
mesure, c'est une habitude.** Le zéro fait partie du relevé : il se dit, à chaque fois
qu'on a regardé et qu'on n'a rien retenu.

## 20.4 ⭐⭐ LE ZOOM FABRIQUE DES DÉFAUTS — LE ZOOM TROUVE, LA TAILLE RÉELLE TRANCHE

Sur `e1 04b-reponse`, l'écart entre le bloc vert et le bloc bleu fait **7 px contre 15**
d'interligne interne (mesuré au zoom ×4). ⛔ Ça crie à ×4 et **ça ne se voit pas en
taille réelle** : les deux blocs sont de couleurs différentes et ne se lisent pas comme
un seul. **C'est le zoom qui fabriquait le défaut, pas l'écran.**

> ⭐ **Le zoom trouve les candidats, la taille réelle tranche.**
> ⚠️ Et l'inverse vaut aussi : la taille réelle peut cacher un texte trop petit pour
> être lu, que seul le zoom révèle. **Deux portes, dans cet ordre.**

## 20.5 VU, MESURÉ, ÉCARTÉ — POUR QU'ON NE LE RE-TROUVE PAS DEMAIN

- `e1 07b-reponse` 0,84 : lisible à l'image, et le fichier porte l'avertissement de
  **quatre corrections d'affilée** sur cet écran, chacune ayant monté le problème d'un
  cran. ⛔ On ne rouvre pas ça pour 0,84.
- Les trois nombres d'`e1 07b` sont justes : e⁻¹ = 0,3679 · e⁻⁵ = 0,006738 · et « plus
  de cent fois plus petit » vaut e⁵ = 148,4 — ⭐ **vrai même arrondi**, qui est la règle.

## 20.6 ⚠️⚠️ ET UN GESTE ORDONNÉ N'A PAS EU LIEU : LA FAUTE EST DANS L'ORDRE

Mesuré après le lot E : `lim_point.py:99` et `:103` portent toujours **deux** lignes, et
`e4` est toujours à 6(2). **La troisième ligne du § 19.5 n'a pas été faite.**

⛔⛔ **La cause est la rédaction de l'ordre, pas la lecture.** Le geste était au point 5
d'un message de sept points, et son **ordonnancement dans une subordonnée du dernier
paragraphe** : « LOT E — `e1` …, après le geste du point 5 ». Le titre disait « lot E »,
et c'est le lot E qui a été fait.

> ⭐⭐ C'est la règle de la maison, retournée contre celui qui la tient :
> **un ordre à plusieurs lignes revient ligne par ligne, jamais en total.**
> ⛔ Un enchaînement caché sous un titre qui dit autre chose n'est pas un ordre,
> c'est un souhait.

Re-donné seul, avec sa file explicite : (1) la troisième ligne de `Q07` ·
(2) le zoom en y d'`e5 02-idee` · (3) CAUSE D · (4) `page_finale` sur les six appelants
— dont le pire est `e4` à **0,70**, devant `e1` 0,76, `e2` 0,75, `e3` 0,73.

---

# 21. ⭐⭐⭐ LE COULOIR D'`e5` : UN GESTE NE SE TRANSPORTE PAS, IL SE RE-VÉRIFIE (06/12, 16 h)

## 21.1 LE DÉFAUT, ET L'ORDRE DU CHEF QUI ÉTAIT FAUX

`e5 02-idee` est **l'épisode dont le couloir EST le geste**, et son couloir ne se voit
pas : bande ±3 sur `yr = (−12 ; 118)`, span 130, `h = 4.0` → **0,1846 u = 11,1 px en
480p**. À l'image, on ne voit que la ligne pointillée de y = 100, et « dès 9 min : elle
n'en sort plus » renvoie à ce que personne ne voit.

⛔ **L'ordre du chef — `yr = 80 → 110` — était faux, et la productrice l'a arrêté sur
une mesure, pas sur un doute.** C(t) = 100 − 80·e^(−0,4t), le marcheur fait
[2 · 5 · 8 · 11], et **C(2) = 64,054** : une fenêtre qui commence à 80 met le premier pas
hors cadre, alors que la voix dit « à 2 minutes, la charge vaut 64 % » et que la colonne
de droite l'écrit. La courbe n'entrerait dans la fenêtre qu'à **t = 3,466**. On
montrerait un marcheur qui apparaît en l'air à la deuxième étape.

## 21.2 ⛔⛔ ET LE LEVIER DE `e1` / `e3` EST INTERDIT ICI : LA VOIX ÉNONCE LA TOLÉRANCE

Le chef allait ordonner une option (d) — garder la fenêtre et **élargir la tolérance**,
le geste qui avait réglé `e1` et `e3`. Sur le papier elle gagnait :

| ε | bande 480p | bande 1080p | entrée | marge à `depuis` = 9 |
|---|---|---|---|---|
| **±3** (actuel) | 11,1 px | 24,9 px | t = 8,209 | 0,814 |
| ±5 | 18,5 px | 41,5 px | t = 6,931 | 2,814 |
| ±8 | 29,5 px | **66,5 px** | t = 5,756 | 5,814 |

⛔ **Voix d'`e5 02-idee`** : « je trace une bande ambre autour de la hauteur 100, **large
de 3 % au-dessus et de 3 % en dessous** » — deux « 3 % » dans le fichier.
**La tolérance est ÉNONCÉE, donc verrouillée.** (d) est morte.

> ⭐⭐ **Le même levier est légal sur un épisode et interdit sur un autre, et seule la
> voix dit lequel.** Sur `e1` et `e3`, aucune voix ne nommait la tolérance — vérifié
> avant le geste, et c'est ce qui le rendait bon. Ici elle la nomme.

⚠️ **Et les deux fautes de la journée ont la même forme.** Le matin : un geste réussi
**quatre** fois (couper en plus de lignes) n'avait pas été essayé la cinquième. L'après-
midi : un geste réussi **deux** fois allait être transporté là où il est interdit.

> ⭐⭐⭐ **Un geste ne se transporte pas, il se re-vérifie.** Ni « ça a marché avant »
> ni « ça n'a pas marché avant » ne décide : la vérification se refait sur place.

## 21.3 ⭐⭐⭐ ET LA MESURE DÉCISIVE AVAIT ÉTÉ PRISE SUR UN BROUILLON

« À l'image, la bande n'est pas visible du tout » — à **11 px, en 480p**. La vidéo sort
en **1080p**, où la bande fait **24,9 px**, plus du double. ⛔ On ne restructure pas une
figure, et on ne perd surtout pas un axe, sur la foi d'un format qui n'est pas celui de
la livraison.

**Et ça vaut pour toute la relecture du 06/12, avec une ligne de partage nette :**

| ce qui dépend de… | invariance | conséquence |
|---|---|---|
| la **GÉOMÉTRIE** — étiquette traversée, recouvrement, couloir vide, bande vide | invariant d'échelle | ⭐ **tout ce qu'on a trouvé aujourd'hui tient** |
| la **TAILLE** — un texte, un trait, une bande, un écart | dépend du format, et **480p est le cas pessimiste** | nos corrections de taille sont sûres (on a sur-corrigé) mais ⛔ **une décision de restructuration fondée sur la taille se prend au format de livraison** |

## 21.4 L'ORDRE RETENU, ET IL COMMENCE PAR UNE SONDE

1. **G2a — la sonde.** Rendre `e5 02-idee` **seul, en 1080p**, dans un `media_dir`
   dédié (comme la sonde `MathTex` du matin) : une scène jetable qui n'appelle que cet
   écran, hors du périmètre HD. Puis **regarder la bande en taille réelle**.
2. **G2b — si elle ne se lit pas à 1080p.** Le levier d'épisode existe :
   `g_couloir(self, G, L, demi, color=ORANGE_RETENUE, depuis=None)` **expose `C.bande`**
   (`lim_ecrans.py:1315` et `:1323`). Donc l'opacité ou un contour se posent **sur le
   seul appel de `lim_asymptote.py:333`** — fenêtre intacte, axe intact, `demi = 3.0`
   intact donc **la voix reste vraie**, et ⛔ aucun des cinq autres couloirs touché.
   Puis re-sonder en 1080p.
3. ⛔ **`yr = (55 ; 108)` est mis EN DERNIER, pas écarté.** Il garde ε = 3 et les quatre
   valeurs dites (bande 27,2 / 61,1 px), mais **y = 0 sort de la fenêtre : plus d'axe
   des abscisses**, et le repère devient un axe des ordonnées gradué 60-80-100. Ça
   change le caractère de la figure dans une série où « le mur du zéro » d'`e4` joue sur
   l'axe. ⏳ Si la sonde et G2b échouent, **c'est Frédéric qui tranche.**
4. ⛔ **Un contour DANS `g_couloir` reste fermé** : il touche les six couloirs, donc
   c'est une décision de rendu pour la série. ⭐ Le même contour **sur un seul appel**
   est un geste d'épisode — **toute la différence est là**, et c'est pourquoi G2b passe.

## 21.5 CE QUI TOMBE, ET CE QUI ATTEND

- ✅ **`CAUSE D` était déjà faite au lot B**, vérifié par le chef : `LARG = 3.90`
  (`lim_ecrans_short.py:108`, présent une fois et identique dans `der_ecrans_short.py`
  et `ln_ecrans_short.py`), `Y_TITRE, Y_BADGE = 3.50, 2.86` ligne 131,
  `ECART_BADGE = 0.08` ligne 135. Le geste G3 tombe.
- ⏳ `page_finale` sur les six appelants : les six rendaient à 16 h.
- ⏳ La troisième ligne de `Q07` attend la sortie du `-ql` d'`e4`. ⭐ **On ne modifie pas
  une source dont le rendu est en vol** — on mesurerait un état que la vidéo ne porte
  pas. Même règle que « le journal date la mesure ».

---

# 22. ⭐⭐⭐ LA BANDE EST À 1,17:1 — « INVISIBLE » ÉTAIT L'OBSERVATION, PAS LA CAUSE (06/12, 17 h)

## 22.1 LA SONDE, ET CE QUE SES PIXELS DISENT

`manim/poste2/sonde-e5-couloir-1080p.py` — une classe qui hérite de `LimAsymptote` et
ne joue que `idee()`, rendue **`-qh -s`** dans un `media_dir` dédié : **une image
1920×1080 en quelques secondes**, aucun MP4, rien écrit dans `media-lim`.

Mesure du chef sur la colonne x = 800 du PNG :

| | valeur | contraste sur noir |
|---|---|---|
| **la bande** | RGB(39, 18, 3), **26 px** de haut (prédit 24,9) | ⛔ **1,17:1** |
| le pointillé y = 100 | RGB(249, 115, 22) | 7,49:1 |
| la courbe | RGB(56, 189, 248) | 9,80:1 |

⛔ **1,17:1.** Le plancher d'un élément graphique non textuel est **3:1**, et la maison a
jugé `ROUGE_ERREUR` **insuffisant** à 5,25:1 avant de retenir le corail à 7,57:1. La
bande est **six fois moins contrastée que le trait qui la traverse.**

Cause, dans le socle : `lim_ecrans.py` → `Polygon(*p, stroke_width=0, fill_color=color,
**fill_opacity=0.16**)`. Les pixels donnent 0,157 : c'est exactement ce `0.16`.

## 22.2 ⭐⭐⭐ LES DEUX CAUSES AVANCÉES ÉTAIENT FAUSSES, ET LA MÊME ERREUR LES DEUX FOIS

- La productrice a attribué l'invisibilité à **l'épaisseur** (11,1 px) → proposait de
  changer la fenêtre, au prix de l'axe des abscisses.
- Le chef a attribué l'erreur au **format** (§ 21.3) → prédisait que 25 px se liraient.

⛔ **Ni l'épaisseur ni le format n'étaient la variable.** L'opacité est la même en 480p
et en 1080p, et la bande est illisible aux deux.

> ⭐⭐⭐ **« Invisible » était une OBSERVATION, et elle était juste aux deux formats.
> « Trop fin » et « c'est le brouillon » étaient deux CAUSES, et toutes les deux
> fausses.** Aucun des deux n'avait mesuré le pixel avant d'expliquer.

⭐ **Et la sonde reste le bon geste** — simplement, ce qu'elle valait n'était pas le
format : **c'était l'artefact mesurable.** Sans elle, il n'y avait aucun pixel à lire.
⚠️ La ligne de partage du § 21.3 reste vraie et utile ; elle ne s'appliquait simplement
pas à ce cas-ci, qui n'était pas une affaire de taille.

## 22.3 ⛔⛔ ET LES SIX COULOIRS DE LA SÉRIE SONT À 1,17:1

`fill_opacity=0.16` est dans `g_couloir`, donc `e1` et `e3` compris. ⚠️ **Les deux
correctifs du jour ont élargi des bandes invisibles.** Ils étaient justes — l'alarme
`COULOIR-VIDE` porte sur la **géométrie**, et la géométrie est maintenant bonne partout
— mais la bande d'`e1` est plus grande **et toujours à 1,17:1**.

> ⭐⭐ Un couloir a **TROIS** conditions, et l'instrument n'en voit qu'**une** :
> 1. ✅ la courbe est dedans à `depuis` — instrumenté (`COULOIR-VIDE`)
> 2. ⛔ la bande couvre assez de largeur — § 17.3, non instrumenté, seuil non établi
> 3. ⛔ **la bande se VOIT** — non instrumenté, et pourtant **mesurable** : le contraste
>    du remplissage sur le fond se calcule, comme on l'a fait pour le corail

## 22.4 LE GESTE : LE CONTOUR, PAS LE REMPLISSAGE

⛔ **Monter le remplissage ne marche pas.** ORANGE_RETENUE sur noir :

| opacité | 0,16 | 0,25 | 0,35 | 0,50 | **0,60** | 1,00 |
|---|---|---|---|---|---|---|
| contraste | **1,18** | 1,38 | 1,71 | 2,47 | **3,13** | 7,49 |

Il faudrait **0,60** pour franchir 3:1 — et à 0,60 la bande concurrence la courbe et
avale son propre pointillé.

⭐ **Le bon levier est le CONTOUR, aujourd'hui à `stroke_width=0`.** Une région se lit
par ses **bords**, pas par la luminance de son fond : deux arêtes à pleine opacité
donnent 7,49:1 là où il le faut, et le remplissage peut rester discret.
Essai : `stroke_width=2` à `fill_opacity=0.16`, ou 0,25 si les arêtes seules sont sèches.

⚠️ **Et ça se regarde** : les arêtes sont deux horizontales à y = L ± demi, de part et
d'autre d'un pointillé à y = L. **Trois parallèles ambre peuvent se lire comme un
couloir, ou comme du bruit** — l'image tranche, pas la table. Re-sonder `e5`, et
regarder aussi `e1` et `e3`, dont les bandes sont bien plus hautes.

⛔ **La borne du geste : rendre lisible une bande existante, ⛔ pas inventer une
nouvelle façon de dessiner un couloir.** S'il faut changer la couleur, la forme ou le
caractère de la figure, la production s'arrête et c'est une décision de maison.

⭐ Ce qui autorise le geste sans Frédéric : `g_couloir` est dans `lim_ecrans.py`, donc
il ne touche que **les six couloirs de cette série**, et la série **n'est pas servie** —
0 entrée `terminale-lim-*` dans `videos-r2.json`, mesuré. Rien de publié ne bouge.

## 22.5 `depuis = 9` EST VERROUILLÉ AUSSI — LES DEUX COTES SONT ÉNONCÉES

L'écran écrit « dès 9 min : elle n'en sort plus » (lu sur l'image de la sonde) et la
voix le dit. Avec le « 3 % » du § 21.2, **`e5 02-idee` est le seul couloir de la série
dont ni `demi` ni `depuis` ne peuvent bouger** — et c'est précisément pourquoi le
contour est le seul levier qui reste.

⭐ Et la condition 2 du § 22.3 est tenue : la bande part de 9, le marcheur finit à 11,
donc elle commence avant la fin de la marche.

## 22.6 ⚠️ LE VERROU HD : LES FAITS SONT BONS, L'HABITUDE NE L'EST PAS

Rien n'était pris, rien n'a été forcé, et une image de quelques secondes n'est pas un
rendu long. ⛔ **Mais « ce verrou n'avait pas lieu d'être pris » est un raisonnement, et
un verrou qui dépend d'un raisonnement n'en est plus un.** On le prend quand même : il
est gratuit quand il est libre, et ça garde la règle **mécanique** au lieu de la rendre
discutable.

---

# 23. LE CONTOUR PASSE — ET LE DÉNOMINATEUR N'EST PAS 12 (06/12, 18 h)

## 23.1 LE GESTE, ET SA MESURE

`lim_ecrans.py` → `Polygon(*p, stroke_width=2, stroke_color=color, fill_color=color,
fill_opacity=0.16)`. **Remplissage, couleur et forme inchangés.** Mesuré sur la sonde
1080p refaite, même colonne : arêtes **RGB(249, 115, 22) = 7,49:1**, remplissage toujours
1,17:1, pointillé et courbe intacts.

Regardé à 1:1 sur **trois géométries** (`e5 02-idee` 26 px · `e1 02-idee` et
`e3 05-appliquer` ~105 px) : ⭐ **aucune ne se lit comme du bruit**, les trois rendent un
rectangle et non trois traits. Outil : `manim/poste2/sonde-couloirs-1080p.py`, une classe
par géométrie — ⛔ **pas une sonde pour toutes**, puisque c'est la hauteur qui pouvait
les séparer.

⭐⭐ **Gain imprévu** : le bord **gauche** du polygone marque l'abscisse `depuis`. La
bande pleine ne disait pas « à partir d'un certain moment » ; le contour le dit. **Le
critère du § 17.3 devient visible au lieu d'être seulement vrai.**

## 23.2 ⛔⛔ 11 APPELS DANS 8 FICHIERS — ET LE DOUZIÈME EST UN COMMENTAIRE

| fichier | appels réels |
|---|---|
| `lim_asymptote.py` | **3** (333 · 459 · 579) |
| `lim_infini.py` | 2 (299 · 423) |
| `lim_reference.py` · `lim_defi.py` | 1 · 1 |
| les 4 shorts `reference` `infini` `asymptote` `defi` | 1 chacun |
| **total** | **11** |

Le « douzième » est `lim_asymptote.py:521`, **une ligne de commentaire qui cite un
appel** : `` # … `g_couloir(G, 3, 0,6, depuis=4)` `` — la trace écrite de la correction
du 02/12.

> ⭐⭐ **Un commentaire qui cite un appel se compte comme un appel quand on grep.**
> Même famille que « un chemin de fichier n'identifie pas un contenu » : le texte qui
> *décrit* du code n'est pas du code.

⚠️ Et le premier compte du chef donnait 11 **par chance** : son motif exigeait `self.`,
que le commentaire n'a pas. ⛔ **Le 11 n'est sûr que parce que les commentaires ont
ensuite été exclus explicitement**, pas parce que le grep était bon.

⭐ Le bon dénominateur est **11 dans 8 fichiers** — et « six couloirs de la série »
(§ 22.3) était faux.

## 23.3 LES QUATRE SHORTS : LE CALCUL RÈGLE LE RISQUE, PAS LE REGARD

Épaisseur de bande au format de livraison (1080×1920, donc 240 px/unité) :

| short | `demi` | `yr` | `h` | bande |
|---|---|---|---|---|
| `s1` reference | 0,09 | (−0,15 ; 1,15) | 2,7 | **90 px** |
| `s3` infini | 0,16 | (−0,30 ; 2,60) | 2,7 | **72 px** |
| `s5` asymptote | 5,0 | (−8 ; 92) | 3,0 | **72 px** |
| `s6` defi | 0,8 | (−1,5 ; 9,5) | 3,0 | **105 px** |

⭐ La plus mince fait **72 px**, près de trois fois les 26 px d'`e5` qui lisent déjà bien.
⛔ **Aucun risque de fusion des deux arêtes** — c'était la crainte des « trois
parallèles », et elle ne portait que sur les bandes minces.

⚠️ **Mais le calcul ne prouve qu'une chose** : que les arêtes ne se touchent pas. Il ne
dit pas si ça a l'air juste — une bande de 90 px dans un repère de 2,7 unités fait 14 %
de la hauteur du graphe, contournée. ⛔ Pas urgent : trois shorts sont gelés et `s1` est
hors périmètre jusqu'à sa coupe. On les regardera quand ils reviendront.

## 23.4 ⭐⭐ CE QUE LE CONTOUR A RÉVÉLÉ, ET QUI N'EST PAS UN DÉFAUT

Sur `e1` et `e3` la limite est y = 0, donc la bande recouvre l'axe des abscisses et ses
graduations — invisible à 1,17:1, visible maintenant. Contraste des graduations **posées
sur** la bande : blanc **17,89:1**, violet du marcheur **6,57:1**, très au-dessus du
plancher. ⭐ **Le contour n'a pas créé ça, il l'a montré.** Rien à faire.

## 23.5 ⭐⭐⭐ LE MÊME ŒIL, LE MÊME OBJET, DEUX VERDICTS OPPOSÉS

En 480p : « la bande n'est pas visible du tout ». En 1080p : « un rectangle ambre franc,
nettement détaché du fond ». **Le même œil, le même objet à 1,17:1, deux fois avec
assurance.**

> ⭐⭐ **L'œil juge mal la PRÉSENCE d'un aplat faible** — elle dépend de l'entourage, de
> l'écran et de l'attention. Sur du texte blanc sur noir il est fiable, et toute la
> journée le montre. ⛔ **Sur un aplat, on mesure.**

Avec le § 20.4, cela fait **deux biais connus du même instrument** :
- le **zoom** sur-rapporte les écarts fins (7 px contre 15 criaient à ×4) ;
- l'**œil** sur- ou sous-rapporte les aplats faibles, selon le moment.

⭐ Dans les deux cas il trouve le **candidat**, et dans les deux cas il ne le **juge**
pas.

## 23.6 ⚠️ TOUCHER LE SOCLE PÉRIME LES DOUZE JOURNAUX — ET ON NE LIT PAS PENDANT QU'ON ÉCRIT

`fraicheur-journaux-limites.py` a déclaré les journaux périmés **immédiatement** après la
modification du socle : l'instrument a fait son travail avant qu'un total puisse être
cité.

⛔ **Et le chef a lu le compte de périmés pendant que le dry réécrivait les journaux** :
le nombre obtenu diffère de celui de la production, et **il ne vaut rien, ni dans un sens
ni dans l'autre**. Ce n'est pas une contradiction, c'est une lecture prise pendant une
écriture. Aucun chiffre d'alarme n'est porté ici avant la sortie du dry.

⭐ **Le remède qui rend ses chiffres à une mesure périmée : l'accrocher à un commit.**
« 5 francs · 64 lignes · 32 dont 6, **à `f6ea5a38a`** » est vérifiable pour toujours ;
« avant le contour » est un souvenir dès demain. ⭐⭐ **Un journal périmé n'est pas faux,
il est daté** — la règle « un journal mort n'est pas une mesure » vise celui qu'on cite
comme l'état **courant**.

## 23.7 ⚠️ ET LE SEUL HD DE LA SÉRIE EST MAINTENANT ANTÉRIEUR À SON SOCLE

`s1-hd.mp4` : 13:56:33. `lim_ecrans.py` : 14:56:41. Il était déjà périmé par la coupe à
venir ; il l'est doublement. ⭐ Ce qu'il garde et qui ne périme pas : **il a prouvé que
la chaîne HD rend juste. Il ne représente plus la source, il représente la chaîne.**

---

# 24. L'ÉTAT AU SOIR DU 06/12 — ET LE PIÈGE DU TOTAL QU'ON CROIT À JOUR

## 24.1 ⭐ L'ÉTAT, RECOMPTÉ DEUX FOIS SUR LES 12 JOURNAUX REFAITS

Fraîcheur : **12/12, 0 périmé, 0 incomplet**, le plus ancien journal à **14:59:13**.
Compté séparément par la production et par le chef, **identique au chiffre** :

| | |
|---|---|
| défauts francs | **5** — `s3` RECOUVREMENT + BAS · `s5` RECOUVREMENT + COULOIR-VIDE · `s6` COULOIR-VIDE |
| **sur les six paysages** | **0** |
| lignes à lire | **62** |
| `RAPETISSE` | **30 dont 5 sous 0,75** |
| autres | `AUDIT-AVANCE` 30 · `RETARD` 2 · `COULOIR-VIDE` 2 |

`e1` 1(0) · `e2` 1(0) · `e3` 1(0) · `e4` **4(0)** · `e5` 8(0) · `e6` 4(3) · `s1` 2(1) ·
`s2` 1(0) · `s3` 2(0) · `s4` 4(1) · `s5` 1(0) · `s6` 1(0).

⭐ Il ne reste **cinq** alarmes sous 0,75 dans toute la série : trois sur `e6`, une sur
`s1`, une sur `s4`. Et `e4`, qui en avait quatre le matin, est à **zéro**.

## 24.2 ⛔⛔ « 32 dont 6 · 64 lignes » EST FAUX — LIRE « 30 dont 5 · 62 lignes »

Le corps du commit **`40e5138f4`** porte « 32 dont 6 ». ⛔ C'est faux, et le corps d'un
commit ne se réécrit pas : **la correction est ici, et cette note est l'état de
référence.** ⭐ Un corps de commit est daté comme un journal — il dit ce qu'on croyait à
ce moment-là.

**La mécanique de la faute, et elle est la plus discrète de la journée.** La série a été
recomptée après `page_finale` (32 dont 6, 64 lignes). Puis la **troisième ligne** a été
appliquée, qui fait tomber deux alarmes d'`e4`. `e4` a été mesuré seul — **6 → 4** — et
ce 6 → 4 **n'a pas été reporté au total**.

> ⭐⭐⭐ **Un chiffre partiel juste ne met pas à jour le chiffre global.**
> Et il donne l'impression contraire : **on se croit à jour parce qu'on vient de
> mesurer**, alors qu'on a mesuré autre chose.

⛔ **Et le remède du § 23.6 ne suffisait pas.** Accrocher un chiffre à un commit règle
sa **provenance**, pas sa **justesse** : « 32 dont 6 à `f6ea5a38a` » était faux **pour**
`f6ea5a38a`, qui contient déjà les deux gestes.

> ⭐⭐ La règle complète, en deux temps : **recompter après le DERNIER geste, PUIS
> accrocher au commit.** Sans le recompte le chiffre est faux ; sans le commit il n'est
> pas vérifiable.

## 24.3 ⛔⛔ UNE SEULE NOTE, UNE SEULE NUMÉROTATION

Les § 15 à 23 ont été écrits par le chef au fil de la journée, et le fichier fait
désormais plus de 2 600 lignes. ⛔ **Deux récits du même geste dans un seul fichier, c'est
la fabrique à faux** — c'est exactement ce que la matinée a passé à défaire sur les trois
tableaux d'état empilés (§ 12.1, § 13.1 et leurs bandeaux).

⭐ Donc : on lit ce qui existe, **puis on ajoute à la suite**. Ce qui manque encore et
que seule la production a : le détail de ses gestes du lot B par chemin, ses mesures du
`page_finale` écran par écran, ce que les trois sondes ont montré sur `e1` et `e3`, et
les **17,89:1** / **6,57:1** des graduations posées sur la bande contournée.

## 24.4 CE QUI RESTE AU SOIR

- ⏳ **La question de l'écran de fin** (§ 18.3) est chez Frédéric et n'est pas revenue.
  ⛔ **Aucun des six paysages ne part en HD avant sa réponse.**
- ⏳ Les trois alarmes sous 0,75 d'`e6` — déjà tranchées au § 14.9 : trois `carte_choix`.
- ⏳ `s1` et `s2` : leurs coupes (§ 15.2), puis leur HD.
- ⏳ `s3` : une réécriture de 15,0 s, qui revient à Frédéric. `s4` `s5` `s6` : gelés.
- ⏳ L'aspect du contour sur les quatre couloirs de shorts (§ 23.3), **quand ils
  reviendront** — le calcul a écarté le risque de fusion, pas la question du goût.
- 🗄️ `s1-hd.mp4` : antérieur à son socle, donc périmé comme **source**. ⭐ Il reste la
  preuve que la chaîne HD rend juste.


# § 25 — CE QUE SEULE LA PRODUCTRICE AVAIT, 06/12/2026

⛔ Écrit en AJOUT pendant que le chef d'orchestre écrivait son § 24 : un `open('a')`
n'écrase rien, une réécriture complète du fichier aurait fait disparaître l'un des deux.
⭐ Ne contient QUE ce qui manquait aux §§ 15 à 24, vérifié par recherche avant d'écrire.

## 25.1 `page_finale` — LES SIX FACTEURS, ET L'INSTRUMENT QUI A DÉCIDÉ DU GESTE

Le récapitulatif est l'écran qui compte le plus — c'est le message à emporter — et les
SIX le rendaient réduit. Mesure avant / après (`f = 10,4 / pire`, lu dans les journaux) :

| épisode | avant | après |
|---|---|---|
| e1 `lim_reference`  | 0,756 | **1,000** |
| e2 `lim_operations` | 0,746 | **0,940** |
| e3 `lim_infini`     | 0,729 | **0,845** |
| e4 `lim_point`      | 0,703 | **0,850** |
| e5 `lim_asymptote`  | 0,706 | **1,000** |
| e6 `lim_defi`       | 0,710 | **1,000** |

⭐ **17 points coupés en deux lignes, aucun mot retiré**, aux frontières de sens. Le socle
accepte déjà une paire de lignes (`_point` lit un tuple) : `page_finale` n'a pas bougé.

⭐⭐ L'OUTIL : `manim/poste2/mesurer-page-finale-limites.py`. Il lit les six appels à
l'`ast` et mesure la **largeur rendue** des 30 points — jamais leur nombre de caractères,
parce que le socle porte lui-même la trace de la faute inverse (« j'ai comparé des
longueurs de chaînes là où il fallait comparer des LARGEURS RENDUES »).
⭐ **Son étalon est dans le script** : ses six `f` doivent tomber sur ceux des journaux.
Ils y tombent au millième. ⛔ S'ils n'y tombaient pas, ses autres chiffres ne vaudraient
rien — un instrument dit d'abord s'il mesure la même chose que la scène.

Les largeurs mesurées : **23 des 30 points dépassaient 10,4**, le pire étant
`e4 #4` à **14,802** (le cadre Manim fait 14,222 de large : ce point était plus large
que l'écran). e5 #1 14,725 · e6 #2 14,648 · e3 #4 14,267.

## 25.2 ⛔⛔ ET `page_finale` NE REGARDE QUE LA LARGEUR — AUCUN GARDE DE HAUTEUR

`bloc.arrange(DOWN, ...).move_to(P(-0.35, -0.2))`, sans `_dans_cadre`, sans `BAS`.
**Replier échange de la largeur contre de la hauteur, et rien ne l'aurait dit** : un bloc
trop haut serait sorti du cadre en silence, exactement comme un SVG coupe ce qui dépasse.

Donc le budget vertical a été mesuré AVANT de couper, et non supposé :
- le titre (`fs 44`, `to_edge(UP, buff=0.55)`) descend à **2,869** ;
- Ti Margo (`scale 0.6`, coin bas-droit) occupe **x ∈ [+5,317 ; +6,661]** et
  **y ∈ [−3,550 ; −1,870]** — son HAUT est à −1,870, pas à −2,35 comme je l'avais estimé
  à l'œil sur une image ;
- bloc centré à y = −0,2 → hauteur maximale **6,14** avant de toucher le titre.

Les six blocs finaux mesurent entre 4,04 et 5,06, donc hauts de 2,08 à 2,33 : plus de
0,5 sous le titre. ⭐ Et leurs dernières lignes n'atteignent pas +5,317, donc aucune ne
touche la mascotte — vérifié ligne par ligne, puis relu à l'image sur les six.

⚠️ MA PREMIÈRE CONCLUSION ÉTAIT FAUSSE, et la mesure l'a renversée : j'avais calculé de
tête que replier ferait déborder, parce que j'estimais les hauteurs courantes en pixels
sur une capture (2,94 u lues comme ~215 px au lieu de 176). **Une hauteur se demande à
l'objet, pas à une image.**

## 25.3 ⛔⛔ POURQUOI LES ÉNONCÉS D'`e4` NE POUVAIENT PAS S'ÉLARGIR — `bande_milieu`

Le remède de la maison pour une question trop étroite est écrit dans le socle :
« `largeur=6.0, xl=0.6` offre 4,10 ». `e4` est le seul des quatre à ne pas l'utiliser, et
ce n'est pas un oubli : **`bande_milieu()` fait `xm = min(cartes.left) − 0.25`**. La
colonne du milieu des écrans de RÉPONSE est donc bornée par le bord gauche des cartes.
Élargir la question de 4,1 à 6,0 et la ramener de 2,2 à 0,6 ferait passer cette colonne
de **4,26 à 2,70, soit −37 %** : on ne supprimerait pas le rapetisse, on le déplacerait
de la question vers la correction — et la correction d'`e4 04b` porte déjà deux notes de
deux lignes.

⭐ Et baisser la police ne donne rien, c'est arithmétique : à `fs_enonce` 28 au lieu de
32, le texte rapetisserait à 0,834 et rendrait **23,35** contre **23,36** aujourd'hui.
« C'est la réduction qui décide, pas la police » — le socle le dit, le calcul le confirme.

⛔ C'est ce qui rendait la **troisième ligne** (§ 24) nécessaire, et c'est pour ça que son
succès compte : les deux alarmes n'ont pas baissé, elles ont **disparu**.

## 25.4 CE QUE LES TROIS SONDES ONT MONTRÉ SUR `e1` ET `e3`

`manim/poste2/sonde-couloirs-1080p.py` porte TROIS classes, et pas une seule pour les
trois : les bandes n'ont pas la même hauteur — **26 px chez `e5`, ~105 px chez `e1` et
`e3`** en 1080p — et c'est justement la hauteur qui pouvait séparer leurs verdicts. ⛔ Une
sonde par géométrie, jamais une pour toutes.

Regardées à 1:1, après le contour : les trois rendent un **rectangle**, pas trois traits.
La crainte des « trois parallèles ambre » ne se vérifie sur aucune des trois.

⚠️ Sur `e1` et `e3`, la limite est y = 0 : la bande recouvre donc l'axe des abscisses et
ses graduations, ce qui était invisible à 1,17:1 et ne l'est plus. Mesuré plutôt que jugé :
**blanc 17,89:1 · violet du marcheur 6,57:1**, posés sur la bande — très au-dessus du
plancher de 4,5:1. ⭐ Le contour n'a pas créé ça, il l'a montré.

## 25.5 LES OUTILS DU LOT B, PAR CHEMIN — pour qu'ils ne meurent pas avec la session

- `manim/poste2/marques-limites-refaire.py` — refait les marques des SEULS clips écrits
  explicitement dans sa liste. ⛔ Il est né d'un détecteur de changement qui mentait :
  celui-ci inférait « le texte a changé » d'une marque au-delà du texte, ce qui ne détecte
  qu'un raccourcissement — il a raté les six clips RALLONGÉS et `07b` (« 50 » → « 70 »,
  même longueur). ⭐ Il REFUSE tout clip dont la dernière marque tombe avant 0,70 du WAV.
- `manim/poste2/mesure-entete-margo-short.py` — construit les objets réels du socle court
  avec les six vrais titres et imprime leurs cotes.
- `manim/poste2/mesure-larg-e6.py` — les largeurs naturelles des textes suspects d'`e6`
  contre leurs cotes.
- Les deux gardes muets posés dans `lim_ecrans_short.py` : `_mord_margo()` (seuil franc +
  une ligne de frôlement en minuscules, `ECART_MARGO = 0.12`) et le contrôle badge/titre
  (`ECART_BADGE = 0.08`). ⭐ Ils CRIENT, ils ne déplacent rien — et dès la première passe
  complète ils ont sorti **trois défauts francs que rien ne voyait**, tous sur `s3` et
  `s5`, c'est-à-dire exactement les deux seuls titres à deux lignes.


# § 26 — L'ÉCRAN DE FIN, ET CE QUE LA MESURE A DIT, 06/12/2026

## 26.1 ⭐ L'ÉTAT DES DOUZE, AVEC SON MODE

Mode : dry run `-ql` (480p15 paysage · 854p15 short), `AUDIT=1 BORDS=1 --dry_run`,
**marques DÉSARMÉES** (`MARQUES_EXIGEES=0`). ⛔ Dans ce mode les zéros de `RETARD`,
`AUDIT-AVANCE`, `AUDIT-TARD` et `AUDIT-ABSENT` ne valent RIEN : l'instrument le dit
lui-même, ils sont muets par construction tant que `fichier_marques` vaut `None`.

Recompté par `RELIRE=1` sur les 12 journaux — 10 du dry run de 16:43–16:46 (après la
correction de l'écran), s1 et s2 du dry run du chef de 16:59–17:00 (après ses coupes) :

| | |
|---|---|
| écrans | **126 / 126** (15 × 6 + 6 × 6), aucun épisode mort |
| défauts francs | **5** — s3 (`RECOUVREMENT` + `BAS` 0,313), s5 (`RECOUVREMENT` + `COULOIR-VIDE`), s6 (`COULOIR-VIDE`) |
| | ⭐ **0 sur les six paysages, 0 sur s1, 0 sur s2** |
| lignes à lire | **62** |
| `RAPETISSE` | **30, dont 5 sous 0,75** — e1 1(0) · e2 1(0) · e3 1(0) · e4 4(0) · e5 8(0) · e6 4(3) · s1 2(1) · s2 1(0) · s3 2(0) · s4 4(1) · s5 1(0) · s6 1(0) |
| familles | 18 / 18 |
| fraîcheur | **12 / 12 · 0 périmé · 0 incomplet** ; socles 16:42:38, plus ancien journal 16:43:18 |

⭐ **ET LE LIBELLÉ NEUF EST VÉRIFIÉ À L'EXÉCUTION, PAS LU DANS LA SOURCE** :
`grep "Text('ou sur YouTube')"` sur les 12 journaux donne **12**, et
`Text('Abonne-toi !')` donne **0**. La correction d'un seul écran de socle atteint bien
les douze épisodes — c'est la règle « générateurs exécutés, pas lus ».
⭐ Aucune alarme, d'aucune famille, ne porte sur `11-abonne` ni sur `04-abonne` :
`BORD 0` partout, et pas un `RAPETISSE` sur l'écran de fin.

## 26.2 ⭐⭐ UN DRY RUN NE TOUCHE JAMAIS `media-lim` — IL EST ISOLÉ PAR CONSTRUCTION

`dry-limites.sh` ligne 79 : `MEDIA_DRY="${MEDIA_DRY:-${TEMP:-/tmp}/eleveai-dry-limites-$$}"`.
Chaque dry run se fabrique **son propre `media_dir` jetable dans `TEMP`**, et le script
l'annonce comme « UNE CORRECTION PAYÉE » (ligne 59). Donc :

- ⭐ un dry run **peut** tourner pendant qu'une autre session rend des planches ou du
  HD sur `media-lim` : le conflit « deux Manim dans le même `media_dir` » ne peut pas
  l'atteindre. Le commentaire de `RELIRE=1` le dit en propres termes : « pour remesurer
  les douze sans mettre un Manim en vol pendant qu'une autre session rend ».
- ⛔ **planches et HD, eux, écrivent bien dans `media-lim`** : pour ceux-là l'interdit
  vaut en entier.
- ⭐ Et `RELIRE=1` ne lance aucun Manim du tout : il recompte les journaux. C'est le
  geste à faire quand une autre session tient la machine.

## 26.3 ⭐⭐ POURQUOI AUCUN DES 18 CONTRÔLES NE POUVAIT VOIR « Abonne-toi ! »

Deux raisons **indépendantes**, et il faut les deux pour comprendre le silence :

1. `AuditSynchro._auditer` (`manim/canvas_proportion.py:456`) boucle sur
   `_NB.findall(s)` : il ne compare à la voix que les **NOMBRES** du texte affiché.
   Les **MOTS** ne sont jamais confrontés. Un libellé peut donc contredire la voix
   indéfiniment. ⛔ Vérifié sur le CODE, pas sur son docstring.
2. Et même pour un nombre, l'audit est **muet sans marques** (26.1).

⭐ Le correctif referme l'angle pour cet écran précis : le libellé affiché est désormais
**la même chaîne** que l'extrait de `au_mot`. Si la voix rebouge, le rendu mourra en
`ValueError` au lieu de mentir. ⚠️ C'est la même famille d'angle mort que la courbe
traversant l'étiquette « temps (min) » d'e4 : l'instrument compare les textes entre eux,
jamais un texte à ce qui l'entoure.

## 26.4 ⚠️⚠️ LE DÉFAUT N'ÉTAIT PAS CONFINÉ À CETTE SÉRIE — 26 NOTIONS AILLEURS

Mesure du 06/12, instrument : 1 826 scripts indexés sous `manim/`. Le dépôt compte
**2 238** fichiers de voix : **448 au nouveau standard** (« ou sur YouTube »), **1 295 à
l'ancien** (« abonne-toi »), **0 qui disent les deux**. ⭐ Donc les écrans qui écrivent
encore « Abonne-toi ! » ne sont PAS tous en défaut : pour les 1 295, la voix le dit
encore. Mais le croisement écran × voix donne, **hors cette série, 26 notions en six
séries** : `6e-angle-relations` (1), `6e-bissectrice` (4), `6e-cercle` (6),
`6e-distance` (4), `6e-mediatrice` (5), `terminale-exp` (6) — toutes via
`fin_commune.ecran_fin`, dont le libellé est en dur à la ligne 204.

⚠️ **26 est un PLANCHER** : 405 clips du nouveau standard (`margo-*`, `idriss-*`,
`metiers-*`) ne suivent pas la convention de nommage qui permet de retrouver leur
script — ils ne sont ni innocents ni coupables, ils ne sont **pas mesurés**.
⛔⛔ **ET LA PREMIÈRE VERSION DE CE CHIFFRE DISAIT 21.** Mon filtre écartait les dossiers
de rendu par `if "media" in str(chemin)` — et « media » est un morceau de
**« mediatrice »**. Dix scripts étaient donc hors de l'index, en silence, et l'instrument
rendait un total comme s'il avait tout regardé. ⭐ Il faut lire le « 1 826 » à côté du
« 26 », sinon le 26 ne veut rien dire.

⛔ Rien n'a été touché hors territoire. Le détail est dans la note de passation
`SIGNAL-ecran-abonne-fin_commune.md` du dossier partagé, avec le geste proposé — un
libellé qui **suit la voix du clip** plutôt qu'une substitution en dur, qui casserait
les 1 295.

## 26.5 LE REFUS POSÉ SUR `temps-de-lecture-limites.py` (commit `69aee7c84`)

`TEXTE_ABONNEMENT` y était une copie à la main du texte du socle, et elle disait encore
« Abonne-toi ! » : l'outil mesurait le temps de lecture d'un écran qui n'existe plus,
sans une alarme. C'est le **troisième** accident de cette famille (une liste à la main à
côté de sa source), donc pas une quatrième note mais un **REFUS** : il relit les deux
socles et s'arrête si la copie a dérivé.
⭐ Éprouvé dans les deux sens — muet sur l'état juste, il crie sur une liste
volontairement fausse. ⚠️ Il cherche la chaîne **entre guillemets** (`"Abonne-toi !"`) :
sans eux, l'ancien libellé cité dans un COMMENTAIRE du socle suffirait à l'acquitter.

## 26.6 ⛔⛔ LES 26 SONT DÉJÀ SERVIES — ET LE 26 EST CONFIRMÉ PAR DEUX CHEMINS

Ajouts du chef d'orchestre, 06/12 à 17 h 40, qui ferment le § 26.4 :

- ⭐⭐ **Second croisement, mené dans l'AUTRE SENS** : script → voix, en partant des
  **APPELS** à l'écran commun (`ecran_fin_2611`, `ecran_finale`, `fin_commune`) et non
  de l'import. Sur **696 scripts** qui passent par cet écran : **667 justes, 26
  menteurs, 3 sans `nom_voix` lisible**. Mêmes six séries, même répartition que mon
  croisement voix → script. ⭐ **Deux instruments indépendants, même nombre** — c'est ce
  qui rend le 26 croyable, pas sa précision.
- ⭐ Et partir des APPELS règle mes « 405 non conclus » : `cercle_defi.py` **hérite** de
  l'écran commun au lieu de l'importer, donc un croisement qui cherche un import ne voit
  rien. ⚠️ La leçon vaut au-delà d'ici : chercher un `import` ne mesure pas l'usage d'un
  socle dont on hérite.
- ⛔⛔ **LES 26 SONT DÉJÀ SERVIES, TOUTES. Zéro en attente.** Le défaut est **en ligne**,
  pas en atelier. Ça ne change pas le geste (un libellé qui suit la voix du clip, jamais
  une substitution en dur) ; ça change son urgence, et c'est posé à Frédéric.

## 26.7 ⚠️ UN DRY RUN NE CORROMPT RIEN, MAIS IL N'EST PAS GRATUIT PENDANT UN HD

Mesuré par le chef pendant le rendu HD d'`e2` : ses propres croisements ont mangé le
processeur et **ralenti le rendu**. Donc la règle complète, en deux morceaux qu'il ne
faut pas confondre :

- ⭐ **Correction** (§ 26.2) : un dry run est isolé par construction — son `media_dir`
  jetable est dans `TEMP`, il ne peut pas corrompre `media-lim`. L'interdit « un seul
  Manim par `media_dir` » ne le concerne pas.
- ⚠️ **Mais le temps machine est partagé**, lui. Un HD de paysage coûte ~9 minutes ;
  tout ce qui tourne à côté les allonge. ⛔ Donc on garde les remesures pour les creux
  annoncés, non parce qu'elles abîmeraient quelque chose, mais parce qu'elles coûtent.
- ⭐⭐ Et la leçon de méthode, que le chef pose lui-même : **il avait interdit par le NOM
  de l'outil au lieu de lire ce qu'il fait.** « Dry run » sonnait comme « rendu », donc
  comme un conflit de `media_dir`. Un interdit se pose sur un comportement mesuré, pas
  sur un nom.

## 26.8 ⭐⭐ LE DERNIER MAILLON : LA PLANCHE EST TIRÉE DU `-ql`, ET CE N'EST PAS LUI QU'ON ENVOIE

Geste du 06/12 à garder **pour toutes les séries**, demandé par le chef d'orchestre. La chaîne
de la maison prouvait **source → journal → planche**. Elle ne prouve rien sur le fichier qui
part : entre le `-ql` et le HD il y a un rendu entier, donc tout ce qui est vrai du brouillon
est une PRÉSOMPTION sur le livré — et c'est le livré que l'élève regarde.

Les quatre mesures à prendre sur le MP4 lui-même, les huit de cette série les ont passées :

| contrôle | sur les 8 HD |
|---|---|
| durée du conteneur **et des deux pistes** séparément (`ffprobe`) | audio terminé **1,66 à 2,07 s avant** la vidéo — aucune queue sonore ne déborde |
| MP4 **postérieur à tous ses socles** | oui : socles 16:42:38, plus ancien HD `e1` 17:03:56 |
| **format** — ⛔ un 9:16 exige `-r 1080,1920` même en `-s` | 6 × 1920×1080, 2 × 1080×1920 |
| **regarder la dernière image** (ou l'écran modifié) | `e1` et `s1` : écran de fin juste, rien de coupé |

Durées livrées : e1 644,37 · e2 645,58 · e3 637,03 · e4 758,58 · e5 698,03 · e6 717,18 ·
**s1 117,03** · **s2 116,30**. Total 4 334,1 s (72,2 min), 234 Mo.

## 26.9 ⛔⛔ DEUX SEUILS QUI PORTENT LE MÊME NOM NE SONT PAS LE MÊME SEUIL

La porte à **116,0 s est RETIRÉE** (le chef, commit `2e8072cf2`, § 17.7 de sa note). Dans un
seul compte rendu il rappelait cette porte **et** livrait deux shorts au-dessus (117,03 et
116,30) sans la trancher : laissée tomber **par omission**. ⭐ C'est « relire son ordre contre
lui-même », et ça vaut aussi pour un compte rendu.

⭐⭐ **Et la vraie raison du retrait n'est pas que l'estimation était large** — un seuil large ne
coûte rien. C'est qu'**une marge de prédiction protège une décision prise AVANT la mesure**, et
que la chaîne mesure désormais le fichier livré. Deux choses distinctes portaient un seul nom :

- **BARRIÈRE DE LIVRAISON : 118,0 s au `ffprobe` sur le MP4 qui part.** La seule qui décide.
  s1 **+0,97 s** · s2 +1,70 s : les deux passent.
- **CIBLE D'ÉCRITURE : 117,0 s prédite** par `voix + 9,85` (au lieu de 116,0) — dix fois la
  dérive mesurée : assez pour ne pas rendre en vain, pas assez pour manger du contenu.

⚠️ **La marge de s1 est MINCE, 0,97 s, et on l'écrit plutôt que de la taire.** Elle tient parce
qu'aucun maillon ne ré-encode après nous. ⛔ Si la mise en ligne ré-encode un jour, ce chiffre
redevient un risque.

⚠️ Et « mesure sur le rendu réel : 116,93 s » désignait le `-ql` : réel, mais pas livré. **Une
durée se donne avec son FORMAT, comme un démarrage avec son MODE.** La dérive `-ql` → HD vaut
0,05 à 0,08 % de la durée, constante sur 8 paires — 0,10 s sur un short de 117 s, 0,32 à 0,59 s
sur un paysage de 637 à 758 s. ⛔ Le seuil de 2 s de `controler-hd-limites.py` n'est pas
resserré pour autant : huit paires ne font pas un étalon, et un seuil large ne coûte rien.
