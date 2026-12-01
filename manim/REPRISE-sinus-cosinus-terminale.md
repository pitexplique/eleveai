# Série « Fonctions sinus et cosinus » — terminale spé

**Chantier ouvert le 27/11/2026 par Frédéric. Rien n'est produit à ce jour.**
Note de cadrage : elle existe pour que la session qui produira la série parte de ce qui a
été décidé, et non de ce qu'elle devine.

---

## 1. Le trou, mesuré

`fonctions_sinus_cosinus` est l'une des **16 notions de terminale spé sans aucune vidéo**.
Ses 4 micro-compétences n'ont **ni cours, ni short** — contrairement à `continuite_tvi`
qui avait au moins ses accroches. Sur la page du coach, les 4 lignes n'affichent aucun
bouton vidéo, ni le rouge « ▶ Vidéo », ni la petite case verticale.

| # | micro_id | libellé affiché à l'élève |
|---|---|---|
| 1 | `trigo_equation_cos` | Résoudre cos x = a ou sin x = a sur un intervalle |
| 2 | `trigo_inequation_cos` | Résoudre cos x ⩾ a ou sin x ⩾ a sur [−π ; π] |
| 3 | `trigo_etude_fonction` | Étudier une fonction construite avec sin et cos (dérivée, variations, extremum) |
| 4 | `trigo_primitives` | Primitiver et intégrer sin(ax+b) et cos(ax+b) |

⚠️ Dans le tableau ci-dessus le libellé du micro 2 est recopié **du catalogue**, qui écrit
`⩾`. ⛔ Ce glyphe (U+2A7E) **ne se rend pas dans la police des vidéos** : il sort en carré
vide, et ni le dry run ni l'audit ne le voient. Dans les scènes, écrire `≥` (U+2265).
Même piège pour `⩽` → `≤`.

## 2. Ce que Frédéric a demandé

- **4 paysages et 4 shorts** — un de chaque par micro-compétence.
- ⭐⭐ **« Il faudra bien montrer en animation les valeurs du cercle. »** Le cercle
  trigonométrique et ses valeurs remarquables doivent être **animés**, pas affichés comme
  un tableau figé. C'est l'exigence pédagogique de cette série : l'élève doit voir d'où
  viennent les valeurs, pas les lire. Elle vaut pour les paysages comme pour les shorts,
  et c'est elle qui distingue cette série d'un simple cours filmé.

## 3. L'ordre des travaux

Cette série vient **après** le chantier « rendre le coach robuste », décidé le même jour.
Ne pas l'ouvrir avant que le chef d'orchestre le dise.

## 4. Ce qui sert de modèle

La série `continuite_tvi`, finie le 27/11 dans la journée : 5 paysages écrits, mis en
voix, synchronisés, rendus, illustrés, envoyés sur R2, déclarés au registre et branchés au
coach. Sa note, `manim/REPRISE-continuite-tvi.md`, est le meilleur patron disponible —
méthode, structure d'un épisode, gabarit d'écran, et la liste des pièges payés ce jour-là.

⭐ Les instruments écrits pour elle resservent ici, dans `manim/poste2/` :
- `verifier-accroches-continuite-tvi.py` — une carte ne doit pas être réfutable en se
  rappelant le titre ou l'accroche mot pour mot ;
- `colonne-ne-donne-pas-la-reponse.py` — ni en lisant la colonne du même écran ;
- `controler-maths-*.py` — les affirmations chiffrées **recalculées**, pas relues ;
- `planches-tvi.sh` et `fraicheur-planches.py` — une planche ne sait pas que son script a
  bougé : forcer `PYTHONIOENCODING=utf-8`, effacer le MP4 avant le rendu, et refuser toute
  planche dont le MP4 est plus vieux que son script.

## 5. Les règles qui ne se discutent pas

- ⛔ Pas de rendu HD sans avoir **regardé la planche `-ql` à l'image**. Tout se contrôle en
  `-ql` ; le HD seulement quand on est certain.
- ⛔ Jamais `node scripts/generer-videos-r2.mjs` : il efface du registre toute vidéo non
  déclarée. Les clés s'écrivent **à la main**, avec `short` correctement renseigné — c'est
  ce champ, et non la forme de l'URL, qui décide de ce que l'élève reçoit.
- ⛔ Aucune publication YouTube, sans exception.
- ⛔ Les lignes de coach s'écrivent **après** le déploiement, une fois les URL appelées et
  le 200 obtenu. Une ligne écrite avant donne un bouton mort.
- ⛔ Le verrou de rendu HD est partagé (`%TEMP%/eleveai-rendu-hd.lock`) : une seule série
  en rendu à la fois sur la machine, et on ne force jamais un verrou trouvé pris.

---

# 6. LE CERCLE — la décision prise AVANT d'écrire le premier épisode (29/11/2026)

C'est l'exigence de Frédéric : « il faudra bien montrer en animation les valeurs du
cercle. » Elle ne se satisfait pas d'un tableau de valeurs qui paraît à l'écran. Elle
demande que **l'élève voie d'où vient chaque valeur**. Le cercle est donc décidé ici,
une fois, et les quatre épisodes le réemploient sans le redessiner autrement.

## 6.1 À quoi il ressemble

Un repère centré dans la **moitié gauche** de l'écran (le reste de l'écran est la colonne
de texte, convention `col()` du socle), rayon 1 à l'échelle, **1,6 unité Manim de rayon**
dessiné. Dessus, dans l'ordre d'apparition :

| | ce qu'on voit | couleur |
|---|---|---|
| le cercle | un trait fin, tracé une fois par `Create` | gris clair |
| l'axe horizontal | **l'axe des cosinus** — il porte la graduation 1/2, √2/2, √3/2 | bleu |
| l'axe vertical | **l'axe des sinus** — même graduation | vert |
| le point I | le départ, en (1 ; 0) | blanc |
| le point M | **il tourne** : c'est lui tout le film | ambre |
| l'arc de 0 à l'angle | il **se construit** derrière M, il ne paraît pas | ambre |
| la projection de M sur l'horizontale | pointillés qui **descendent**, puis un segment épais de O au pied | bleu |
| la projection de M sur la verticale | pointillés qui **glissent**, puis un segment épais | vert |

⭐ **Le code couleur est une convention de la série, et il tient les quatre épisodes** :
**bleu = cosinus = horizontal**, **vert = sinus = vertical**, **ambre = l'angle**,
rouge = l'erreur. Un élève qui a vu E1 lit E4 sans réapprendre à regarder.

## 6.2 Comment il s'anime — et c'est là qu'est la réponse à Frédéric

⛔ **Aucune valeur remarquable n'est jamais écrite avant d'avoir été construite.** Le
geste est toujours le même, en trois temps :

1. **M tourne** jusqu'à l'angle (un `ValueTracker` et des `always_redraw` : l'arc, les
   deux pointillés, les deux segments suivent tout seuls) ;
2. **la figure qui PROUVE la valeur paraît** sur le cercle — et c'est le cœur :
   - en **π/3** : le **triangle équilatéral** O, M, et le symétrique de M par l'axe
     horizontal. Ses trois côtés valent 1, donc le pied de M est au **milieu** de [OI] :
     cos π/3 = 1/2. On le voit, on ne le lit pas ;
   - en **π/4** : le **carré** de côté cos π/4 posé sur O — les deux projections sont
     **égales**, la diagonale vaut 1, donc chacune vaut √2/2 ;
   - en **π/6** : le **même triangle équilatéral, couché** — la projection verticale est
     la moitié du côté : sin π/6 = 1/2 ;
3. **alors seulement** la valeur s'écrit, sur l'axe, à l'endroit du segment.

⭐⭐ Et la conséquence pédagogique, qui est la raison d'être de la série : **π/3 et π/6 ne
sont pas deux valeurs à retenir, c'est le même triangle regardé deux fois.** Debout il
donne cos π/3 = 1/2, couché il donne sin π/6 = 1/2. L'animation le montre en faisant
basculer le triangle — un seul `Rotate`.

## 6.3 Le fil des quatre épisodes — le même cercle, un geste de plus à chaque fois

| | ce que le cercle fait de neuf | ce que l'élève y lit |
|---|---|---|
| **E1** `trigo_equation_cos` | une **droite** verticale `x = a` (ou horizontale `y = a`) traverse le cercle | une équation, ce sont les **points d'intersection** |
| **E2** `trigo_inequation_cos` | la droite devient une **frontière**, et un **arc** s'épaissit du bon côté | une inéquation, c'est un **arc** — puis un intervalle |
| **E3** `trigo_etude_fonction` | les **deux segments** (cos et sin) sont comparés pendant que M tourne ; le cercle se **déroule** vers la courbe à droite | le **signe de la dérivée** est une inéquation sur le cercle |
| **E4** `trigo_primitives` | quatre étiquettes aux quatre points cardinaux — `sin`, `cos`, `−sin`, `−cos` — et **dériver est un quart de tour** | primitiver, c'est **tourner à l'envers** : d'où vient le moins |

⭐⭐ **La roue de E4 est la trouvaille de ce tour, et elle vaut d'être écrite ici.** Aux
angles 0, π/2, π, 3π/2 on pose `sin`, `cos`, `−sin`, `−cos`. **Dériver = +π/2** :
sin → cos ✓, cos → −sin ✓, −sin → −cos ✓, −cos → sin ✓. Les quatre règles sont *un
seul* geste. Et **primitiver = −π/2**, donc une primitive de sin se lit en reculant d'un
quart de tour : on tombe sur **−cos**. Le signe moins que tout le monde oublie n'est plus
à retenir, il se voit tourner.

## 6.4 Ce que le cercle ne fera PAS

- ⛔ **Pas de tableau de valeurs remarquables.** Jamais, dans aucun des huit épisodes.
  Une valeur est sur son axe, posée par sa figure. C'est tout.
- ⛔ **Pas de degrés.** La série est en radians, et un angle en degrés dans un coin
  rouvrirait une conversion qui n'est pas la compétence visée.
- ⛔ **Pas de cercle en 3D, pas de perspective.** Le socle de la série espace existe
  pour ça et il sert une série en production : on n'y touche pas.
- ⚠️ **Pas de valeur en π/12 ni en 2π/5.** Les figures qui les prouvent n'existent pas à
  ce niveau : une valeur sans sa figure serait une valeur lue, et c'est exactement ce que
  cette série refuse.

---

# 7. Les décisions de ce tour, et pourquoi

## 7.1 ⭐⭐ TROIS cartes de choix, pas quatre — c'est une MESURE

Mesuré, pas préféré, et la mesure est celle de la série continuité (`REPRISE-continuite-tvi.md`
§ 2) : `q_tete` boucle sur `zip("ABC", choix)`, et **`zip` tronque en silence**. Une
quatrième carte écrite dans une voix ne serait jamais affichée, et rien ne le dirait.
`q_montrer_choix` va de même chercher `"A : "`, `"B : "`, `"C : "` dans le texte de la
voix : un `D : ` ne serait jamais cherché. **Les 12 questions de cette série ont donc
3 propositions**, et la règle de fond — elles s'excluent mutuellement — est vérifiée une
par une au § 9.

## 7.2 Les identifiants, les chemins, le socle

| | choix | raison |
|---|---|---|
| id paysage | `terminale-trigo-equation-cos`, `terminale-trigo-inequation-cos`, `terminale-trigo-etude-fonction`, `terminale-trigo-primitives` | la règle de la maison : `terminale-` + le `microId`, tirets au lieu des tirets bas |
| id short | le même, suffixé `-short` | convention des shorts de terminale déjà au registre |
| fichier R2 | `terminale/maths/analyse/<slug>/eleveai-maths-<id>.mp4` | `analyse` est le dossier ouvert par la série continuité, et la trigonométrie des fonctions en est |
| `renvoie_vers` | le short renvoie vers son paysage ; le paysage ne renvoie vers rien | ce sont les shorts qui appellent un cours, pas l'inverse |
| ceinture | paysage **verte**, short **blanche** | comme les 12 épisodes de terminale spé et leurs shorts déjà au manifeste |
| socle d'écran | **un socle NEUF**, `manim/poste2/trigo_ecrans.py` | ⛔ `analyse_ecrans.py` sert la série continuité, **en production depuis le 27/11** : la règle de la maison interdit d'y toucher. Et ce socle-ci dessine ce qu'aucun autre ne dessine : un cercle trigonométrique animé, ses figures de preuve, ses arcs. Il est **recopié** de `analyse_ecrans.py` (convention terminale : recopiés, rien importé), ce qui garde ses neuf défauts déjà payés |

## 7.3 ⛔⛔ Le glyphe du micro 2 : la note de cadrage avait tort, et c'est mesuré

La note de cadrage (§ 1) annonçait que **le catalogue** écrit `⩾` (U+2A7E), le glyphe qui
sort en carré vide. **C'est faux, et vérifié octet par octet** :

```
python -X utf8 -c "s=open('lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts',encoding='utf-8').read(); i=s.find('trigo_inequation_cos'); print([hex(ord(c)) for c in s[i:i+200] if ord(c)>0x2000])"
→ ['0x2265', '0x2265', '0x2212']
```

`lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts` écrit **`≥` (U+2265)**, le
bon. C'est **la note de cadrage elle-même** qui a introduit `⩾` en recopiant le libellé,
et qui a ensuite accusé le catalogue.

⭐ **La règle reste entière et elle est tenue** : dans les scènes on écrit `≤` et `≥`, et
`trigo_ecrans.EcransTrigo.t` **refuse** les deux mauvais glyphes, message à l'appui.
⛔ **Mais sa justification était fausse**, et c'est la leçon : *une note qui recopie un
libellé devient une source, et une source fautive accuse l'original.* Le libellé officiel
se relit dans le catalogue, jamais dans une note.

## 7.4 Les centres d'intérêt, tous ouverts à la tranche 15-18

Lus dans `lib/videos/centres-interet.ts` (liste **fermée**) : `sport` (E1),
`meteo-climat` (E2), `musique` (E3), `corps-sante` (E4) — les quatre portent `"15-18"`
dans leurs `tranches`.
⚠️ `node scripts/verifier-centres-age.mjs <manifeste>` se relance au moment de la fiche,
pas avant.

## 7.5 ⭐ La place de la bonne réponse, tirée

`python -X utf8 manim/poste2/tirage-lettres-sinus-cosinus.py` (graine **2911**, retenu au
325ᵉ essai) :

| épisode | `04` | `07` | short |
|---|---|---|---|
| E1 · `trigo_equation_cos` | **A** | **B** | **C** |
| E2 · `trigo_inequation_cos` | **B** | **C** | **B** |
| E3 · `trigo_etude_fonction` | **A** | **C** | **A** |
| E4 · `trigo_primitives` | **C** | **A** | **B** |

**A 4 · B 4 · C 4** sur 12 questions. Quatre contraintes tenues, dont celle que
`manim/REGLES.md` ne voit pas : **aucune lettre plus de deux fois dans une même colonne**
(sinon un élève qui répond toujours A à la première question gagne 80 %, ce qui est
arrivé au premier tirage de la série continuité). Et jamais deux fois la même lettre de
suite dans l'ordre de production.

## 7.6 ⭐⭐ La devinabilité par la LONGUEUR, mesurée carte par carte

Le piège : si la bonne réponse est systématiquement la plus longue, l'élève gagne sans
rien savoir. Mesuré sur les 12 questions (§ 9, colonne « longueurs ») — **la bonne
réponse n'est la plus longue dans aucune des 12**. Deux cas ont été réécrits pour ça :

- **E3 `07`** : la bonne (« sur [0 ; 2π/3] et [4π/3 ; 2π] », 29 car.) était la plus
  longue. Le leurre A a été allongé à « partout, car 1 + 2 cos x reste > 0 » (34 car.) —
  et c'est un **meilleur leurre** : il porte sa fausse justification, celle qu'un élève
  écrit vraiment.
- **E4 short** : la question était « une primitive de sin(4x) », dont la bonne réponse
  (« −(1/4) cos(4x) ») dépassait son leurre d'un seul caractère — le signe moins, qui
  *est* la réponse. Changée pour une intégrale : « ∫ de 0 à π/2 de cos x », bonne réponse
  « 1 » contre « 0 » et « π/2 ».

⛔ Et ce que la mesure ne voit pas : elle compte des caractères, pas de la plausibilité.
Un leurre court et absurde reste un mauvais leurre même quand la longueur est bonne.

---

# 8. Le gabarit — 15 clips pour un paysage, 6 pour un short

**Paysage** (le modèle terminale, inchangé) : `00-garde` · `01-situation` · `02-idee` ·
`03-theoreme` · `04-question` · `04b-reponse` · `05-appliquer` · `06-piege` ·
`07-question` · `07b-reponse` · `08-rediger` · `09-defi` · `09b-correction` ·
`10-finale` · `11-abonne`.

**Short** (9:16, le modèle des shorts de terminale) : `00-accroche` · `01-image` ·
`02-question` · `02b-reponse` · `03-commentaire` · `04-abonne`.

⭐ **Trois lignes de question à l'écran au MAXIMUM** — à quatre, le bas des cartes descend
sur Ti Margo et lui coupe la tête (boîte mesurée x ∈ [5,54 ; 6,66], y ∈ [−3,55 ; −2,15]).
⭐ **La question dit à l'écran exactement ce que la voix dit, mot pour mot.**
⭐ **`02-idee` traite un AUTRE cas que `04-question` et que `07-question`** — contrôlé
épisode par épisode au § 9. ⛔ Aucun instrument ne le voit.
⭐ **Les chapitres de réponse nomment le GESTE, jamais le verdict** : les chapitres
partent verbatim dans la description YouTube, et « Réponse : deux solutions » se lirait
sans ouvrir la vidéo. Ici : « Réponse : lire l'intervalle sur l'arc ».
⭐ Un `04-question` finit par « Mets pause, et choisis ! », un `09-defi` par « Mets pause,
et cherche ! » : c'est sur ces mots que l'écran bascule.
⭐ **Le paysage ne rejoue jamais l'exemple de son short** — table de contrôle au § 9.6.

---

# 9. LE MANIFESTE DES 8 ÉPISODES

> Les chapitres sont donnés **sans horodatage** : les instants viennent du journal du
> rendu HD, et il n'y a pas de rendu HD à ce tour. L'ordre et les libellés sont figés.
> ⛔ Ce manifeste est la **source unique** : les voix, les scènes et les instruments le
> lisent, ils ne le recopient pas.

---

## 9.1 E1 · `terminale-trigo-equation-cos`

**Micro** : `trigo_equation_cos` — Résoudre cos x = a ou sin x = a sur un intervalle.
**Centre** : `sport`. **Contexte** : Maëva s'entraîne sur la piste cyclable de Saint-Paul ;
un réflecteur est fixé sur un rayon de sa roue, et sa hauteur au-dessus du sol monte et
descend à chaque tour.
**Script** : `manim/scripts/terminale/trigo_equation_cos.py`, scène `TrigoEquationCos`.

**Titre** : *Le réflecteur passe, et repasse — Résoudre cos x = a · Tle spé*

**Accroche** :

> Sur la roue de Maëva, un réflecteur. À chaque tour il monte, redescend, et repasse
> deux fois par la même hauteur. Le cercle trigonométrique, c'est exactement cette roue :
> un point qui tourne, et deux nombres qui le suivent — son ombre sur l'horizontale, son
> ombre sur la verticale. Résoudre une équation, c'est alors tracer une droite et
> regarder où elle coupe le cercle.
>
> Dans cette vidéo :
> • le cercle, son point mobile, et ses deux ombres : cosinus en bas, sinus sur le côté
> • les valeurs remarquables **construites** — le triangle équilatéral et le carré, pas
>   un tableau
> • la droite qu'on trace, et les points où elle rencontre le cercle
> • la symétrie du cosinus par rapport à l'axe horizontal, celle du sinus par rapport à
>   l'axe vertical
> • et l'intervalle, qui décide à la fin de ce qu'on garde
>
> Deux questions-pauses et un défi corrigé. Entraîne-toi sur eleveai.fr

**Les écrans** :
- `01-situation` — la roue de Maëva, le réflecteur, sa hauteur tracée à droite. Le
  réflecteur **devient** le point M du cercle (un seul `Transform`).
- `02-idee` — **cas 1** : `cos x = 1/2` sur [0 ; 2π]. La droite verticale passe par 1/2
  sur l'axe des cosinus, coupe le cercle en **deux** points, symétriques par l'axe
  horizontal : π/3 et 5π/3. ⭐ Le **triangle équilatéral** paraît et donne cos π/3 = 1/2
  avant qu'aucun nombre ne soit écrit.
- `03-theoreme` — la règle, en deux lignes : pour **cos**, les solutions sont x₀ et −x₀
  (symétrie par l'horizontale) ; pour **sin**, x₀ et π − x₀ (symétrie par la verticale).
  Et le **carré** qui donne √2/2 en π/4, puis le triangle **couché** qui donne
  sin π/6 = 1/2 : la même figure que l'écran précédent, basculée.
- `05-appliquer` — **cas 3** : `cos x = −√3/2` sur [−π ; π] → 5π/6 et −5π/6. La droite est
  à gauche de O : un cosinus négatif, c'est une ombre du côté gauche.
- `06-piege` — deux pièges : `cos x = 3/2` n'a **aucune** solution, la droite ne rencontre
  pas le cercle ; et **l'intervalle décide** — `cos x = 1/2` sur [0 ; π] n'en a qu'**une**,
  parce que 5π/3 n'est pas dans [0 ; π].
- `08-rediger` — la copie : « cos(π/3) = 1/2, et cos est symétrique par rapport à l'axe
  horizontal : les solutions sont π/3 et −π/3, modulo 2π. Dans [0 ; 2π], on garde π/3 et
  −π/3 + 2π = 5π/3. » On **nomme** l'angle de référence, la symétrie, puis l'intervalle.
- `09-defi` / `09b` — **cas 5** : `sin x = −1/2` sur [−π ; π]. Réponse : **−π/6 et −5π/6**
  — un sinus négatif, deux ombres sous l'axe horizontal, et 7π/6 qu'il faut ramener dans
  l'intervalle en retirant 2π.

**Question 1 (`04`) — cas 2** : « sin x = √2/2 sur [0 ; π]. Les solutions sont : »

| | proposition | long. | |
|---|---|---|---|
| **A** | π/4 et 3π/4 | 11 | ✅ **bonne réponse** |
| B | π/4 seulement | 13 | |
| C | π/4 et −π/4 | 11 | |

*Exclusion* : trois ensembles de solutions deux à deux différents, un seul vrai.
B oublie la seconde ombre ; C applique la symétrie du **cosinus** (par l'horizontale) à
un **sinus**, et sort de [0 ; π].

**Question 2 (`07`)** : « Sur [0 ; 2π], l'équation cos x = −1 a : »

| | proposition | long. | |
|---|---|---|---|
| A | deux solutions opposées | 23 | |
| **B** | une seule solution | 18 | ✅ **bonne réponse** |
| C | aucune solution | 15 | |

*Exclusion* : trois nombres de solutions incompatibles. La droite `x = −1` est
**tangente** au cercle : elle ne le touche qu'en un point, et π est son propre opposé
modulo 2π. A est le réflexe « cos donne toujours deux solutions opposées ».

**Chapitres** : Le réflecteur passe, et repasse · La roue de Maëva · Le cercle et ses
deux ombres · Les valeurs qu'on construit · Question 1 · Réponse : appliquer la symétrie
du sinus, puis l'intervalle · Un cosinus négatif · Le piège · Question 2 · Réponse :
regarder si la droite touche ou traverse · Sur la copie · À toi de jouer · Correction ·
Ce que tu as appris.

**Contre-contrôle du titre et de l'accroche** :

| | vérification |
|---|---|
| titre vs A/B/C de `04` | le titre ne contient ni π/4, ni 3π/4, ni « seulement » |
| titre vs A/B/C de `07` | « passe, et repasse » suggère deux passages **par tour** — pas un nombre de solutions. Aucun mot commun avec « deux solutions opposées », « une seule solution », « aucune solution » |
| accroche vs `04` | la puce dit « la symétrie du sinus par rapport à l'axe vertical » : elle pose le **geste**, elle ne dit ni combien ni lesquelles |
| accroche vs `07` | l'accroche écrit « repasse deux fois par la même hauteur ». ⚠️ **Elle rend le leurre A attirant** — et c'est voulu : `07` est exactement le cas où ça n'arrive pas. Aucune carte n'est **réfutable** ; une est rendue tentante. Arbitrage à porter dans l'instrument |
| idée ≠ question | `02` = cos, deux solutions, [0 ; 2π] · `04` = **sin**, intervalle [0 ; π] · `07` = cos, cas **tangent**. Trois cas, trois verdicts différents |

---

## 9.2 E2 · `terminale-trigo-inequation-cos`

**Micro** : `trigo_inequation_cos` — Résoudre cos x ≥ a ou sin x ≥ a sur [−π ; π].
⛔ Écrit `≥` (U+2265) : le catalogue aussi, contrairement à ce que disait le § 1 (voir § 7.3).
**Centre** : `meteo-climat`. **Contexte** : Inès relève la température à Saint-Denis heure
par heure ; sur une journée la courbe monte et redescend, et la question du bulletin n'est
pas « à quelle heure il fait 26 degrés » mais « **pendant combien de temps** ».
**Script** : `manim/scripts/terminale/trigo_inequation_cos.py`, scène `TrigoInequationCos`.

**Titre** : *Un arc de cercle, pas un point — Résoudre cos x ≥ a · Tle spé*

**Accroche** :

> Inès ne cherche pas l'instant où il fait 26 degrés : elle cherche la **tranche d'heures**
> où il fait plus chaud que 26. Sur le cercle, ça change tout : la droite n'est plus ce
> qu'on regarde, c'est une **frontière**, et la réponse est l'arc qui reste du bon côté.
> Un arc, on le lit directement comme un intervalle d'angles — et c'est largement plus
> rapide qu'un calcul.
>
> Dans cette vidéo :
> • on résout d'abord l'**égalité** : elle donne les bords de l'arc
> • l'arc s'épaissit du côté où l'inégalité est vraie, et on le lit
> • cosinus : à droite d'une verticale ; sinus : au-dessus d'une horizontale
> • ⚠️ un arc que le bord de l'intervalle coupe en deux donne **deux** intervalles
> • et le crochet : fermé pour ≥, ouvert pour >
>
> Deux questions-pauses et un défi corrigé. Entraîne-toi sur eleveai.fr

**Les écrans** :
- `01-situation` — la courbe de température d'une journée, la droite horizontale à 26, et
  la **tranche** surlignée sous la courbe. Puis le même dessin sur le cercle.
- `02-idee` — **cas 1** : `cos x ≥ 1/2` sur [−π ; π]. La verticale en 1/2 coupe le cercle
  en ±π/3 ; l'arc **à droite** de la droite s'épaissit ; il se lit **[−π/3 ; π/3]**.
  ⭐ Un seul intervalle, et il est centré sur 0 — parce que l'arc contient le point I.
- `03-theoreme` — la méthode en trois gestes : *résoudre l'égalité · épaissir l'arc du bon
  côté · lire l'intervalle*. Et l'avertissement : pour le sinus l'arc **n'est pas** centré
  sur 0, parce que la frontière est horizontale.
- `05-appliquer` — **cas 3** : `cos x ≤ −√2/2` sur [−π ; π]. L'arc est à **gauche** de la
  verticale en −√2/2, et il **enjambe** le point diamétralement opposé à I : les bornes
  −π et π de l'intervalle le coupent. Réponse : **[−π ; −3π/4] et [3π/4 ; π]** — deux
  intervalles pour un seul arc.
- `06-piege` — deux pièges : un arc coupé par le bord de l'intervalle s'écrit en **deux**
  morceaux (et ce n'est pas une erreur) ; et `≥` donne un crochet **fermé**, `>` un
  crochet **ouvert** — la frontière appartient à la solution ou non.
- `08-rediger` — la copie : « cos x ≥ 1/2 ⟺ x ∈ [−π/3 ; π/3]. On résout cos x = 1/2, on
  lit l'arc à droite de la droite, on écrit l'intervalle. » On nomme l'arc, jamais
  « on voit que ».
- `09-defi` / `09b` — **cas 5** : `cos x ≥ 1/2`, mais sur **[0 ; 2π]**. Réponse :
  **[0 ; π/3] et [5π/3 ; 2π]**. ⭐⭐ La **même** inéquation que `02-idee`, et deux
  intervalles au lieu d'un : seul l'intervalle d'étude a changé, et c'est lui qui décide
  où l'arc est coupé. C'est la leçon de l'épisode, et elle se referme sur son ouverture.

**Question 1 (`04`) — cas 2** : « sin x ≥ 1/2 sur [−π ; π]. La solution est : »

| | proposition | long. | |
|---|---|---|---|
| A | [−π/6 ; π/6] | 12 | |
| **B** | [π/6 ; 5π/6] | 12 | ✅ **bonne réponse** |
| C | [−π/3 ; π/3] | 12 | |

*Exclusion* : trois intervalles deux à deux différents. A applique au sinus le réflexe
« centré sur 0 » du cosinus, avec le bon angle de référence ; C le fait avec le mauvais
(π/3 au lieu de π/6). Un seul est l'arc **au-dessus** de l'horizontale.

**Question 2 (`07`) — cas 4** : « sin x ≤ −1/2 sur [−π ; π]. La solution est : »

| | proposition | long. | |
|---|---|---|---|
| A | [−π ; −5π/6] et [−π/6 ; π] | 26 | |
| B | [π/3 ; 2π/3] | 12 | |
| **C** | [−5π/6 ; −π/6] | 14 | ✅ **bonne réponse** |

*Exclusion* : trois ensembles deux à deux différents. A est le **complémentaire**, et il
tombe dans le piège de `05` — deux intervalles — alors que l'arc du sinus, lui, ne touche
pas les bords de [−π ; π]. B est un arc du haut.
⚠️ C'est la seule question de la série dont un leurre est deux fois plus long que la bonne
réponse. Mesuré voulu : A doit être **tentant** pour qui vient de voir `05`.

**Chapitres** : Un arc de cercle, pas un point · La tranche d'heures d'Inès · La droite
devient une frontière · Résoudre, épaissir, lire · Question 1 · Réponse : l'arc du sinus
est au-dessus de l'horizontale · Un arc qui enjambe le bord · Le piège · Question 2 ·
Réponse : regarder si l'arc touche les bornes · Sur la copie · À toi de jouer ·
Correction · Ce que tu as appris.

**Contre-contrôle du titre et de l'accroche** :

| | vérification |
|---|---|
| titre vs A/B/C de `04` | le titre ne contient aucun angle, aucun crochet |
| titre vs A/B/C de `07` | « un arc, pas un point » ne dit ni combien d'intervalles, ni où |
| accroche vs `04` | la puce « sinus : au-dessus d'une horizontale » donne le **geste** ; elle ne dit pas les bornes |
| accroche vs `07` | la puce ⚠️ annonce « deux intervalles » — elle rend le leurre **A** attirant, et c'est voulu : `07` est le cas où ça n'arrive pas. Aucune carte n'est réfutable |
| idée ≠ question | `02` = cos ≥, un intervalle · `04` = **sin ≥**, un intervalle non centré · `07` = **sin ≤**, l'arc du bas. Trois cas différents |

---

## 9.3 E3 · `terminale-trigo-etude-fonction`

**Micro** : `trigo_etude_fonction` — Étudier une fonction construite avec sin et cos
(dérivée, variations, extremum).
**Centre** : `musique`. **Contexte** : Thomas branche deux enceintes identiques dans la
salle de répétition ; chacune pousse une amplitude de 1, et le total ne fait pas 2.
**Script** : `manim/scripts/terminale/trigo_etude_fonction.py`, scène `TrigoEtudeFonction`.

**Titre** : *Deux ondes, et pas deux fois plus fort — Étudier sin x + cos x · Tle spé*

**Accroche** :

> Deux enceintes, chacune une amplitude de 1. Le total devrait faire 2 ; il fait 1,41.
> Pourquoi ? Parce que les deux ondes ne sont pas au maximum en même temps — et le cercle
> le montre d'un coup d'œil : le cosinus est l'ombre horizontale, le sinus l'ombre
> verticale, et **leur somme est la plus grande quand les deux ombres sont égales**. Pas
> besoin de calculer pour le voir ; il faut calculer pour l'écrire.
>
> Dans cette vidéo :
> • dériver sin et cos, et le signe qui change au passage
> • le signe de la dérivée est une **inéquation** : on la lit sur le cercle
> • le tableau de variations, et les **bornes** de l'intervalle qu'on compare aussi
> • ⚠️ une dérivée nulle n'est pas un extremum : il faut qu'elle **change de signe**
> • sur la copie : nommer le changement de signe, puis donner la valeur
>
> Deux questions-pauses et un défi corrigé. Entraîne-toi sur eleveai.fr

**Les écrans** :
- `01-situation` — les deux enceintes, les deux ondes, leur somme qui plafonne. Le cercle
  paraît à gauche, M tourne, les deux segments (bleu horizontal, vert vertical) changent.
- `02-idee` — **cas 1** : `g(x) = 2 cos x + 1` sur [0 ; 2π]. `g′(x) = −2 sin x`, donc
  g′ ≤ 0 là où **sin x ≥ 0**, c'est-à-dire sur la **moitié haute** du cercle : ]0 ; π[.
  ⭐ Le signe du sinus ne se calcule pas, il se regarde : haut = positif, bas = négatif.
  Tableau : g décroît de **3** à **−1** sur [0 ; π], puis remonte à **3**.
- `03-theoreme` — les deux dérivées : (sin x)′ = cos x, (cos x)′ = −sin x ; et
  (sin(ax + b))′ = a cos(ax + b). Puis la méthode en trois gestes : *dériver · résoudre
  l'équation sur le cercle · lire le signe sur l'arc*.
- `05-appliquer` — **cas 3**, l'étude complète de `f(x) = sin x + cos x` sur [0 ; 2π] :
  `f′(x) = cos x − sin x`, nulle quand les deux ombres sont égales, soit en **π/4** et en
  **5π/4**. f croît sur [0 ; π/4], décroît sur [π/4 ; 5π/4], croît sur [5π/4 ; 2π].
  f(0) = 1, f(π/4) = **√2**, f(5π/4) = **−√2**, f(2π) = 1. ⭐ Et le carré du cercle
  redonne √2/2 + √2/2 = √2 : le 1,41 de l'accroche est **construit**, pas annoncé.
- `06-piege` — deux pièges : `f′(x) = 0` ne suffit pas, il faut le **changement de signe**
  (et un contre-exemple le montre) ; et sur un intervalle fermé, **les bornes** peuvent
  porter le maximum sans que la dérivée s'y annule.
- `08-rediger` — la copie : « f′ s'annule en π/4 **en changeant de signe**, du positif au
  négatif : f admet donc un maximum en π/4, et ce maximum vaut f(π/4) = √2. »
- `09-defi` / `09b` — **cas 5** : les variations de `f(x) = x − 2 sin x` sur [0 ; 2π].
  `f′(x) = 1 − 2 cos x`, et f′ ≥ 0 ⟺ **cos x ≤ 1/2** ⟺ x ∈ [π/3 ; 5π/3]. Réponse :
  f **décroît** sur [0 ; π/3], **croît** sur [π/3 ; 5π/3], **décroît** sur [5π/3 ; 2π].
  ⚠️ Le piège est le **sens** : `02-idee` lisait cos x ≥ 1/2 pour une dérivée positive,
  ici c'est cos x ≤ 1/2. Même équation, inégalité retournée.

**Question 1 (`04`) — cas 2** : « f(x) = sin x + cos x sur [0 ; 2π]. Son maximum est
atteint : »

| | proposition | long. | |
|---|---|---|---|
| **A** | en π/4 | 6 | ✅ **bonne réponse** |
| B | en π/2 | 6 | |
| C | en 0 | 4 | |

*Exclusion* : trois abscisses distinctes, un seul maximum. B est « là où le sinus est
maximal » (on n'optimise qu'un terme), C « là où le cosinus est maximal » — les deux
réflexes réels, et le cercle les exclut : la somme des deux ombres est la plus grande
quand elles sont **égales**, pas quand l'une est maximale.

**Question 2 (`07`) — cas 4** : « h(x) = x + 2 sin x sur [0 ; 2π], donc
h′(x) = 1 + 2 cos x. h est croissante : »

| | proposition | long. | |
|---|---|---|---|
| A | partout, car 1 + 2 cos x reste > 0 | 34 | |
| B | seulement sur [2π/3 ; 4π/3] | 27 | |
| **C** | sur [0 ; 2π/3] et [4π/3 ; 2π] | 29 | ✅ **bonne réponse** |

*Exclusion* : trois ensembles de croissance deux à deux différents. A ignore que cos
descend jusqu'à −1, donc que 1 + 2 cos x devient négatif ; B donne exactement l'arc où
h **décroît**. Un seul est l'arc où **cos x ≥ −1/2**.

**Chapitres** : Deux ondes, et pas deux fois plus fort · Les enceintes de Thomas · Le
signe du sinus se regarde · Dériver, résoudre, lire le signe · Question 1 · Réponse :
la somme est maximale quand les deux ombres sont égales · L'étude complète · Le piège ·
Question 2 · Réponse : le signe de la dérivée est un arc du cercle · Sur la copie · À toi
de jouer · Correction · Ce que tu as appris.

**Contre-contrôle du titre et de l'accroche** :

| | vérification |
|---|---|
| titre vs A/B/C de `04` | le titre nomme la fonction (`sin x + cos x`) mais **aucune abscisse** : il ne dit pas **où** le maximum est atteint, et c'est la question |
| titre vs A/B/C de `07` | aucun mot commun avec les trois cartes |
| accroche vs `04` | ⚠️ l'accroche dit « leur somme est la plus grande quand les deux ombres sont égales » — **c'est la méthode, et elle est forte**. Elle ne donne pas π/4 : il reste à savoir **où** les deux ombres sont égales, ce qui demande le cercle. Mesuré : 0 mot commun avec « en π/4 ». À arbitrer avec Frédéric si le pas lui paraît trop court |
| accroche vs `07` | la puce « le signe de la dérivée est une inéquation » pose le geste, pas l'intervalle |
| idée ≠ question | `02` = `2 cos x + 1`, signe de **sin** · `04` = l'**extremum** d'une somme · `07` = signe de `1 + 2 cos x`. Trois cas, trois gestes |

---

## 9.4 E4 · `terminale-trigo-primitives`

**Micro** : `trigo_primitives` — Primitiver et intégrer sin(ax+b) et cos(ax+b).
**Centre** : `corps-sante`. **Contexte** : à l'infirmerie, Nadia souffle dans un
spiromètre ; l'appareil mesure un **débit** d'air, et ce que le médecin lit, c'est le
**volume** — l'aire sous la courbe du débit.
**Script** : `manim/scripts/terminale/trigo_primitives.py`, scène `TrigoPrimitives`.

**Titre** : *Le débit, et l'air qui s'accumule — Primitiver sin et cos · Tle spé*

**Accroche** :

> Le spiromètre de Nadia ne mesure pas l'air qu'elle a inspiré : il mesure la **vitesse**
> à laquelle il entre. Le volume, c'est ce qui s'accumule — l'aire sous la courbe. Passer
> du débit au volume, c'est primitiver. Et sur le cercle, primitiver se voit : les quatre
> fonctions sin, cos, −sin, −cos sont aux quatre points cardinaux, **dériver est un quart
> de tour**, et primitiver est le quart de tour d'après. Le signe moins qu'on oublie
> toujours cesse d'être à retenir.
>
> Dans cette vidéo :
> • la roue des quatre : un seul geste au lieu de quatre règles
> • d'où vient le **moins** de la primitive du sinus — on le voit tourner
> • le 1/a de sin(ax + b), et pourquoi ce n'est pas un a
> • vérifier sa primitive en la **dérivant** : c'est gratuit, et ça sauve une copie
> • une intégrale entre deux bornes, et une aire qui peut s'annuler
>
> Deux questions-pauses et un défi corrigé. Entraîne-toi sur eleveai.fr

**Les écrans** :
- `01-situation` — la courbe du débit, et l'aire sous elle qui se remplit pendant que le
  volume monte sur un compteur. Deux grandeurs, une seule courbe.
- `02-idee` — **la roue**, et **cas 1** : une primitive de `sin x`. Les quatre étiquettes
  se posent aux angles 0, π/2, π, 3π/2 : `sin`, `cos`, `−sin`, `−cos`. Dériver = **+π/2**
  (sin → cos → −sin → −cos → sin, les quatre règles d'un coup). Primitiver = **−π/2** :
  depuis `sin`, on recule sur `−cos`. ⭐ On vérifie en dérivant : (−cos x)′ = sin x.
- `03-theoreme` — les deux formules avec (ax + b), et **d'où sort le 1/a** :
  (sin(ax + b))′ = **a** cos(ax + b), donc il faut diviser par a pour effacer ce facteur.
  ∫cos(ax+b) dx = (1/a) sin(ax+b) + C ; ∫sin(ax+b) dx = **−**(1/a) cos(ax+b) + C.
- `05-appliquer` — **cas 3** : `f(x) = sin(3x + π/4)`. Réponse :
  F(x) = **−(1/3) cos(3x + π/4)** + C, et on la **dérive** à l'écran pour la vérifier :
  −(1/3) × (−3 sin(3x + π/4)) = sin(3x + π/4). ✓
- `06-piege` — deux pièges : on **multiplie** par a au lieu de diviser (et la dérivée le
  dit tout de suite) ; et le **moins** du sinus — un quart de tour dans le mauvais sens
  donne +cos, qui se dérive en −sin.
- `08-rediger` — la copie : « F définie sur ℝ par F(x) = (1/2) sin(2x) vérifie
  F′(x) = cos(2x) : F est **une** primitive de f sur ℝ. » On écrit « une », et on vérifie
  en dérivant.
- `09-defi` / `09b` — **cas 5** : `∫` de 0 à π/2 de `cos(2x)` dx. Réponse : **0**.
  [(1/2) sin(2x)] de 0 à π/2 = (1/2) sin π − (1/2) sin 0 = 0 − 0 = 0. ⭐⭐ Et l'aire le
  montre : cos(2x) est positif sur [0 ; π/4], négatif sur [π/4 ; π/2], et les deux lobes
  sont **exactement** symétriques. Une intégrale nulle sur un intervalle où la fonction ne
  l'est pas.

**Question 1 (`04`) — cas 2** : « Une primitive de cos(2x), c'est : »

| | proposition | long. | |
|---|---|---|---|
| A | 2 sin(2x) | 9 | |
| B | −(1/2) sin(2x) | 14 | |
| **C** | (1/2) sin(2x) | 13 | ✅ **bonne réponse** |

*Exclusion* : trois fonctions deux à deux différentes. A multiplie par a au lieu de
diviser ; B ajoute le moins, qui appartient à la primitive du **sinus**, pas du cosinus.
Dériver les trois tranche en une ligne.

**Question 2 (`07`) — cas 4** : « L'intégrale de 0 à π de sin x dx vaut : »

| | proposition | long. | |
|---|---|---|---|
| **A** | 2 | 1 | ✅ **bonne réponse** |
| B | 0 | 1 | |
| C | 1 | 1 | |

*Exclusion* : trois nombres distincts. [−cos x] de 0 à π = −cos π + cos 0 = 1 + 1 = 2.
B est l'erreur de signe (on soustrait dans le mauvais sens, ou on oublie le moins) ; C
oublie une des deux bornes. ⭐ Et l'aire sous une arche de sinus vaut 2, ce qui se montre.

**Chapitres** : Le débit, et l'air qui s'accumule · Le spiromètre de Nadia · La roue des
quatre · Le 1/a, et d'où il sort · Question 1 · Réponse : diviser par a, et ne pas
emprunter le moins du sinus · Un cas complet, vérifié en dérivant · Le piège · Question 2
· Réponse : évaluer la primitive aux deux bornes · Sur la copie · À toi de jouer ·
Correction · Ce que tu as appris.

**Contre-contrôle du titre et de l'accroche** :

| | vérification |
|---|---|
| titre vs A/B/C de `04` | le titre ne contient ni 1/2, ni 2, ni sin |
| titre vs A/B/C de `07` | les cartes sont « 2 », « 0 », « 1 » : aucun nombre dans le titre |
| accroche vs `04` | la puce « le 1/a de sin(ax + b), et pourquoi ce n'est pas un a » **exclut A**. ⚠️ C'est le recouvrement le plus fort de la série : elle ne départage pas B et C (le signe), mais elle élimine un leurre sur trois. À arbitrer avec Frédéric — le choix tenu ici est que la puce **annonce le sujet** du piège, et que l'écran `06` le travaille vraiment |
| accroche vs `07` | la puce « une aire qui peut s'annuler » parle du **défi** (intégrale nulle), pas de `07` dont la réponse est 2 — et elle rend le leurre B attirant |
| idée ≠ question | `02` = primitive **indéfinie** de `sin x` (le signe) · `04` = primitive de `cos(2x)` (le 1/a) · `07` = intégrale **entre bornes** (l'évaluation). Trois gestes différents |

---

## 9.5 Les quatre shorts

6 clips : `00-accroche` · `01-image` · `02-question` · `02b-reponse` · `03-commentaire` ·
`04-abonne`. Ceinture **blanche**, 9:16, 1080×1920. Chacun **montre le cercle animé** —
c'est l'exigence, et elle vaut aussi pour les shorts.
⭐ Le `03-commentaire` pose une question dont la réponse **n'est pas affichée** : on
répond en commentaire.
⭐⭐ Les shorts portent ici un **titre et une accroche**, et leurs cartes passent le même
contre-contrôle que celles des paysages. ⛔ Ce n'est pas du zèle : les **deux** défauts
connus de la maison (« La grande diagonale d'un cube ne fait pas 45° » et
« En son milieu ? Non. ») sont des défauts de SHORT, et c'est là qu'ils sont nés.

---

### S1 · `terminale-trigo-equation-cos-short`

**Micro** : `trigo_equation_cos`. **Renvoie vers** : `terminale-trigo-equation-cos`.
**Script** : `manim/scripts/terminale/trigo_equation_cos_short.py`, scène `TrigoEquationCosShort`.

**Titre** : *Une droite, et le cercle répond · Tle spé*

**Accroche** :

> Un point tourne sur le cercle. On trace une droite, et les endroits où elle rencontre
> le cercle sont les angles cherchés. L'intervalle, lui, vient trier à la fin.
>
> Entraîne-toi sur eleveai.fr

**Les écrans** : `01-image` — le cercle, M qui tourne ; l'horizontale `y = 1/2` traverse,
et **deux** points s'allument, symétriques par l'axe **vertical** : π/6 et 5π/6. Le
triangle équilatéral **couché** donne le 1/2, construit et pas lu.

**Question (`02`)** : « sin x = 1/2 sur [0 ; π/2]. Il y a : »

| | proposition | long. | |
|---|---|---|---|
| A | deux, comme toujours | 20 | |
| B | aucune solution | 15 | |
| **C** | une seule | 9 | ✅ **bonne réponse** |

*Exclusion* : trois nombres de solutions incompatibles. 5π/6 est bien une solution de
l'équation, mais il est **hors** de [0 ; π/2] : c'est l'intervalle qui décide. A est le
réflexe exact que `01-image` vient d'installer, et c'est pour ça qu'il est là.

**`03-commentaire`** : « Et `sin x = 1` sur [0 ; 2π] ? » — réponse (une seule, π/2)
**non affichée**.

**Contre-contrôle** : le titre ne contient ni « deux », ni « seule », ni « aucune ».
L'accroche écrit « les endroits où elle rencontre le cercle » (pluriel) — elle rend le
leurre A tentant, elle ne réfute rien. ⚠️ `01-image` montre **deux** points sur un autre
intervalle que la question : l'élève qui a regardé sans lire l'intervalle se trompe, et
c'est le but du short.

---

### S2 · `terminale-trigo-inequation-cos-short`

**Micro** : `trigo_inequation_cos`. **Renvoie vers** : `terminale-trigo-inequation-cos`.
**Script** : `manim/scripts/terminale/trigo_inequation_cos_short.py`, scène `TrigoInequationCosShort`.

**Titre** : *La moitié du cercle, en une seconde · Tle spé*

**Accroche** :

> Une inéquation trigonométrique sans un seul calcul : on trace la frontière, on épaissit
> l'arc du bon côté, et on lit l'intervalle sous l'arc.
>
> Entraîne-toi sur eleveai.fr

**Les écrans** : `01-image` — le cercle, la **verticale en 0** ; l'arc de droite
s'épaissit en vert pendant que M le parcourt, et l'intervalle s'écrit sous l'arc.

**Question (`02`)** : « cos x ≥ 0 sur [−π ; π]. La solution est : »

| | proposition | long. | |
|---|---|---|---|
| A | [−π ; −π/2] et [π/2 ; π] | 24 | |
| **B** | [−π/2 ; π/2] | 12 | ✅ **bonne réponse** |
| C | [0 ; π] | 7 | |

*Exclusion* : trois ensembles deux à deux différents. A est l'arc où cos **≤** 0 ; C est
le demi-cercle du **haut**, celui du sinus.

**`03-commentaire`** : « Et `sin x ≥ 0` sur [−π ; π] ? » — réponse ([0 ; π])
**non affichée**.

**Contre-contrôle** : ⛔⛔ **`01-image` montre déjà l'arc de la réponse.** C'est assumé
pour un short — l'image enseigne en dix secondes, et la question vérifie qu'on a regardé ;
un short qui pose une question dont son image ne parle pas n'accroche rien. ⚠️ Ce n'est
**pas** acceptable dans un paysage, où la question doit mesurer un transfert : le paysage
E2 ne le fait nulle part, et son `02-idee` traite `cos x ≥ 1/2`, pas `cos x ≥ 0`.
Le titre « la moitié du cercle » ne nomme ni borne ni crochet.

---

### S3 · `terminale-trigo-etude-fonction-short`

**Micro** : `trigo_etude_fonction`. **Renvoie vers** : `terminale-trigo-etude-fonction`.
**Script** : `manim/scripts/terminale/trigo_etude_fonction_short.py`, scène `TrigoEtudeFonctionShort`.

**Titre** : *Le moins, tu peux le voir au lieu de l'apprendre · Tle spé*

**Accroche** :

> Quand l'angle grandit, le point monte — et son ombre horizontale, elle, recule vers le
> centre. C'est tout ce qu'il y a derrière le signe de cette dérivée.
>
> Entraîne-toi sur eleveai.fr

**Les écrans** : `01-image` — M quitte I et **monte** ; l'ombre horizontale (le cosinus)
**recule** vers O pendant ce temps, et le segment bleu rétrécit. Le cosinus diminue quand
l'angle croît : sa dérivée est **négative** sur le premier quart. Et elle vaut 0 en 0, là
où le cosinus est maximal.

**Question (`02`)** : « La dérivée de cos x, c'est : »

| | proposition | long. | |
|---|---|---|---|
| **A** | −sin x | 6 | ✅ **bonne réponse** |
| B | sin x | 5 | |
| C | −cos x | 6 | |

*Exclusion* : trois fonctions deux à deux différentes. B oublie le signe ; C confond
« dérivée » et « opposé ».

**`03-commentaire`** : « Et la dérivée de `sin(2x)` ? » — réponse (2 cos(2x))
**non affichée**.

**Contre-contrôle** : ⚠️ le titre dit « le moins », et la bonne carte est la seule des
trois à porter un moins **avec** sin. Mesuré : le titre ne contient pas « sin », donc le
recouvrement reste sous le seuil — mais **la carte C porte aussi un moins**, et c'est
elle qui tient le titre en respect. ⛔ À arbitrer avec Frédéric : si le titre lui paraît
trop bavard, « Pourquoi cette dérivée est négative · Tle spé » dit la même chose sans le
mot.

---

### S4 · `terminale-trigo-primitives-short`

**Micro** : `trigo_primitives`. **Renvoie vers** : `terminale-trigo-primitives`.
**Script** : `manim/scripts/terminale/trigo_primitives_short.py`, scène `TrigoPrimitivesShort`.

**Titre** : *Primitiver, c'est tourner à l'envers · Tle spé*

**Accroche** :

> Quatre règles de primitives, ou un quart de tour. Sur le cercle, dériver avance d'un
> quart de tour et primitiver recule — le signe qu'on oublie toujours se voit tourner.
>
> Entraîne-toi sur eleveai.fr

**Les écrans** : `01-image` — **la roue** : `sin`, `cos`, `−sin`, `−cos` aux quatre points
cardinaux. Une flèche tourne d'un quart de tour dans un sens : **dériver**. Dans l'autre :
**primitiver**. Le moins de la primitive du sinus apparaît tout seul.

**Question (`02`)** : « L'intégrale de 0 à π/2 de cos x dx vaut : »

| | proposition | long. | |
|---|---|---|---|
| A | 0 | 1 | |
| **B** | 1 | 1 | ✅ **bonne réponse** |
| C | π/2 | 3 | |

*Exclusion* : trois nombres distincts. [sin x] de 0 à π/2 = 1 − 0 = 1. A est l'erreur de
signe, C confond la **borne** avec le résultat.

**`03-commentaire`** : « Et une primitive de `sin(3x)` ? » — réponse (−(1/3) cos(3x))
**non affichée**.

**Contre-contrôle** : `01-image` enseigne le **sens de rotation** ; la question demande
une **évaluation entre bornes**, que la roue ne donne pas. Le titre ne contient aucun
nombre, et les trois cartes sont des nombres : recouvrement nul, mesuré.

## 9.6 ⭐ Le paysage ne rejoue jamais l'exemple de son short

| | l'exemple du short | ce que le paysage fait à la place |
|---|---|---|
| E1 / S1 | `sin x = 1/2` ; défi `sin x = 1` | `cos x = 1/2`, `sin x = √2/2`, `cos x = −√3/2`, `cos x = 3/2`, `cos x = −1`, `sin x = −1/2`. ⛔ Aucun recoupement |
| E2 / S2 | `cos x ≥ 0` ; défi `sin x ≥ 0` | `cos x ≥ 1/2`, `sin x ≥ 1/2`, `cos x ≤ −√2/2`, `sin x ≤ −1/2`, `cos x ≥ 1/2` sur [0 ; 2π]. ⛔ Aucun recoupement |
| E3 / S3 | la dérivée de `cos x` ; défi `sin(2x)` | `2 cos x + 1`, `sin x + cos x`, `1 + 2 cos x`, `x − 2 sin x`. Le paysage **énonce** (cos x)′ = −sin x au `03-theoreme`, mais aucune de ses quatre études n'est celle du short |
| E4 / S4 | ∫ de 0 à π/2 de `cos x` ; défi `sin(3x)` | `sin x`, `cos(2x)`, `sin(3x + π/4)`, ∫ de 0 à π de `sin x`, ∫ de 0 à π/2 de `cos(2x)`. ⛔ Aucun recoupement |

## 9.7 ⭐⭐ Ce qu'aucun instrument ne vérifie, et qui est donc relu à l'œil

- ⛔ **Que les trois propositions s'excluent** : écrit question par question ci-dessus,
  aucune machine ne sait le faire.
- ⛔ **Que `02-idee` traite un autre cas que `04` et `07`** : table « idée ≠ question »
  dans chaque contre-contrôle.
- ⛔ **Que la figure dessinée dise ce que le texte affirme.** C'est le défaut le plus
  probable de cette série : un arc tracé du mauvais côté, une projection qui tombe à côté
  de sa valeur, un triangle équilatéral qui ne l'est pas à l'écran. ⭐ Seule la planche
  `-ql` **regardée** le voit. Et un `assert` dans chaque script vérifie l'arithmétique
  des angles (voir § 10.3).
- ⚠️ **Les cartes écrites en SYMBOLES** que la voix dit en toutes lettres : « [π/6 ; 5π/6] »
  contre « pi sur six, cinq pi sur six, crochets fermés ». La correspondance est juste et
  aucune machine ne peut le dire. Inventaire au § 10.2.

---

# 10. OÙ EN EST LA SÉRIE, EXACTEMENT (29/11/2026) — et comment la reprendre

> ⛔ **Lire ce paragraphe AVANT de toucher à quoi que ce soit.** Il dit ce qui est fait,
> ce qui ne l'est pas, et pourquoi. Un chiffre qui n'y est pas n'a pas été mesuré.
>
> ⚠️ **Mis à jour le 29/11/2026 en fin de matinée** : les 8 scènes sont écrites, leurs
> 8 planches `-ql` regardées. Ce qui précède ce § est inchangé — le manifeste du § 9 est
> resté la source, et aucune question, aucune carte, aucun chapitre n'a bougé.

## 10.1 L'état, épisode par épisode

| | manifeste | voix | JSON | scène Manim | dry run | planche REGARDÉE |
|---|---|---|---|---|---|---|
| **E1** `trigo_equation_cos` | ✅ | ✅ | ✅ | ✅ | ✅ 15 écrans, **0 bord, 0 serre, 0 ABSENT** | ✅ **oui**, + plein écran sur `07b` |
| **E2** `trigo_inequation_cos` | ✅ | ✅ | ✅ | ✅ | ✅ 15 écrans, **0 bord, 0 serre, 0 ABSENT** | ✅ **oui**, + 5 plein écran + 2 zooms |
| **E3** `trigo_etude_fonction` | ✅ | ✅ | ✅ | ✅ | ✅ 15 écrans, **0 bord, 0 serre, 0 ABSENT** | ✅ **oui**, + plein écran sur `04b` |
| **E4** `trigo_primitives` | ✅ | ✅ | ✅ | ✅ | ✅ 15 écrans, **0 bord, 0 serre, 0 ABSENT** | ✅ **oui**, + 3 plein écran |
| **S1** `…-short` | ✅ | ✅ | ✅ | ✅ | ✅ 6 écrans, **0 bord, 0 serre, 0 ABSENT, 0 AMBIGU** | ✅ **oui**, en 9:16 |
| **S2** `…-short` | ✅ | ✅ | ✅ | ✅ | ✅ 6 écrans, **0 bord, 0 serre, 0 ABSENT, 0 AMBIGU** | ✅ **oui**, en 9:16 |
| **S3** `…-short` | ✅ | ✅ | ✅ | ✅ | ✅ 6 écrans, **0 bord, 0 serre, 0 ABSENT, 0 AMBIGU** | ✅ **oui**, en 9:16 |
| **S4** `…-short` | ✅ | ✅ | ✅ | ✅ | ✅ 6 écrans, **0 bord, 0 serre, 0 ABSENT, 0 AMBIGU** | ✅ **oui**, en 9:16 |

⛔ **Rien n'est allé plus loin que ça, et c'était la consigne** : pas de WAV, pas de HD,
rien sur R2, rien au registre, rien dans `notion_ressources`.

⭐⭐ **ET LE CHIFFRE QUI COMPTE N'EST PAS CELUI-LÀ.** « 0 bord, 0 serre, 0 ABSENT » sur
les huit épisodes dit seulement que les instruments se taisent. **Les planches, elles,
ont sorti 21 défauts que pas un instrument n'a vus** — et sept d'entre eux étaient dans
le SOCLE, donc dans les huit épisodes à la fois (§ 10.4bis). ⛔ Le jour où quelqu'un lit
ce tableau et saute la planche, il relira ce paragraphe.

## 10.2 Les contrôles, et ce qu'ils disent aujourd'hui

```
python -X utf8 manim/poste2/tirage-lettres-sinus-cosinus.py
python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py
python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --etalonner
python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --longueurs
python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --voix
python -X utf8 manim/poste2/verifier-accroches-sinus-cosinus.py --relire
python -X utf8 manim/poste2/controler-maths-sinus-cosinus.py
python -X utf8 manim/poste2/voix-sinus-depuis-md.py --liste
```

| contrôle | résultat au 29/11 |
|---|---|
| tirage | A 4 · B 4 · C 4 sur 12 · 4 contraintes tenues |
| accroches | 8 épisodes, **36 cartes, 0 alerte** au-dessus de 50 % · recouvrement max **33 %** (E1 `07`) |
| étalon | 4 cas, **0 désaccord** — l'instrument crie encore sur les deux défauts connus |
| longueurs | 36 cartes, **0 longueur fausse**, **0 question devinable par la longueur** |
| voix | **36 cartes comparées, 0 écart** · 23 inclassables, relues à l'œil (§ 10.3) |
| maths | **58 contrôles recalculés, 0 erreur** |
| gabarit des voix | 8 épisodes, **0 défaut** — 60 clips de paysage + 24 de short = **84** |

⭐⭐ **Et l'étalon est le seul de ces chiffres qui dise que les autres valent quelque
chose.** Un zéro n'est une bonne nouvelle que si on a vu l'instrument crier au moins une
fois ; `--etalonner` le lui fait faire à chaque passage, sur deux défauts réels.

## 10.3 ⚠️⚠️ CE QUE `--voix` NE COUVRE PAS ICI — et c'est les deux tiers

**23 cartes sur 36** sont écrites en symboles ou en abréviations à l'écran (« [π/6 ; 5π/6] »,
« 2 sin(2x) », « −sin x ») et dites en toutes lettres par la voix. Aucune machine ne peut
vérifier qu'elles disent la même chose. ⛔ C'est **trois fois pire que la série
continuité** (7 cartes sur 30), parce que presque toute carte de trigonométrie porte un π,
un crochet ou un `sin`.

⭐ **Elles ont donc été relues à l'œil, une par une, le 29/11** — et la relecture a trouvé
quelque chose qu'aucun compteur n'aurait sorti : **la voix lisait les intervalles comme
deux nombres nus.** « [π/6 ; 5π/6] » se disait « pi sur 6, cinq pi sur 6 » — un élève
entend deux angles, pas un intervalle, et c'est exactement l'objet que l'épisode enseigne.
Les **26 occurrences** ont été réécrites en « **de X à Y** », chacune comptée avant d'être
remplacée.
⛔ La leçon : un contrôle qui classe 23 cartes « non vérifiables » n'a pas fini le travail,
il l'a nommé. Si personne ne lit la liste, elle vaut zéro.

## 10.4 LE SOCLE — neuf défauts payés par le pilote et par E1, tous vus à l'image

⭐⭐ **`manim/poste2/pilote_cercle.py` est l'outil le plus rentable de ce tour.** Il ne
sort aucune vidéo : il exerce TOUTE la boîte à cercle en cinq écrans, pour qu'une planche
regardée corrige le socle **avant** que huit épisodes soient écrits par-dessus. Six des
neuf défauts viennent de lui, et aucun des neuf n'a été vu par le dry run.

| # | ce que j'ai VU | la correction, et où |
|---|---|---|
| 1 | un axe de trigonométrie gradué « 0,785 » et « 1,571 » | `plan_axes` accepte une graduation `(valeur, "texte")` → « π/4 », « π/2 » |
| 2 | « 1/2 » et « √2/2 » superposés sur l'axe des cosinus | `c_valeurs` MESURE la largeur rendue et bascule de l'autre côté de l'axe |
| 3 | « π/3 », « π/4 », « π/6 » en pâté au-dessus du cercle | `c_angles` pousse l'étiquette d'un cran vers l'extérieur tant qu'elle mord |
| 4 | l'ombre VERTE posée sur un axe VERT : le sinus invisible | les axes passent en GRIS ; la couleur appartient à l'ombre, pas au support |
| 5 | l'étiquette « I » jamais affichée | `g.reperes` : les trois groupes nommés couvrent tout le cercle, sans reste |
| 6 | un bloc empilé par `next_to` sortait à x = 6,8 | `sous()` empile **et** borne à droite |
| 7 | le titre de E1 `03` s'écrivait sur la colonne de droite | `titre_ecran()` : centré à x = −2,2, largeur bornée à 8,6 |
| 8 | « √2/2 » collé à l'étiquette « I » | le registre de collision est **unique** et le cercle y inscrit ses propres étiquettes |
| 9 | l'étiquette de l'angle π reposée HORS CADRE par le repli | `c_angles` cherche vers l'extérieur **puis vers l'intérieur**, et teste le cadre |

⭐⭐ **Les quatre leçons qui valent au-delà de cette série :**

1. **Un garde-fou local à l'appel ne garde rien.** `c_valeurs` et `c_angles` tenaient
   chacun une liste locale : deux étiquettes posées dans deux `play` différents — ce qui
   est le cas NORMAL, puisqu'elles paraissent quand la voix les dit — ne se voyaient pas.
   Le registre vit maintenant sur la scène et se vide à chaque `dire()`.
2. **Deux garde-fous qui se tournent le dos ne gardent rien non plus.** Les valeurs et les
   angles avaient chacun leur registre ; « √2/2 » s'écrivait tranquillement sur « 3π/4 ».
   Un seul registre, `"cercle"`, et tout y passe — y compris les étiquettes que le cercle
   amène lui-même.
3. **Un seuil se règle sur l'image, pas sur l'intuition.** À 0,05, le test de collision
   laissait « √2/2 » et « I » à 36 pixels l'un de l'autre et se taisait ; l'œil les lisait
   collés. `ECART = 0,16` est la distance à laquelle deux textes se lisent séparément.
4. **Un repli peut créer le défaut qu'il devait éviter.** `c_angles`, faute de place, se
   rabattait sur le rayon de départ — hors cadre pour l'angle π. Il teste maintenant la
   marge, et préfère un chevauchement VISIBLE (que la planche montre) à un débordement
   (qu'elle ne montre pas, parce qu'un SVG coupe sans un mot).

## 10.4bis ⭐⭐ LES SEPT CORRECTIONS DE SOCLE DU 29/11 — toutes vues à l'image

> ⛔ Aucune n'a été signalée par un instrument. Toutes viennent d'une planche `-ql`
> regardée **en plein écran**, et trois d'entre elles n'ont été vues qu'**au zoom**.
> ⚠️ Chacune périme les planches des huit épisodes : c'est exactement ce que
> `fraicheur-sinus-cosinus.py` existe pour dire, et il l'a dit six fois dans la matinée.

| # | ce que j'ai VU | la correction |
|---|---|---|
| 10 | la frontière pointillée traversait « 1/2 » en son milieu, et **barrait le signe moins de « −π/3 »** — ça se lit comme un moins rayé, sur une vidéo qui enseigne les signes | `c_valeurs` pose la valeur **à côté** de sa graduation, plus dessus |
| 11 | poussée toujours vers l'extérieur, « √2/2 » tombait sur « I » ; toujours vers l'origine, « −√2/2 » et « √2/2 » finissaient **côte à côte**, chacun loin de sa graduation | les **quatre** placements sont essayés, la mesure tranche cas par cas |
| 12 | vers l'extérieur, « −√2/2 » partait **par-dessus l'arc** à 1,82 r du centre | le texte entier doit rester à moins de r du centre |
| 13 | « π = −π » écrit **en travers de l'axe horizontal** et par-dessus le point solution (E1 `07b`, sur une planche pourtant « regardée et validée ») | `c_angles` peut décaler **perpendiculairement** au rayon ; les deux axes sont des frontières, lues sur `C` |
| 14 | 0 SERRE annoncé, et l'étiquette écrite sur la valeur de l'écran précédent : `04`/`04b` et `07`/`07b` **partagent leur cercle**, et `dire()` vidait le registre entre les deux | le registre vit **sur le cercle**, pas sur l'écran — c'est la vraie portée |
| 15 | « −5π/6 » avait son « 6 » **sous l'arc** épais, et aucun placement ne s'en sortait | liseré noir **et `z_index`** sur toute étiquette du cercle ⭐ le liseré seul n'avait rien changé : il ne traite pas l'ordre de dessin |
| 16 | « −π/2 » restait à cheval sur l'axe vertical malgré le décalage perpendiculaire | le décalage se mesure **dans la direction où l'on pousse** : largeur pour un perpendiculaire horizontal, hauteur pour un vertical |

⭐⭐ **Les trois leçons qui valent au-delà de cette série :**

1. **Quand deux règles opposées échouent chacune sur un cas, c'est qu'il n'y a pas de
   règle — il y a une recherche.** « Toujours dehors » et « toujours dedans » étaient
   faux tous les deux ; essayer les quatre placements et MESURER ne l'est pas.
2. **Quand un remède ne change RIEN à l'image, ce n'est pas qu'il est trop faible —
   c'est qu'il ne traite pas la cause.** Le liseré noir n'a pas bougé d'un pixel le
   « 6 » caché sous l'arc : le problème n'était pas le contraste, c'était le z-order.
3. **La portée d'un registre est celle de l'objet qu'il décrit, pas celle de l'écran.**
   Le § 10.4 avait déplacé le registre de l'appel vers l'écran et appelé ça « exactement
   la portée du problème ». C'était vrai des écrans qui construisent leur cercle, et
   faux de la paire question / réponse, qui le partage.

## 10.5 ⚠️ LES 22 `AUDIT-TARD` DE E1 — ce qu'ils valent, et ce qu'ils ne valent pas

⭐⭐ **D'abord une bonne nouvelle, et c'est un gain sur la série continuité : l'audit est
ARMÉ.** Celle-là avait dû le désarmer sur TOUTE la série (`self.lettres` partout), parce
que ses voix écrivaient les valeurs en toutes lettres et que l'audit n'y reconnaissait
rien. Ici les **entiers sont écrits en chiffres dans les voix dès le premier jet** : la
synthèse les prononce pareil, et l'audit travaille. Un seul marquage `self.lettres()` a
été posé dans E1, sur « −1/2 » — une FRACTION, que la voix dit « moins un demi ». L'audit
l'avait sorti en `AUDIT-ABSENT`, ce qui prouve qu'il n'est pas endormi.

⛔ **Et maintenant ce qu'ils ne valent pas.** Les 22 restants sont des `AUDIT-TARD` — un
nombre affiché après que la voix l'ait dit. **Il n'y a aucun WAV**, donc `au_mot` et
`au_fin` estiment au prorata des caractères, et le socle l'annonce à chaque rendu
(« SANS MARQUES »). Ces 22 écarts comparent une position de voix ESTIMÉE à une horloge
d'animation RÉELLE : ils mesurent surtout que les animations durent plus longtemps que
l'estimation. **Ce ne sont pas 22 défauts, et ce ne sont pas 0 défaut non plus : c'est une
mesure qui n'a pas encore d'étalon.**
⭐ Deux ont quand même été corrigés, parce qu'ils étaient vrais indépendamment de
l'horloge : un bloc ancré sur la fin de sa phrase au lieu de son propre nombre (E1 `02`,
7,67 s), et deux blocs récapitulatifs posés après les étiquettes qu'ils résument
(E1 `05` et `06`).
⛔ **Les 22 sont à re-mesurer le jour des WAV**, en posant `fichier_marques` dans la
classe de scène — rien d'autre ne change dans le code — puis en refaisant dry run ET
planches. C'est exactement là que la série continuité a trouvé ses 163 `AUDIT-AVANCE` :
**après** les voix, jamais avant.

## 10.6 Les commandes, exactement

**Le dry run** — ⚠️ écrire dans un fichier et éclater les retours chariot, sinon le `grep`
ancré SOUS-COMPTE (il tombe sur les barres de progression) :

```
PYTHONIOENCODING=utf-8 AUDIT=1 BORDS=1 python -m manim render -ql --disable_caching --dry_run manim/scripts/terminale/trigo_equation_cos.py TrigoEquationCos --media_dir manim/scripts/terminale/media > dry.log 2>&1
tr "\r" "\n" < dry.log > dry.txt
grep -c ECRAN dry.txt ; grep -c "AUDIT-" dry.txt ; grep -c "BORD " dry.txt ; grep -c SERRE dry.txt
```

**Le rendu et la planche** — ⛔ EFFACER LE MP4 D'ABORD, puis vérifier qu'il est plus
RÉCENT que son script, que le socle **et** que sa voix. Une planche ne sait pas que son
script a bougé, et c'est le défaut le plus coûteux de la série continuité : deux planches
y ont été « regardées » alors qu'elles montraient un état du code qui n'existait plus.

```
rm -f manim/scripts/terminale/media/videos/trigo_equation_cos/480p15/e1-ql.mp4
PYTHONIOENCODING=utf-8 python -m manim render -ql --disable_caching manim/scripts/terminale/trigo_equation_cos.py TrigoEquationCos -o e1-ql --media_dir manim/scripts/terminale/media
python scripts/planche-video.py manim/scripts/terminale/media/videos/trigo_equation_cos/480p15/e1-ql.mp4 manim/poste2/planche-e1.png 4
```

⭐ **Et pour regarder un écran VRAIMENT** — la vignette de planche ment sur les petits
textes ; une collision de 36 pixels y est invisible. Les trois défauts 7, 8 et 9 n'ont été
vus qu'en plein écran :

```
ffmpeg -y -ss 37.9 -i <...>/e1-ql.mp4 -frames:v 1 -vf scale=1100:-1 manim/poste2/z-e1-theoreme.png
```

| | script | scène | voix |
|---|---|---|---|
| E1 | `trigo_equation_cos.py` | `TrigoEquationCos` | `terminale-trigo-equation-cos` |
| E2 | `trigo_inequation_cos.py` | `TrigoInequationCos` | `terminale-trigo-inequation-cos` |
| E3 | `trigo_etude_fonction.py` | `TrigoEtudeFonction` | `terminale-trigo-etude-fonction` |
| E4 | `trigo_primitives.py` | `TrigoPrimitives` | `terminale-trigo-primitives` |
| S1–S4 | `<micro>_short.py` | `<Micro>Short` | `<id>-short` |

**Si une voix change** : on corrige `manim/poste2/VOIX-sinus-cosinus.md`, **jamais** les
JSON, puis `python -X utf8 manim/poste2/voix-sinus-depuis-md.py --tout`.

### ⭐ Les deux instruments de planche de CETTE série (29/11)

⛔ Recopiés de la série continuité, qui est **en production** et qu'on ne touche donc
pas — même raison que `trigo_ecrans.py` recopié de `analyse_ecrans.py`.

```
bash manim/poste2/planches-sinus-cosinus.sh            # les 4 paysages
bash manim/poste2/planches-sinus-cosinus.sh shorts     # les 4 shorts (en 9:16)
bash manim/poste2/planches-sinus-cosinus.sh tout       # les 8
bash manim/poste2/planches-sinus-cosinus.sh e2         # un seul
python -X utf8 manim/poste2/fraicheur-sinus-cosinus.py # DIT quelles planches sont périmées
```

⭐ **Le premier REFAIT, le second DIT.** Celui qui refait porte les deux gardes de la
panne du 27/11 (`PYTHONIOENCODING=utf-8`, MP4 effacé avant, refus d'un MP4 plus vieux
que son script) plus le `-r 480,854` des shorts ; celui qui dit compare chaque MP4 à
TROIS dates — son script, **le socle**, et sa voix. ⛔ Ne pas en écrire un troisième.
⚠️ Les planches sortent dans `planches-sinus-cosinus/`, qui n'est pas versionné.

## 10.7 ✅ LES HUIT ÉPISODES SONT ÉCRITS — et le prochain geste n'est plus le mien

Les points 1 à 5 de ce paragraphe sont **faits** (29/11, fin de matinée) : E2, E3, E4
puis les quatre shorts, chacun écrit, dry run propre, rendu `-ql`, planche regardée,
corrigé d'après ce qu'elle montrait. Ce qui reste de ce paragraphe est son point 6.

⭐ **La décision que ce paragraphe laissait ouverte est prise, et elle est écrite en
tête de `manim/poste2/trigo_ecrans_short.py` : on EMPRUNTE la boîte à cercle au socle
paysage, on ne la recopie pas.** La convention « recopier, rien importer » vaut d'un
CHAPITRE à l'autre, pour que deux séries ne se cassent pas l'une l'autre. Ici c'est la
même série, le même cercle, le même code couleur, et les quatre shorts sortent avec
leurs quatre paysages : recopier, ce serait recopier aussi les sept corrections du
§ 10.4bis, et laisser la copie diverger dès la huitième. C'est le raisonnement de
`espace_commun_short.py`, qui emprunte à `espace_ecrans.py` et le dit : *deux copies
d'une seule vérité divergent dès qu'on en touche une.*
⛔ **Mais on n'HÉRITE PAS** de `EcransTrigo` : il est bâti pour le 16:9 (colonne de
droite à x = 2,2, marge à 6,68), un short est en 9:16 (marge à 2,115). Et on n'emprunte
jamais une méthode qui appelle `super()` à zéro argument — `dire` et `_marques` sont
donc réécrites, et seulement elles.

### ⚠️ Les trois pièges de FORMAT qu'un short coûte, et qu'aucun instrument ne dit

1. ⛔⛔ **`-ql` seul ne suffit pas.** Il impose une toile de pixels 854×480, donc du
   16:9 : le cadre 9:16 y est écrasé horizontalement — le cercle devient une ellipse
   large, et le haut comme le bas de chaque écran sortent de l'image. **Le rendu
   réussit, la planche se fabrique, et elle montre une géométrie qui n'est pas celle du
   HD.** Il faut `-r 480,854` (`planches-sinus-cosinus.sh` le pose tout seul pour `s1`
   à `s4`).
2. ⛔ **Manim range alors dans `854p15`, pas `480p15`.** Le garde « aucun MP4 produit »
   du script l'a attrapé ; sans lui, la planche aurait été refaite à partir du VIEUX
   mp4 16:9 et aurait eu l'air parfaitement normale. ⭐ C'est la panne du 27/11 dans
   une autre robe, et c'est le garde qui a payé sa place.
3. ⚠️ **En 9:16 un texte occupe trois fois plus de largeur.** Le cadre fait 4,5 contre
   14,22, alors que la HAUTEUR du texte ne change pas : un texte à 24 px y fait **1,35
   de large**, pas 0,9. Deux légendes posées de part et d'autre du centre du cercle se
   recouvraient. ⭐ **Un short ne met pas de légende DANS sa figure : il la met
   dessous.**

### ⭐⭐ CE QUI REFERME LES TROIS PIÈGES : une PREUVE, pas un coup d'œil (29/11, HD de S1)

Les trois pièges ci-dessus se constatent à l'image, donc ils se ratent à l'image. Il y a
mieux, et c'est arithmétique.

**Un cercle est rond si et seulement si le rendu a la même échelle dans les deux
directions.** Le gabarit de short pose `frame_width = 4,5` et `frame_height = 8,0`. Donc
en **1080×1920** :

```
1080 / 4,5 = 240 px par unité  (largeur)
1920 / 8,0 = 240 px par unité  (hauteur)
```

Les deux sont **égaux** : l'écrasement n'est pas « invisible », il est **géométriquement
impossible**. Et en 854×480 (ce que `-ql` impose sans `-r`), on aurait 854/4,5 = 190 et
480/8,0 = 60 — un facteur **3,2**, qui est exactement l'ellipse large qu'on avait vue.

⭐ **Conséquence pratique** : le contrôle 2 de `controler-hd-sinus-cosinus.py` (la
résolution lue par `ffprobe`) **suffit** à garantir la géométrie des trois autres shorts.
Il n'y a rien à regarder pour s'en assurer, il y a deux divisions à faire.
⛔ Ça ne dispense pas de regarder l'image pour tout le RESTE — les chevauchements, les
textes rétrécis, les glyphes manquants. Ça referme la question du FORMAT, pas celle du
contenu.

### ⭐ La cote du gabarit de short, mesurée une fois pour les quatre

Sous les trois cartes, la bande libre est **y ∈ [−2,90 ; −1,60]** (tête à 2,18, énoncé
de deux lignes, trois cartes, bas vers −1,50 ; haut de Ti-Margo vers −3,05). Au-dessus
on écrit sur une carte, en dessous sur Ti-Margo. ⛔ Un bloc posé à −1,35 s'est écrit sur
la carte gagnante de S1 : c'est de là que vient le chiffre.

### ⛔ 6. ET ON S'ARRÊTE LÀ.

Pas de WAV, pas de HD, rien sur R2, rien au registre, rien dans `notion_ressources` :
**Frédéric ouvre la suite**, et le § 11 dit dans quel ordre. Le premier geste de cette
suite n'est pas un rendu, c'est `manim/poste2/controler-hd-sinus-cosinus.py` (§ 11.4),
qui n'existe toujours pas.

⏳ **Et deux choses attendent un arbitrage, pas un correctif :**
- le titre de **S3** — « Le moins, tu peux le voir au lieu de l'apprendre » dit le mot
  « moins », et la carte C en porte un aussi ; le recouvrement reste sous le seuil, mais
  « Pourquoi cette dérivée est négative » dirait la même chose sans le mot (§ 9.5) ;
- les **22 `AUDIT-TARD`** du § 10.5, à re-mesurer **le jour des WAV** et pas avant.

## 10.8 ⛔ Ce qu'un repreneur ne doit SURTOUT pas faire

- ⛔⛔ **Pas de rendu HD sans avoir regardé la planche `-ql`.** Et la planche doit être
  FRAÎCHE : après toute correction — dans l'épisode **ou dans le socle** — il faut
  RE-RENDRE avant de regarder. Un dry run propre ne reconstruit rien.
- ⛔⛔ **Ne pas toucher `manim/poste2/analyse_ecrans.py` ni `espace_ecrans.py`** : ils
  servent deux séries EN PRODUCTION. Les corrections d'outil de CETTE série vont dans
  `trigo_ecrans.py`.
- ⛔⛔ **Ne jamais lancer `node scripts/generer-videos-r2.mjs`** : il sort du registre
  toute vidéo dont le MP4 n'est pas sur ce disque.
- ⛔⛔ **Aucune publication YouTube, jamais.**
- ⛔ **Ne pas « améliorer » les trois cartes en quatre** : `zip("ABC", …)` tronque en
  silence (§ 7.1).
- ⛔ **Ne pas ajouter un tableau de valeurs remarquables.** C'est le point de la série :
  une valeur est posée par sa figure, ou elle n'est pas posée (§ 6.4).
- ⛔ **Pas de `git add -A`** : plusieurs sessions partagent ce dossier. On committe par
  chemin explicite, sur `poste2`, et **on ne pousse pas**.

---

# 11. ⛔⛔ LA PROCÉDURE DE PRODUCTION — un HD à la fois, jamais un lot

> **Donnée par le chef d'orchestre le 29/11/2026**, pendant l'écriture, pour qu'elle soit
> connue avant d'arriver à la production. ⛔ Elle ne change rien au périmètre : la série
> s'arrête à l'étape 3 (scènes + planches `-ql` regardées), et c'est le chef qui ouvre la
> suite.

## 11.1 L'ordre, et il ne se négocie pas

**1. les textes de voix validés → 2. les rendus `-ql` vérifiés à l'image → 3. les HD, UN
PAR UN.**

- ⛔ **Les textes de voix se valident AVANT les WAV.** Après l'enregistrement, chaque mot
  changé coûte un WAV **et** un rendu. Le texte, lui, se corrige pour rien. C'est pour
  cela que les 84 clips de `VOIX-sinus-cosinus.md` attendent la relecture de Frédéric et
  qu'aucun WAV n'existe.
- ⛔ **Les planches `-ql` se regardent à l'image avant tout HD.** Tout se contrôle en
  `-ql` ; le HD seulement quand on est certain.

## 11.2 ⛔⛔ JAMAIS PLUSIEURS HD EN LOT — les trois raisons, toutes du vécu

1. **Un défaut trouvé sur le premier HD fait gagner les trois autres.** Rendus en lot, on
   paie quatre fois la même erreur avant de la voir.
2. **Le verrou de rendu est partagé** avec les autres sessions de la machine
   (`%TEMP%/eleveai-rendu-hd.lock`, mutex `mkdir`/`rmdir`). Un lot le tient des heures ;
   un rendu à la fois le libère entre chaque. ⛔ Et on ne force jamais un verrou trouvé
   pris — un orphelin bloque tout le monde.
3. **Un HD ne sait pas que son script a bougé.** Entre deux rendus d'un lot, une
   correction peut entrer et rendre le reste du lot incohérent **sans que rien ne le
   dise**. C'est la famille de la planche périmée, à l'échelle d'un lot.

## 11.3 Le contrôle après CHAQUE HD, avant de lancer le suivant

| | ce qu'on vérifie | pourquoi |
|---|---|---|
| durée | celle du MP4 HD **comparée à celle de son `-ql`** | un écart dit qu'un clip manque, ou qu'un `attendre_voix` a dérapé |
| résolution | 1920×1080 (et 1080×1920 pour un short) | un `-r` oublié rend en 480p sans se plaindre |
| piste audio | **présente** | un rendu sans WAV sort muet et a l'air normal |
| fraîcheur | le MP4 plus RÉCENT que son script, **que le socle** et que sa voix | une correction dans le socle périme TOUS les épisodes d'un coup |
| bords | **zéro** | la dernière mesure avant publication |

⛔ **Si un contrôle échoue : on ARRÊTE la série et on le dit au chef d'orchestre.** On
n'enchaîne pas sur l'épisode suivant.

## 11.4 ⏳ L'instrument qui manque, et c'est le premier geste de la production

Ces cinq contrôles sont **mécanisables en entier**, et il n'existe aucun outil qui les
fasse pour cette série. ⛔ Tant qu'il n'existe pas, ils se font à la main, et un contrôle
à la main se saute.

⭐ **Donc : avant le premier HD, écrire `manim/poste2/controler-hd-sinus-cosinus.py`** —
il prend un épisode, compare son MP4 HD à son `-ql` et à ses sources, et **sort en erreur**
plutôt que de rendre un rapport qu'on survolerait. Le patron existe :
`manim/poste2/fraicheur-planches.py` fait déjà la partie « fraîcheur » pour les planches.
⚠️ Et il ne doit PAS rendre : il DIT. Un outil qui corrige tout seul cache ce qu'il a
corrigé.

---

# 12. LES VOIX ENREGISTRÉES — la synchronisation devient mesurable (29/11/2026, après-midi)

> ⚠️ Ce § **complète le § 10.5** (« les 22 `AUDIT-TARD` de E1, à re-mesurer le jour des
> WAV ») : ce jour est arrivé. Le reste du § 10 reste vrai ; son tableau 10.1 ne disait
> rien de la synchronisation, et c'est ce que ce § ajoute.
> ⛔ **Rien n'est allé plus loin que les planches `-ql`** : aucun HD, rien sur R2, rien
> au registre, rien dans `notion_ressources`, aucun push. Le verrou HD n'a pas été pris.

## 12.1 Ce qui est fait, mesuré

| | |
|---|---|
| WAV | ✅ **84** — 60 clips de paysage + 24 de short, `-Debit -6` **aux deux étapes** |
| marques | ✅ **8 fichiers, 4 332 marques** (887 · 885 · 993 · 916 · 158 · 186 · 152 · 155) |
| `fichier_marques` | ✅ posé dans les **8** classes de scène, **3 lignes chacune**, rien d'autre |
| durées de voix | paysages **6 min 07 à 6 min 51**, shorts **1 min 11 à 1 min 22** |
| dry run des 8 | ✅ 15 / 15 / 15 / 15 écrans et 6 / 6 / 6 / 6 · **0 bord, 0 serré, 0 `AUDIT-ABSENT`** |
| `AUDIT-AVANCE` d'exposition | **18 → 1**, et ce 1 est à **0,06 s** (le seuil de l'audit lui-même) |
| `RETARD` | **20**, tous ≤ 1,36 s, **0 repère qui recule** mesuré sur la source |

## 12.2 ⛔⛔ LE DÉBIT : le piège le plus cher, et l'instrument qui le mesure

`generer-voix.ps1` a pour défaut `-18`, `marques_dump.ps1` `-10`. Avec deux débits
différents, **les marques datent une autre voix que le WAV, tous les `au_mot` glissent, et
aucun outil ne le dit** — ni le dry run (qui lit des marques cohérentes entre elles), ni
l'audit, ni la planche (qui montre la dernière image de chaque écran).
`manim/poste2/voix-sinus-tous-les-wav.sh` passe `-6` explicitement aux deux appels.

⭐⭐ **Et ça ne se croit pas, ça se mesure.** `manim/poste2/verifier-marques-trigo.py`
compare le rapport r = *instant de la dernière marque / durée du WAV* : une marque
postérieure à la fin de son propre WAV est impossible. Sur les 84 clips réels :
**r de 0,675 à 0,979, moyenne 0,905, aucun au-dessus de 1** · positions croissantes et
dans le texte · **8 empreintes md5 distinctes** (le 27/11, deux épisodes de la série
continuité annonçaient le même compte de marques à un octet près : il faut le mesurer).

⭐ **L'étalon, et il crie.** Les marques de E1 régénérées à `-18` contre ses WAV à `-6` :
**13 clips sur 15 font crier l'instrument**, jusqu'à r = 1,088.
⚠️ **Mais pas tous les clips, et c'est écrit dans l'outil** : un clip qui finit par un
silence encaisse un débit plus lent sans dépasser la fin de son WAV (sur un short,
2 sur 6 seulement). **L'instrument alerte sur l'ÉPISODE, il ne blanchit pas un clip.**

## 12.3 ⛔⛔ DEUX EXTRAITS AMBIGUS — 17,69 s et 14,96 s, et le cas MUET qu'ils cachent

`au_mot(e)` et `au_fin(e)` résolvent par `texte.find(e)` : **la première occurrence**.
Quand l'extrait est dit deux fois dans le clip, le repère vise la première alors que
l'écran en est à la seconde.

| | l'extrait | ce que le dry run disait |
|---|---|---|
| E1 `02-idee` | `au_fin("vaut un demi")` — dit aussi 207 car. plus tôt | `RETARD pos 220 : 17,69 s` |
| E4 `03-theoreme` | `au_fin("fois cosinus de a x plus b")` — dit d'abord pour la DÉRIVÉE | `RETARD pos 109 : 14,96 s` |

Corrigés par un extrait unique (`"cosinus de pi sur 3 vaut un demi"`,
`"moins 1 sur a, fois cosinus de a x plus b"`). ⛔ **Aucun mot de voix changé.**

⭐⭐ **Et le RETARD n'est que le cas BRUYANT.** `au_pos` ne recule pas : il imprime et
continue, donc le seul effet visible est que le bloc paraît **trop tôt**. Si l'animation
n'est pas encore arrivée à la première occurrence, il n'y a **ni RETARD, ni AVANCE, ni
rien du tout** : un extrait ambigu peut être un défaut parfaitement muet.
⭐ D'où `manim/poste2/reperes-trigo.py`, qui mesure l'ambiguïté **sur la source, sans
rendu** : **239 repères littéraux relevés, 0 ambigu, 0 recul, 0 introuvable** après
correction. Les deux cas réels servent d'étalon, et il crie sur les deux.
⚠️ Son angle mort est écrit dans son en-tête : **7 repères non littéraux** (passés par
une variable ou une liste) lui échappent. C'est l'angle mort qui a coûté un vrai défaut
à la série continuité. Le compte de `RETARD` au dry run reste le contrôle de vérité ;
les deux ne se remplacent pas.

⭐ **Le socle des shorts a déjà un garde-fou d'ambiguïté dans son `au_mot` (il imprime
`AMBIGU`). Le socle des paysages n'en a pas, et NI L'UN NI L'AUTRE n'en a dans `au_fin`**
— qui est justement celui qui porte les extraits longs, donc les ambigus. ⛔ Non corrigé :
un rendu lit le socle à l'import. L'instrument mesure depuis l'extérieur.
## 12.4 ✅ LES 18 AVANCES D'EXPOSITION, RAMENÉES À 1 — et le partage qui les rend lisibles

Sans WAV, chaque `au_mot` était estimé au prorata des caractères : **rien ne dépassait
jamais**, et le compte d'`AUDIT-AVANCE` valait zéro sans rien prouver. Avec les marques :
**45**. ⭐⭐ Et les 45 ne sont pas 45 défauts.

| relus par LIGNE d'écran (`manim/poste2/lire-avance-trigo.py`) | avant | après |
|---|---|---|
| écrans de **QUESTION** (`04-`, `07-`, `02-question`, `03-commentaire`) | 27 | **33**, *intactes et voulues* |
| écrans d'**EXPOSITION** | **18 sur 14 lignes** | **1**, à **0,06 s** |

⭐ Sur un écran de question, la colonne porte l'**ÉNONCÉ**, montré en entier dès la
première seconde : la règle de la série est « la question dit à l'écran exactement ce que
la voix dit », et l'élève lit pendant qu'on lit. Un énoncé qui s'assemble est plus dur,
pas plus clair. ⛔ **À ne pas chasser.**
⛔⛔ **Et surtout pas à faire taire.** Aucun `sans_audit` n'est posé sur ces écrans :
c'est une avance d'écran de question, 14,94 s, qui a trouvé le seul vrai défaut
d'ÉCRITURE de la série continuité (une colonne qui affichait sa propre réponse).

### ⭐⭐ `03-commentaire` EST un écran de question — j'avais d'abord compté ses avances comme des défauts

Les quatre shorts sortaient chacun 1 à 3 avances, toutes sur `03-commentaire`, et toutes
venant du même helper de socle qui pose ses trois lignes d'un coup. J'ai cru à un bloc
sans repère (le pire cas de la série continuité). **C'est faux, et le socle le dit
lui-même** dans la docstring de son helper : *« la question dont la réponse N'EST PAS
affichée : on répond en commentaire »*. Ses trois lignes sont l'énoncé
(« sin x = 1 » / « sur [0 ; 2π] » / « combien de solutions ? »), montré pendant que la
voix le lit — exactement la colonne d'un écran de question de paysage. Les délais mesurés
(2,18 à 4,05 s) **sont** la durée de lecture de l'énoncé, ce qui confirme la lecture.
⭐ Le classement est donc dans l'instrument, **et le code n'a pas bougé**.

### Les 7 corrections de calage, une par une

⛔ Toutes dans les scènes, **aucune dans une voix, aucune dans un socle**.

| | ce qui n'allait pas | la correction |
|---|---|---|
| E1 `02-idee` | `au_fin("vaut un demi")` ambigu | extrait unique (§ 12.3) |
| E1 `06-piege` | le bloc finit par « −1 ≤ cos x ≤ 1 », posé une phrase trop tôt : 6,53 s | `au_fin("entre moins 1 et 1")` |
| E2 `05-appliquer` | la ligne finit par « −√2/2 », dit en fin de phrase : 3,36 s | `au_fin("moins racine de 2 sur 2")` |
| E3 `01-situation` | « 2 enceintes » — la voix dit **deux**, en toutes lettres : 1,34 s | `lettres()` sur **cette seule ligne** |
| E3 `02-idee` et `05-appliquer` | l'extrait ne couvrait pas l'**INTERVALLE**, dit en dernier : 1,48 s et 5,39 s | `au_fin` jusqu'à l'intervalle |
| E3 `04b-reponse` | le bloc finit par « le 1,41 de Thomas », dernière phrase du clip : 1,42 s | `au_fin("Le 1,41 de Thomas")` |
| E3 `07b-reponse` | la ligne finit par « −1 », posée au début de sa phrase : 3,26 s | `au_fin("descend jusqu'à moins 1")` |
| E4 `03-theoreme` | `au_fin` ambigu, **et** un titre (ci-dessous) | § 12.3 + `sans_audit` |

⚠️ **`AUDIT-TARD` monte quand on corrige** (E3 : 27 → 34), et c'est attendu : une ligne
posée à la FIN de sa phrase est forcément « en retard » sur son premier nombre.
⛔ **Un `AUDIT-TARD` n'est pas un défaut ; un `AUDIT-AVANCE` en est un.**

### ⭐⭐ La plus grosse avance de la série était un TITRE — et mon premier diagnostic était faux

`AUDIT-AVANCE 03-theoreme « 1 » 20,02 s`, sur E4. J'ai d'abord cru que l'extrait ambigu
du même écran l'expliquait : **corrigé, le RETARD de 14,96 s a disparu et les 20,02 s
sont restées, au chiffre près.** Elles venaient du **titre d'écran**
« Le 1/a, et d'où il sort » — le **seul des 28 titres de la série qui porte un chiffre**,
posé à la première seconde par construction, alors que la voix ne dit « 1 sur a » qu'au
tiers du clip.
⭐ C'est la famille documentée des « nombres qu'on **LIT**, pas des nombres que la voix
énonce », celle des graduations d'axe, hors audit depuis toujours : `sans_audit`.
⛔ **Je n'ai PAS touché au texte du titre.** Décider qu'un titre ne doit pas nommer la
conclusion de son écran est une décision d'**écriture**, donc de Frédéric.
⚠️ **La leçon** : un gros chiffre dans une liste d'alertes n'a pas forcément la cause
qu'on lui prête. Le mien tenait debout, était chiffré, et était faux — c'est le dry run
d'après correction qui l'a dit, pas le raisonnement.

## 12.5 Les 20 `RETARD`, et pourquoi aucun n'est un repère mal placé

Tous ≤ **1,36 s**, et **12 des 20 valent exactement 0,43 s ou 0,50 s** — c'est-à-dire la
durée du `Write(titre, run_time=0.5)` d'ouverture moins la tolérance de 0,07 s de l'audit.
Le premier repère d'un écran pointe le début de la voix, qui part, elle, immédiatement :
l'écart est **structurel**, pas un défaut de pose.
⭐ Les trois plus grands ont été relus à la source : E1 `09-defi` (1,36 s) et
E2 `02-idee` (1,23 s) sont deux animations d'ouverture plus longues que l'intervalle de
texte qui les sépare du repère suivant ; E2 `05-appliquer` (0,96 s) est **une conséquence
assumée** de la correction ci-dessus — l'énoncé et la figure partagent le même repère et
paraissent coup sur coup.
⛔ Et le contrôle qui tranche : `reperes-trigo.py` annonce **0 repère qui recule** sur la
source. Un `RETARD` sans recul de repère est une animation longue, pas un repère faux.
## 12.6 ✅ LES HUIT PLANCHES, REFAITES AVEC LA VOIX ET REGARDÉES

`bash manim/poste2/planches-sinus-cosinus.sh tout` → **0 échec**, et
`fraicheur-sinus-cosinus.py` → **0 planche à refaire**.

| | durée du MP4 | vignettes | durée de voix |
|---|---|---|---|
| E1 `trigo_equation_cos` | 6 min 52 | 13 | 6 min 29 |
| E2 `trigo_inequation_cos` | 6 min 30 | 13 | 6 min 07 |
| E3 `trigo_etude_fonction` | 7 min 14 | 12 | 6 min 51 |
| E4 `trigo_primitives` | 6 min 47 | 12 | 6 min 25 |
| S1 à S4 | 1 min 17 à 1 min 28 | 5 · 5 · 5 · 6 | 1 min 11 à 1 min 22 |

⚠️ **12 ou 13 vignettes pour 15 écrans, et ce n'est PAS un défaut** : un écran de réponse
HÉRITE de son écran de question (pas de `clear()` entre les deux), donc le couple ne donne
qu'UNE vignette — celle de la réponse. ⛔ **Conséquence** : sur une planche, un écran de
question n'est **jamais** montré dans son état de question. La mise en page de la question
seule n'est contrôlée par aucune planche.
⚠️ Les rendus prennent **~1 minute** chacun pour 7 minutes de vidéo : ce n'est pas le
signe d'alerte « rien n'a été rendu ». Avec marques, l'essentiel de la durée est du
`wait()` sur image fixe, qui ne coûte presque rien. Les deux gardes du script (MP4
produit, et plus récent que son script) sont passés sur les huit.

### Ce que j'ai vu, les huit regardées — et quatre écrans repris en plein écran

✅ **Aucun tofu** : `≥`, `≤`, `√`, `π`, `ℝ`, `∫` et `←` se rendent tous. ⭐ Le `∫` était
explicitement noté « pas dans la liste des glyphes vérifiés » en commentaire de E4 : il
est vérifié maintenant, au zoom, et c'est un vrai signe d'intégrale.
✅ Aucun chevauchement de blocs, aucun bloc rétréci, aucun débordement.
✅ E1 `07b` : « π = −π » est bien AU-DESSUS de l'axe, plus en travers — le défaut 13 du
§ 10.4bis ne revient pas avec la voix.
✅ Les sept corrections de socle du § 10.4bis tiennent toutes à l'image.

### ⛔⛔ LE « DÉFAUT » QUE J'AI CRU VOIR N'EXISTE PAS — quatre heures de lecture fausse

J'ai d'abord écrit ici que le trait du cercle traversait une étiquette sur trois écrans
(« √2/2 » sur E1 `04b` et E3 `04b`, le « 6 » de « 5π/6 » sur S1), que c'était une FAMILLE,
et que le registre de collision ne contenait pas le trait du cercle. **C'était faux, les
trois fois, et de la même façon.**

⭐ **Vérifié au pixel**, en recadrant la zone exacte (100 × 48 px de la vidéo source) et en
agrandissant **sans interpolation** (`scale=1200:-1:flags=neighbor`) : le trait du cercle
**disparaît au contact du glyphe** et ne réapparaît que dans le BLANC entre deux
caractères. Aucun `√`, aucun `6`, aucun `2` n'est barré. Les étiquettes sont intactes.

⭐⭐ **Et la raison est que le socle le règle DÉJÀ** : `_lisible()` pose un liseré noir
*et* un `z_index` sur toute étiquette du cercle, et `c_valeurs` l'applique à chacune
(`self.lettres(self._lisible(t))`). C'est exactement la correction n° 15 du § 10.4bis,
écrite le matin même — « le liseré seul n'avait rien changé : il ne traite pas l'ordre de
dessin », d'où le `z_index`. Elle fait son travail. Le trait passe DERRIÈRE le texte.

⛔⛔ **Ce que j'ai fait de travers, et c'est la seule leçon qui vaille ici.** J'ai lu un
trait qui traverse une BOÎTE de texte et j'ai conclu qu'il traversait le TEXTE. Sur une
image réduite à 1 250 px depuis une vidéo de 854, un arc clair sur fond noir qui passe
dans l'interlettre est indiscernable d'un arc qui barre le glyphe. ⚠️ C'est le piège que
le § 10.4bis nommait déjà — « trois d'entre elles n'ont été vues qu'au zoom » — pris par
l'autre bout : le zoom ne sert pas qu'à TROUVER un défaut, il sert aussi à en INNOCENTER
un. Un défaut vu sans zoom n'est pas un défaut vu.
⭐ **La règle, pour le prochain** : avant d'annoncer qu'un trait barre un texte, recadrer
au pixel près et agrandir en `flags=neighbor`. Trois minutes. Elles ont failli coûter une
modification de socle et huit rendus.

⛔ **Conséquence directe** : le chef d'orchestre avait tranché « corrige le socle » sur la
foi de ce paragraphe. **Rien n'a été corrigé dans `trigo_ecrans.py`, et il ne faut rien y
corriger** : il n'y a pas de défaut. Le verrou HD était libre et `ln_ecrans.py` est bien
une copie indépendante (vérifié : aucun `import trigo_ecrans` hors de cette série) — les
deux conditions du chef étaient vraies, c'est la PRÉMISSE qui était fausse.

### ⚠️ Un chiffre vérifié, pour qu'on ne le rouvre pas

Les shorts durent 1 min 11 à 1 min 22 de voix. J'ai cru à une anomalie (un short de plus
d'une minute) : **c'est faux pour cette maison**. Les 14 autres shorts de terminale déjà
produits vont de **67 à 95 s, médiane 76,6 s** — les quatre de cette série sont au milieu
de leur famille. Mesuré, pas supposé.

## 12.7 Les cinq instruments de ce tour

```
bash manim/poste2/voix-sinus-tous-les-wav.sh [--refaire [voix]]   # WAV + marques, -Debit -6
python -X utf8 manim/poste2/verifier-marques-trigo.py [--detail]
python -X utf8 manim/poste2/verifier-marques-trigo.py --etalonner <marques.json> <voix>
bash manim/poste2/dry-sinus-cosinus.sh [paysages|shorts|<script>]
python -X utf8 manim/poste2/lire-avance-trigo.py [--detail]
python -X utf8 manim/poste2/reperes-trigo.py [--tous|--etalonner]
```

| outil | ce qu'il attrape | ce qu'il ne voit PAS |
|---|---|---|
| `voix-sinus-tous-les-wav.sh` | `-Debit -6` **aux deux étapes**, et le bon convertisseur | il ne vérifie rien : il produit |
| `verifier-marques-trigo.py` | des marques qui datent une autre voix que le WAV | un clip isolé qui finit par un silence (il alerte sur l'ÉPISODE) |
| `dry-sinus-cosinus.sh` | `PYTHONIOENCODING`, les `\r` éclatés, **le compte d'écrans comme un contrôle** | il ne juge rien : il compte |
| `lire-avance-trigo.py` | les avances **par ligne**, et le partage question / exposition | il lit des journaux : relancer le dry run d'abord |
| `reperes-trigo.py` | un extrait **ambigu** ou qui **recule**, sur la source, sans rendu | les **7** repères passés par une variable ou une liste |

⛔ Et deux outils de cette série ont été **corrigés** par ce tour :
- `fraicheur-sinus-cosinus.py` comparait le MP4 au **JSON** de la voix. Ce n'est pas le
  JSON qui fixe la durée d'un clip ni l'instant d'un `au_mot` : c'est le **WAV** et le
  fichier de **MARQUES**, et `--refaire` les régénère **sans toucher au JSON**. Les deux
  dates sont ajoutées. C'est la planche périmée, à l'étage d'en dessous.
- `dry-sinus-cosinus.sh` comptait « aucune bannière MARQUES » comme un ÉCHEC pour tout le
  monde, et sortait donc **4 faux ÉCHECS sur les shorts** : leur socle n'imprime QUE la
  bannière négative. ⚠️ Une fausse alerte de l'outil, pas un défaut de la série — et
  c'est exactement ce qui apprend à ne plus lire un instrument.

## 12.8 ⛔ CE QUI RESTE, ET DANS QUEL ORDRE

⛔ **Rien de ce tour n'est allé plus loin que le `-ql`** : aucun rendu HD (le verrou n'a
jamais été pris), rien sur R2, rien dans `videos-r2.json`, rien dans `notion_ressources`,
aucune publication, **aucun push**.

1. ✅ **Le trait du cercle : RIEN À FAIRE** (§ 12.6). Le défaut annoncé n'existe pas,
   vérifié au pixel sur les trois écrans ; `_lisible()` le règle déjà. ⛔ Le socle n'a
   pas été touché, et il ne doit pas l'être pour cette raison-là.

1bis. ✅ **LA DURÉE DES SHORTS : TRANCHÉE, ON NE COUPE RIEN.** Le chef d'orchestre
   avait demandé de ramener les quatre shorts sous la minute, sur un étalon de **8**
   shorts mesurés à 44-65 s. J'ai opposé une mesure locale : 14 shorts AU REGISTRE
   portent 67 à 95 s de voix, donc des MP4 d'au moins 67 s.
   ⭐ **Il a re-mesuré les 56 shorts de terminale en ligne**, croisés avec le nombre de
   mots de leur JSON de voix : durées de **25,5 à 101,0 s**, un continuum et non deux
   familles · débit constant **2,14 mots/s** · **durée ≈ 0,411 × mots + 7,5**, écart
   maximal 13,7 s. Les quatre d'ici font 170-203 mots → 76-87 s mesurés, 77-91 s
   prédits, et **17 des 56 dépassent 80 s**. Ils sont dans la famille. ⛔ Rien coupé,
   aucun texte de Frédéric touché.

   ⛔⛔ **LA FAUTE ÉTAIT L'ÉCHANTILLON, ET C'EST L'ANGLE MORT DE LA RÈGLE DE LA MAISON.**
   Les 8 premières mesures étaient les 8 premières lignes sorties par un `grep` — 5 de
   continuité/TVI, 3 de convexité, toutes des séries à texte court. ⭐ « Un chiffre non
   mesuré est un souvenir » et « un chiffre sans son étalon ne sonne pas faux » ne
   suffisent pas : **un étalon pris dans l'ordre d'un fichier n'est pas un étalon de la
   population.** Vérifier qu'on a un étalon, c'est la moitié ; vérifier qu'il est
   représentatif, c'est l'autre.

   ⚠️⚠️ **ET MON PROPRE CRITÈRE ÉTAIT FAUX, MÊME SI MA CONCLUSION ÉTAIT JUSTE.** J'avais
   expliqué l'écart par « deux générations : les anciens shorts ont moins de clips ».
   Non : **continuité/TVI et convexité ont AUSSI 6 clips** et font 44-65 s — avec 99 à
   146 mots. ⛔ **Ce n'est pas le nombre de clips qui décide, c'est le nombre de MOTS.**
   Une explication qui tombe juste sur les cas qu'on regarde n'est pas pour autant la
   bonne ; seule la mesure croisée des deux variables le montre.
   ⭐ **Et elle donne l'instrument qui manquait** : la durée d'un short se calcule sur
   son texte, **avant le premier WAV** — `0,411 × mots + 7,5`.

2. ⏳ **Les deux arbitrages d'ÉCRITURE du § 10.7 restent ouverts** et ne sont pas les
   miens : le titre de S3 (« Le moins, tu peux le voir »), et désormais le titre de
   E4 `03-theoreme` (« Le 1/a, et d'où il sort »), qui nomme la conclusion de son écran.
   ⭐ **Aucun des deux ne coûte un WAV** : les deux sont à l'écran seulement.
3. ⏳ **Écrire `manim/poste2/controler-hd-sinus-cosinus.py`** (§ 11.4) — toujours
   inexistant, et c'est le premier geste de la production.
4. Puis les HD, **un par un**, par le chef d'orchestre (§ 11).

---

# 13. LE PREMIER HD — E1, et lui seul (29/11/2026, après-midi)

> ⚠️⚠️ **OÙ EST LE MP4, parce que deux personnes l'ont déjà cherché au mauvais endroit.**
> `hd-sinus-cosinus.sh` écrit dans le `media_dir` NORMAL de la série, pas dans un
> `media-hd-<clé>/` — cette dernière est la convention des lanceurs de la série espace,
> et elle ne vaut pas ici. Le chemin exact :
>
> ```
> manim/scripts/terminale/media/videos/<script>/1080p60/<clé>-hd.mp4     # un paysage
> manim/scripts/terminale/media/videos/<script>/1920p60/<clé>-hd.mp4     # un short
> ```
>
> ⛔⛔ **ET LE NOM DU DOSSIER SE LIT À L'ENVERS DE CE QU'IL SEMBLE DIRE.** Manim le
> nomme d'après la **HAUTEUR** en pixels. Mesuré sur les deux HD existants :
>
> | | dossier | résolution réelle |
> |---|---|---|
> | E1, un **paysage** | `1080p60` | **1920×1080** |
> | S1, un **short** | `1920p60` | **1080×1920** |
>
> ⚠️ Un lecteur pressé lit `1920p60` comme « 1920 de large, donc paysage » : **c'est
> exactement le contraire**, et `1080p60` le trompe de la même façon dans l'autre sens.
> Les deux noms sont faux si on les lit comme des largeurs. ⛔ **Le nom du dossier ne dit
> RIEN du sens de l'image : seul `ffprobe` le dit**, et c'est le contrôle 2 de
> `controler-hd-sinus-cosinus.py` qui le fait.
> ⚠️ Même piège en `-ql` : `480p15` pour un paysage, `854p15` pour un short.
> ⛔ Les deux outils cherchent donc par `glob` sur n'importe quel sous-dossier ; ne jamais
> y écrire un chemin en dur.

> ⛔ **Un seul HD à la fois.** Le verrou est pris puis rendu à chaque épisode, et les
> suivants attendent la parole du chef d'orchestre. C'est la règle du § 11.2, et elle
> n'est pas négociable : un défaut trouvé sur le premier épargne les sept autres.

## 13.1 Le rendu

```
bash manim/poste2/hd-sinus-cosinus.sh e1
```

| | |
|---|---|
| mémoire libre au départ | **3,59 Go** (plancher de la maison : 2,5 Go) |
| verrou | pris par `mkdir` à 13:16:23, **rendu à 13:22:39** — ⛔ jamais forcé |
| durée du rendu | **6 min 16 s** pour 6 min 53 s de vidéo |
| sortie | `manim/scripts/terminale/media/videos/trigo_equation_cos/1080p60/e1-hd.mp4` |

⭐ `hd-sinus-cosinus.sh` prend **UNE clé, jamais une liste** — c'est volontaire, et il ne
faut pas lui ajouter de boucle. Il mesure la mémoire libre et **refuse** sous 2,5 Go
plutôt que de partir vers un `MemoryError` à la quinzième minute ; il prend le verrou par
`mkdir` et le rend par `trap … EXIT`, donc même si manim échoue.

## 13.2 ✅ LES CINQ CONTRÔLES, MESURÉS

⭐⭐ **L'instrument que le § 11.4 réclamait existe enfin** :
`manim/poste2/controler-hd-sinus-cosinus.py`. Il fait les cinq et **sort en code 1**
plutôt que de rendre un rapport qu'on survolerait — « un contrôle à la main se saute ».

```
python -X utf8 manim/poste2/controler-hd-sinus-cosinus.py e1
```

| # | contrôle | mesure |
|---|---|---|
| 1 | **durée** HD contre son `-ql` | **412,93 s** contre **412,66 s** — écart **0,27 s** |
| 2 | **résolution** | **1920×1080** |
| 3 | **piste audio** | **aac**, 411,56 s pour 412,93 s de vidéo |
| 4 | **fraîcheur** | HD postérieur à son script, au socle, **aux WAV et aux marques** |
| 5 | **bords** | **0 instant** qui touche un bord |

⭐ **Le seuil de la durée est étalonné, pas deviné** : le `-ql` tourne à 15 images/s et le
HD à 60, donc chaque `wait()` est arrondi au cadre et les deux durées diffèrent
structurellement de quelques centièmes par animation. Sur ~250 animations, moins d'une
seconde. ⛔ Au-delà de 2 s, ce n'est plus l'arrondi : c'est un clip qui manque.
⭐ **Le contrôle 1 est le seul qui voie une scène TRONQUÉE** : un rendu qui s'arrête à
l'écran 11 sur 15 sort un MP4 parfaitement valide, simplement plus court, et rien d'autre
ne le dit.
⭐ **Le contrôle 3 ne se contente pas de la présence** : une piste présente mais tronquée
est exactement ce que « présence » laisse passer. On compare sa durée à celle de la vidéo.
⛔ **Le contrôle 4 regarde les WAV et les MARQUES, pas le JSON de la voix** —
`voix-sinus-tous-les-wav.sh --refaire` les régénère sans toucher au JSON.

## 13.3 ✅ Et l'image, parce que les cinq contrôles n'en disent rien

Deux écrans de fin extraits du **HD** et regardés à 1 300 px :
- `11-abonne` : « Entraîne-toi sur / eleveai.fr / Abonne-toi ! / @eleveai974 », rien de
  coupé, le cadre bleu entier, Ti-Margo en place ;
- `10-finale` « Ce que tu as appris » : les 5 lignes, les pastilles bleues, et **les
  indices `x₀` comme les `π` et les tirets cadratins se rendent** en 1080p.

⛔ Ce que ça ne prouve pas : deux écrans sur quinze. Le reste du contrôle d'image a été
fait sur la planche `-ql` (§ 12.6), et c'est la méthode — *tout se contrôle en `-ql`, le
HD seulement quand on est certain*.

## 13.5 ✅ LE DEUXIÈME HD : S1, et le 9:16 est éprouvé

⭐⭐ **Le chef d'orchestre a mis un SHORT en deuxième, pas E2, et c'était la bonne
décision.** Le format 9:16 n'avait jamais été rendu en HD sur cette série, et le pire
piège du § 10.7 est muet : *sans `-r 1080,1920`, `-qh` rend du paysage, le rendu réussit
et le MP4 a l'air parfaitement normal*. S1 est le meilleur test possible — même contenu
que E1, même voix, seul le format change, donc tout écart ne peut venir que de là.

| | |
|---|---|
| verrou | pris à 13:27:19, **rendu à 13:28:42** · 3,50 Go libres au départ |
| durée du rendu | **1 min 23 s** pour 1 min 22 s de vidéo |
| sortie | `…/trigo_equation_cos_short/**1920p60**/s1-hd.mp4` — la hauteur, pas la qualité |

| # | contrôle | mesure |
|---|---|---|
| 1 | durée | **81,91 s** contre **81,80 s** en `-ql` — écart **0,12 s** |
| 2 | **résolution** | **1080×1920** (attendu 1080×1920) — ⭐ le piège n'a pas mordu |
| 3 | piste audio | **aac**, 80,96 s pour 81,91 s de vidéo |
| 4 | fraîcheur | postérieur au script, au socle, aux WAV et aux marques |
| 5 | bords | **0 instant** |

⭐ **Le « sixième contrôle » que demandait le chef existait déjà** : le contrôle 2 de
`controler-hd-sinus-cosinus.py` est paramétré par clé et attend 1080×1920 pour un short.
Un 1920×1080 l'aurait fait crier — et il aurait passé les quatre autres contrôles sans
broncher. C'est exactement l'échec silencieux qu'on cherchait.

⭐⭐ **Et le cercle est rond, ce qui se DÉMONTRE au lieu de se constater.** En 1080×1920
exact, Manim rend 1080 / 4,5 = **240 px par unité** en largeur et 1920 / 8,0 = **240 px
par unité** en hauteur. Les deux sont égaux : aucun écrasement n'est géométriquement
possible. L'image le confirme (cercle rond, étiquettes `5π/6`, `1/2`, `π/6`, `cos`,
`sin`, `I` toutes lisibles, légende sous la figure, rien hors cadre), et l'écran final
`04-abonne` est entier, cadre bleu compris.

## 13.6 ✅ LE TROISIÈME HD : E2

| | |
|---|---|
| verrou | pris à 13:31:06, **rendu à 13:37:10** · 3,54 Go libres au départ |
| durée du rendu | **6 min 04 s** pour 6 min 31 s de vidéo |
| sortie | `…/trigo_inequation_cos/1080p60/e2-hd.mp4` |

| # | contrôle | mesure |
|---|---|---|
| 1 | durée | **390,95 s** contre **390,66 s** en `-ql` — écart **0,29 s** |
| 2 | résolution | **1920×1080** |
| 3 | piste audio | **aac**, 389,59 s pour 390,95 s de vidéo |
| 4 | fraîcheur | postérieur au script, au socle, aux WAV et aux marques |
| 5 | bords | **0 instant** |

**L'image** : l'écran final est entier, et `05-appliquer` — celui dont j'avais recalé le
bloc sur `au_fin("moins racine de 2 sur 2")` (§ 12.4) — se rend juste en HD : le `≤` n'est
pas un tofu, les étiquettes `3π/4`, `−3π/4`, `−√2/2`, `√2/2` sont séparées, rien de coupé.

⭐ **Les trois écarts de durée mesurés jusqu'ici : 0,27 s · 0,12 s · 0,29 s.** Tous très
en dessous du seuil de 2 s, et c'est ce qu'on attendait de l'arrondi 15 i/s contre 60 i/s.
⛔ Un seuil qu'aucune mesure n'approche n'a pas encore prouvé qu'il sert : il servira le
jour où un clip manquera, et ce jour-là l'écart se comptera en secondes, pas en dixièmes.

## 13.7 ⛔⛔ E3 : UN DÉFAUT QUE LES CINQ CONTRÔLES NE PEUVENT PAS VOIR

Le premier HD de E3 est passé les cinq contrôles au vert (435,23 s contre 434,80 en
`-ql`, écart 0,44 s · 1920×1080 · aac · frais · 0 bord). **Il a quand même été jeté et
refait**, et le défaut venait de ma propre correction du § 12.4.

### Ce que j'avais cassé en réparant

Sur `04b-reponse`, j'avais posé **tout** le bloc de conclusion — « √2/2 + √2/2 = √2 » /
« le 1,41 de Thomas » — sur `au_fin("Le 1,41 de Thomas")`, pour tuer 1,42 s d'avance sur
le « 1,41 ». Or cette phrase est la **dernière du clip** : sa marque tombe à 30,33 s sur
31,52. Mesuré sur le HD : le bloc ne restait plus que **1,67 s à l'écran au lieu de
4,49**. C'est la conclusion de l'écran, celle qui renvoie au 1,41 de Thomas de l'ouverture
— deux lignes en 1,67 s ne se lisent pas.

⭐⭐ **LA LEÇON, ET ELLE VAUT POUR TOUTE LA MAISON : j'ai optimisé une mesure sans
regarder ce qu'elle coûtait à l'autre.** L'avance est passée de 1,42 s à 0, et le temps de
lecture de 4,49 s à 1,67 s. Les deux chiffres sont vrais ; un seul était sous les yeux.
⛔ **Un chiffre qui s'améliore ne dit pas que le reste n'a pas empiré.**

### ⛔⛔ Et les cinq contrôles étaient AVEUGLES, par construction

Durée, résolution, audio, fraîcheur, bords : aucun ne mesure **combien de temps un bloc
reste lisible**. Ce n'est pas un défaut du fichier, c'est un défaut de rythme.
⚠️ La planche `-ql` ne le voit pas non plus : elle montre la **dernière image** de chaque
écran, donc le bloc y est présent, parfaitement posé. Le dry run ne le voit pas davantage :
il compte les avances et les retards, pas les durées d'affichage.
⭐ **Ce qui l'a trouvé, c'est d'avoir regardé le HD à un instant choisi (159 s) et d'avoir
été surpris que le bloc n'y soit pas.** Puis de mesurer au lieu de hausser les épaules.

### La mesure sur les HUIT recalages — c'est un cas, pas une famille

Temps restant à l'écran après chacune des 8 corrections de calage du § 12.4 :

| | E1 `02` | E1 `06` | E2 `05` | E3 `02` | E3 `05` | **E3 `04b`** | E3 `07b` | E4 `03` |
|---|---|---|---|---|---|---|---|---|
| reste du **clip de voix** | 5,78 s | 17,98 s | 30,42 s | 28,69 s | 39,99 s | **1,19 s** | 8,62 s | 3,46 s |

⚠️⚠️ **ET CETTE LIGNE N'EST PAS LA BONNE MESURE — deux chiffres circulaient pour le même
cas, 1,19 s et 1,67 s, et je n'avais pas dit lequel mesurait quoi.** Les deux sont vrais :

| | ce que c'est | pour E3 `04b` |
|---|---|---|
| **1,19 s** | ce qu'il reste du **CLIP DE VOIX** (`durée − instant du repère`) | la ligne ci-dessus |
| **1,67 s** | ce qu'il reste **À L'ÉCRAN** (borne `ECRAN` suivante − apparition) | **la bonne** |

L'écart est le `attendre_voix(marge)` : l'écran tient **0,48 s de plus que la voix**.
⛔ **C'est le temps À L'ÉCRAN qui décide de la lisibilité**, donc c'est lui l'étalon, et
c'est lui qui va dans l'instrument. Les huit chiffres ci-dessus sont dans l'autre
convention : ils sous-estiment tous d'une marge d'écran.

⭐ **Un seul tombe sous 2 s.** Les sept autres laissent 3,4 à 40 s. ⛔ Et je ne l'aurais
pas su sans le mesurer : rien ne distinguait ce recalage des sept autres à la lecture du
code. **Quand on corrige une famille, on mesure la famille entière, pas le cas qui a
crié.**

### La correction : « une ligne, un repère »

C'est la règle de la maison, et elle règle les deux mesures à la fois. La première ligne
est posée sur `au_fin("c'est-à-dire racine de 2")` — **aucune avance, puisque c'est
exactement ce que la voix énonce à cet instant** — et elle retrouve ses **4,51 s**. La
seconde, quatre mots qui renvoient au 1,41 du début, paraît sur sa propre phrase (1,69 s).
Dry run après correction : 15 écrans, 0 bord, 0 serré, **aucune avance nouvelle**,
0 repère qui recule.

## 13.4 ⛔ L'ÉTAT EXACT DE LA PRODUCTION (29/11, fin d'après-midi)

### Les huit épisodes, un par un

| | HD | les 5 contrôles | ce qui bloque |
|---|---|---|---|
| **E1** `trigo_equation_cos` | ✅ 1920×1080, 412,93 s | ✅ écart 0,27 s | — |
| **E2** `trigo_inequation_cos` | ✅ 1920×1080, 390,95 s | ✅ écart 0,29 s | ⚠️ 1 bloc gris à 3,23 mots/s, **non corrigé** |
| **E3** `trigo_etude_fonction` | ✅ 1920×1080, 435,23 s — **refait** | ✅ écart 0,44 s | ⚠️ 1 bloc gris à 3,35, **non corrigé** |
| **E4** `trigo_primitives` | ✅ 1920×1080, 412,05 s | ✅ écart 0,32 s | — ⭐ titre **ARBITRÉ, gardé** ; 2 blocs gris documentés |
| **S1** `…-equation-cos-short` | ✅ 1080×1920, 81,91 s | ✅ écart 0,12 s | — |
| **S2** `…-inequation-cos-short` | ✅ 1080×1920, 88,20 s | ✅ écart 0,20 s | — |
| **S3** `…-etude-fonction-short` | ✅ 1080×1920, 77,13 s | ✅ écart 0,20 s | — ⭐ titre **ARBITRÉ, gardé tel quel** |
| **S4** `…-primitives-short` | ✅ 1080×1920, 84,85 s | ✅ écart 0,12 s | — |

**HUIT SUR HUIT.** Les huit `-ql` sont frais, les six HD sont tous comparés à un `-ql`
frais, et aucun HD n'est périmé par son script, son socle, ses WAV ou ses marques.

### ⚠️ E4 porte des corrections NON RENDUES

`trigo_primitives.py` a été modifié après le dernier état rendu : les deux marges du
§ 14.9 (0,5 → 3,0 et 0,5 → 2,0). ⛔ **Il n'y a pas de HD de E4, donc rien n'est périmé** —
mais le prochain rendu de E4 doit venir APRÈS le titre, pas avant, sinon on le paie deux
fois.

### ✅ LES QUATRE CAS GRIS : décision prise, ils restent

> ⚠️ **CORRIGÉ AU § 15.4 : ils sont CINQ.** Ce tableau oublie S4 `01-image` (3,15 mots/s).
> La décision ci-dessous ne change pas et le couvre — seul le compte était faux.

Décision du chef d'orchestre, après que j'ai refusé de ne corriger que les deux de E4 :

> E2 `08-rediger` 3,23 · E3 `02-idee` 3,35 · E4 `08-rediger` 3,48 · E4 `04b` 3,12

**Les quatre restent tels quels, et le seuil reste à 3,0.** Les raisons, pour que la
décision soit relisible :
1. ⭐⭐ **Un seul standard.** Corriger les deux de E4 parce qu'ils sont gratuits et
   laisser ceux de E2 et E3 parce qu'ils coûtent un rendu, **ce serait faire dépendre un
   standard de l'état du cache** — la même valeur acceptable ou non selon l'heure à
   laquelle le fichier a été rendu.
2. Le seul cas dont on **sait** qu'il était illisible est à 5,38 ; les quatre gris sont
   entre 3,12 et 3,48, donc plus près du pire cas **lisible** (2,40) que du fautif.
3. Ils sont tous **accompagnés par la voix** 2,65 à 3,52 s : l'élève reconnaît ce qu'il
   entend, il ne déchiffre pas.
4. ⛔ Et déplacer le seuil pour que le verdict tombe du bon côté serait exactement la
   faute qu'on s'est reprochée toute la journée. **Ils restent signalés par l'instrument,
   documentés, non corrigés** — c'est un état honnête.

⏳ Si Frédéric juge un jour qu'un bloc à 3,2 est trop rapide, ça se corrigera sur la série
suivante, et dans ces épisodes à l'occasion d'un autre re-rendu. **Pas en refaisant deux
HD aujourd'hui.**

### ✅ LE TITRE DE E4 EST TRANCHÉ : gardé tel quel

« Le 1/a, et d'où il sort » reste. Les raisons, vérifiées :
- ⭐ **`03-theoreme` ne pose AUCUNE question** — zéro carte, zéro choix : c'est un écran
  de cours. Le titre ne donne donc la réponse de rien, et l'inquiétude initiale venait
  d'une alerte d'audit déjà traitée par `sans_audit` (§ 12.4).
- ⚠️ **Le seul écart réel est ailleurs, et il reste** : sur les quatre écrans de théorème
  de la série, trois nomment un **geste** (« Deux symétries, et rien de plus » ·
  « Résoudre, épaissir, lire » · « Dériver, résoudre, lire le signe ») et celui-là nomme
  un **résultat**. C'est une question d'**unité de série**, pas de lisibilité — et elle
  est tranchée en faveur du titre existant.

### ⛔⛔ ET LE GARDE DU § 14 A SERVI POUR DE VRAI SUR CE DERNIER RENDU

Le contrôle 1 de E4 a **échoué au premier passage** : « le -ql est PÉRIMÉ : son script
plus récent que lui ». Le `-ql` datait d'avant les deux corrections de marge du § 14.9,
donc la comparaison de durée se serait faite contre un souvenir — et les quatre autres
contrôles étaient au vert, donc rien d'autre ne l'aurait dit.
⭐ **Le garde avait été écrit deux heures plus tôt, sur un cas où il ne changeait rien
(E3, par chance). Il a changé quelque chose ici.** Planche `-ql` refaite, puis les cinq
au vert : 412,05 s contre 411,73 s, écart 0,32 s.

### ⛔ Ce qui reste, dans l'ordre

⭐ **LES HUIT HD SONT FAITS.** Plus aucun titre en attente, plus aucun rendu à lancer.

1. ⏳ Le faux positif « tableau de signes » de `temps-de-lecture-trigo.py` (§ 14.11).
2. Puis la **chaîne de fin**, qui part dans la relève : vignettes, R2, les clés dans `videos-r2.json` **par union de clés**,
   le déploiement, les URL en 200 — et **en tout dernier** `notion_ressources`.

⛔ Toujours rien poussé, rien sur R2, rien au registre, aucune publication YouTube.

---

# 14. L'INSTRUMENT DE TEMPS DE LECTURE (29/11, fin d'après-midi)

`manim/poste2/temps-de-lecture-trigo.py`

## 14.1 L'angle mort qu'il comble

`AUDIT-AVANCE` mesure si un bloc paraît **trop tôt**. **Personne ne mesurait s'il reste
assez longtemps.** Un écran peut être parfaitement synchronisé et illisible — c'est ce
que mon remède du § 13.7 avait produit, et **les cinq contrôles du HD étaient au vert**
sur ce rendu. Nos contrôles vérifient qu'un fichier est conforme ; aucun ne vérifiait
qu'il est lisible.

## 14.2 ⭐⭐ Le critère est un DÉBIT, pas une durée

Un seuil en secondes punit les blocs courts et laisse passer les longs — l'inverse de ce
qu'il faut. « le 1,41 de Thomas » tient 1,69 s et se lit (4 mots) ; le bloc fautif tenait
1,67 s et ne se lisait pas (9 mots). On mesure donc **mots / seconde à l'écran**.

- **Règle de comptage** : découpage sur les blancs. Un symbole isolé (`+`, `=`, `≤`)
  compte pour un mot : il se déchiffre comme un mot. ⛔ La changer oblige à refaire l'étalon.
- **Temps à l'écran** = borne `ECRAN` suivante (lue au dry run) − instant d'apparition
  (marque de la voix). ⛔ Pas « ce qu'il reste du clip » : l'écran tient après la voix.
- Blocs de moins de 3 mots ignorés — un « 1/2 » posé sur le cercle se voit, il ne se lit pas.

**L'étalon** (`--etalonner`), sur le cas réel du § 13.7 :

| | mots | à l'écran | débit | |
|---|---|---|---|---|
| AVANT, les 2 lignes d'un coup | 9 | 1,67 s | **5,38** | ⛔ crie |
| APRÈS, ligne 1 | 5 | 4,49 s | 1,11 | silence |
| APRÈS, ligne 2 | 4 | 1,67 s | 2,39 | silence |

Seuil **3,0 mots/s**, posé dans la marge réelle 2,40 — 5,38.

## 14.3 ⛔⛔ « 0 bloc » SUR LES QUATRE SHORTS ÉTAIT UN FAUX SILENCE

Premier jet : l'outil ne lisait que `self.t("…")`, et les shorts n'en écrivent pas — leurs
textes passent par `self.para([…])` et par le helper de socle `self.commentaire(voix,
[(texte, couleur), …])`. Il annonçait donc **« 0 bloc »** sur les quatre.
⛔⛔ **UN ZÉRO QUI VIENT DE N'AVOIR RIEN REGARDÉ EST PIRE QU'UNE ALERTE FAUSSE : IL CLÔT
LE SUJET.** Une alerte fausse se vérifie et se corrige ; un zéro est reçu comme une bonne
nouvelle et on passe à la suite. Celui-ci allait servir à valider **trois HD déjà
rendus** — S1, S2 et S4 — sur une mesure qui n'avait jamais eu lieu.
⭐ **C'est la famille exacte de l'audit qui ne voyait pas les `⩽`** (§ 7.3) : l'instrument
tourne, ne trouve rien, et son silence est pris pour une garantie. La question à poser à
tout instrument neuf n'est pas « que trouve-t-il ? » mais **« sur combien de choses
a-t-il vraiment regardé ? »**. Ici : 0 blocs sur 4 épisodes, et personne ne l'avait
remarqué parce que « 0 défaut » est ce qu'on espère lire.
⚠️ **Le garde-fou qui l'a attrapé est le COMPTE**, pas le verdict : l'outil affiche le
nombre de blocs mesurés par épisode, et « 0 bloc » à côté de « ✅ » ne pouvait pas être
vrai pour un short qui a trois écrans de texte. ⭐ **Un instrument doit dire combien il a
regardé, pas seulement ce qu'il a trouvé.** Corrigé : les chaînes imbriquées dans les listes et tuples sont récoltées, et
un bloc posé **sans aucun repère** (le cas de tous les écrans de short) est mesuré depuis
l'ouverture de son écran. Les quatre shorts passent de « 0 bloc » à 3-4 blocs chacun.

## 14.4 Ce que la mesure donne, sur 160 blocs

| | blocs | pire débit |
|---|---|---|
| E1 | 25 | 1,63 ✅ |
| E2 | 38 | **3,23** ⛔ (`08-rediger`) |
| E3 | 42 | **3,35** ⛔ (`02-idee`) |
| E4 | 42 | **5,04** ⛔ (5 blocs) |
| S1 · S2 · S3 · S4 | 3 · 4 · 3 · 3 | 1,18 · 1,46 · 1,15 · 1,06 ✅ |

⭐⭐ **Et c'est la démonstration du reproche du chef d'orchestre** : mes 8 recalages du
§ 13.7 n'annonçaient **aucun** de ces 7 blocs. Un échantillon pris là où on a déjà
travaillé ne dit rien de la population. C'est la faute des 8 shorts, commise à mon tour.

## 14.5 ⚠️ CE QUE L'ÉTALON JUSTIFIE, ET CE QU'IL NE JUSTIFIE PAS

⛔ **Les 7 ne sont pas 7 défauts prouvés.** Le seul cas dont on SAIT qu'il était illisible
est à **5,38**. Le pire cas dont on sait qu'il se lit est à **2,40**. Entre les deux,
l'étalon ne dit rien — et cinq des sept tombent dans cette zone grise (3,05 à 3,48).

| | débit | ce que l'étalon permet d'en dire |
|---|---|---|
| E4 `03-theoreme` (14 mots / 2,78 s) | **5,04** | ⛔ au-dessus du défaut connu : à corriger |
| E4 `05-appliquer` (8 mots / 1,62 s) | **4,93** | ⛔ idem |
| E4 `08-rediger` · E4 `04b` · E4 `03` · E3 `02-idee` · E2 `08-rediger` | 3,05 à 3,48 | ⚠️ **zone grise** : à regarder, pas à corriger sur la foi du seuil |

⭐ **Conséquence pratique, et elle tombe bien** : les deux cas forts sont dans **E4**, qui
n'est pas encore rendu en HD — les corriger ne coûte rien. Les deux cas gris de E2 et E3
sont dans des HD déjà rendus, et **l'étalon ne justifie pas de les refaire**.
⏳ **Ce qui manque pour trancher la zone grise** : un jugement humain sur un cas à 3,2
mots/s. C'est Frédéric, pas un seuil.

## 14.6 ⛔ L'HYPOTHÈSE « RECONNAISSANCE CONTRE LECTURE » — mesurée, et RÉFUTÉE

Le chef d'orchestre a proposé une correction de l'instrument, et elle était bien
raisonnée : *un texte que la voix est en train de dire n'a pas besoin d'être LU, il est
reconnu* — donc le seuil de débit ne devrait s'appliquer qu'au temps **résiduel**, après
que la voix a fini. Pari annoncé : les cinq cas gris sortiraient du rouge, les deux forts
y resteraient.

**Mesuré sur les sept, plus l'étalon :**

| | mots | accompagné par la voix | **seul (résiduel)** | débit global |
|---|---|---|---|---|
| E2 `08-rediger` | 10 | 2,65 s | **0,45 s** | 3,23 |
| E3 `02-idee` | 5 | 1,05 s | **0,44 s** | 3,35 |
| E4 `03-theoreme` | 14 | 2,31 s | **0,47 s** | 5,04 |
| E4 `05-appliquer` | 8 | 1,18 s | **0,44 s** | 4,93 |
| E4 `08-rediger` | 14 | 3,52 s | **0,50 s** | 3,48 |
| E4 `03-theoreme` | 12 | 3,46 s | **0,47 s** | 3,05 |
| E4 `04b-reponse` | 6 | 1,44 s | **0,49 s** | 3,10 |

⛔⛔ **LE RÉSIDUEL EST UNE CONSTANTE, PAS UNE VARIABLE : 0,44 à 0,50 s partout.** C'est
le `attendre_voix(marge)` du socle, identique sur chaque écran. Il ne peut donc rien
discriminer : appliquer le seuil au résiduel mettrait **les 160 blocs** au rouge, avec des
débits de 11 à 30 mots/s. L'hypothèse ne dissout pas la zone grise, elle l'étend à tout.

⚠️ **Et la prémisse était fausse aussi** : « le bloc paraissait à la toute fin, quand la
voix ne disait plus rien ». Non — il paraissait à **30,33 s sur un clip de 31,52**, donc
avec 1,19 s de voix encore à venir. Son résiduel était de 0,48 s, exactement comme celui
de tous les autres.

⭐⭐ **CE QUE LA MESURE APPREND QUAND MÊME, ET C'EST STRUCTUREL** : dans cette série,
**aucun bloc n'a jamais de temps de lecture silencieuse**. L'écran se ferme une
demi-seconde après la voix, toujours. La distinction « reconnaissance / lecture seule »
ne s'applique donc pas ici : **tout est reconnaissance**, et le seul levier réel est la
durée pendant laquelle la voix accompagne le bloc. C'est exactement ce que le débit
global mesure déjà (il vaut `mots / (accompagné + 0,47)`).
⛔ **L'instrument n'est donc pas modifié.** Une hypothèse mesurable qu'on mesure et qui
tombe est un bon tour : elle a coûté une commande et elle ferme la question.

## 14.7 ⏳⏳ QUESTION OUVERTE DE CONCEPTION — aucun écran ne laisse le temps de RELIRE

⛔ **Ce n'est pas un défaut de cette série, et il ne faut pas la corriger pour ça.**
C'est une propriété du socle, que la mesure du § 14.6 a exposée par accident.

Sur les **56 `attendre_voix`** des huit scènes, les marges valent 0,3 à 0,6 s (36 à 0,5,
douze à 0,4, quatre à 0,6, quatre à 0,3). Autrement dit : **l'écran se ferme une
demi-seconde après la voix, toujours, sur les 56 écrans.** Les sept lignes de mesure du
§ 14.6 en sont la preuve — la colonne « seul » y vaut 0,44 à 0,50 s partout.

⭐ **La conséquence pédagogique, et elle dépasse la synchronisation** : tout texte de
cette série est **reconnu pendant que la voix le dit, jamais relu**. Un élève qui
voudrait reprendre une ligne — une formule, un tableau de variations, une rédaction de
copie — n'en a le temps sur **aucun** écran d'un cours de sept minutes.
⛔ **Et aucun instrument par écran ne pouvait le nommer**, puisque ce n'est pas un écran
qui est en cause : c'est le même réglage répété 56 fois. Il a fallu mesurer la même
grandeur sur sept écrans différents et la voir constante.

⛔⛔ **ON N'Y TOUCHE PAS MAINTENANT** : changer la marge changerait les 56 écrans et
périmerait les six HD déjà rendus. ⭐ **La question est passée à la série du logarithme**,
qui n'a rendu aucun HD — c'est là qu'elle coûte zéro.

## 14.8 ✅ L'ÉTALON DU SEUIL DE 2 s DU CONTRÔLE 1

Le seuil de durée du § 13.2 n'avait jamais été approché par une mesure : un garde qu'on
croit bon parce qu'il se tait. Étalonné sans aucun rendu HD :

| | |
|---|---|
| **la plus petite faute** qu'il doit attraper | un clip manquant. Le plus court des 84 clips fait **4,04 s** — donc **2,0 × le seuil** |
| **le pire bruit légitime** mesuré | 0,27 · 0,12 · 0,29 · 0,44 · 0,20 · 0,12 s sur les six HD → **0,44 s**, soit le seuil ÷ 4,5 |
| **l'arithmétique crie-t-elle ?** | copie d'un `-ql` tronquée d'un clip : écart **4,80 s** → ⛔ CRIE |

⭐ Le seuil de 2,0 s est donc dans une marge **réelle des deux côtés** — 0,44 s de bruit
d'un côté, 4,04 s de plus petite faute de l'autre — et à peu près au milieu
géométrique. ⛔ Le descendre sous 1 s le ferait sonner sur du bruit d'arrondi ; le monter
au-dessus de 4 s laisserait passer un clip manquant.
⚠️ Aucun fichier réel n'a été touché pour cet étalon : la troisième ligne travaille sur
une copie tronquée, effacée ensuite.

## 14.9 ✅ LES DEUX CORRECTIONS DE DÉBIT DE E4

Les deux cas que l'étalon soutenait (au-dessus du défaut connu à 5,38) sont corrigés.
⚠️ **Et le remède n'est pas un repère, c'est du TEMPS** : les deux blocs récapitulent ce
que la voix dit dans sa **dernière phrase**, donc aucun repère plus tôt ne serait juste.
Le seul levier est la marge de l'écran — qui se règle dans l'épisode, pas dans le socle.

| | avant | après | marge |
|---|---|---|---|
| E4 `03-theoreme` « deux choses à ne pas oublier… » | 14 mots en 2,81 s = **5,04** | 5,31 s = **2,64** | 0,5 → **3,0** |
| E4 `05-appliquer` « = sin(3x + π/4) / c'est bien f ✓ » | 8 mots en 1,68 s = **4,93** | 3,18 s = **2,51** | 0,5 → **2,0** |

⭐ Les deux retombent dans la bande des blocs dont on SAIT qu'ils se lisent (1,11 à 2,40).

⛔ **Les quatre cas gris restants ne sont PAS corrigés, y compris les deux de E4** — et
c'est délibéré, alors que E4 n'est pas rendu et que ça ne coûterait rien. Les corriger
dans E4 seulement reviendrait à appliquer **deux standards selon qu'un HD existe ou non**,
ce qui est pire qu'un standard discutable appliqué partout. Ils attendent le jugement de
Frédéric sur un cas à 3,2 mots/s (E2 `08-rediger`, 10 mots en 3,09 s).

## 14.10 ⛔⛔ L'INSTRUMENT PASSÉ À SA PROPRE RÈGLE — il ne couvre que la MOITIÉ des écrans

Ma règle dit : *un instrument doit dire combien il a regardé*. Appliquée à
`temps-de-lecture-trigo.py` lui-même, **elle le prend en défaut**. Compte par écran :

| | écrans | écrans avec un bloc mesuré | blocs | écrans MUETS |
|---|---|---|---|---|
| E1 | 15 | **9** | 25 | `04-question`, `04b`, `07-question`, `07b`, `10-finale`, `11-abonne` |
| E2 | 15 | 11 | 39 | `04-question`, `07-question`, `10-finale`, `11-abonne` |
| E3 | 15 | 13 | 42 | `10-finale`, `11-abonne` |
| E4 | 15 | 10 | 42 | `04-question`, `07-question`, `07b`, `10-finale`, `11-abonne` |
| S1 à S4 | 6 | **2** | 3-4 | `00-accroche`, `01-image`, `02-question`, `04-abonne` |

⭐ **La cause est toujours la même** : les écrans muets sont ceux dont le texte est posé
par un **helper de socle** (`page_finale`, `page_abonnement`, les cartes de question,
`fin_short`), et l'outil ne lit que ce qu'écrit l'ÉPISODE. C'est le bug du « 0 bloc »
du § 14.3, une couche plus bas — corrigé pour `para()` et `commentaire()`, pas pour les
autres helpers.
⚠️ **Et `10-finale` n'est mesuré sur AUCUN des huit** : c'est pourtant l'écran le plus
chargé en texte de toute la série, cinq lignes de récapitulatif.

### ✅ Le sondage qui dit si ça cachait quelque chose

Mesuré à la main sur les quatre `10-finale` (les 5 lignes paraissent en ~2,35 s : titre
0,6 s + cinq `FadeIn` de 0,35) :

| | mots | écran | temps de lecture | débit |
|---|---|---|---|---|
| E1 | 50 | 30,60 s | 28,25 s | **1,77** |
| E2 | 49 | 29,73 s | 27,38 s | **1,79** |
| E3 | 58 | 30,74 s | 28,39 s | **2,04** |
| E4 | 52 | 35,13 s | 32,78 s | **1,59** |

⭐ Tous dans la bande des blocs dont on sait qu'ils se lisent (1,11 à 2,40). **L'angle
mort n'a rien caché là où il comptait le plus** — et ça, c'est une mesure, pas une
espérance.
⛔ **Mais les 7 alertes de l'outil portent donc sur la moitié des écrans seulement**, et
son « ✅ » sur un épisode veut dire « ✅ sur les écrans que je sais lire ». ⏳ **Travail
restant** : étendre la collecte aux helpers de socle (`page_finale`, cartes de question,
`fin_short`), puis refaire passer les 8 épisodes. Pas urgent — le sondage ci-dessus est
rassurant — mais à faire avant de se fier à un zéro de cet outil.

## 14.11 ✅ L'INSTRUMENT ÉTENDU — 84 écrans sur 84

`temps-de-lecture-trigo.py` couvre désormais **tous** les écrans. Les quatre causes de
l'angle mort du § 14.10 étaient différentes, et c'est pour ça qu'aucune correction
partielle ne suffisait :

| | pourquoi l'écran échappait | le traitement |
|---|---|---|
| les shorts | ils ouvrent par `self.ouvrir(voix)`, pas `self.dire(voix)` | `ouvrir` reconnu comme ouvreur |
| `10-finale`, `11-abonne`, `04-abonne` | helpers de socle qui ouvrent leur écran eux-mêmes | ouverture synthétisée ; le texte fixe de l'abonnement est lu dans le socle |
| les cartes de question | leur texte vit dans une **constante de module** (`Q04`, `Q07`) | les constantes sont résolues et rattachées à leur écran |
| les titres | `entete(...)`, `titre_ecran(...)` | toute chaîne passée à un `self.…()` compte, sauf liste noire |

**Avant : 80 blocs sur ~42 écrans. Après : 215 blocs sur 84/84 écrans.**

### ⛔⛔ Et l'extension a d'abord TRIPLÉ les mots — 22 faux positifs

Premier jet : `self.pile([self.t("a"), self.t("b")])` est visité **deux fois** par le
parcours de l'arbre — une fois comme `pile`, une fois par chaque `t`. Chaque chaîne était
comptée à chaque passage. Mesure : le bloc « deux choses à ne pas oublier » sortait à
**42 mots au lieu de 14**, et l'outil annonçait **22 blocs fautifs** au lieu de 6.
⭐ Corrigé : on ne descend pas dans un appel imbriqué, il sera visité pour lui-même.
⚠️ **La leçon est symétrique de celle du § 14.3** : après avoir trop peu regardé,
l'instrument a trop compté. Dans les deux cas, c'est le **compte affiché** qui l'a dit —
« 0 bloc » d'un côté, « 42 mots » pour un bloc de 14 de l'autre.

### ✅ L'étalon, et il tient

Les quatre `10-finale`, jamais mesurés avant : **1,63 · 1,65 · 1,89 · 1,48 mots/s**,
contre 1,77 · 1,79 · 2,04 · 1,59 mesurés à la main au § 14.10. Même bande, même ordre.
⚠️ **L'écart est explicable et il va dans le bon sens** : l'outil compte depuis
l'ouverture de l'écran, alors que les cinq lignes paraissent progressivement (~2,35 s).
Il est donc légèrement **plus généreux** que la réalité sur les blocs progressifs — un
biais à connaître, qui ne crée pas de fausse alerte mais peut en masquer une juste.
Et `--etalonner` crie toujours sur le défaut réel (5,38) et se tait sur sa correction.

### ⚠️ UNE FAMILLE DE FAUX POSITIFS, NOMMÉE ET NON TRAITÉE — ✅ TRAITÉE DEPUIS (§ 15.3)

E3 `05-appliquer` sort à **7,18 mots/s** pour 17 « mots » — mais ce sont les CASES d'un
tableau de signes : « + », « 0 », « 1 », « 2π », « 5π/4 », « −√2 ». ⛔ Ce n'est pas un
bloc de texte à lire, c'est une **figure** dont on lit une case à la fois. Le compteur de
mots ne sait pas distinguer une phrase d'une légende de tableau.
⏳ Non traité : il faudrait que l'outil sache qu'un `tableau_signes(...)` n'est pas du
texte. ⛔ **À connaître avant de croire une alerte** : vérifier que le bloc cité est bien
une phrase. Les six alertes actuelles se répartissent en **5 vraies phrases** (zone grise
3,12 à 3,48, décision au § 13.4) et **1 tableau** (E3 `05-appliquer`).

---

# 15. LA RELÈVE DU 29/11 (fin de journée) — l'état REMESURÉ, et le faux positif refermé

Cette session a repris la série à la place de celle qui approchait son seuil. ⭐ **Rien
ici n'est recopié du § 13.4 : tout a été remesuré.** C'est la règle — un chiffre non
mesuré est un souvenir, même quand il vient d'une note qu'on a écrite soi-même.

## 15.1 ✅ LES HUIT HD, REMESURÉS UN PAR UN

`ffprobe` sur les huit fichiers, puis les 40 contrôles (`controler-hd-sinus-cosinus.py`
sur les 8 clés) :

| | durée | résolution | audio | écart au `-ql` | taille |
|---|---|---|---|---|---|
| E1 `trigo_equation_cos` | 412,93 s | 1920×1080 | aac 48 kHz st. | 0,27 s | 23,8 Mo |
| E2 `trigo_inequation_cos` | 390,95 s | 1920×1080 | aac 48 kHz st. | 0,29 s | 24,3 Mo |
| E3 `trigo_etude_fonction` | 435,23 s | 1920×1080 | aac 48 kHz st. | 0,44 s | 26,3 Mo |
| E4 `trigo_primitives` | 412,05 s | 1920×1080 | aac 48 kHz st. | 0,32 s | 23,9 Mo |
| S1 `…-equation-cos-short` | 81,91 s | **1080×1920** | aac 48 kHz st. | 0,12 s | 5,5 Mo |
| S2 `…-inequation-cos-short` | 88,20 s | **1080×1920** | aac 48 kHz st. | 0,20 s | 5,8 Mo |
| S3 `…-etude-fonction-short` | 77,13 s | **1080×1920** | aac 48 kHz st. | 0,20 s | 5,2 Mo |
| S4 `…-primitives-short` | 84,85 s | **1080×1920** | aac 48 kHz st. | 0,12 s | 5,5 Mo |

**40 contrôles sur 40 au vert.** Les huit HD sont postérieurs à leur script, au socle, à
leurs WAV et à leurs marques — fraîcheur vérifiée par le contrôle 4 et recoupée à la
main sur les `mtime` (le plus ancien HD est à 13:22:38, la plus récente source à 14:11:13
pour E4, rendu à 14:50:54).
⭐ **Total de la série : 120,3 Mo** — le chiffre à comparer à ce que l'envoi R2 poussera.
⛔ **Les deux titres étaient déjà tranchés** (§ 13.4) : E4 et S3 ont été rendus avec eux.
Il n'y avait donc rien à attendre, et la consigne « ne rends pas E4 avant le titre » était
déjà satisfaite quand la relève a commencé.

## 15.2 ✅ L'IMAGE — ce dont les 40 contrôles ne disent rien

| | ce qui a été regardé | verdict |
|---|---|---|
| les 8 écrans finaux | extraits à 1,2 s de la fin | ⭐ les quatre paysages sont **octet pour octet identiques** entre eux, et les quatre shorts aussi (md5 `fd9721c6…` et `cc1d355a…`) : deux images couvrent les huit. « Entraîne-toi sur / eleveai.fr / Abonne-toi ! / @eleveai974 », Ti Margo entier, rien hors cadre, dans les deux orientations |
| E4 `03-theoreme` | le titre arbitré **et** la marge corrigée du § 14.9 | le titre « Le 1/a, et d'où il sort » est en place ; le bloc « deux choses à ne pas oublier… » est **encore entier à 1,2 s de la fin de l'écran** — la marge 0,5 → 3,0 a bien été rendue |
| E4 `05-appliquer` | l'autre marge corrigée (0,5 → 2,0) | « = sin(3x + π/4) / c'est bien f ✓ » présent ; la **roue** est juste : `cos` en haut, `sin` à droite, `−sin` à gauche, `−cos` en bas, et la flèche ambre **recule** de `sin` vers `−cos` |
| S3 `01-image` | le 9:16 et la convention de couleurs | l'ombre horizontale bleue recule, l'arc est ambre, Ti Margo n'est pas coupé en bas |

⭐ **Et les maths de E4 relues à part, pas sur la foi de la voix** : F(x) = −(1/3) cos(3x + π/4)
donne F′(x) = −(1/3) × (−3 sin(3x + π/4)) = sin(3x + π/4) ✓. La roue est cohérente dans
les deux sens : dériver = +π/2 (sin→cos→−sin→−cos→sin), primitiver = −π/2.

## 15.3 ✅ LE FAUX POSITIF « TABLEAU DE SIGNES » EST REFERMÉ — et c'était une FAMILLE

Le § 14.11 le laissait ouvert en le nommant sur un cas : E3 `05-appliquer`, 7,18 mots/s
pour « 17 mots » qui sont les cases d'un tableau de variations. ⭐ **Mesuré avant de
corriger, ce n'était pas un cas mais une famille de trois helpers** :

| helper | chaînes | le plus de « mots » | exemple |
|---|---|---|---|
| `tab_variations` | 35 | 1 | `+` · `0` · `5π/4` · `−√2` |
| `c_valeurs` | 40 | 1 | `1/2` · `√2/2` · `−√3/2` |
| `c_angles` | 34 | **3** | `π = −π` |

⭐⭐ **109 chaînes, et AUCUNE n'est une phrase** — le maximum est de trois « mots », et
c'est `π = −π`, une étiquette d'angle. Les écarter ne peut donc **cacher aucune phrase**,
et ça se démontre au lieu de se plaider. C'est la différence entre écarter une famille et
faire taire une alerte gênante.

⚠️ **Pourquoi le plancher de 3 mots ne suffisait pas** : il protège une étiquette **seule**.
Il ne voit rien quand dix étiquettes posées entre deux repères **s'additionnent** en un
bloc — et c'est exactement ce qui faisait les 17 « mots » de E3.

### Ce que la correction change, mesuré des deux côtés

| | avant | après |
|---|---|---|
| blocs mesurés | 215 | **207** |
| alertes | 6 | **5** |
| pire débit de la série | 7,18 (un tableau) | **3,48** (une phrase) |
| couverture | 84/84 écrans | **84/84** — 82 à texte + 2 de **figure seule** |

⭐ **La couverture ne baisse pas, parce que l'outil distingue désormais trois états** et
ne les confond pas : *écran à texte mesuré*, *écran de figure seule* (connu, légitime),
*écran muet* (angle mort). Confondre les deux derniers aurait rendu l'avertissement
permanent — et un avertissement permanent ne se lit plus.
⭐ Les deux écrans de figure seule sont E1 `04b-reponse` et `07b-reponse`, **vérifiés à la
source** : ils ne posent que des étiquettes `c_angles` sur le cercle (`π/4`, `3π/4`, `π`,
`π = −π`). Aucune phrase n'y est perdue.
⭐ Le compte des étiquettes écartées est **affiché** à côté du verdict, avec le nom des
trois helpers. ⛔ Un écart muet serait exactement l'angle mort du § 14.3, déplacé d'un
cran. Et la liste ne se grossit qu'après avoir relu les chaînes du helper ajouté.
✅ `--etalonner` crie toujours sur le défaut réel (5,38) et se tait sur sa correction.

## 15.4 ⛔⛔ LA ZONE GRISE COMPTE **CINQ** CAS, PAS QUATRE — le § 13.4 en oubliait un

Le § 13.4 titre « LES QUATRE CAS GRIS » et en liste quatre. L'instrument en sort **cinq**,
et le § 14.11 l'écrivait déjà sans le rapprocher du tableau (« 5 vraies phrases »).
Le manquant : **S4 `01-image`, 7 mots en 2,22 s = 3,15 mots/s**.

| | débit | HD rendu ? |
|---|---|---|
| E4 `08-rediger` | 3,48 | ✅ |
| E3 `02-idee` | 3,35 | ✅ |
| E2 `08-rediger` | 3,23 | ✅ |
| **S4 `01-image`** | **3,15** | ✅ |
| E4 `04b-reponse` | 3,12 | ✅ |

⭐ **La décision du § 13.4 ne change pas, et elle couvre le cinquième sans rien rouvrir** :
les cinq sont dans des HD déjà rendus, donc l'argument « un seul standard » s'applique à
l'identique — il n'y a même plus de cas gratuit pour tenter l'asymétrie. Ils restent
signalés, documentés, non corrigés, en attendant le jugement de Frédéric sur un cas à
3,2 mots/s.
⚠️ **Ce qui est à corriger, c'est le COMPTE dans la note**, pas les épisodes. Un tableau
qui dit « quatre » quand l'instrument dit « cinq » fait douter de l'instrument.

## 15.5 ⛔ LE POINT DE BLOCAGE DE LA CHAÎNE DE FIN — le déploiement

L'ordre imposé est : vignettes → R2 → les 8 clés au registre → **déploiement** → les 8 URL
en 200 → `notion_ressources` en tout dernier.

⛔⛔ **L'étape « déploiement » ne m'appartient pas.** Le site se déploie sur `push`, et la
consigne permanente est : *jamais de push sur `main`, et sur `poste2` que sur la parole de
Frédéric*. Les étapes (d) et (e) sont donc **suspendues à sa parole**, pas à un travail
technique restant.
⭐ **Conséquence pratique, et c'est un ordre sûr** : tout ce qui précède le déploiement se
fait sans rien exposer à un élève. Une clé au registre sans déploiement ne donne aucun
bouton ; une ligne de `notion_ressources` écrite trop tôt en donnerait un **mort** — d'où
sa place en dernier, après les 200.

---

# 16. LA CHAÎNE DE FIN — faite jusqu'au déploiement, qui n'est pas à moi (29/11, soir)

L'ordre imposé était : vignettes → R2 → registre → **déploiement** → les 8 URL en 200 →
`notion_ressources`. Les trois premières sont faites et mesurées ; les trois dernières
attendent un `push`, qui ne m'appartient pas (§ 15.5).

## 16.1 ✅ LES 8 VIGNETTES — deux scripts neufs, et trois défauts vus à l'œil

| | fichier | ceinture |
|---|---|---|
| les 4 paysages | `manim/miniature_trigo_terminale.py` | **verte** |
| les 4 shorts | `manim/miniature_trigo_terminale_short.py` | **blanche**, 9:16 |

⭐⭐ **Les quatre shorts MONTRENT le cercle.** C'est l'exigence de Frédéric pour toute la
série, et une couverture de texte seul ne la tient pas. Chacun dessine son geste : la
droite et ses deux points (S1), la frontière et l'arc épaissi (S2), l'ombre qui recule
(S3), la roue des quatre (S4). La convention de couleurs des huit épisodes tient dans
les vignettes : **bleu = cosinus = horizontal, vert = sinus = vertical, ambre = l'angle**.

### ⛔⛔ Les huit relues contre les DOUZE bonnes réponses — et deux ont dû changer

Une vignette se lit **avant** la vidéo : y mettre une réponse est pire qu'un rappel mal
placé dans la colonne. ⭐ Le critère n'est pas « aucun mot commun » mais **« aucune carte
n'est réfutable depuis la couverture »**. Trois des huit poussent délibérément vers un
**leurre**, ce qui est le bon sens de l'erreur : la couverture installe le réflexe que
l'épisode va casser.

| | ce qui a été décidé |
|---|---|
| **E3** | ⛔ la couverture n'écrit **pas** « f '(x) = cos x − sin x ». La réponse de son `04` est « en π/4 », et depuis cette dérivée elle est à **une ligne de calcul**. On nomme le GESTE — s'annuler ET changer de signe — qui est le vrai contenu de `06-piege` et de `08-rediger`, et qui ne nomme aucune abscisse. La ligne du bas (les bornes) pousse vers le leurre C, « en 0 » |
| **S2** | ⛔⛔ sa vignette ne dessine **pas** l'arc de sa question. `01-image` montre `cos x ≥ 0` et donc **sa réponse** — le manifeste l'assume DANS la vidéo, et il a raison : l'image enseigne en dix secondes, la question vérifie qu'on a regardé. Sur une COUVERTURE ce n'est plus la même chose : ce serait la réponse donnée avant que rien ne soit enseigné. La vignette dessine `cos x ≥ 1/2` — même geste, arc plus court, aucune carte réfutée |
| E1 · E2 · E4 · S1 · S3 · S4 | rien à corriger. E1 et E2 reprennent le cas 1 de leur `02-idee`, qui est **exactement le leurre** de leur question (`07` pour E1, `04` pour E2). E4 n'écrit ni « 1/a », ni aucun nombre |

⭐ **C'est la faute de E3 de la série continuité, évitée en la voyant venir** : là-bas la
couverture disait « STRICTEMENT » et la réponse était « strictement monotone ». 25 % par
les mots, donc sous le seuil de l'instrument — et pourtant à corriger. Un instrument qui
compare des mots ne voit pas qu'une couverture **installe** une réponse.

### ⚠️ Trois titres MESURÉS, et un texte illisible que seul l'œil a vu

- **Trois titres auraient été rétrécis en silence** : « ÉTUDIER UNE FONCTION » sortait à
  **1000 px** pour un cadre de 880, « PRIMITIVER sin ET cos » à 908, « SANS APPRENDRE LE
  MOINS » à **1152**. Mesurés avant, remplacés par des candidats mesurés (788 · 708 ·
  804 · 812 px). ⭐ Le garde existait déjà dans le script modèle : il a servi.
- ⛔⛔ **Et un défaut qu'aucun garde ne pouvait dire** : le « 1/2 » de S2, posé sous le
  cercle, tombait **derrière Ti-Margo**, qui occupe tout le coin bas-droit. Le texte
  était écrit, présent dans le PNG, et **illisible**. C'est la famille du « un SVG coupe
  ce qui dépasse » : rien ne le signale, ni le script, ni une mesure de largeur. Vu en
  **regardant les huit images**, et corrigé en remontant l'étiquette en haut de la
  frontière.

### ⚠️ Un effet de bord à signaler : 12 vignettes de la série ESPACE

`scripts/vignettes-videos.py` n'a **pas de filtre** : il parcourt tout `manim/sorties`.
Mesuré avant/après — **205 vignettes avant, 225 après, 20 créées** : nos 8, et **12 de
`terminale/maths/geometrie/` (la série espace)**, qui avaient leur PNG et pas leur
`.vignette.webp`.
⭐ Ce sont des **créations**, pas des écrasements : rien d'existant n'a bougé. ⛔ Elles
n'ont PAS été envoyées sur R2 — ce n'est pas notre territoire, et notre commande d'envoi
vise `analyse/`, pas `geometrie/`. ⚠️ À dire au chantier espace : ses 12 vignettes
manquaient, elles sont maintenant sur le disque, et c'est **à lui** de décider de les
envoyer.

## 16.2 ✅ R2 — 24 objets, vérifiés par somme de contrôle

⭐ **L'essai à blanc d'abord, et il a tenu sa promesse** :

```
.\scripts\r2-videos.ps1 -Rclone "copy manim\sorties\terminale\maths\analyse
    R2:terminale/maths/analyse --dry-run --transfers 8 --s3-chunk-size 16M"
```

| | |
|---|---|
| ce qui partirait | **24 fichiers, 121,813 Mio** — exactement la série |
| `Checks` | **15 / 15** : les 15 fichiers de la série TVI, déjà sur le bucket, sont reconnus et **sautés** |
| ce qui NE part pas | aucun `_muet.mp4`, aucun brouillon `-ql`, rien de la série espace |

⭐ **Le dossier partagé n'est donc pas un piège ici** : TVI et trigo cohabitent dans
`analyse/`, et `copy` ne retouche pas ce qui est identique. ⚠️ Le désastre de TVI
(375 Mo au lieu de 121) venait de `-Envoyer`, qui copie **tout `manim/sorties`** : la
commande ciblée l'évite par construction.

**L'envoi, puis le contrôle qui compte** — ⛔ pas le code de sortie, qui n'a rien
affiché du tout :

```
.\scripts\r2-videos.ps1 -Rclone "check manim\sorties\terminale\maths\analyse
    R2:terminale/maths/analyse --one-way"
→ 0 differences found · 39 matching files
```

39 = nos 24 + les 15 de TVI, intactes. ⭐ Et les objets ont été **appelés**, pas
seulement listés : les 8 MP4 rendent **206 `video/mp4`** sur
`pub-a5bab809c9be4ab6a33fe47c1aa68b5b.r2.dev`, les 8 posters et 8 vignettes **200**.

## 16.3 ✅ LES 8 CLÉS AU REGISTRE — par union, 72 insertions, 0 suppression

⛔ `node scripts/generer-videos-r2.mjs` n'a **pas** été lancé.

⭐⭐ **L'aller-retour JSON a été vérifié OCTET POUR OCTET avant d'écrire quoi que ce
soit** : `json.dumps(d, ensure_ascii=False, indent=2) + "\n"` redonne le fichier
d'origine à l'octet près. Sans cette mesure, une réécriture aurait pu reformater 2 158
entrées en silence, et le diff aurait été illisible.

| | |
|---|---|
| clés | 2 158 → **2 166** |
| diff | **72 insertions, 0 suppression** (8 × 9 lignes) |
| les 2 158 anciennes valeurs | relues une par une : **intactes** |
| `short` | **true** pour les 4 shorts, **false** pour les 4 paysages |
| `youtube` | `null` sur les huit |

⚠️ **Deux vérifications qui ont évité une invention** :
- le champ **`renvoie_vers` du § 7.2 n'existe pas** dans le registre. Les 2 158 entrées
  utilisent exactement `fichier`, `poster`, `vignette`, `titre`, `short`, `youtube`, et
  `coach` (1 862 d'entre elles). `renvoie_vers` est une notion éditoriale du manifeste,
  pas un champ ;
- le **séparateur du titre**. Le manifeste écrit « — », le registre écrit « · » : vérifié
  sur TVI, dont la note écrit « Le compteur saute, la cabine non — Reconnaître… » quand
  le registre porte « · ». Les 8 titres suivent la convention du registre.

⭐ Les shorts vont dans le **même dossier que leur paysage**, suffixés `-short` — vérifié
sur la série **convexité**, l'analogue exact (terminale, analyse, un paysage et un short
par micro). ⚠️ La série TVI, elle, range ses shorts dans `shorts/fr/` : c'est l'exception,
pas la règle, et le § 7.2 avait choisi la bonne.

## 16.4 ⏳ `notion_ressources` : l'instrument est écrit, et son garde REFUSE

`manim/poste2/brancher-coach-trigo.mjs`, copie de `brancher-coach-tvi.mjs`.

⚠️ **La différence avec son modèle, et elle compte** : pour TVI les 5 shorts étaient déjà
dans la table, et le script n'écrivait que les 5 paysages. Ici **aucune des 8 n'y est** :
il écrit les deux moitiés, et sa garde de format vérifie les **deux sens** (`short:
false` pour un cours, `short: true` pour une accroche) au lieu d'un seul.

⭐⭐ **Il a été lancé à blanc, et il a refusé — c'est la preuve qu'il marche** :

```
— Garde 1 : les huit URL de production —
  ⛔ 404  https://www.eleveai.fr/video/terminale-trigo-equation-cos
  … les huit en 404 …
⛔ ARRÊT : une condition n'est pas remplie. Rien n'est écrit.     (code 1)
```

⭐ **Et les trois autres gardes sont passées en silence sur les huit** : les 8 clés sont
au registre, leur champ `short` est celui attendu, et les 4 micros sont connus du coach.
**Il ne manque que le 200**, c'est-à-dire le déploiement. Un garde qui ne se déclenche
jamais n'est pas un garde testé ; celui-ci l'est.

## 16.5 ⛔ CE QUI RESTE, ET CE QUI LE BLOQUE

| | état |
|---|---|
| les 8 HD, 40 contrôles, l'image | ✅ § 15.1 et 15.2 |
| les 8 vignettes, regardées | ✅ § 16.1 |
| R2 : 24 objets, somme de contrôle, URL appelées | ✅ § 16.2 |
| les 8 clés au registre | ✅ § 16.3, **commitées, non poussées** |
| **le déploiement** | ⏳ **suspendu à la parole de Frédéric** — le site se déploie sur `push` |
| les 8 URL `eleveai.fr/video/<id>` en 200 | ⏳ après le déploiement |
| `notion_ressources` (8 lignes) | ⏳ **en tout dernier** — l'instrument est prêt et refuse tant que les 200 n'y sont pas |

⛔ Aucune publication YouTube. ⛔ Rien poussé. ⭐ **Et l'ordre est sûr** : une clé au
registre non déployée ne donne aucun bouton, alors qu'une ligne de `notion_ressources`
écrite trop tôt en donnerait un **mort**. C'est pour ça qu'elle est en dernier.

## 16.6 ⛔⛔ JE ME SUIS TROMPÉ SUR LE RETARD DU REGISTRE — et la faute est dans la RÉFÉRENCE

J'avais contredit le chef d'orchestre : il annonçait **175 clés de retard sur `main`**,
j'avais mesuré « zéro retard, et 150 clés d'avance ». ⭐⭐ **C'est lui qui avait raison,
et ma mesure était fausse pour une raison qui vaut d'être retenue.**

| ce que j'ai comparé | clés | retard de `poste2` |
|---|---|---|
| `main` — la branche **locale** | 2 008 | **0** ← ma mesure, fausse |
| `origin/main` — la **vraie** branche distante | **2 333** | **175** ← le chiffre du chef, juste |

⛔ **La branche `main` locale datait du 21/11 ; `origin/main` du 29/11 à 08:24.** Huit
jours et 325 clés d'écart. `git show main:lib/videos/videos-r2.json` lit donc un
**souvenir du dépôt**, pas son état — et il le fait sans le moindre avertissement.

⭐ **La leçon n'est pas « j'ai mal compté », c'est « j'ai bien compté la mauvaise
chose ».** Une mesure a deux parties : l'opération et la **référence**. J'ai vérifié
l'opération trois fois (ensembles, cardinaux, exemples) et jamais la référence. Un `git
fetch` d'une seconde aurait tout changé. ⛔ **Dans ce dépôt, `main` tout court n'est pas
`main` : on compare toujours à `origin/main`, après un `git fetch`.**

⚠️ Et la conséquence pratique est sérieuse : **les 175 clés sont réellement en danger**
pour tout script qui réécrit le fichier entier. L'interdit sur
`node scripts/generer-videos-r2.mjs` est donc justifié par un chiffre réel, pas par une
prudence de principe. ⭐ **L'écriture par union les protège par construction** : nos 8
clés sont les **seules** que `poste2` ajoute, vérifié contre `origin/main`.

✅ **Et ce qu'il annonçait par ailleurs est confirmé** : les 8 clés sont **libres** dans
`origin/main` comme en local — vérifié une par une après le `fetch`.

## 16.7 ⚠️ LE POIDS DES HD : 120,27 Mio, et non 116

Mesuré octet par octet sur les huit fichiers :

| | octets | Mio | Mo |
|---|---|---|---|
| les 4 paysages | 103 037 544 | 98,26 | 103,04 |
| les 4 shorts | 23 070 214 | 22,00 | 23,07 |
| **les 8 HD** | **126 107 758** | **120,27** | **126,11** |
| + les 8 PNG et 8 `.webp` | 1 622 304 | 1,55 | 1,62 |
| **les 24 fichiers envoyés** | **127 730 062** | **121,81** | **127,73** |

⭐ **Le garde demandé est donc satisfait** : l'essai à blanc annonçait **121,813 Mio**,
soit exactement les 8 HD **plus** les 16 images, à 0,00 Mio près. L'écart entre le total
envoyé et les HD seuls est de **1,55 Mio** — il est entièrement expliqué, et il ne
cache aucun `_muet.mp4` ni aucun brouillon `-ql`.
⚠️ Le chiffre de 116 Mo annoncé dans la consigne ne correspond ni aux Mio (120,27) ni
aux Mo (126,11). ⛔ Il ne change aucune décision — le garde était « beaucoup plus que
prévu = il ramasse autre chose », et 121,81 Mio n'est pas « beaucoup plus » que 120,27 —
mais il ne faut pas le recopier.

---

# 17. ✅ LA SÉRIE EST BRANCHÉE AU COACH — elle atteint un élève (29/11, soir)

Dernier geste de la chaîne. ⭐ Tout ce qui suit est **remesuré ici**, pas repris du
message qui a donné le feu vert : un chiffre transmis est un souvenir.

## 17.1 Les quatre vérifications d'avant l'écriture

| | mesuré |
|---|---|
| le registre fusionné | `origin/main` après `fetch` : **2 411 clés**. ⚠️ Ce n'est pas 2 166 + 2 333 (ce serait compter deux fois) : c'est une **union** — les 2 333 de `main`, **+ nos 8 clés trigo**, + 70 ajoutées ailleurs = 2 411, et le compte tombe juste. ⭐ **Aucune perte : le générateur n'a pas été lancé** — c'était le vrai risque, puisqu'il reconstruit le fichier depuis les MP4 présents sur le disque de celui qui l'exécute |
| nos 8 clés dans `origin/main` | présentes et **identiques champ par champ** ; `short` = false sur les 4 paysages, true sur les 4 shorts |
| les 12 vignettes de l'espace | survécu à la fusion : **0 clé sans vignette** sur les 2 411 |
| les 8 URL du site | **200**, appelées **une par une** |

⭐ **Et un contrôle que personne n'avait demandé, parce que c'est le défaut le plus cher
de la maison** : chaque page sert-elle **son** MP4 ? Les 8 HTML lus, l'URL R2 extraite et
comparée au nom attendu : **8 sur 8 justes**. Un 200 dit qu'une page existe, pas qu'elle
sert le bon fichier — et 42 micros ont déjà servi un short à la place du cours.

## 17.2 ✅ L'écriture, et le compte RECOMPTÉ

`node manim/poste2/brancher-coach-trigo.mjs --ecrire` — les quatre gardes passées, les
huit URL appelées **dans le même processus que l'écriture**.

| | |
|---|---|
| lignes sur `fonctions_sinus_cosinus` avant | **0** |
| table avant | **2 312** |
| écrites | **8** |
| table après, **recomptée sur la table** | **2 320** (attendu 2 320) |
| par micro | `trigo_equation_cos` 2 · `trigo_inequation_cos` 2 · `trigo_etude_fonction` 2 · `trigo_primitives` 2 |

✅ Chaque micro a exactement deux lignes : son cours et son accroche.

## 17.3 ⭐⭐ VU À L'ÉCRAN — et la page n'était pas celle qu'on croyait

⛔ **Le bouton rouge « ▶ Vidéo » et la case verticale du short ne sont PAS sur
`/coach/serie`.** Ils sont sur **`/coach-ia/<matiere>`** (le parcours). Mesuré dans le
code, pas supposé :

- `app/coach/serie/BoutonVideoCompetence.tsx` rend **UN SEUL** bouton, rond et **bleu**
  (`bg-sky-600`), et il choisit `deLaMicro.find(v => !estShort(v)) ?? deLaMicro[0]` —
  donc **le paysage, jamais les deux**. Vérifié en ligne : le lien pointe bien sur
  `/video/terminale-trigo-equation-cos`. ⚠️ **Le short n'est donc pas atteignable depuis
  la page de série** : c'est une propriété du composant, pas un défaut de notre série ;
- `app/coach-ia/[matiere]/page.tsx` rend **les deux** : le bouton rouge
  (`border-rose-200 bg-rose-50 text-rose-700`) pour le paysage, et la petite case
  verticale `h-7 w-[18px]` — « le format d'un téléphone » — pour le short.

✅ **Sur `/coach-ia/maths?classe=terminale-spe`, les quatre micro-compétences de
`Fonctions sinus et cosinus` portent le bouton rouge ET la case verticale.** Vu à
l'image, et les 8 liens relus un par un :

| micro | bouton rouge → | case verticale → |
|---|---|---|
| `trigo_equation_cos` | `/video/terminale-trigo-equation-cos` | `…-equation-cos-short` |
| `trigo_inequation_cos` | `/video/terminale-trigo-inequation-cos` | `…-inequation-cos-short` |
| `trigo_etude_fonction` | `/video/terminale-trigo-etude-fonction` | `…-etude-fonction-short` |
| `trigo_primitives` | `/video/terminale-trigo-primitives` | `…-primitives-short` |

⛔ **Aucun croisement** : pas un seul short derrière un bouton de cours. Et l'API
`/api/notion-videos` sert bien `short: false` / `short: true` — c'est **ce champ**, lu au
registre, qui décide, et le code le dit explicitement depuis le 27/11.
⭐ Le `≥` du libellé du micro 2 se rend correctement à l'écran (« Résoudre cos x ≥ a ou
sin x ≥ a sur [−π ; π] ») : le piège du § 7.3 est refermé jusque dans l'interface.

⚠️ **Et c'est bien `curl` qui ne suffisait pas** : la page du coach est rendue côté
client, une requête en ligne de commande n'y lit que l'écran de chargement. La preuve
est une capture, pas un code HTTP.

## 17.4 ⏳ LA SEULE QUESTION QUI RESTE OUVERTE

Le short est déclaré, servi par l'API, visible sur `/coach-ia` — **et invisible sur
`/coach/serie`**, où l'élève passe le plus clair de son temps. Ce n'est ni un défaut de
cette série ni une régression : `BoutonVideoCompetence` a toujours choisi une seule
vidéo. ⏳ **À poser à Frédéric** : veut-il la case verticale du short sur la page de
série aussi ? C'est quatre lignes dans un composant partagé par **toutes** les séries du
coach, donc ça ne se décide pas depuis cette série.

**L'ampleur, mesurée sur `origin/main`** : 826 micros servis par une vidéo, dont **765
ont un paysage ET un short** — soit **947 shorts déclarés, servis par l'API, jamais
montrés sur `/coach/serie`**. (43 micros n'ont qu'un short : celui-là s'affiche, par le
repli `deLaMicro[0]`.)

⛔⛔ **ET CE QUI PRÉCÈDE SE LIT DE TRAVERS SI ON S'ARRÊTE LÀ — préférer le paysage n'est
pas un oubli, c'est le CORRECTIF d'un bug pire.** En novembre, **42 micros servaient un
short à la place du cours** : le format n'étant pas dans l'URL, le composant prenait la
première vidéo venue. Le `find(v => !estShort(v))` est exactement ce qui a réparé ça.
⭐ **La question n'est donc pas « pourquoi le short est-il caché » mais « faut-il un
SECOND bouton »**, et le choix actuel protège contre le pire des deux maux : mieux vaut
un short invisible qu'un short servi à la place du cours.
⛔ **Quiconque écrirait les « quatre lignes » sans garder le `find(v => !estShort(v))`
pour le bouton principal rouvrirait le défaut des 42 micros.** C'est pour ça que cette
ligne est écrite ici : une note qui nomme un manque sans nommer la raison du manque est
une invitation à la régression.

⛔ Aucune publication YouTube. Le coach sert par `eleveai.fr/video/<id>`.

---

# 18. LE SECOND BOUTON DU SHORT — et la base périmée qui a failli effacer un mot (30/11)

Frédéric a tranché : la case verticale du short arrive sur `/coach/serie`. Le code est
écrit et vu à l'écran, **non poussé**.

## 18.1 ⛔⛔ LA BASE ÉTAIT PÉRIMÉE, ET LE DIFF AURAIT SUPPRIMÉ LE MOT « Vidéo »

Première version écrite sur le fichier tel qu'il est **sur `poste2`**. Erreur : notre
branche n'a jamais rapatrié `main`.

| | le bouton principal |
|---|---|
| notre `poste2` | `inline-flex h-10 **w-10** … rounded-full` + l'icône **seule** |
| `origin/main` | `inline-flex h-10 … gap-1.5 rounded-full **px-4** text-sm font-black` + l'icône **et le mot « Vidéo »** |

Le commit qui a ajouté le mot, **`356bbe305` du 24/11**, n'est pas un ancêtre de notre
HEAD — `git merge-base --is-ancestor` le dit non. ⛔ Pousser le premier diff tel quel
aurait donc ramené l'icône seule et **effacé le mot**.
⭐ Refait proprement : `git checkout origin/main -- <fichier>`, blob `c38bc49cc` vérifié,
puis la greffe par-dessus. Diff contre `origin/main` : **51 insertions / 3 suppressions**,
et les trois sont l'import et le `return (` devenu `const principal = (`.

## 18.2 ⛔⛔ « Vidé » : UN BUG DE PRODUCTION, MESURÉ, ET QU'ON NE CORRIGE PAS

En **mode complet**, le bouton affiche « **Vidé** ». Mesuré sur le site en ligne :

| | |
|---|---|
| largeur rendue | **32 px** |
| largeur nécessaire (`scrollWidth`) | **41 px** |
| hauteur | 40 px (`h-8` perd contre `h-10`, écrit en dur) |

**La cause, et elle a une histoire** : `TutorV4Client` passe `className="h-8 w-8"`. Ce
`w-8` date de l'époque où le bouton était un **rond de 40 px**, où `w-10` en dur gagnait
la cascade et le rendait inoffensif. Depuis le 24/11 c'est une **pastille** qui vit de
son `px-4`, et **plus aucune largeur n'est écrite en dur** : `w-8` s'applique enfin, et
coupe le mot. Le mode simple ne passe pas de `className` : sa pastille est correcte.

⛔ **Non corrigé par moi, délibérément** : le réparer changeait ce que Frédéric voit
depuis le 24/11 sur toutes les séries, donc c'était sa décision. ⭐ D'où le choix de
garder `className` **sur le bouton principal** : le comportement restait *exactement*
celui d'alors, 32 px rendus pour 41 nécessaires.

### ✅ CORRIGÉ DEPUIS, par le chef d'orchestre — et l'intégration vérifiée ici

`c0012d85c` (30/11, 12:32) **retire la ligne `className="h-8 w-8"`** de
`TutorV4Client`, une seule ligne. Aucun des deux sites d'appel n'en passe donc plus.

⛔⛔ **CE COMMIT EST SUR `poste2`, ET IL N'EST PAS POUSSÉ.** Vérifié :
`git merge-base --is-ancestor c0012d85c origin/main` répond **non**, et
`git branch --contains` ne donne que `poste2`. ⚠️ Une première version de ce § l'avait
attribué au « poste 1 » : faux, et c'est une **piste morte** — un repreneur serait allé
le chercher dans `main`, où il n'est pas. ⭐ Le correctif du mot coupé et le second
bouton attendent donc **le même push**, côte à côte sur notre branche.

⚠️ **Ce correctif a atterri APRÈS mon commit, et il a rendu mon propre commentaire
faux** : il décrivait un `w-8` actif et un mot coupé, qui n'existent plus. Commentaire
réécrit — ⛔ *une note qui décrit un état disparu envoie le lecteur suivant chercher un
défaut fantôme*, exactement le symétrique du § 17.4.

⭐⭐ **Et personne n'avait vu les deux changements ENSEMBLE** : le chef d'orchestre a mesuré son
retrait sur le composant de `main`, moi ma greffe avec le `w-8` encore là. Mesuré ici,
en mode complet, sur l'état réel qui partira :

| | avant | après les deux |
|---|---|---|
| pastille | 32 px pour 41 nécessaires, « Vidé » | **100 px, `scrollWidth` 100, entière** |
| case du short | — | 18×28, intacte, alignée |

⭐ **La leçon d'intégration** : deux correctifs justes, vérifiés chacun de son côté, ne
sont pas un état vérifié. Celui qui arrive en second mesure la **somme**.

### ⛔⛔ ET SURTOUT : NE REPRENEZ PAS `TutorV4Client.tsx` DEPUIS `main`

Les deux fichiers de ce chantier **ne se traitent pas pareil**, et confondre les deux
casse le build :

| | reprendre depuis `main` ? |
|---|---|
| `BoutonVideoCompetence.tsx` | ✅ **oui, sans risque** — 0 import nouveau entre les deux versions. C'est ce qui a été fait (`git checkout origin/main --`, blob `c38bc49cc`) |
| `TutorV4Client.tsx` | ⛔⛔ **NON** — **16 commits** d'écart, et la version de `main` importe **trois modules qui n'existent pas chez nous** |

Les trois, vérifiés un par un (présents dans l'import de `main`, absents de notre
fichier **et absents du disque**) :

```
./PaveLycee                        → app/coach/serie/PaveLycee.tsx        ABSENT
@/lib/tutor-v4/memoireNiveaux      → lib/tutor-v4/memoireNiveaux.ts       ABSENT
@/lib/tutor-v4/questionsOffertes   → lib/tutor-v4/questionsOffertes.ts    ABSENT
```

⭐ **D'où la règle suivie ici : sur ce fichier, UNE ligne et une seule.** Le correctif
du mot coupé est `c0012d85c` — **0 insertion, 1 suppression**, la ligne
`className="h-8 w-8"`, identique des deux côtés (chez nous l. 2691, dans `main`
l. 3059), donc elle fusionnera proprement. ⛔ Toute autre ligne touchée dans ce fichier
écraserait les **16 commits** qui l'ont fait avancer sur `main`.

⚠️ **Deux commits séparés, et c'est voulu** : le correctif du mot coupé (`c0012d85c`,
dans `TutorV4Client`) répare un défaut que **tous** les élèves voient depuis le 24/11 sur
**toutes** les séries ; le second bouton (`53625d71a`, dans `BoutonVideoCompetence`)
ajoute une fonctionnalité. S'il faut n'en garder qu'un, ils ne doivent pas être collés.

### ✅ Les deux modes, remesurés APRÈS le correctif

| | pastille | `width` = `scrollWidth` ? |
|---|---|---|
| mode complet | 100 px (était 32 pour 41) | ✅ 100 = 100 |
| mode simple | 100 px, inchangé | ✅ 100 = 100 |

⭐ En mode simple, la classe rendue finit par un espace — `${className}` y est **vide**,
comme il l'a toujours été : ce site d'appel n'a jamais passé de réglage, et le correctif
ne pouvait pas l'atteindre. Mesuré quand même plutôt que déduit.
⚠️ La case du short mesure 18 px pour un contenu de 14 : elle est **plus large** que son
contenu, donc rien n'y est coupé (un texte coupé, c'est `scrollWidth` **supérieur** à la
largeur, jamais l'inverse). Et la pastille qui a repris ses 9 px ne l'a pas poussée hors
de la ligne : les deux boutons, l'étoile, les points et « À quoi ça sert ? » tiennent sur
un seul rang.

## 18.3 ⭐⭐ J'AVAIS DIT « PROP MORT » — vrai chez nous, faux en production

Je l'ai affirmé deux fois : le `h-8 w-8` « ne s'applique pas, c'est antérieur à moi, ne
pas y toucher ». ⛔ **Faux**, et c'est le même défaut de référence que `git show main:`
(§ 16.6), déplacé d'un cran.

- La **mesure** était juste : sur notre fichier, `w-10` est en dur et gagne ; mon serveur
  de dev local servait ce fichier-là, donc le rond faisait bien 40 px.
- La **conclusion** parlait d'autre chose : du composant « en général », c'est-à-dire de
  la production, où il n'y a plus de `w-10`.

⭐⭐ **Un rendu LOCAL ne dit rien de la production quand la branche a divergé.** Le hash
du blob prouve que le code testé est le code commité ; il ne prouve pas que c'est le
**bon** code. Les deux questions sont distinctes et il faut les poser toutes les deux.
⚠️ Et le pire était le conseil qui en découlait — « ne pas y toucher, ça changerait une
mise en page que Frédéric voit depuis des semaines ». Ce qu'il voit depuis le 24/11,
c'est un mot coupé.

## 18.4 ✅ LES CINQ CAS, vus à l'écran sur la bonne base

| cas | ce que chaque bouton sert |
|---|---|
| les deux formats · `trigo_equation_cos` | pastille « Vidéo » **entière, 100 px** → le COURS · case 18×28 → le SHORT |
| **short seul** · `entier_nombre_premier` (3e) | **UN** bouton, `/video/bases-nombres-premiers-short`. La garde `v.url !== video.url` tient : pas de doublon sur les 43 |
| paysage seul · `exp_definition` | **UN** bouton. ⭐ Son parent est le conteneur de la page, **pas le `<span>`** : `if (!short) return principal` rend bien le DOM d'avant |
| français 5e | 0 lien vidéo. ⚠️ Témoin faible : le français et l'anglais n'ont **aucune** micro-vidéo, donc il prouve que le composant rend `null` proprement, rien de plus |
| mode complet | les deux boutons alignés ; la pastille coupée **comme en production**, inchangée |

⛔ Aucun short derrière un bouton de cours, sur aucun des cinq.

⚠️ **Une `SyntaxError` dans la console du serveur de dev — et elle n'est pas du
changement.** Tracée avant de commiter : le fichier remis à la version **vierge**
d'`origin/main` la produit aussi, et la **production ne l'a pas**. Origine inconnue, non
cherchée plus loin, à signaler à qui tient le serveur de dev. ⭐ Une erreur console qui
apparaît pendant qu'on modifie un fichier n'est pas une erreur causée par la
modification : le contrôle, c'est de remettre la version vierge et de regarder.
