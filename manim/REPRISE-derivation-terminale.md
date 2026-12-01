# Série « Dérivation et variations » — terminale spé

> **Les 16 WAV et leurs marques sont FAITS** (01/12, § 11). ⛔ 0 planche, 0 rendu HD,
> aucune mise en ligne, aucun `git push`. Tout est sur `poste2`, en local.
>
> ⭐⭐⭐ **COMMENCE PAR LE § 11** (quatrième relève) : il porte l'état mesuré du jour
> des WAV, et il PÉRIME des chiffres des § 9.1bis / 9.1quater — tous les
> « AUDIT-AVANCE 0 » et « RETARD 0 », qui étaient deux faux témoins, et le pire
> débit de lecture, qui était une prédiction sans WAV.
>
> ⭐⭐ **PUIS LE § 10** : il porte le mandat (la série va de bout en bout, une
> session fille par étape), les interdits à passer en entier à chaque fille, les deux
> pièges de cette organisation, et **la règle de relève à 65 % de contexte, qui est un
> ordre**. Ensuite le § 4 (le manifeste) et le § 9 (l'état mesuré). Le § 1 dit le
> pourquoi, le § 3 les règles qui ont coûté un rendu chacune.

---

## 1. Le trou, mesuré — et c'est lui qui a choisi ce chantier

En terminale spé, **147 micro-compétences existent, 83 ont une vidéo, et 72 renvois de
remédiation tombent dans le vide** : quand un élève échoue, le coach le renvoie vers un
prérequis qui n'a rien à lui montrer.

La notion `derivation_fonction` concentre à elle seule **15 de ces 72 renvois** :

| micro | renvois qui tombent dedans |
|---|---|
| `derivation_variation` | **5** |
| `derivation_formules` | **5** |
| `derivation_composee` | **3** |
| `derivation_tangente` | **2** |

⭐ **Et trois de ces renvois viennent des séries livrées cette semaine** : `ln_deriver`
et `exp_deriver` ont `derivation_composee` pour prérequis, et il est vide. C'est pour ça
que cette série passe **avant** les équations différentielles, qui ne débloquent aucun
renvoi.

⭐ **Donc l'ordre d'arbitrage, si le temps manque : E5 (`derivation_variation`), E1
(`derivation_formules`), E4 (`derivation_composee`) d'abord.** Les trois plus demandés
en remédiation.

---

## 2. Le patron à suivre, et il est à côté

`manim/REPRISE-logarithme-terminale.md` (3 659 lignes) porte la méthode complète de la
série livrée ce matin (12 vidéos, 58 min 35 s, en ligne et branchées au coach). ⛔ Ne la
relis pas en entier : les § **7.4** (les titres), **7.5** (trois propositions), **19**
et **20** (l'état final, les quatre défauts corrigés, les pièges de socle) suffisent, et
`manim/scripts/terminale/ln_definition.py` est la forme exacte d'un épisode qui marche.

L'ordre des 8 épisodes **est lu** dans
`lib/tutor-v4/knowledge/maths/terminale-spe/microSkills.ts`, où chaque micro déclare son
prérequis — ce n'est pas un choix de style :

```
derivation_formules → derivation_somme_produit_quotient → derivation_composee
                    → derivation_variation → derivation_optimisation → derivation_defi
composee_ecrire (prérequis vide, mais il précède derivation_composee dans le sens)
derivation_tangente ← derivation_formules
```

---

## 3. Les règles qui ne se discutent pas

1. ⛔⛔ **TROIS propositions par question, jamais quatre.** `q_tete` boucle sur
   `zip("ABC", choix)` et **`zip` tronque en silence** : une quatrième carte ne serait
   jamais affichée et rien ne le dirait. `q_montrer_choix` va de même chercher `"A : "`,
   `"B : "`, `"C : "` dans le texte de la voix — un `D : ` ne serait jamais cherché.
2. ⭐⭐ **≤ 2,6 mots/s de temps de lecture par bloc, visé DÈS L'ÉCRITURE.** Hier, 8 blocs
   de la série du logarithme étaient au-dessus de 3,0 et il a fallu refaire **6 épisodes
   en HD** pour les corriger. L'outil est
   `manim/poste2/temps-de-lecture-derivation.py`.
3. ⛔⛔ **On allonge le temps, on ne raccourcit JAMAIS le texte.** Hier matin, 616 mots
   sur 1 431 ont été coupés pour tenir une durée, et le domaine `]0 ; +∞[` a disparu de
   l'**énoncé** d'une question. Aucun instrument ne l'a vu. Si un bloc est long, il
   reste long.
4. ⛔ **`≤` et `≥`** (U+2264 / U+2265). Les variantes `⩽` et `⩾` (U+2A7D / U+2A7E) **ne
   se rendent pas** — carré vide, et ni le dry run ni l'audit ne voient un tofu. Le
   socle les REFUSE.
5. ⭐ **Les titres sont des questions concrètes**, pas des intitulés de leçon, et chaque
   épisode a une situation réelle. L'accroche paraît à l'écran vers 8 s.
6. ⭐ **Le contre-contrôle du titre et de l'accroche** : ni l'un ni l'autre ne contient
   la réponse d'une question de l'épisode. Fait pour les huit, § 4.3.
7. ⭐ **La `RESPIRATION = 0.7` du socle du logarithme est gardée telle quelle.** Elle a
   été posée le 30/11 par décision de Frédéric, sur une mesure (108 écrans sur 126 se
   fermaient entre 0,2 et 0,6 s après la dernière syllabe), et elle coûte ~11 s par
   paysage. ⛔ Ce n'est pas un réglage à ajuster.
8. ⛔ **Les entiers s'écrivent en chiffres, les fractions en MOTS dans la voix** (« un
   demi », « un sur x ») : l'écran écrit `1/2`, la voix dit « un demi ».
9. ⭐ **Les chapitres de réponse nomment le GESTE, jamais le verdict** : ils partent
   verbatim dans la description YouTube, et « Réponse : 5 » se lirait sans ouvrir la
   vidéo.
10. ⭐ **`02-idee` traite un AUTRE cas que `04-question` et que `07-question`**, et **le
    paysage ne rejoue jamais l'exemple de son short**. ⛔ Aucun instrument ne le voit :
    table de contrôle au § 4.4.

---

## 4. LE MANIFESTE DES 16 ÉPISODES

### 4.1 La décision de visuel, prise AVANT le premier épisode

⭐⭐ **CE QUE LA SÉRIE DOIT FAIRE COMPRENDRE : la dérivée n'est pas une formule, c'est UN
NOMBRE QU'ON LIT SUR UN DESSIN — la pente de la tangente.** Tant que l'élève n'a pas vu
ce nombre se lire, « f ′(x) = 2x » n'est qu'une recette. D'où l'objet central du socle,
`g_triangle_pente` : **on avance de 1 vers la droite, on regarde de combien on monte, et
CE nombre est la dérivée.** Les formules (E1) sont alors des raccourcis pour un nombre
déjà vu.

C'est l'équivalent, pour ce chapitre, du MIROIR de la série du logarithme : un seul
geste visuel, repris d'un épisode à l'autre avec une marche de plus à chaque fois.

**LE CODE COULEUR, et il tient les seize épisodes :**

| couleur | ce qu'elle porte |
|---|---|
| bleu (`BLEU_CALCUL`) | la courbe de f — ce qu'on observe |
| **ambre** (`ORANGE_RETENUE`) | **la tangente, la pente, f ′ — c'est la DÉRIVÉE, vue** |
| violet (`VIOLET_ACCENT`) | la sécante (la pente MOYENNE), et la courbe de f ′ |
| vert (`VERT_OK`) | le résultat juste, le trajet parcouru |
| rouge (`ROUGE_ERREUR`) | l'erreur, le piège |
| gris pointillé | les constructions de lecture (pointillés, niveaux) |

⛔ **ET LA DÉCISION QUI VA AVEC, écrite une fois pour toutes : ce socle n'impose PAS
l'orthonormalité.** `miroir()` de la série du logarithme LÈVE si les deux échelles
diffèrent, parce qu'une symétrie par y = x n'y ressemblerait plus. Ici le propos est une
PENTE, et une pente n'est pas un angle : « +1 à droite, +4 en haut » se lit sur un
repère non orthonormé exactement comme sur un repère carré, **pourvu que les deux côtés
du triangle portent leur valeur écrite** — et `g_triangle_pente` les écrit toujours.
⚠️ La contrepartie, et elle est absolue : **la série ne dit JAMAIS « la tangente fait
45° », ni « regarde l'angle ».** Elle dit toujours un nombre.
⭐ Le § 19.2 de la note du logarithme nomme le prix de l'autre choix : imposer une
contrainte là où elle ne sert pas coûte les trois quarts de la figure, et c'est « une
figure exacte qui ne montre rien » sous une forme qu'aucun instrument ne nomme.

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

### 4.3 Les huit titres, les huit accroches, et leur contre-contrôle

| | micro | titre (la question concrète) | accroche (vers 8 s) | centre d'intérêt |
|---|---|---|---|---|
| **E1** | `derivation_formules` | **« À quelle vitesse, pile à cet instant ? »** | une courbe, un instant, un seul nombre | `voitures-motos` |
| **E2** | `derivation_somme_produit_quotient` | **« Un sandwich de plus, combien de bénéfice en plus ? »** | trois opérations, trois règles | `argent-budget` |
| **E3** | `composee_ecrire` | **« Et si on échange les deux étapes ? »** | deux étapes, deux ordres possibles | `jeux-video` |
| **E4** | `derivation_composee` | **« Combien de degrés perd-il par heure ? »** | deux pentes, et une seule question | `meteo-climat` |
| **E5** | `derivation_variation` | **« À quel kilomètre ça commence à descendre ? »** | le signe d'un nombre, et le sens d'une courbe | `course-trail` |
| **E6** | `derivation_tangente` | **« Il quitte la vague : dans quelle direction ? »** | une droite, et un seul point de contact | `surf` |
| **E7** | `derivation_optimisation` | **« 40 m de grillage, quelle surface au maximum ? »** | une quantité à rendre la plus grande possible | `nature-ecologie` |
| **E8** | `derivation_defi` | **« À quel instant le son est-il le plus fort ? »** | un exercice de bac, du début à la fin | `musique` |

**LE CONTRE-CONTRÔLE, fait un par un** — aucun titre ni aucune accroche ne contient la
réponse d'une des deux questions-pauses de son épisode :

| | réponse de `04` | réponse de `07` | le titre les contient-il ? | l'accroche ? |
|---|---|---|---|---|
| E1 | `5x⁴` | `1/(2√x)` | non | non |
| E2 | `2x ln x + x` | `−1/x²` | non | non |
| E3 | `12` | `1 et 2` | non | non — ⚠️ « l'ordre n'est pas un détail » avait été écarté : c'était la réponse de `04` ET de `07` |
| E4 | `3e^(3x)` | `6x(x² + 1)²` | non | non — ⚠️ « deux pentes qui se multiplient » écarté : c'est l'idée de `02-idee`, pas une réponse de question, mais il annonçait le geste trop tôt |
| E5 | `est décroissante` | `[2 ; +∞[` | non | non |
| E6 | `f ′(a)` | `y = 3x − 2` | non | non |
| E7 | `f ′(x) = 0` | `x = 3` | non | non — ⚠️ « le sommet, et comment on le trouve » écarté : il nommait le geste de `04` |
| E8 | `le produit et la composée` | `positif puis négatif` | non | non |

### 4.4 Les cas traités, écran par écran — ⛔ AUCUN INSTRUMENT NE LE VÉRIFIE

Règle : `02-idee` traite un AUTRE cas que `04` et que `07`, et le paysage ne rejoue
jamais l'exemple de son short.

| | `02-idee` | `04-question` | `05-appliquer` | `07-question` | `09-defi` | le short |
|---|---|---|---|---|---|---|
| E1 | d(t) = t², sécantes → tangente en t = 1 | (x⁵)′ | d′(3) = 6 m/s | (√x)′ | 3x⁴ − 5x + 2 ; 2eˣ + ln x | (1/x)′, triangle sur √x en 1 |
| E2 | la SOMME : B = R − C | (x² ln x)′ | le coût moyen C(x)/x | ((2x+1)/x)′ | (x²+1)(x−3) ; x/(x+1) | (x eˣ)′, le rectangle |
| E3 | +3 puis au carré, x = 2 | f∘g(1) avec 2x et x+5 | décomposer (3x+1)⁴ | (ln x)² et ln(x²) en e | g∘f(3), f∘g(3), (2x−5)³ | ×2 puis +1 sur 5 ; g∘f(1) avec 3x et x+2 |
| E4 | la chaîne altitude → température | (e^(3x))′ | ((2x+1)⁵)′ | ((x²+1)³)′ | e^(−2x) ; √(4x+1) | les engrenages du vélo ; (ln 5x)′ |
| E5 | les deux tangentes du trail, km 2 et km 5 | le théorème, f ′ < 0 | le tableau de a(x) | x² − 4x | x³ − 3x sur [−2 ; 2] | 4x − x² ; f ′(3) = 0 change de signe |
| E6 | la trajectoire x²/4 en x = 2 | le coefficient directeur | x² en a = 3 | x³ en a = 1 | 1/x en 2, puis la parallèle | √x en a = 4 ; f(2) = 5, f ′(2) = −3 |
| E7 | le petit enclos x(6 − x) | on résout f ′(x) = 0 | l'enclos 40 m : x(40 − 2x) | x² − 6x + 10 sur [0 ; 5] | la boîte, plaque de 12 cm | le ballon −5t² + 10t |
| E8 | la tangente en 0 : y = 5t | quelles règles pour 5t e^(−t/2) | le tableau de v | le signe de v ′ | (x − 1)eˣ sur [−2 ; 2] | x e^(−x) |

### 4.5 ⭐ La place de la bonne réponse

⛔ **Elle n'est pas tirée au sort, elle est RÉPARTIE À LA MAIN et comptée** — une place
tirée à chaque écriture donne, sur 24 questions, des paquets que l'élève sent.

| | `04` | `07` | | short |
|---|---|---|---|---|
| E1 | **B** | **A** | S1 | **B** |
| E2 | **B** | **C** | S2 | **C** |
| E3 | **A** | **C** | S3 | **A** |
| E4 | **C** | **B** | S4 | **C** |
| E5 | **B** | **C** | S5 | **A** |
| E6 | **B** | **A** | S6 | **C** |
| E7 | **B** | **A** | S7 | **A** |
| E8 | **A** | **C** | S8 | **B** |

**Compte attendu : A = 8 · B = 8 · C = 8**, sur 24 questions.
⛔⛔ **ET CE COMPTE N'EST PAS MESURÉ — IL EST COMPTÉ À LA MAIN.** Cette note a écrit, du
01/12 au matin, « mesuré sur l'état final par `controler-derivation.py` » — ⛔ **ce nom
est cité ici comme la FAUTE, ce n'est pas le chemin de l'outil** : le fichier s'appelle
`manim/poste2/controler-maths-derivation.py`, et une fille a déjà relu cette ligne comme
une consigne.
**Ce fichier n'existe pas**, et il n'a jamais existé : `ls` ne rend rien. La phrase était
donc un souvenir déguisé en mesure, et c'est la faute que ce projet paie en boucle.
✅ **L'outil existe depuis le 01/12 et il a rendu son chiffre** :
`manim/poste2/controler-maths-derivation.py`, commit `6bc6cbac6`, recopié de
`controler-maths-logarithme.py` (la convention de terminale est de recopier, jamais
d'importer ni de modifier l'outil d'une série déjà servie).

**Ce qu'il recompte sur les scènes réelles, et le compte À NE PAS CONFONDRE** :

| | le compte | sur combien |
|---|---|---|
| **recompté sur les scènes écrites** | **A = 5 · B = 5 · C = 5** | **15 questions trouvées** |
| le tableau ci-dessus, additionné | A = 8 · B = 8 · C = 8 | 24 places **annoncées** |

⛔⛔ **Les deux ne se comparent PAS terme à terme** — 15 questions écrites contre 24
annoncées — et l'outil le dit lui-même au lieu de laisser croire à un écart. Ce qu'il
vérifie vraiment, c'est **chaque lettre écrite confrontée une à une à sa case du
§ 4.5** : à ce jour aucune ne s'en écarte. ⭐ Le total A = 8 · B = 8 · C = 8 ne devient un
CONSTAT que le jour où les 24 questions existent ; d'ici là il reste une intention.

### 4.6 ⭐ La devinabilité par la LONGUEUR

Le piège : si la bonne réponse est systématiquement la plus longue, l'élève gagne sans
rien savoir. ⭐ **Dans cette série la bonne réponse est, presque partout, la PLUS
COURTE** — et ce n'est pas un hasard de rédaction : les deux leurres portent leur
**fausse justification**, celle qu'un élève écrit vraiment (« x⁴ : on baisse juste
l'exposant », « 2, on dérive le haut et le bas séparément », « 3(x² + 1)², sans
l'intérieur »). Un leurre qui porte sa raison est un meilleur leurre **et** il est plus
long que la bonne réponse.
⛔ Et ce que la mesure ne voit pas : elle compte des caractères, pas de la plausibilité.
Un leurre court et absurde reste un mauvais leurre même quand la longueur est bonne.

---

## 5. Le socle — ce qui est neuf, et ce qui est repris

Deux fichiers, **recopiés** de `ln_ecrans.py` (1 245 l.) et `ln_ecrans_short.py`
(413 l.) :

| fichier | lignes | ce qu'il est |
|---|---|---|
| `manim/scripts/terminale/der_ecrans.py` | 1 144 | le socle des 8 paysages |
| `manim/scripts/terminale/der_ecrans_short.py` | 440 | le socle des 8 shorts |

⛔⛔ **POURQUOI RECOPIÉS ET NON IMPORTÉS, et ici il y a une raison de plus que la
convention :** `ln_ecrans.py` sert les douze épisodes de la série du logarithme, **en
production depuis ce matin**. Un rendu lit son socle À L'IMPORT : modifier celui-là
changerait ce que servent douze vidéos en ligne, **sans un mot**.

**Ce qui est JETÉ** (un socle qui garde ce qu'il ne sert pas ment sur ce qu'il fait) :
toute la boîte à MIROIR — `miroir`, `m_reflechir`, `m_rebond`, `m_bout_a_bout`,
`m_triangle_pente`, `m_asymptote`, `m_demi_droite`, `m_effacer`, `m_etiq_courbe`,
`m_valeur_axe`, `m_pt_nomme`, `m_pt`.

**Ce qui est NEUF :**

| méthode | ce qu'elle fait, et le garde-fou qu'elle porte |
|---|---|
| `graphe(f, xr, yr, …, fp=, trace=)` | le repère et la courbe, adressables (`G.ax`, `G.etiq`, `G.cf`). ⛔⛔ Garde `HORS-FENETRE` : **une courbe qui sort de la fenêtre ne le dit à personne** — un SVG coupe sans un mot, `BORDS=1` ne surveille que les objets inscrits, et une courbe tronquée reste une courbe. On échantillonne 60 points et on CRIE le dépassement avec sa valeur. ⚠️ `print`, pas d'exception : sortir du cadre est parfois voulu |
| `g_fp(G, a)` | f ′(a). ⛔ Si `G.fp` est absente c'est un taux centré : il sert à DESSINER, **jamais à afficher un nombre** (un taux sur 1e−5 donne 0,4999999 là où l'écran doit écrire 0,5) |
| `g_tangente(G, a, demi=)` | ⛔⛔ **BORNÉE À LA FENÊTRE, et c'est le défaut que la série aurait payé seize fois** : dès que la pente dépasse (yᵐᵃˣ − yᵐⁱⁿ)/(2·demi), la tangente sort du cadre. En paysage ça fait un trait qui traverse la colonne de droite ; en 9:16 ça arrive pour une pente de **2** |
| `g_secante(G, a, h)` | la pente MOYENNE, celle qui devient la tangente quand h → 0. Prolongée un peu de chaque côté, sinon elle ressemble à une corde |
| ⭐⭐ `g_triangle_pente(G, a, dx=)` | **le geste de la série.** Adressable (`T.h`, `T.v`, `T.etiq_h`, `T.etiq_v`). Les deux côtés portent leur valeur écrite — c'est ce qui autorise le repère non orthonormé. ⚠️ `texte_dy=` à la main dès que le nombre n'est pas rond |
| `chaine(etapes, y=)` | deux machines à la suite : l'objet de E3. ⚠️ Largeur bornée à **6,2**, mesurée : `BORDS=1` a sorti `x[−6,80 ; −0,20]` pour une marge qui s'arrête à 6,68 |
| ⭐⭐ `_g_etiq` | **UNE SEULE poseuse d'étiquette pour les quatre.** Le socle du logarithme portait la même logique à TROIS endroits avec trois niveaux de rigueur, et sa note le résume : « c'est toujours le moins rigoureux qui décide de ce qu'on voit à l'écran » (§ 20.4, le piège qui a mordu DEUX fois) |
| `g_etiq_courbe`, `g_pt`, `g_pt_nomme`, `g_valeur_axe`, `g_frontiere`, `g_effacer` | les quatre poseuses et l'effacement complet (axes + courbes + **étiquettes** : le piège n° 1 du socle voisin, qui laissait un « ln » orphelin flotter sur E4 `04b`) |

### 5.1 ⛔⛔ UNE CORRECTION QUE CE SOCLE FAIT ET QUE CELUI DONT IL EST RECOPIÉ NE FAIT PAS

`ln_ecrans_short.py` fait `_dans_cadre = EcransLn._dans_cadre`. Or ce test porte des
bornes **écrites en dur** : `±7,1` en x et `±4,0` en y, qui sont celles du **16:9**. En
9:16 le cadre fait 4,5 d'unités de large : la marge utile s'arrête à **x = ±2,115**.
**Une étiquette posée à x = 3 passait donc le test « dans le cadre » tout en étant HORS
de l'image**, et un SVG coupe ce qui dépasse sans un mot.

⭐ `der_ecrans_short.py` le RÉÉCRIT sur `bord_x` / `bord_y`, qui lisent le cadre réel.
⚠️⚠️ **Le même emprunt existe dans `ln_ecrans_short.py` et dans
`trigo_ecrans_short.py`.** ⛔ **HORS DE MON PÉRIMÈTRE : signalé au chef, PAS corrigé
ici** — ces deux socles servent des séries en production, et une correction de socle
périme toutes leurs planches.
⚠️ Ce qui les a sauvés jusqu'ici : leurs étiquettes sont posées près de l'origine, donc
le défaut dormait. Il se réveille au premier repère décentré.

---

## 6. Les instruments, et la commande exacte

```
# un dry run — ⚠️ écrire dans un fichier et ÉCLATER LES RETOURS CHARIOT, sinon le
# grep ancré SOUS-COMPTE (il tombe sur les barres de progression de Manim)
bash manim/poste2/dry-derivation.sh            # les seize
bash manim/poste2/dry-derivation.sh paysages   # les 8 paysages
bash manim/poste2/dry-derivation.sh shorts     # les 8 shorts
bash manim/poste2/dry-derivation.sh e5         # un seul, par son TAG
#   ⚠️ un argument inconnu REFUSE (code 2) au lieu de ne rien faire et d'imprimer
#      le récapitulatif des VIEUX journaux — défaut payé par la série voisine.

# le temps de lecture
python -X utf8 manim/poste2/temps-de-lecture-derivation.py
python -X utf8 manim/poste2/temps-de-lecture-derivation.py --tous
python -X utf8 manim/poste2/temps-de-lecture-derivation.py --etalonner   # il doit CRIER
```

⛔⛔ **LE `--media_dir` N'EST PAS CELUI DE LA SÉRIE DU LOGARITHME, ET C'EST MESURÉ
AILLEURS :** deux Manim à la fois **dans le même `--media_dir`** corrompent le cache
texte→SVG (`ParseError: no element found`, et l'épisode sort à 5 écrans sur 15 — un
échec franc qu'on peut prendre pour un défaut du code ; § 20.5 de la note du
logarithme). Cette série rend donc dans `manim/scripts/terminale/media-der`.
⭐ C'est vrai **entre séries** (media_dir différents) et ⛔ **faux à l'intérieur d'une
série** : un seul Manim à la fois par `media_dir`.

### 6.1 ⛔⛔ CE QU'AUCUN DE CES INSTRUMENTS NE VOIT

- **Les RECOUVREMENTS.** C'est de loin la famille la plus fréquente : 24 des 31 défauts
  de la série du logarithme étaient un texte posé sur un autre objet, ou une figure
  exacte qui ne montre rien.
  ⛔⛔ **ET CE PARAGRAPHE A PORTÉ UNE PHRASE FAUSSE PENDANT TOUTE LA JOURNÉE DU 01/12** :
  il disait « rien ne surveille un texte écrit par-dessus une courbe ». **C'est faux.**
  `RECOUVREMENT` le surveille — `der_ecrans.py:766` — et il a parlé **deux fois sur E2**.
  C'est le *tableau d'état* qui ne l'écoutait pas, parce qu'il comptait cinq familles sur
  quatorze (§ 9.1ter). ⭐ La famille que ce paragraphe déclarait orpheline avait donc un
  garde-fou qui criait dans le vide, et cette phrase-ci est la raison pour laquelle
  personne n'est allé le chercher : **une note qui déclare un manque dispense le lecteur
  suivant de vérifier qu'il existe.**
  ✅ **Corrigé le 01/12 à 08:30 par la troisième relève** : la garde lit les douze
  familles émises et imprime son compte (§ 9.1quater).
- **Ce qui reste vrai, et qu'aucun instrument ne voit encore** : `BORDS=1` surveille ce
  qui *dépasse*, `SERRE` ce qui se *touche parmi les étiquettes enregistrées*, et
  `RECOUVREMENT` ce qui n'a **plus aucune place libre** parmi les objets du repère.
  ⛔⛔ **Mais une étiquette passée à l'essai n° 1 et TRAVERSÉE par une courbe n'est vue
  par personne** : `_g_etiq` ne compare qu'aux TEXTES, pas aux tracés. Mesuré le 01/12
  sur E2 `01-situation` (« R : 6x » coupé par la courbe rouge, lu comme une barre
  oblique) : ni `PLACE`, ni `RECOUVREMENT`, ni `BORD` — **aucune des douze familles**, et
  ⛔ **un zéro rendu par un instrument aveugle au défaut vaut autant AVANT qu'APRÈS la
  correction** : l'étiquette passait déjà à l'essai n° 1 quand elle était coupée. **Seule
  l'image le sort**, et trois fois il a fallu le **zoom** et non la vignette.
  ⏳ **LE CANDIDAT SOCLE, pour le jour où il repart — et ⛔ PAS dans la version naïve :**
  `_g_etiq` doit tester la place contre les **courbes** de `G.courbes` autant que contre
  `G.etiquettes`, en échantillonnant chaque courbe sur la largeur de la boîte et en
  rejetant un essai dès qu'un point y tombe — ⛔⛔ **mais en EXCLUANT la courbe que
  l'étiquette nomme**, sinon `g_etiq_courbe` ne trouverait plus jamais de place : poser le
  nom d'une courbe SUR elle **est son travail**, et c'est le liseré noir et le `z_index
  10` qui le rendent lisible.
  ⭐⭐ **C'est `der-e6-e8` qui a corrigé sa propre première formulation sur ce point, et
  la différence est tout le sujet** : brancher le test sur toutes les courbes sans
  exception ferait crier le socle sur son comportement voulu, et **on aurait remplacé un
  angle mort par un instrument qui crie partout — donc qu'on ne lit plus.** La mesure du
  mobject posé le dit en deux lignes : « R » traverse la recette (voulu) et dégage
  **0,183** des coûts (le vrai contrôle) ; « C » traverse les coûts (voulu) et dégage
  **0,220** de la recette.
- ⛔⛔ **LA PLANCHE NE MONTRE PAS TOUS LES ÉCRANS, ET ELLE NE LE DIT PAS.** Un écran de
  RÉPONSE hérite de la figure et des cartes de sa question, donc il n'est pas détecté
  comme un écran neuf : **les écrans de QUESTION ne sont jamais sur une planche.** Il
  faut les extraire soi-même à l'instant donné par la ligne `ECRAN` du dry run.
- **La plausibilité d'un leurre**, et **qu'un écran ne donne pas sa propre réponse** :
  aucun instrument ne lit une intention. Vérifié à la main au § 4.4.
- **Que l'énoncé d'une question dit ce que le manifeste dit.** C'est par là que le
  domaine `]0 ; +∞[` a disparu d'un énoncé dans la série voisine. **Ce contrôle manque
  toujours.**
- ⛔ **Le temps de lecture SANS WAV** : voir le § 7, qui dit le MODE de la mesure.

---

## 7. ⭐⭐ LE TEMPS DE LECTURE — ET LE CHIFFRE N'A DE SENS QU'AVEC SON MODE

`manim/poste2/temps-de-lecture-derivation.py` est recopié de
`temps-de-lecture-logarithme.py`. ⛔⛔ **ET IL EST LANCÉ ICI DANS UN MODE QUI N'EST PAS
CELUI DE LA SÉRIE VOISINE, ce qui doit être dit avant tout chiffre :**

| | la série du logarithme | ICI |
|---|---|---|
| WAV | **oui**, les 12 | **non**, aucun |
| marques | oui, 7 172 | non |
| l'instant d'un bloc | celui de son repère dans la voix | **0, l'ouverture de son écran** (`instant()` rend 0,0 faute de marques) |
| la durée d'un écran | la voix + les marges | **la somme de ses animations** (`_duree_voix` est nul, donc `au_mot` n'attend rien) |

⭐ **Donc le débit mesuré ici n'est PAS le débit du film sonorisé**, et il ne s'y compare
pas. Les deux effets jouent en sens contraire — les écrans sont 4 à 5 fois plus courts
(ce qui fait monter le débit), mais chaque bloc est daté de l'ouverture de son écran et
non de son repère (ce qui le fait baisser).
⛔ **Un zéro obtenu dans ce mode ne blanchit donc pas la série.** Il dit que les textes
sont **courts dès l'écriture**, ce qui est l'objectif n° 2 du § 3 ; la mesure qui compte
reste à refaire **juste après les WAV, avant le premier HD** (§ 19.5 de la note du
logarithme : sans WAV les bornes `ECRAN` sont 60 à 70 % trop courtes).
### ⛔⛔ LE SEUIL DE L'INSTRUMENT (3,0) N'EST PAS LA RÈGLE D'ÉCRITURE (2,6)

`temps-de-lecture-derivation.py` crie à **3,0 mots/s**. La règle du § 3, point 2, est
**≤ 2,6 mots/s visé dès l'écriture**. ⛔⛔ **Entre les deux il y a une bande de 0,4 où
l'outil affiche un ✅ sur un bloc hors règle, et personne ne le voit.**

C'est arrivé le 01/12 : **E5 `06-piege`, `der_variation.py` ligne 454, 23 mots en 8,71 s
= 2,64 mots/s** — pire bloc des dix épisodes écrits, et l'outil le donnait en ✅. Les
neuf autres épisodes sont entre 1,19 et 2,52, donc sous la règle.

### ⛔⛔ ET LE MÊME PIÈGE DANS L'AUTRE INSTRUMENT : « 14 VOIX OUVERTES » N'EN COUVRE QUE 6

`controler-maths-derivation.py` conclut « **14 voix ouvertes, 40 valeurs annoncées à
l'élève vérifiées une à une** ». C'est vrai au mot et faux à la lecture. Sa table
`VALEURS_VOIX` est tenue à la main, et ses entrées comptées par fichier donnent :
**11 pour E1, 8 pour E5, 8 pour E2, 7 pour E3, 4 pour S3, 2 pour S1 — soit six fichiers
de voix sur quatorze.** E4, E6, E7 et sept shorts n'ont **aucune** valeur recalculée.

⭐⭐ **C'est la forme la plus coûteuse d'un bon instrument : 0 faute en ne lisant pas ce
qu'on croit qu'il lit.** Le 40 est le nombre d'entrées de la table, pas le nombre de
valeurs que l'élève entend. ⏳ Demandé à `der-controleur` : la ligne doit dire
« 6/14 fichiers couverts », et la table doit grossir — ⛔ en comptant NON COUVERTE toute
valeur non recalculable, jamais en l'inventant.

⭐ **En revanche les 193 dérivées sont bien les seize épisodes** : ce contrôle porte sur
ce que le manifeste ANNONCE, pas sur les fichiers, donc E8 et S8 sont déjà sous
surveillance arithmétique avant d'être écrits. Son compteur constant est voulu, et c'est
écrit dans son code.

⭐ **Donc on ne lit jamais le ✅ de cet instrument comme « conforme » : il dit « sous
3,0 ».** La conformité à 2,6 se lit sur le CHIFFRE, pas sur la pastille. ⏳ Et la bonne
correction du jour où on y touchera est de baisser le seuil à 2,6 **et de refaire
crier l'étalon**, pas de se fier à l'œil.

⭐⭐ **Et la leçon de la série sinus sur cet outil, qui vaut plus que le chiffre :** il
annonçait « 0 bloc » sur quatre shorts **en n'ayant rien regardé**, puis « 9 écrans sur
15 » couverts tout en affichant un ✅. **Devant un zéro, demander d'abord « sur
combien ? »** — c'est pourquoi le § 9 donne toujours les deux nombres.

---

## 8. ⛔ CE QUI N'EXISTE PAS, ET QU'IL NE FAUT PAS CROIRE FAIT

- **0 WAV, 0 marque, 0 rendu HD, 0 planche regardée à l'image.**
- **0 fichier sur R2, 0 clé dans `lib/videos/videos-r2.json`, 0 ligne de coach.**
- **Rien n'est poussé.** Tout est sur `poste2`, en local.
- ⛔⛔ **Les écrans de QUESTION n'ont été regardés sur AUCUN épisode** (la planche ne les
  montre jamais : c'est exactement là qu'était le seul défaut visuel de la série du
  logarithme, un « 3exp » sorti au zoom ×4).

---

## 9. L'ÉTAT EXACT — ⭐⭐ COMMENCE PAR ICI

> ⚠️ Cette section est tenue au fil de l'eau. Les chiffres sont **mesurés sur l'état
> final**, jamais repris d'un journal de travail.

### 9.1 Ce qui est fait, et mesuré — 01/12/2026

**Les deux socles**, exercés une fois par un banc d'essai jetable (16:9 et 9:16) :
0 BORD, 0 SERRE, 0 RECOUVREMENT, 0 PLACE dans les deux formats. Le garde
`HORS-FENETRE` a **parlé** sur un tracé volontairement débordant
(`f(2,30) = 5,29` pour une fenêtre à 5,2) — ⭐ l'instrument a été vu crier avant qu'on
croie son silence. ⛔ Le banc d'essai est supprimé : un fichier jetable qui reste
devient un fichier qu'on croit utile.

**Trois paysages et trois shorts, écrits et mesurés :**

| | fichier · scène | écrans | BORD · SERRE | ABSENT · AVANCE · RETARD | pire débit de lecture |
|---|---|---|---|---|---|
| **E1** | `der_formules.py` · `DerFormules` | **15/15** | 0 · 0 | 0 · 0 · 0 | **1,76** mots/s |
| **E2** | `der_somme_produit_quotient.py` | **15/15** | 0 · 0 | 0 · 0 · 0 | **2,52** |
| **E3** | `der_composee_ecrire.py` | **15/15** | 0 · 0 | 0 · 0 · 0 | **2,52** |
| **S1** | `der_formules_short.py` | **6/6** | 0 · 0 | 0 · 0 · 0 | **1,98** |
| **S2** | `der_somme_produit_quotient_short.py` | **6/6** | 0 · 0 | 0 · 0 · 0 | **1,50** |
| **S3** | `der_composee_ecrire_short.py` | **6/6** | 0 · 0 | 0 · 0 · 0 | **1,62** |

**Les instruments, sur l'état final :**
- `ancres-derivation.py` : **165 ancres `au_mot`/`au_fin` vérifiées DANS LEUR CLIP** et
  **51 ancres de socle**, 0 faute. Étalon : **6 cas sur 6** ;
- `temps-de-lecture-derivation.py` (mode PAROLE) : **175 blocs** de 3 mots ou plus,
  **63/63 écrans**, 13 étiquettes de figure écartées, **0 bloc au-dessus de 3,0 mots/s**,
  pire débit **2,52**. Étalon : il crie à 13,33 sur le bloc déplacé et se tait à 1,76 sur
  sa vraie place ;
- `dry-derivation.sh` : refuse un argument inconnu (code 2, vérifié sur
  `zzz-inexistant`).

### ⭐⭐ REMESURÉ À LA DEUXIÈME RELÈVE (01/12, après `55146c87b`) — ET SUR COMBIEN

⛔ Les six chiffres ci-dessus n'ont **pas** été recopiés d'un rapport : ils ont été
relancés. Ce que les instruments ont rendu, dénominateur compris :

| instrument | ce qu'il a rendu | **sur combien** |
|---|---|---|
| `ancres-derivation.py` | **0 faute** · 165 ancres `au_mot`/`au_fin` dans leur clip, 51 ancres de socle | **6/16 épisodes lus** |
| `ancres-derivation.py --etalon` | il voit le mauvais clip **et** il ne crie pas à tort | **6 cas sur 6** |
| `temps-de-lecture-derivation.py` | **0 bloc au-dessus de 3,0 mots/s**, pire débit **2,52** | **175 blocs · 63/63 écrans** |
| `temps-de-lecture-derivation.py --etalonner` | il crie jusqu'à 13,64 sur le bloc déplacé, il se tait à 0,33–0,64 sur sa vraie place | **6 cas réels sur 6** |

⭐ **Et le MODE, sans quoi aucun de ces chiffres ne veut rien dire** (§ 7) : mode PAROLE,
**0 WAV, 0 marque**, chaque bloc daté de l'ouverture de son écran et chaque écran duré par
la somme de ses animations. ⛔ Ce n'est **pas** le débit du film sonorisé et ça ne s'y
compare pas. La mesure qui compte reste à refaire **juste après les WAV, avant le premier
HD**.

### ⭐⭐ ET REMESURÉ UNE SECONDE FOIS LE MÊME JOUR, À 10/16 ÉPISODES

Les deux filles d'écriture ont livré E5, S5, E6 et S6 entre-temps. ⚠️ **Le disque bougeait
pendant la mesure** : deux passages du contrôleur à quelques secondes d'écart ont rendu
695 puis 712 contrôles, 9 puis 10 scènes, 14 puis 15 questions — `der_tangente_short.py`
est apparu entre les deux. ⭐ Ce n'est pas une incohérence de l'instrument, c'est un état
qui change : **un chiffre mesuré pendant que des filles écrivent porte l'heure de sa
mesure, ou il ne vaut rien.**

| | écrans | blocs | pire débit |
|---|---|---|---|
| **E5** `der_variation` | **15/15** | 49 | **2,64** ⚠️ hors règle, voir § 7 |
| **E6** `der_tangente` | **15/15** | 54 | **1,34** |
| **S5** `der_variation_short` | **6/6** | 11 | **1,51** |
| **S6** `der_tangente_short` | **6/6** | 9 | **1,19** |
| **la série entière** | **105/105** | **298** | **2,64** |

| instrument | ce qu'il rend | **sur combien** |
|---|---|---|
| `temps-de-lecture-derivation.py` | 0 bloc au-dessus de 3,0 ⚠️ mais 1 au-dessus de 2,6 | **298 blocs · 105/105 écrans** |
| `controler-maths-derivation.py` | **0 faute** · 193 dérivées recalculées à h = 1e-6, 15 questions, 40 valeurs de voix | **712 contrôles · 10/16 épisodes** |
| `controler-maths-derivation.py --etalon` | chaque faute a sonné, l'état intact est resté muet, le parcours complet rend un code non nul | **11 cas sur 11** |

⛔ **Les six qui manquent encore : E4, S4, E7, S7, E8, S8.** ⚠️ E4 n'est pas écrit alors
que E5 l'est : `der-e4-e5` a écrit son second épisode avant son premier, et la raison lui
a été demandée.

⚠️ Les deux filles d'écriture tournaient encore ; aucun rendu Manim n'était en vol
(0 processus Python) au premier état, le verrou HD était libre, et `media-der-a/` montre
que `der-e4-e5` a bien rendu dans son suffixe sans marcher sur personne.

### ⭐⭐ ET TROISIÈME MESURE DU MÊME JOUR, À 14/16 — ⛔ IL NE MANQUE QUE E8 ET S8

`der-e4-e5` a livré E4 et S4 (`1bde8d26a`) et corrigé E5 ; `der-e6-e8` a livré E6, S6
(`382298886`) puis E7, S7 (`c279054f7`). **Remesuré par moi, pas recopié de leurs
rapports :**

| | écrans | blocs | pire débit | | écrans | blocs | pire débit |
|---|---|---|---|---|---|---|---|
| **E1** | 15/15 | 45 | 1,76 | **S1** | 6/6 | 9 | 1,98 |
| **E2** | 15/15 | 51 | **2,52** | **S2** | 6/6 | 9 | 1,50 |
| **E3** | 15/15 | 50 | **2,52** | **S3** | 6/6 | 11 | 1,62 |
| **E4** | 15/15 | 50 | 1,93 | **S4** | 6/6 | 12 | 1,92 |
| **E5** | 15/15 | 49 | 2,11 | **S5** | 6/6 | 11 | 1,51 |
| **E6** | 15/15 | 54 | 1,34 | **S6** | 6/6 | 9 | 1,19 |
| **E7** | 15/15 | 52 | 2,27 | **S7** | 6/6 | 9 | 1,62 |
| **E8** | ⛔ absent | | | **S8** | ⛔ absent | | |

⭐⭐ **ET LE CONTRÔLE CONTRE LA RÈGLE, PAS CONTRE LE SEUIL** (voir § 7) : **0 bloc
au-dessus de 2,6 mots/s, sur 421 blocs et 147/147 écrans**, pire bloc de toute la série
**2,52**. ⭐ C'est la première fois que la série est conforme à la RÈGLE et pas seulement
au seuil de l'outil — et ça s'est joué sur le levier du § 9.1 appliqué deux fois : le
`06-piege` de E5 est passé de **2,64 à 2,11** et le `02b-reponse` de S4 de **2,81 à
1,92**, par une phrase de FIN ajoutée à la voix, ⛔ sans qu'un seul mot soit coupé.

| instrument | ce qu'il rend | **sur combien** |
|---|---|---|
| `temps-de-lecture-derivation.py` | **0 bloc au-dessus de 2,6**, pire 2,52 | **421 blocs · 147/147 écrans** |
| `controler-maths-derivation.py` | **0 faute** · 193 dérivées, 21 questions, 40 valeurs de voix | **893 contrôles · 14/16 épisodes** |
| place A/B/C recomptée sur les scènes | **A = 7 · B = 7 · C = 7** | **21 questions trouvées** |

### ⭐⭐ LE LEVIER DES BLOCS TROP RAPIDES : AJOUTER DE LA VOIX, JAMAIS COUPER L'ÉCRAN

Sept blocs sont sortis au-dessus de 3,0 mots/s à la première mesure, et **les sept
étaient le DERNIER bloc de leur clip** : posés sur les derniers mots de la voix, il ne
restait presque rien après eux. ⛔ Le réflexe « raccourcir le texte » est interdit
(§ 3, règle 3), et une marge de 3 s par écran coûterait +45 s par paysage.
⭐ **Le remède est d'écrire une phrase de FIN après le dernier bloc** : une phrase de
12 à 15 mots donne 5 à 6 s de lecture, elle ne coûte rien à l'écran, et elle dit
quelque chose d'utile (« Quand tu doutes d'une formule, essaie-la sur un nombre »).
⭐⭐ **C'est donc une règle d'ÉCRITURE, pas une correction** : chaque clip se termine
par une phrase que l'écran n'illustre pas. Les dix épisodes qui restent sont à écrire
comme ça d'emblée.

### Les défauts trouvés, et ce qui les a vus

| défaut | trouvé par | la leçon |
|---|---|---|
| une ancre de E1 écrite « la dérivée… » quand la voix dit « La dérivée… » | **un dry run complet**, puis `ancres-derivation.py` une fois écrit | ⭐ une ancre se RECOPIE depuis le JSON, une majuscule suffit à la perdre. L'instrument la trouve maintenant en 0,3 s |
| `AUDIT-ABSENT « 3 »` sur E1 `05-appliquer` | `AUDIT=1` | ⭐ un nombre posé SUR UN AXE est un nombre qu'on LIT : `g_valeur_axe` et `g_triangle_pente` passent désormais par `lettres()` dans le socle. ⚠️ Et c'était une INCOHÉRENCE du socle voisin : la même étiquette y était auditée ou non selon que l'axe portait déjà la valeur |
| 2 `BORD` sur E2 `02-idee` et `05-appliquer` | `BORDS=1` | ⛔ les graduations « 100 / 200 / 300 » partaient à x = −6,80 pour une marge à 6,68. **Une étiquette de 3 caractères ne tient pas là où une de 1 caractère tenait** : le repère a été décalé de 0,40 à droite |
| `chaine` à 6,6 de large débordait | `BORDS=1`, au banc d'essai | largeur par défaut 6,6 → **6,2** |
| `c[0].cases` au lieu de `c.cases` sur E3 | **un dry run** (7 écrans sur 15) | ⛔⛔ les deux helpers du socle ne rendent PAS la même forme : `chaine` pose ses attributs sur le VGroup qu'elle rend, `rect_produit` sur son premier enfant. ⏳ **À uniformiser le jour où le socle repart** |
| le titre de S3 écrivait « 2 machines » | `AUDIT=1` | ⭐ `entete` ne passe pas par `lettres()` : un chiffre dans un titre de short est cherché dans la voix. La bonne correction est d'**écrire ce que la voix dit** (« deux »), pas de désarmer l'audit |

### ⛔ Ce qui reste ouvert dans le socle, et qui appartient à la suivante

1. ⏳ **`chaine` et `rect_produit` ne rendent pas la même forme** (voir ci-dessus).
1bis. ⭐⭐ **UN TOFU SE MESURE : CINQ SUBMOBJECTS CONTRE UN** — et la liste des glyphes
   autorisés du § 3 est tenue à la main, donc muette sur tout caractère neuf. Mesuré par
   `der-e4-e5` le 01/12, en écrivant E4 qui avait besoin de cinq glyphes hors liste
   (`ᵘ`, `ˣ`, `ⁿ`, `⁻`, `°`) :
   · un **tofu** est un rectangle de remplacement contenant les 4 chiffres hexadécimaux
     du code, donc `Text("⩽")` rend **5 submobjects** (le rectangle, puis `2 A 7 D`) ;
   · un **vrai glyphe** rend **1 submobject** — `≤`, `ᵘ`, `ˣ`, `ⁿ`, `⁻`, `°`, `³`, `⟹`,
     `→`, `∘`, `≠`, `ℝ` sont tous vérifiés à 1 ;
   · ⛔⛔ **le compte de POINTS ne suffit pas** : le rectangle du tofu fait 20 points, et
     `⁻`, qui est BON, en fait 20 aussi ;
   · ⛔ on teste **un caractère à la fois** : `Text("eᵘ")` rend 2 submobjects pour 2
     caractères, ce qui a l'air bon, mais `Text("e⩽")` en rendrait 6 pour 2.
   ⭐ **Et ni le dry run, ni `BORDS=1`, ni l'audit ne voient un tofu** : un carré vide
   n'est ni un bord, ni un nombre, ni une ancre manquante. Il est plausible à tous les
   instruments.
   ⭐⭐ **DÉCISION TRANCHÉE LE 01/12 : le garde-fou NE VA PAS DANS LE SOCLE.** Quatorze
   épisodes y sont mesurés et une correction de socle périmerait toutes leurs planches à
   quelques jours des HD. ⛔ Un contrôle qui MESURE appartient à un instrument, pas à un
   socle : il est demandé à `controler-maths-derivation.py`, qui ramasse les caractères
   non-ASCII des 16 scènes et des 16 voix et crie au-delà d'un submobject.
   ⚠️ Et il écrit dans un `media_dir` à lui (`media-der-ctrl`) : construire un `Text`
   fait tourner Manim, et `media-der`, `media-der-a`, `media-der-b` sont pris.

1ter. ⭐ **`a′(2) = 120`, et 180 est hors d'atteinte** — vérifié : avec
   `a′(x) = −30x² + 120x`, `a′(2) = 120`, et le maximum de `a′` sur `[0 ; 6]` est
   justement 120, en x = 2. E5 écrit 120 et son propos est intact (`a′(2) > 0`).
   ⚠️ `der-e4-e5` a signalé le chiffre 180 comme venant du § 4.4 : **il n'y est pas** —
   `grep` ne le trouve nulle part dans cette note, il était dans son brief seul. ⭐ Rien
   à corriger ici, et c'est justement ce qu'un rapport de fille ne prouve pas (§ 10.6) :
   la faute était réelle, sa LOCALISATION était fausse.

1quater. ⛔⛔ **`g_tangente` BORNE LA TANGENTE SYMÉTRIQUEMENT, ET UN SEGMENT TROP COURT
   EST PLAUSIBLE À TOUS LES INSTRUMENTS.** Trouvé par `der-e6-e8` sur E8 `02-idee`,
   **vérifié au chiffre près ici** : `_g_bornes_droite` calcule UN seul `dx`,
   `dx = min(demi, |(yr₁ − y_a) / p|, |(y_a − yr₀) / p|)`, puis pose les deux bouts à
   `a − dx` et `a + dx`. Avec un contact en (0 ; 0), une pente de 5 et une fenêtre
   `yr = (−0,6 ; 3,6)`, ça donne `dx = 0,120` — **une tangente de 0,24 de large EN
   TOUT**. ⭐ Bornée côté par côté elle ferait **0,720 à droite et 0,120 à gauche**, donc
   3,5 fois plus longue, sans sortir du cadre.
   ⛔⛔ **Et rien ne le dit** : ni `BORD`, ni `HORS-FENETRE`, ni `PLACE`, ni le dry run.
   Un segment trop court n'est pas un débordement — **seule l'image le sort**, ce qui en
   fait un défaut pour l'étape F et pas avant.
   ⭐⭐ **La leçon, et c'est la plus coûteuse de la série** : ce `min` n'est pas une
   étourderie, c'est la CORRECTION d'un autre défaut — la docstring du socle explique
   qu'une tangente de pente forte traversait le cadre, et borner en y l'a réparé.
   **Optimiser une mesure en a cassé une autre, en silence.**
   ⏳ **Le correctif nommé, pour le jour où le socle repart** : borner chaque côté avec le
   débordement que CE côté rencontre — à pente positive, le bout droit est limité par
   `yr₁` et le bout gauche par `yr₀` ; à pente négative, l'inverse. ⛔ Pas touché ici :
   seize épisodes sont mesurés sur ce socle. `der-e6-e8` a contourné sans y toucher
   (fenêtre descendue à −2,2, resserrée en t, triangle de pente abandonné sur cet écran).

1quinquies. ⭐⭐ **LES CARTES DE QUESTION SONT LE SEUL TEXTE QUI NE PASSE PAS PAR
   `lettres()` — DONC LEURS CHIFFRES SONT VRAIMENT AUDITÉS.** E7 a sorti cinq
   `AUDIT-ABSENT « 0 »` parce que la voix disait « zéro ». ⭐ **La règle d'écriture :
   dans un clip de QUESTION, tout entier qu'une carte affiche s'écrit EN CHIFFRES dans la
   voix.** ⛔ Et la bonne correction est côté VOIX, jamais en désarmant l'audit — c'est
   déjà la leçon du titre de S3 (§ 9.1).
   ⚠️ Noter que ça CONTREDIT en apparence la règle 8 du § 3 (« les entiers en chiffres,
   les fractions en mots ») : non, elle la confirme, et les cartes sont l'endroit où elle
   est mesurée.

1sexies. ⏳ **`pile()` rapetisse un bloc de gauche AVANT qu'on le repositionne, en
   silence.** `pile(morceaux, y, xl=XL)` passe par `col()`, qui borne la largeur à
   `BORD_X − XL` = 6,6 − 2,2 = **4,40**, la largeur de la colonne de DROITE. L'idiome de
   E1 pour un bloc de gauche — `gauche(pile([...], 0), y, xmax=6.2)` — subit donc le
   rétrécissement à 4,40 **avant** d'être déplacé, et rien ne le signale. `der-e6-e8` a
   une méthode d'épisode `pile_gauche` dans ses trois paysages ; ⏳ candidate pour le
   socle le jour où il repart, pas avant.

2. ⏳ **`_dans_cadre` emprunté avec les bornes du 16:9** dans `ln_ecrans_short.py` et
   `trigo_ecrans_short.py` — corrigé ICI, ⛔ **pas là-bas** (séries en production).
   Signalé au chef.
3. ⏳ **Les deux gardes « MARQUES » de `dry-derivation.sh` sont SUSPENDUS**, parce que
   « SANS MARQUES » est l'état normal tant qu'il n'y a pas de WAV. ⛔⛔ **À remettre en
   ÉCHEC le jour des WAV, dans le même geste que la pose de `fichier_marques`** : sinon
   un épisode dont on a oublié `fichier_marques` rendrait avec des `au_mot` ESTIMÉS, le
   dry run ne mesurerait plus rien, et rien ne le dirait.

### ⭐⭐⭐ 9.1bis LES SEIZE SONT ÉCRITS ET MESURÉS — 01/12/2026, ÉTAT FINAL DE L'ÉCRITURE

⛔ **Tout ce qui suit est mesuré sur l'état final par celui qui tient cette note, pas
recopié d'un rapport de fille** (§ 10.6). Les commandes sont au § 10.6 et au § 6.

| ce qu'on mesure | le chiffre | **sur combien** |
|---|---|---|
| les écrans des 16 journaux de dry run | **168/168** | 8 paysages à 15 + 8 shorts à 6 |
| BORD · SERRE · AUDIT-AVANCE · ABSENT · RETARD | **0 · 0 · 0 · 0 · 0** | les 16 journaux |
| ⛔⛔ **RECOUVREMENT · PLACE · HORS-FENETRE** | **2 · 5 · 1 — PAS zéro** | voir le § 9.1ter |
| temps de lecture, ⭐ contre la **RÈGLE** de 2,6 et non le seuil de 3,0 | **0 bloc**, pire **2,52** | **481 blocs · 168/168 écrans** |
| ancres `au_mot`/`au_fin` dans leur clip | **0 faute** · 478 ancres + 136 de socle | **16/16 épisodes lus** |
| `controler-maths-derivation.py` | **0 faute · 1 183 contrôles RECALCULÉS** | **16/16 épisodes** |
| · dont dérivées par différence centrée à h = 1e-6 | 193 | les 16, écrits ou non |
| · dont valeurs annoncées à l'élève, recalculées | **117** | **16/16 fichiers de voix couverts** |
| · dont caractères non-ASCII interrogés dans la police | **42 distincts** | **32 fichiers** |
| ⭐⭐ place de la bonne réponse, RECOMPTÉE sur les scènes | **A = 8 · B = 8 · C = 8** | **24 questions trouvées** |
| `fraicheur-derivation.py` | **0 journal périmé** | **16/16 paires** |

⭐⭐ **ET LE § 4.5 EST ENFIN UN CONSTAT** : le recompte sur les scènes donne exactement
A = 8 · B = 8 · C = 8 sur **24 questions écrites contre 24 annoncées**. Les deux comptes
se comparent maintenant terme à terme, et chaque lettre a été confrontée à sa case.

**Les étalons des quatre instruments, tous vus crier :** ancres **6/6** · temps de lecture
**6/6** · contrôleur de contenu **15/15** · fraîcheur **7/7**.

⛔⛔ **ET LE MODE, SANS QUOI LE DÉBIT NE VEUT RIEN DIRE** (§ 7) : mode PAROLE, **0 WAV,
0 marque**. Ce n'est pas le débit du film sonorisé. **La mesure qui compte reste à refaire
juste après les WAV, avant le premier HD.**

### ⛔⛔⛔ 9.1ter LE TABLEAU D'ÉTAT COMPTAIT CINQ FAMILLES, LE SOCLE EN ÉMET NEUF

⛔⛔ **C'est la faute la plus coûteuse de la journée, et elle a traversé TOUS les
rapports.** Toute la journée, l'état de la série a été annoncé « 0 défaut » — par les deux
filles d'écriture et par celui qui tient cette note — en comptant **cinq** familles :
`BORD`, `SERRE`, `AUDIT-ABSENT`, `AUDIT-AVANCE`, `AUDIT-RETARD`. **Le socle en émet au
moins neuf** : il sait aussi dire `RECOUVREMENT`, `PLACE`, `HORS-FENETRE` et
`HORS-CADRE`, et **aucun de ces quatre n'était dans une colonne du tableau**. Ils
n'étaient donc ni comptés, ni lus, ni rapportés — et ils étaient dans les journaux depuis
06:51.

⭐ Mesuré, ancré en début de ligne, sur les 16 journaux :

| marqueur | compte | ce que c'est |
|---|---|---|
| `AUDIT-TARD` | **82** | informatif : révélation carte par carte sur un écran de question |
| `PLACE` | **5** | l'étiquette a été posée à l'essai n° k sur n |
| ⛔⛔ `RECOUVREMENT` | **2** | **aucune place n'était libre : le texte est posé PAR-DESSUS** |
| ⛔ `HORS-FENETRE` | **1** | la courbe sort du cadre |

**Et E2 en porte sept sur huit** (`der_somme_produit_quotient.py`, écrit par la première
session d'écriture, arrêtée) :

```
e2:71   RECOUVREMENT etiq_courbe « C » : aucune des 5 places n'est libre (cote reduit ?)
e2:73   PLACE 01-situation etiq_courbe « C » : essai n° 5/5
e2:120  PLACE 02-idee triangle_dy « +6 € » : essai n° 2/3
e2:132  PLACE 02-idee triangle_dx « +1 » : essai n° 3/3
e2:134  RECOUVREMENT triangle_dy « +4 € » : aucune des 3 places n'est libre (cote reduit ?)
e2:136  PLACE 02-idee triangle_dy « +4 € » : essai n° 3/3
e2:354  HORS-FENETRE 05-appliquer : la courbe sort de [0 ; 12] sur 1/60, au pire f(4,00) = 13,45
```

Le huitième est sur S5 : `PLACE 01-image etiq_courbe « 4x − x² » : essai n° 2/6` — essai 2
sur 6, des options restaient, donc informatif. ⭐ **Lire un `PLACE` c'est lire k ET n** :
`5/5` et `3/3` veulent dire que le placeur était à bout, `2/3` et `2/6` non.

⚠️⚠️ **Et le § 6.1 disait exactement le contraire de ce que fait le socle** : « rien ne
surveille un texte écrit par-dessus une courbe ». **C'est faux — `RECOUVREMENT` le
surveille, il a parlé deux fois, et c'est le tableau qui ne l'écoutait pas.** La famille
que le § 6.1 nomme la plus fréquente (24 des 31 défauts de la série voisine) avait donc un
garde-fou qui criait dans le vide.

### ✅ E2 EST CORRIGÉ, ET LA COLLISION ÉTAIT LE SYMPTÔME D'UNE FIGURE FAUSSE

`6ab6fa3f2`, un seul fichier (`der_somme_produit_quotient.py`, +108 / −14), la voix **non
touchée**. ⛔ **Remesuré ici, ancré, sur ses 733 lignes de journal** : 15 ECRAN, et **0**
sur les neuf — BORD, SERRE, AUDIT-ABSENT, AUDIT-AVANCE, AUDIT-RETARD, HORS-FENETRE,
HORS-CADRE, PLACE, RECOUVREMENT — plus 8 AUDIT-TARD informatifs. Débit inchangé, pire
**2,52** sur 51 blocs.

⭐⭐ **ET LA VRAIE HISTOIRE N'EST PAS UNE COLLISION** : le triangle rouge « C ′(20) = 4 »
de `02-idee` était posé **sur la courbe BLEUE**, parce que `g_triangle_pente` lit `G.f` et
qu'aucun argument ne permet de changer le point de contact. Son A était donc (20 ; 120),
exactement celui du triangle bleu — d'où les deux « +1 » confondus (`PLACE 3/3`) et le
« +4 € » écrit par-dessus « +6 € » (`RECOUVREMENT`). ⛔⛔ **Et la voix disait le contraire
depuis 06:51** : « sur la courbe rouge, à 20 sandwichs, je monte de 4 ». **Les marqueurs
étaient le symptôme d'une figure qui contredisait sa propre narration**, et c'est
`RECOUVREMENT` — le garde-fou que le tableau n'écoutait pas — qui a fini par le dire.
⭐ Remède sans toucher au socle : une poignée d'épisode `snack_cout()` dont `f` est la
courbe des coûts, même géométrie (donc `c2p` identique), axes jamais ajoutés à la scène,
**et qui PARTAGE `G.etiquettes`** — ⭐⭐ *deux poignées avec deux registres séparés ne
verraient pas leurs étiquettes respectives : un garde-fou dédoublé est un garde-fou
désarmé.*

⭐ Et deux autres leçons du même épisode :
· `02-idee` a été **zoomé** (x ∈ [17 ; 24], y ∈ [90 ; 150]) parce que l'en-tête du fichier
  affirmait « le côté vertical est 6 fois plus long que l'horizontal, ce qui se voit très
  bien » — **vrai du RAPPORT, faux de la TAILLE** : sur la vue d'ensemble les deux côtés
  mesuraient **0,081 et 0,066** unité Manim, donc le triangle était un POINT. ⭐ Le § 4.1
  autorise un repère non orthonormé ; **il n'autorise pas une figure invisible.** Zoomé :
  0,714 et 0,420.
· le `HORS-FENETRE` de `05-appliquer` a été corrigé en **déplaçant le départ du tracé**
  (4,0 → 4,8), pas en montant la fenêtre : déplacer le départ ne touche aucune graduation,
  donc ne réveille pas le `BORD` que E2 avait déjà payé deux fois. ⭐ Et le seuil est
  **calculé** : `M(x) = 12` s'écrit `0,05x² − 10x + 45 = 0`, racine utile **4,606** ;
  `M(4,8) = 11,615`. Recalculé ici, exact, ainsi que l'écart maximal recette-coûts (35 € en
  x = 40) et les croisements (13,54 et 66,46).
⚠️ **Et une sixième morsure de la même famille, sur celui qui tient cette note** : son
premier contrôle de ce seuil est tombé faux parce qu'il a pris `0,05x² − 10x + 45` pour
`M(x)` elle-même au lieu de la forme polynomiale de `M(x) = 12`. **Nommer une source sans
la relire correctement**, encore.

### ⏳⏳ CE QUI RESTE SUR E2, ET QUI N'EST PAS UNE MESURE
⛔⛔ **`02-idee` est un écran entièrement REFAIT QUE PERSONNE N'A VU.** Le dry run ne
produit aucune image, et les six dégagements qu'elle a calculés (400 points par courbe,
boîtes mesurées dans la police) sont **du calcul, pas de l'œil**. ⭐ Deux étiquettes
frôlent **leur propre** courbe (« +4 € » à 0,068, « R » à 0,000), ce qui est le rôle de
`g_etiq_courbe` — liseré noir et `z_index 10` — donc nommé et laissé, pas tu.
### ✅✅ LA PLANCHE A ÉTÉ RENDUE ET REGARDÉE — LES CINQ POINTS SONT OUI

Planche `-ql` des deux écrans, suffixe `-b`, par une scène jetable **hors dépôt** qui
n'appelait que `situation()` et `idee()`. ⛔ Aucun fichier suivi touché, aucun HD, aucun
WAV, rien de poussé — vérifié ici : `git status` propre sur le territoire, 0 journal
périmé sur 16, aucun commit après `7eb1b0209` et `6ab6fa3f2`.

1. ✅ à **×4** : l'hypoténuse du triangle bleu EST la droite bleue, celle du rouge EST la
   courbe rouge. **La figure fausse est réparée, et c'est l'image qui le dit.**
2. ✅ les quatre étiquettes des deux triangles se lisent séparément, aucune ne mord un
   trait qui n'est pas le sien.
3. ✅ à **×9** : la courbe passe au-dessus de « +4 € » avec un noir franc entre elle et les
   glyphes ; elle frôle le coin de la boîte, pas les caractères — le liseré n'a pas eu à
   travailler.
4. ✅ **et c'est ce qui marche le mieux** : les deux triangles alignés verticalement, le
   même « +1 », et le vertical bleu visiblement plus haut que le rouge. *La soustraction
   des pentes se voit sans qu'on l'explique.*
5. ✅ « C » est loin de « R : 6x », dans le couloir entre les deux courbes.

### ⏳⏳ A. UN DÉFAUT PRÉ-EXISTANT QUE LA PLANCHE A SORTI, ET QUI RESTE OUVERT

⛔ **« R : 6x » de `01-situation` est TRAVERSÉ PAR LA COURBE ROUGE** — confirmé à ×8 : le
trait coupe le label sur le deux-points et **se lit comme une barre oblique**. Lisible
grâce au liseré, mais pas propre.
⛔⛔ **Aucun instrument ne peut le voir** : `_g_etiq` ne compare qu'aux TEXTES, et
l'étiquette est passée à l'essai n° **1** — donc pas de `PLACE`, pas de `RECOUVREMENT`,
rien. ⭐ **PRÉ-EXISTANT** (x = 50 depuis 06:51), il n'était dans aucun des 7 marqueurs, et
il n'a **pas** été corrigé : l'ordre était de nommer sans corriger à l'œil. ⏳ **À trancher
par celui qui tient la note**, avant le HD de E2.

### ⛔⛔ B. ET LE CALCUL DE DÉGAGEMENT A ÉTÉ RETIRÉ EN PARTIE — LA SEPTIÈME DU JOUR

`der-e6-e8` **retire elle-même** un de ses six chiffres — ⚠️ **et elle l'a retiré DEUX
FOIS, la seconde allant plus loin que la première.** La cause est la même : elle avait
modélisé `next_to(point, DOWN+RIGHT, buff)` comme un décalage de `buff` + demi-boîte, **et
ce n'est pas ça pour une direction diagonale sur un POINT**.

| ce qu'elle a annoncé | puis corrigé | puis mesuré sur le mobject POSÉ |
|---|---|---|
| « C » **sous** la courbe des coûts, à **0,197** | « C » **au-dessus**, dans le couloir | ⭐ « C » est **POSÉE DESSUS**, comme « R » — et le seul chiffre utile est **0,220**, son dégagement contre l'**autre** courbe |

⛔⛔ **Le premier chiffre était donc faux de deux façons — de côté ET de valeur — et la
première rectification n'en corrigeait qu'une.** ⭐ Ce qui a fini par trancher n'est pas un
raisonnement plus fin : c'est d'avoir **lu le mobject que le socle avait posé** au lieu de
modéliser ce qu'il allait poser. `g_etiq_courbe` pose le nom d'une courbe SUR elle — donc
« dessus » n'était pas un défaut à expliquer, c'était le comportement à constater.
⭐ La conclusion tenait — « C » est dégagé, l'image le prouve — mais **le nombre décrivait
une place que le socle n'a pas choisie**. ⛔ **Des six dégagements, seuls les quatre des
étiquettes de triangle valent** : leurs ancres sont des SEGMENTS, et l'image les confirme.
⭐⭐ **LA LEÇON, ET C'EST LA MEILLEURE DE LA JOURNÉE : un calcul qui MODÉLISE le placement
du socle au lieu de le lui DEMANDER est une seconde implémentation — et deux
implémentations divergent en silence.** Le dégagement se mesure sur le mobject que le socle
a réellement posé, ou il ne se mesure pas. C'est exactement ce que la planche a tranché, et
c'est pour ça qu'elle valait son rendu.

### ✅✅ 9.1ter-bis « R : 6x » EST CORRIGÉ ET VU À L'IMAGE — E2 EST FINI (01/12, 08:31)

Le défaut laissé ouvert au § A ci-dessus a été **tranché par la troisième relève** (c'est
une correction dans un territoire, pas une décision de série : elle n'est pas montée au
chef) et corrigé par `der-e6-e8`, commit **`681d265b3`**, un seul fichier, **voix non
touchée**.

#### ⭐⭐ ET CE N'ÉTAIT PAS UN DÉPLACEMENT : AUCUNE ABSCISSE NE SAUVAIT L'ÉTIQUETTE

C'est démontré, pas essayé. Le socle pose la boîte en haut à droite de (a ; 6a), donc elle
couvre x ∈ [a + 1,5 ; a + 13,9] sandwichs en démarrant 10,9 € au-dessus de la droite : il
faudrait **C(a + largeur) < 6a + 10,9**. Avec « R : 6x » (boîte de **1,0** unité) cela
s'écrit `0,05a² − 2,61a + 71,6 < 0`, **de discriminant −3003 : vrai pour AUCUN a.** Les
deux courbes ne s'écartent jamais de plus de 35 € (0,39 unité, en x = 40) et la boîte en
demandait 0,37.
⭐ **Le levier était donc la LARGEUR, pas la place.** L'étiquette devient « **R** » seule
(0,26 unité) : la même inéquation devient `a² − 70,6a + 893 < 0`, vraie de x = 16,5 à
x = 54,1, et on pose à **x = 40**, là où l'écart est maximal. ⛔ Rien n'est perdu :
« R(x) = 6x » est écrit en toutes lettres dans la colonne, et `02-idee` nommait déjà cette
courbe « R ».

#### LA PREUVE, ET ELLE EST UNE IMAGE — PAS UN COMPTEUR

⛔⛔ **Le dry run ne prouve RIEN ici, et les deux sessions en sont d'accord.** Mon propre
« 0 sur les douze familles » (dry run de 08:35:26, suffixe `-r3`) ne dit que ceci :
*aucun marqueur neuf n'est apparu*. L'étiquette passait à l'essai n° 1 **avant** la
correction aussi, donc le même zéro sortait d'un état fautif.

Ce qui prouve, c'est le zoom ×8 sur une planche `-ql` rendue **après** la modification, et
la chaîne d'horodatage a été donnée pour qu'elle soit vérifiable :

```
source  der_somme_produit_quotient.py  modifiee 08:29:51
video   PlancheE2b.mp4                 rendue   08:31:08   <- APRES la modif
image   e2b-01-situation.png                    08:31:11
zoom x8 zoom-01b-R.png                          08:31:12
git diff HEAD -- der_somme_produit_quotient.py  : vide
```

Ce que l'image montre : la droite **bleue** — *sa propre courbe* — passe en travers du
« R », ce qui est **voulu** (`g_etiq_courbe`, liseré noir, `z_index 10`) ; et la courbe
**rouge** passe entièrement en dessous et à droite, « un couloir noir franc large d'environ
la hauteur du R ». Avant, ce même trait coupait le label sur le deux-points.

#### ⭐⭐ ET CELUI QUI TIENT CETTE NOTE A REGARDÉ LES DEUX IMAGES LUI-MÊME

⛔ **Un rapport de fille n'est pas une preuve** (§ 10.6) — et ici la règle mordait
vraiment, parce qu'aucun compteur ne pouvait la remplacer : **il n'y avait rien à
remesurer, il n'y avait qu'à regarder.** Les PNG sont dans le scratchpad de `der-e6-e8`,
hors dépôt, et les deux ont été ouverts ici :

| fichier | heure | ce que j'y vois |
|---|---|---|
| `zoom-01-R6x.png` | **08:14**, avant | ⛔ **pire que ce qui avait été rapporté.** Le trait rouge coupe en diagonale exactement sur le deux-points : à ce zoom **on ne lit pas « R : 6x » traversé, on lit « R/6x »** — une fraction. Ce n'était pas « déchiffrable mais pas propre », c'était un autre symbole |
| `zoom-01b-R.png` | **08:31**, après (source modifiée à 08:29:51) | ✅ le « R » est net et plein ; la courbe **rouge** passe nettement en dessous et à droite, séparée par un couloir noir franc d'environ une hauteur de R ; seule la droite **bleue** — *sa* courbe — touche le glyphe par le coin haut-droit, et le liseré noir se voit autour des lettres |

⭐ **La correction est donc vérifiée par deux paires d'yeux, pas par deux compteurs.**
⚠️ Et l'avant/après valait mieux que l'après seul : c'est en voyant le « R/6x » qu'on
mesure ce qu'un défaut invisible à douze familles de marqueurs peut valoir à l'écran.


#### L'ÉTAT DE E2, REMESURÉ PAR CELUI QUI TIENT CETTE NOTE

| | | sur combien |
|---|---|---|
| écrans | **15/15** | 1 journal |
| les sept défauts francs | **0** (BORD · AUDIT-ABSENT · RECOUVREMENT · HORS-CADRE · AMBIGU · BAS · SERRE) | 12 familles lues |
| les quatre à lire | **0** (HORS-FENETRE · RETARD · PLACE · AUDIT-AVANCE) | idem |
| `AUDIT-TARD` | **7**, et non 8 — ⭐ **un de moins, et c'est cohérent** : « R : 6x » portait un « 6 » audité, « R » ne porte plus de chiffre | informatif |
| temps de lecture | **2,52**, inchangé — `g_etiq_courbe` est dans `ETIQUETTES_DE_FIGURE`, ses chaînes sont écartées de la lecture | 51 blocs · 15/15 écrans |
| fraîcheur | **0 journal périmé sur 16** | 16 paires |

⭐ **Et `der-e6-e8` a rendu sans toucher à rien de partagé**, en utilisant le levier neuf :
`MEDIA_SUFFIXE=-b` **et** `JOURNAUX=<dossier jetable hors dépôt>`, donc `dry-derivation/`
est resté intact pendant le dry run des seize. C'est exactement ce pour quoi ce levier a
été ajouté.

### ⚠️⚠️ ET UNE FAUSSE ALERTE QUI MÉRITE SA LIGNE : « BUSY » N'EST PAS UN ÉTAT

`der-e6-e8` a signalé — de bonne foi, et c'était le seul risque réel qu'elle voyait —
**deux relais vivants et occupés en même temps**, donc deux Manim dans le même `media_dir`
et deux dry runs écrivant l'un par-dessus l'autre dans les journaux partagés. ⛔ **C'était
faux**, et vérifié de deux façons :
· `list_sessions` : **toutes** les sessions de la famille sont à l'arrêt, et
`derivation-reprise` s'est arrêtée à **08:18:30** — mon dry run a commencé à **08:26:13** ;
· le dry run a rendu **168/168 écrans** : un cache corrompu sort un épisode « à 5 écrans
sur 15 », pas à 15.
⭐ **La cause de l'erreur, et c'est elle qui est utile** : elle a lu « busy » dans un
`ListAgents`, qui est un **instantané** — pas un état qui dure. Entre sa lecture et mon
rendu, la session avait fini. ⛔ **Un « busy » lu dans une liste ne dit pas qu'un Manim
tourne** : ce qui le dit, c'est `tasklist | grep python` au moment de lancer, et c'est ce
qui a été fait avant chacun des deux dry runs (0 processus les deux fois).
⚠️ **Mais la prudence, elle, était juste** : elle a pris un suffixe et détourné ses
journaux au lieu de supposer. **Une fausse alerte qui coûte un suffixe ne coûte rien ; une
vraie qu'on ignore coûte un épisode à 5 écrans sur 15.**

### ⭐⭐⭐ 9.1quater LA GARDE LIT LES DOUZE FAMILLES, ET LES SEIZE SONT REMESURÉS
### (01/12, dry run de 08:26:13 à 08:30:58 — troisième relève, suffixe `-r3`)

⛔ **Tout ce qui suit est mesuré, pas relu** : un vrai dry run des seize, pas un
recomptage de vieux journaux. Et chaque chiffre porte **l'heure de sa mesure**, parce
qu'une fille écrivait pendant ce temps (voir la dernière ligne du tableau).

#### ⛔⛔ D'ABORD : LE « NEUF » DU § 9.1ter EST FAUX, ET C'EST QUATORZE

Le § 9.1ter annonce que « le socle en émet au moins neuf ». ⭐ Le « au moins » était
prudent et il avait raison de l'être. **Mesuré sur 24 fichiers de source** — les deux
socles, `manim/canvas_proportion.py` (qui porte `BORD` et les trois `AUDIT`), les 16
épisodes et trois modules de base — **le code émet QUATORZE familles** :

```
AMBIGU · AUDIT-ABSENT · AUDIT-AVANCE · AUDIT-TARD · BAS · BORD · ECRAN · HORS-CADRE
HORS-FENETRE · MARQUES · PLACE · QUESTION · RECOUVREMENT · RETARD
```

**Les six que le tableau ne lisait pas** étaient `RECOUVREMENT`, `PLACE`,
`HORS-FENETRE`, `HORS-CADRE`, **`AMBIGU`** et **`BAS`** — ⚠️ les deux dernières
n'avaient été nommées par personne. ⭐ `AMBIGU` dit qu'un extrait est présent deux fois
dans un clip, donc que `find` vise la première occurrence et que **l'objet s'affiche en
avance** ; `BAS` dit qu'un bloc descend sous −2,15 et **mordra Ti Margo**. Ni l'une ni
l'autre n'est informative.

#### ⛔⛔ ET UN FAUX TÉMOIN QUI ÉTAIT, LUI, DANS LE TABLEAU : `SERRE`

`SERRE` **était** compté — et **aucun socle de cette série ne l'émet** : ses deux seuls
`print` sont dans `manim/poste2/trigo_ecrans.py` (la série sinus) et
`manim/scripts/5e/5e_volume_assemblage.py`. Mesuré deux fois, par deux instruments
distincts qui concordent. ⛔ **Son zéro figurait donc dans tous les rapports de la série
comme un acquittement, sans avoir jamais rien regardé.** C'est l'autre moitié de la
faute du 01/12, et elle est plus sournoise : une famille absente se repère en relisant le
socle, un faux témoin se lit comme une bonne nouvelle.
⭐ Il reste compté (coût nul, et le garde n° 3 le reclassera si un socle l'apprend), mais
**le récapitulatif le dit « SANS EMETTEUR »** au lieu de laisser lire son zéro.

#### CE QUE LA GARDE FAIT MAINTENANT — `manim/poste2/dry-derivation.sh`

1. ⭐⭐ **Elle imprime le compte de familles lues, avec son dénominateur.** C'est
   l'absence de ce compte qui a laissé le trou invisible une journée entière.
2. ⭐ **Sa ligne de sortie est construite par une BOUCLE sur une table déclarée**, pas
   par des colonnes nommées à la main — voir la leçon ci-dessous, qui est la mienne.
3. ⭐ **Elle lit `PLACE` comme k ET n** : « 3/3 » dit que le placeur était à bout (un
   défaut), « 2/6 » qu'il restait des options (informatif). C'est la seule lecture juste.
4. ⭐⭐ **Deux gardes empêchent le trou de se recreuser** : une famille **inconnue** dans
   un journal fait crier ; et une famille **émise par le code et absente de la table**
   fait crier — `bash manim/poste2/dry-derivation.sh --familles`. ⛔⛔ **Seul le second
   aurait attrapé la faute du 01/12 AVANT qu'elle coûte quelque chose** : le premier ne
   voit une famille que le jour où elle se déclenche.
5. ⭐ **`RELIRE=1`** recompte un journal **sans relancer Manim** (pour étalonner, et pour
   remesurer sans mettre un rendu en vol), et ⛔ **il CRIE si le journal manque** au lieu
   de replier sur zéro. 6. **`JOURNAUX=<dossier>`** détourne les journaux, ce qui rend la
   garde étalonnable **sans salir l'état que d'autres sessions écrivent**.

#### ⭐⭐ ET L'ÉTALON, QUI N'EXISTAIT PAS — `manim/poste2/etalon-dry-derivation.sh`

⛔ Les commentaires de la garde citaient « *`manim/poste2/etalon-dry-derivation.sh` le
prouve sur la ligne exacte* » depuis le 30/11. **Le fichier n'existait pas.** Encore un
nom cité sans relecture, comme le `controler-derivation.py` du § 4.5 et comme le 180 du
§ 4.4. Il existe : **28 cas au vert sur 28** — les douze familles vues crier une par une,
l'état intact vu se taire, le journal absent vu refuser de replier sur zéro, l'argument
inconnu vu refuser (code 2).

⛔⛔ **ET LA CONTRE-ÉPREUVE, PARCE QU'UN ÉTALON AU VERT DU PREMIER COUP NE PROUVE RIEN.**
Premier essai : j'ai retiré quatre familles de la table. La garde n'est pas devenue
borgne — elle a **planté** (clé de tableau associatif absente sous `set -u`) et l'étalon
a rougi vingt fois. **Je n'avais testé qu'une garde CASSÉE**, et j'allais en conclure que
l'étalon détectait une garde BORGNE : *mesure juste, phrase fausse*.
⭐ Deuxième essai, propre : `RECOUVREMENT` laissée **déclarée** (donc comptée et
affichée) mais sortie des défauts francs. La garde tourne, affiche « RECOUVREMENT 1 » et
conclut « **OK** » — une vraie borgne. L'étalon rougit sur **ce seul cas**, celui qui doit
l'être.
⭐⭐ **Et cette contre-épreuve a trouvé une faute chez moi, pas chez la garde** : ma ligne
de sortie nommait ses douze colonnes **à la main**, à côté d'une table qui, elle, savait.
Mon propre commentaire promettait qu'ajouter une famille à la table suffisait à la faire
« compter, lire **et** rapporter » — et c'était faux pour la troisième. **C'est la faute
du 01/12 sous une autre forme : une liste tenue à la main à côté d'un registre.**

#### LES SEIZE, REMESURÉS — ⛔ ET CE SONT CES CHIFFRES QUI VALENT, PAS CEUX DU § 9.1bis

| instrument | ce qu'il rend | **sur combien** |
|---|---|---|
| `dry-derivation.sh`, garde élargie | **0 défaut franc** · **1 ligne à lire** | **168/168 écrans · 16/16 épisodes · 12 familles émises lues sur 12** |
| · et le détail des sept défauts francs | BORD 0 · AUDIT-ABSENT 0 · RECOUVREMENT 0 · HORS-CADRE 0 · AMBIGU 0 · BAS 0 · SERRE 0 | les 16 journaux |
| · la seule ligne à lire | `PLACE 01-image etiq_courbe « 4x − x² » : essai n° 2/6` sur **S5** — ⭐ 2 sur 6, quatre places restaient : **informatif** | 1 sur 16 |
| `dry-derivation.sh --familles` | **0 famille émise hors de la table** | **24 fichiers de source · 14 familles trouvées** |
| `etalon-dry-derivation.sh` | **28 au vert**, et **vu rougir** sur une garde borgne fabriquée exprès | **28/28** |
| `ancres-derivation.py` | **0 faute** · 478 ancres `au_mot`/`au_fin` dans leur clip + 136 de socle | **16/16 épisodes** |
| `ancres-derivation.py --etalon` | il voit le mauvais clip **et** ne crie pas à tort | **6/6** |
| `temps-de-lecture-derivation.py` | ⭐ **0 bloc au-dessus de la RÈGLE de 2,6** (ni du seuil de 3,0) · pire **2,52** · les cinq pires : 2,52 · 2,52 · 2,51 · 2,43 · 2,27 | **481 blocs · 168/168 écrans** |
| `temps-de-lecture-derivation.py --etalonner` | il crie à **10,91** sur le bloc déplacé, muet à sa vraie place | **16 cas réels** |
| `controler-maths-derivation.py` | **0 faute · 1 183 contrôles RECALCULÉS** | **16/16 épisodes** |
| · dont dérivées par différence centrée à h = 1e−6 | 193 | les 16 |
| · dont valeurs annoncées à l'élève, recalculées | **117** | **16/16 fichiers de voix couverts** |
| · dont caractères non-ASCII interrogés dans la police | **42 distincts** | **32 fichiers** |
| `controler-maths-derivation.py --etalon` | chaque faute a sonné, l'intact est resté muet | **15/15** |
| ⭐⭐ place de la bonne réponse, **par DEUX instruments** | **A = 8 · B = 8 · C = 8** — le contrôleur sur les *scènes*, et les lignes `QUESTION` des *journaux* indépendamment | **24 questions**, les deux fois |
| `fraicheur-derivation.py` | ⚠️ **1 journal périmé : `e2`** | **16/16 paires** |

⚠️⚠️ **ET LE PÉRIMÉ EST VOULU, IL N'EST PAS UNE ALERTE** : `der-e6-e8` corrige
`01-situation` de E2 sur mon ordre (le « R : 6x » traversé par la courbe, § A ci-dessus).
Sa scène est passée à **08:29:51**, mon journal datait de **08:27:02** — donc **E2 est à
remesurer quand elle rend**, et lui seul. ⭐ *Un chiffre pris pendant que des sessions
écrivent porte l'heure de sa mesure, ou il ne vaut rien* — c'est la troisième fois que
cette série le paie, et cette fois c'était prévu.

⛔⛔ **ET LE MODE, SANS QUOI AUCUN DÉBIT NE VEUT RIEN DIRE** (§ 7) : mode PAROLE, **0 WAV,
0 marque**, chaque bloc daté de l'ouverture de son écran. Ce n'est **pas** le débit du
film sonorisé. **La mesure qui compte reste à refaire juste après les WAV, avant le
premier HD.**

### ⭐⭐⭐ 9.1quinquies LE TROU MESURÉ SUR LES QUATRE SÉRIES — ⛔ MESURÉ, RIEN CORRIGÉ

⛔ **Décision du chef, 01/12 : mesurer les voisines, ne RIEN y corriger.** Elles sont en
production. Aucun fichier de scène, aucun socle, aucun contenu touché.
⭐ L'instrument est **`manim/poste2/familles-marqueurs.py`** — il ne rend **aucun Manim**,
il lit des sources et des journaux déjà écrits. Étalon : **10 cas sur 10**.

| série | familles de SIGNAL **lues / émises** | sources · journaux lus | non lues | **tombé dedans** |
|---|---|---|---|---|
| **dérivation** | ✅ **11 / 11** | 19 · 16 | — | — |
| **logarithme** ⚠️ en production | ⛔ **5 / 9** | 15 · 12 | `AMBIGU` · `BAS` · `RECOUVREMENT` · `VALEUR-AXE` | ⛔ **3 marqueurs** — ✅ **tous lus et clos**, aucun défaut |
| **sinus-cosinus** | ⛔ **6 / 8** | 11 · 8 | `AMBIGU` · `BAS` | ✅ **0** sur 8 journaux |
| **TVI** | ✅ **5 / 5** | 6 · 5 | — | — |

#### LA LECTURE DES TROIS MARQUEURS DU LOGARITHME — ⏳ UN SEUL EST UN POINT OUVERT

| | lecture | pourquoi |
|---|---|---|
| `VALEUR-AXE` ×2 (`e1-ln_definition`, `e4-ln_equation_inequation`) | **informatifs** | « essai n° **2/4** » : deux places restaient, et `ln_ecrans.py:889` n'ajoute son « ⚠️ DE L AUTRE COTE DE L AXE » qu'à partir de l'essai 3 — il ne l'a pas ajouté |
| ✅ **`BAS` ×1** (`e1-ln_definition`) | ✅ **CLOS le 01/12 — la condition n'est PAS remplie** | « le bloc descend à **−2,77**, sous −2,15 — il mordra Ti-Margo **SI sa droite dépasse 5,3** ». ⭐ Sa droite s'arrête à **≈ −4,2** (21 % de la largeur) contre les **5,3** annoncés (87 %) : **plus de neuf unités** le séparent de Ti-Margo, qui est à l'extrême droite. **Aucun contact.** |

#### ✅✅ ET IL A ÉTÉ TRANCHÉ SANS RIEN RENDRE — PAR L'IMAGE QUI EXISTAIT DÉJÀ

⭐⭐ **La planche n'a pas été refaite : c'est le HD EN PRODUCTION qui a répondu.** Il porte
les mêmes instants que le dry run (écart mesuré **0,34 s**), et le journal situait le
marqueur entre `07b-reponse` (t = 301,33) et `08-rediger` (t = 336,27) — trois images
extraites à **310, 320 et 330 s** ont suffi.

**Ce que l'image montre** : le bloc est « une horizontale, même très basse, coupe ln en UN
seul point », posé en bas à gauche sous le graphe, sur trois lignes courtes. Sa droite
s'arrête à **≈ −4,2** en unités Manim, soit **21 %** de la largeur de l'écran, là où le
socle annonçait la morsure à partir de **5,3** — **87 %**. Ti-Margo est à l'extrême droite,
à côté des propositions : **plus de neuf unités** séparent les deux.
✅ **Aucun contact, rien à corriger sur une vidéo que des élèves regardent.**

⭐⭐ **ET C'EST UNE MÉTHODE, PAS SEULEMENT UN RÉSULTAT — à garder pour le prochain
marqueur conditionnel :** un marqueur qui dit « X **SI** Y » ne se tranche **ni par son
seuil, ni par un re-rendu**, mais par **l'image déjà rendue**. Le journal donnait la
hauteur et pas la largeur ; le chemin le plus court n'était pas une planche neuve, c'était
le HD qu'on avait déjà.
⚠️ **Et il n'a rien coûté QUE parce que le journal était resté sur le disque.** Ce sont les
traces gardées qui permettent de rejuger plus tard — c'est l'argument qui vaut mieux que
« on ne sait jamais » pour ne pas faire le ménage dans `dry-*/`.

#### ⛔⛔ ET LA FAUTE QUI AVAIT CACHÉ CES TROIS MARQUEURS : UN REPLI, ENCORE

Le premier relevé du logarithme concluait « aucun marqueur ». ⭐ Le chef a trouvé pourquoi,
et c'est la même faute d'un cran plus bas : sa commande finissait par
`| paste -sd+ | bc || echo 0`, et **`bc` n'existe pas sur cette machine**. La panne tombait
dans le repli, **qui imprimait `0`**. L'instrument n'avait pas compté zéro, **il n'avait
RIEN compté** — et `bc: command not found` était déjà apparu une heure plus tôt dans la
même session.
⭐⭐ **Le défaut n'est pas `bc`, c'est le repli qui fabrique le résultat rassurant quand
l'outil tombe.** Troisième fois en deux jours : le script jetable qui rendait
« 0 BORD · 0 SERRE » sans rien lire, la branche de secours qui donnait le bon 168/168
pendant que la principale ne matchait rien, et celle-ci. **Un instrument doit échouer
bruyamment, jamais rendre un zéro.**

#### ✅ `SERRE` EST RETIRÉE DE LA GARDE DE LA DÉRIVATION

⛔ Elle y était comptée et **aucun socle de cette série ne l'émet**. Son zéro figurait dans
tous les rapports comme un acquittement sans avoir jamais rien regardé. ⭐ **Un faux témoin
coûte plus cher qu'un témoin absent** : une famille manquante se trouve en relisant le
socle, un zéro rassurant ne se cherche pas.
⭐⭐ **Et le retrait ne crée aucun angle mort** : si un socle apprend `SERRE` un jour,
`--familles` criera « FAMILLE ÉMISE ET NON DÉCLARÉE ». La protection ne vient plus d'un
compteur qu'on espère utile, mais d'un contrôle qui compare le **code** à la table.
L'étalon le vérifie en deux cas et passe de 28 à **29 cas au vert**.
⚠️ `SERRE` est **aussi** un faux témoin chez le logarithme — ⛔ **pas touché** : voisine.

#### ⛔⛔ ET DEUX FAUTES DE CET INSTRUMENT, TROUVÉES PAR SON PROPRE ÉTALON

1. Il annonçait **onze** familles « non lues » sur la dérivation — dont `AUDIT-ABSENT`, sur
   la garde qu'on venait justement d'élargir. Il cherchait des `grep -c "^X "` **nommés**,
   alors que la garde neuve déclare ses familles dans une **table** et boucle dessus.
   ⭐ **Un instrument qui ne voit pas comment on lit conclut qu'on ne lit pas** : c'est la
   faute qu'il traque, retournée — au lieu d'un zéro qui acquitte sans regarder, un cri qui
   accuse sans regarder. Les deux viennent d'avoir **supposé la forme** de ce qu'on mesure
   au lieu de la lire.
2. ⛔ Pour TVI il imprimait « 1 source ABSENTE » **puis concluait** « ✅ toutes les familles
   émises sont lues » deux lignes plus bas — **un ✅ posé sur son propre aveu.** Une source
   absente empêche désormais de conclure, et c'est un cas d'étalon. Le socle de TVI était
   dans `manim/poste2/`, pas dans `scripts/` : une fois trouvé, TVI passe de « 4/4 avec une
   source manquante » à **5/5 réel**.

#### ⏳⏳ CE QUI RESTE À FAIRE, ET QUI N'EST PAS FAIT

⛔ **Le PORTAGE des trois pièces dans les gardes de `logarithme`, `sinus-cosinus` et
`TVI`** — la table déclarée, le compte de familles imprimé, les deux gardes anti-rechute,
plus `RELIRE=1` et `JOURNAUX=`. ⚠️ **La mesure est faite, le portage ne l'est pas** : il
revient à la relève suivante, et le chef l'a demandé.
⭐ **Le modèle est `manim/poste2/dry-derivation.sh`** et son étalon ; chacun se recopie en
une dizaine de minutes par série. ⛔ **Et chaque garde neuve a son étalon, vu crier avant
qu'on croie son silence** — condition posée par le chef, non négociable : les trois séries
sont en production.
⭐ `familles-marqueurs.py` dit à tout moment où on en est : relancé après chaque portage,
il doit faire passer la série à **n/n**.

### ⛔⛔ ET DEUX INSTRUMENTS JETABLES QUI ONT MENTI, DONT UN QUI A RENDU UN ZÉRO FAUX

**1. Un `grep` non ancré sur-compte.** `grep -oE "BORD"` sur les journaux rend un `BORD`
qui n'existe pas : c'est le mot **« D'ABORD »** dans le texte de E3
(`"g∘f :  f agit D'ABORD"`). ⭐ **Ancrer le `^`**, toujours — le § 6 le disait déjà pour le
sous-comptage, il vaut aussi pour le sur-comptage.

**2. Un script jetable a rendu « 0 BORD · 0 SERRE » en ne lisant RIEN.** Le
récapitulatif par épisode (`ecrans 15/15 bords 0 serre 0 …`) est imprimé sur la SORTIE
STANDARD du dry run, **il n'est pas dans le journal `.txt`**. Un script qui cherchait
`ecrans\s+(\d+)/(\d+)` dans le `.txt` ne trouvait donc jamais rien, et tous ses
compteurs valaient 0 par défaut. ⛔⛔ **La première version avait un repli
(`txt.count("ECRAN")`) qui rendait le bon 168/168 — par la branche de secours, pendant que
la branche principale ne matchait rien.** Le nombre était juste et le chemin était mort :
c'est une « mesure juste, phrase fausse » parfaite, et c'est la deuxième version, écrite
SANS repli, qui a rendu un 0 franc et a tout révélé.
⭐⭐ **La leçon : un repli qui rattrape une mesure cache que la mesure ne marche pas.**
⭐ Et les écrans, eux, se comptent bien dans le journal : `grep -cE "^ECRAN"` donne
**168/168** sur les 16.

### ⚠️ ET UN PIÈGE D'EXÉCUTION : UN DRY RUN DÉTACHÉ PAR `&` EST TUÉ À MI-COURSE

Lancer `nohup bash -c '… dry-derivation.sh e5' &` rend **immédiatement, code 0**, la
notification annonce « completed », et le Manim est tué en route. Mesuré : le `.log` s'est
arrêté à 07:56:42 à moitié écrit, et **le `.txt` n'a jamais été produit**. ⭐ Les deux
shorts lancés de la même façon avaient survécu — ils finissent en quelques dizaines de
secondes, un paysage non. ⛔ **Un dry run se lance sans `&` et sans `nohup`.**
⭐⭐ Et c'est l'instrument de fraîcheur qui a protégé la mesure : il a continué à signaler
`e5` comme périmé, parce que le `.txt` n'était pas là. Un code de sortie n'est pas une
mesure.

### ⭐⭐ ET DEUX CHOSES QUE LA SÉRIE A APPRISES EN SE FAISANT MESURER

**1. Un journal de dry run plus vieux que sa scène décrit un souvenir.** Les 28 journaux
ont été datés un par un : **deux étaient périmés** — `e6` avait sa scène modifiée 30 s
après son dry run, `s2` sa voix 15 s après. Et les marges des autres allaient de **7 s** à
1 107 s : tout le monde lance le dry run, puis continue d'éditer. ⛔ Aucun instrument ne
le voyait : `dry-derivation.sh` récapitule les journaux sans regarder leur âge, les deux
autres relisent les scènes et ignorent les journaux. D'où
**`manim/poste2/fraicheur-derivation.py`** (commit `4b62e7e4b`), qui date les 16 paires
journal / scène / voix **et les deux socles**.
⭐⭐ Et son contrôle de socle, ajouté en l'attendant muet, a trouvé **`s1`** : son journal
précédait de 106 s la modification de `der_ecrans_short.py`, donc son `6/6` et son
`0 BORD` décrivaient le socle **d'avant `rect_produit`**. Les trois (`e6`, `s1`, `s2`) ont
été remesurés ; il reste **0 périmé sur 16**.
⚠️ Et deux passages de cet instrument à 30 s d'écart se sont contredits sur `s2`, parce
que son journal s'écrivait entre les deux : **un chiffre pris pendant que des sessions
écrivent porte l'heure de sa mesure, ou il ne vaut rien.** Ce n'était pas une faute de
l'outil.

**2. Les journaux de dry run ne sont ni suivis ni ignorés, et c'est voulu.**
`manim/poste2/dry-derivation/` sort en `??` pour toutes les sessions. ⛔ Ils ne sont PAS
dans `.gitignore` — vérifié : `git check-ignore` sur un fichier du dossier ne rend rien,
et aucun commit ne les a jamais suivis. ⚠️ **Et `git check-ignore -v` sur le chemin AVEC
un slash final rend un faux positif**, en désignant une ligne VIDE du `.gitignore`
(`.gitignore:147:`) : c'est `git status`, qui les donnait en `??`, qui a démenti. ⭐ Deux
instruments qui se contredisent, voilà ce qui a sauvé la lecture.
⛔ **Décision : on n'y touche pas.** Les `media-*`, eux, SONT ignorés, donc la maison a
bien une convention et les journaux y échappent — mais `.gitignore` est un fichier
partagé, hors du territoire de cette série, et le poste 1 fusionne. ⏳ Une ligne à
proposer à qui tient `.gitignore`, pas à prendre soi-même.

### 9.2 Ce qui reste, dans l'ordre exact

1. ✅ **E1, E2, E3 et S1, S2, S3 sont faits** — l'état mesuré est au § 9.1.
2. ⏳ **E4 à E8 et S4 à S8**, un épisode à la fois : la voix
   (`manim/voix/terminale-der-*.json`), puis la scène, puis `ancres-derivation.py`,
   puis le dry run, puis le temps de lecture. ⛔ Jamais un lot.
   ⚠️ Pour un short : `-r 480,854` au rendu, et Manim range dans `854p15` (il nomme
   d'après la HAUTEUR) — `dry-derivation.sh` le sait déjà.
3. **Le dry run des seize**, et le temps de lecture sur les seize.
4. ⏳ **Puis, et seulement sur la parole du chef** : les voix à faire valider, les WAV
   (⛔⛔ `-Debit -6` AUX DEUX ÉTAPES — à la génération du WAV *et* à celle des marques,
   sinon les marques datent une autre voix que le WAV, tous les `au_mot` glissent et
   aucun outil ne le dit), les planches, les HD un par un.

### 9.3 Les commits

| commit | ce qu'il porte |
|---|---|
| `78170eed8` | les deux socles (`der_ecrans.py`, `der_ecrans_short.py`) |
| `e24495375` | E1 + les trois instruments (`ancres-derivation.py`, `temps-de-lecture-derivation.py`, `dry-derivation.sh`) |
| `dc548c256` | S1, E2, S2 + `rect_produit` dans les deux socles |
| `4b0680ebf` | E3, S3 |
| `afc664dfb` | la note : l'état mesuré des six, et la règle de la phrase de fin |

⛔ **Par chemin explicite, jamais `git add -A`** : plusieurs sessions travaillent dans ce
dépôt en même temps.

⚠️ **Et un message de commit passe par le shell** : dans `17ceb8576`, un nom entre
accents graves a été **avalé** (« 02-idee n'a PAS de triangle de pente. ␣ coupe la
tangente… »), et la branche avait déjà avancé, donc pas d'amende possible. ⭐ Le
raisonnement complet est dans l'en-tête de `der_defi.py`. ⛔ **Écrire le message par un
`heredoc` à délimiteur protégé** (`<<'MSG'`), jamais par `-m "…"` avec des accents
graves dedans.

---

# 10. ⭐⭐ LE MANDAT ÉLARGI, ET LA RELÈVE (01/12/2026) — ⛔ LIS CE § AVANT TOUT

> Le chef d'orchestre a élargi le mandat en cours de route : **cette série ne s'arrête
> plus à l'écriture, elle va de bout en bout** — écriture, puis WAV et marques, puis
> planches `-ql` regardées, puis HD un par un. ⭐⭐ **Et chaque étape est une SESSION
> FILLE qu'on démarre**, avec un territoire de fichiers nommé et une définition de
> « fini » qui lui est propre.
>
> **Celui qui tient cette note est le point de passage** : les faits des filles montent
> à lui, ses décisions descendent, et c'est lui qui rapporte au chef.

## 10.1 ⛔⛔ LA RÈGLE DE RELÈVE EST UN ORDRE, PAS UN CONSEIL

**Dès que ton contexte dépasse 65 %, tu arrêtes de produire.** Tu écris cette note
jusqu'à ce qu'une inconnue puisse reprendre sans toi, tu la commites, tu démarres une
session fille qui prend la suite **avec cette note pour seul bagage**, et tu t'arrêtes.

⛔ Pas « bientôt », pas « après ce dernier épisode » : **à 65 %**. La raison est écrite
pour qu'on ne la rediscute pas : une session qui continue au-delà écrit des notes de
plus en plus pauvres, et **c'est la note qui porte le travail, pas la session**.

⭐ Ce § 10 a été écrit en exécutant cette règle, après E3/S3, avec deux filles d'écriture
encore en vol.

## 10.2 LES INTERDITS — ⛔ À DONNER EN ENTIER À CHAQUE FILLE, ELLE NE LES DEVINE PAS

1. ⛔ **Rien en ligne, rien de poussé.** Aucun `git push`, rien sur R2, aucune clé dans
   `lib/videos/videos-r2.json`, aucune ligne de coach, rien sur YouTube.
2. ⛔ **Le territoire, et rien d'autre** : `manim/scripts/terminale/der_*`,
   `manim/voix/terminale-der-*.json`, `manim/poste2/*derivation*` et cette note. ⛔ Pas
   un fichier `ln_*`, `trigo_*`, `analyse_*`, `espace_*` (séries **en production**), rien
   dans `lib/`, `app/`, `scripts/`.
3. ⛔ **Les deux socles `der_ecrans.py` et `der_ecrans_short.py` sont GELÉS** dès qu'un
   épisode est mesuré sur eux : une correction de socle périme toutes les planches
   faites. Une fille qui croit en avoir besoin **s'arrête et pose UNE question**.
4. ⛔ **Commits par chemin explicite, jamais `git add -A`** : plusieurs sessions
   travaillent dans ce dépôt en même temps. Si git râle sur `index.lock`, attendre et
   refaire.
5. ⛔ **Les six règles du § 3** (trois propositions, ≤ 2,6 mots/s, on allonge le temps
   sans jamais couper le texte, `≤`/`≥` seulement, les titres sont des questions
   concrètes, le contre-contrôle du titre et de l'accroche).
6. ⛔⛔ **On ne pose JAMAIS de question à Frédéric.** Il parle au chef, le chef parle à
   cette session, cette session parle à ses filles. Tout remonte **au chef**
   (`SendMessage` vers `local_329243d2-c05f-44ab-b47c-5a38854d23f1`), **une question à la
   fois**, et seulement quand la décision lui appartient vraiment.

## 10.3 ⚠️ LES DEUX PIÈGES DE CETTE ORGANISATION, PAYÉS TOUS LES DEUX CETTE SEMAINE

### ⛔⛔ 1. DEUX MANIM EN MÊME TEMPS CORROMPENT LE CACHE — **une seule fille rend à la fois**
Mesuré (§ 20.5 de `REPRISE-logarithme-terminale.md`) : deux rendus dans le même
`--media_dir` se marchent sur le cache texte→SVG, `ParseError: no element found` dans
`Text()`, et **l'épisode sort à 5 écrans sur 15** — un échec franc qu'on prend pour un
défaut du code. ⭐ C'est vrai **entre séries** (media_dir différents) et ⛔ **faux à
l'intérieur d'une série**.
⭐ Le palliatif en place pour l'écriture : `dry-derivation.sh` accepte `MEDIA_SUFFIXE`
(`MEDIA_SUFFIXE=-a bash manim/poste2/dry-derivation.sh e4`), et les deux filles
d'écriture ont `-a` et `-b`. ⛔ **Ce palliatif ne vaut PAS pour les planches ni pour les
HD** : là, c'est **une fille à la fois**, point.

### ⛔⛔ 2. LE VERROU DE RENDU HD N'EST JAMAIS FORCÉ, JAMAIS CONTOURNÉ
`%TEMP%/eleveai-rendu-hd.lock`, mutex `mkdir` / `rmdir`, rendu par `trap EXIT`. ⛔ On ne
le supprime pas « parce qu'il traîne », on ne le court-circuite pas, on n'en fabrique pas
un second. ⚠️ Il est **partagé avec les autres séries de terminale** : un HD de la
dérivation attend derrière un HD de sinus-cosinus, et c'est voulu.

### ⚠️ 3. « EN ATTENTE DE L'UTILISATEUR » NE VEUT PAS DIRE QUE LA QUESTION VA À FRÉDÉRIC
Quand une fille finit son tour en se déclarant en attente, **c'est à SA SESSION MÈRE
qu'elle demande quelque chose**, pas à Frédéric. ⛔ On lui répond, ou on fait remonter la
question au chef — une à la fois.

## 10.4 LES ÉTAPES QUI RESTENT, ET CE QUE « FINI » VEUT DIRE POUR CHACUNE

| | l'étape | son territoire | « fini » |
|---|---|---|---|
| **A** | ✅ **Écriture E1→E3, S1→S3** | fait | § 9.1 |
| **B** | ⏳ **Écriture E4, E5, S4, S5** | `der_composee*`, `der_variation*` + leurs voix | 15/15 et 6/6 écrans, 0 BORD · SERRE · ABSENT · AVANCE · RETARD, 0 bloc > 3,0 mots/s **avec le compte de blocs et d'écrans** |
| **C** | ⏳ **Écriture E6→E8, S6→S8** | `der_tangente*`, `der_optimisation*`, `der_defi*` + leurs voix | idem |
| **D** | ⛔ **Les voix à faire valider par Frédéric** — ⚠️ **ce n'est PAS une session fille** : c'est une question qui monte au chef, et rien de la suite ne part avant sa réponse | — | la parole du chef |
| **E** | ⛔ **Les 16 WAV + leurs marques** | `manim/voix/`, `manim/scripts/terminale/der_*_marques.json`, et la pose de `fichier_marques` dans les 16 scènes | ⛔⛔ **`-Debit -6` AUX DEUX ÉTAPES** (génération du WAV *et* des marques), sinon les marques datent une autre voix que le WAV, **tous les `au_mot` glissent et aucun outil ne le dit** · un vérificateur de marques à 0 faute, avec le rapport « dernière marque / durée du WAV » jamais > 1 · ⛔⛔ **et dans le même geste : remettre en ÉCHEC les deux gardes « MARQUES » de `dry-derivation.sh`** (§ 9.1, point 3) |
| **F** | ⛔ **Les 16 planches `-ql`, REGARDÉES à l'image** | `manim/poste2/planches-derivation.sh` (à écrire, recopié de `planches-logarithme.sh`) | ⚠️ un short se rend en `-r 480,854` et Manim le range dans **`854p15`** · ⛔⛔ **la planche ne montre JAMAIS un écran de QUESTION** (il hérite de la figure de sa réponse) : les **16 écrans de question** s'extraient à `ffmpeg -ss` depuis la ligne `ECRAN` du dry run, **et au ZOOM, pas à la vignette** — c'est exactement là qu'était le seul défaut visuel de la série du logarithme |
| **G** | ⛔ **Les HD, UN PAR UN** | le verrou HD, `der_*` | ⛔ jamais un lot · cinq contrôles entre chaque (durée, résolution, audio, fraîcheur, bords) · ⛔⛔ **le contrôle de fraîcheur porte sur le `-ql` AUTANT que sur le HD** : un HD comparé à une planche périmée est comparé à un souvenir, et les quatre autres contrôles sont au vert pendant ce temps |
| **H** | ⛔ **R2, le registre, les lignes de coach** | ⛔ **hors de cette série tant que le chef ne l'a pas dit** | la parole du chef |

⭐ **Et l'étape qui revient à chaque fois** : remesurer les **16** épisodes après toute
correction, et écrire le chiffre **avec son mode** (§ 7).

## 10.5 L'ÉTAT DES FILLES, AU MOMENT DE CETTE RELÈVE

| fille | id | ce qu'elle porte | son suffixe |
|---|---|---|---|
| `der-e4-e5` | `local_c1e79b61-a65d-42b0-9be3-9f7369d395ca` | E4, S4, E5, S5 (étape B) | `MEDIA_SUFFIXE=-a` |
| `der-e6-e8` | `local_0795fe06-223c-47af-b482-b23cc28e957d` | E6, S6, E7, S7, E8, S8 (étape C) | `MEDIA_SUFFIXE=-b` |
| `der-controleur` | `local_28ea5f12-ae4a-48c7-83e6-2dfcc08da589` | `controler-maths-derivation.py` (l'outil absent du § 4.5) | ⛔ **aucun Manim** |

⭐ **Et `der-controleur` est démarrée par la DEUXIÈME relève**, pas par la première :
elle rapporte donc à `local_3fb33443-f048-4e42-80fe-7e8554051864`, et les deux filles
d'écriture rapportent toujours à `local_a0210c08-ba61-4609-889c-c82a897b071b`, qui est
arrêtée. ⛔ **C'est pour ça qu'on va chercher leurs chiffres soi-même** : une relève ne
transporte pas les notifications en vol, et un rapport qui tombe dans une session morte
n'arrive nulle part.

### ⛔⛔ ET UNE ADRESSE NE SE DÉDUIT PAS D'UN CHEMIN DE FICHIER
La deuxième relève a donné aux filles, dans leur brief ET dans cette note, l'UUID lu
dans le chemin de son dossier de travail (`...\284c7e21-...\scratchpad`), en le prenant
pour son identifiant de session. **Ce n'était pas le même** : la vraie adresse est
`local_3fb33443-f048-4e42-80fe-7e8554051864`. Une fille qui aurait eu une question à
poser l'aurait envoyée dans le vide, et rien ne l'aurait dit — ni à elle, ni à nous.
⭐ **La seule source de son propre identifiant est `get_session` avec `self`**, jamais un
chemin, jamais un dossier, jamais un souvenir.

Les deux ont reçu, en entier : le manifeste (§ 4), les six règles (§ 3), les interdits
(§ 10.2), la boucle de travail, leur suffixe de `media_dir`, et l'ordre de **ne jamais
poser de question à Frédéric**.

### ⚠️⚠️ ET UN FAIT DE MÉCANIQUE QU'IL FAUT CONNAÎTRE, PARCE QU'IL N'EST PAS INTUITIF
**Les rapports de ces deux filles arrivent dans la session qui les a DÉMARRÉES, pas dans
celle qui tient cette note.** Une relève ne transporte donc pas les notifications en
vol. ⭐ Le repreneur ne les attend pas : il leur demande leurs chiffres **directement**
(`SendMessage` vers leur id), et il relit lui-même l'état du dépôt — c'est de toute façon
la règle du § 10.6.

## 10.6 ⛔⛔ UN RAPPORT DE FILLE N'EST PAS UNE PREUVE

Une fille annonce « 15/15 écrans, 0 BORD » : ⛔ **on ne le réécrit pas dans cette note
sans l'avoir remesuré soi-même.** Les trois commandes, et elles prennent deux minutes :

```
python -X utf8 manim/poste2/ancres-derivation.py
python -X utf8 manim/poste2/ancres-derivation.py --etalon
bash manim/poste2/dry-derivation.sh            # les seize, une seule fille à la fois
python -X utf8 manim/poste2/temps-de-lecture-derivation.py
python -X utf8 manim/poste2/temps-de-lecture-derivation.py --etalonner
git log --oneline poste2 -15
```

⭐ Et devant un zéro, **demander d'abord « sur combien ? »** : les deux instruments
disent combien d'ancres, de blocs et d'écrans ils ont regardés, et c'est pour ça.

## ⭐⭐⭐ 10.8 DEUXIÈME RELÈVE (01/12, ~08:00) — ⛔ LIS CECI AVANT LE § 10.7

La deuxième session à tenir cette note s'arrête ici, à la règle du § 10.1. Ce qu'elle a
fait, et ce qu'elle laisse :

### CE QUI EST FINI
**L'ÉCRITURE DES SEIZE.** Les chiffres mesurés sont au § 9.1bis, les quatre familles
oubliées au § 9.1ter. Les trois filles d'écriture sont **closes** (`der-e4-e5`,
`der-e6-e8`, et l'ancienne `ecriture-derivation` qui a relayé). Un instrument neuf est né,
`fraicheur-derivation.py` (§ 9.1bis), et le contrôleur de contenu couvre maintenant
16/16 voix et interroge la police caractère par caractère.

### ⚠️⚠️ CE QUI EST EN VOL, ET QUI NE TE SERA PAS NOTIFIÉ
**`der-e6-e8` (`local_0795fe06-223c-47af-b482-b23cc28e957d`) travaille sur les sept
marqueurs de E2** (§ 9.1ter) : deux `RECOUVREMENT`, un `HORS-FENETRE`, trois `PLACE` à
bout. Son territoire est `der_somme_produit_quotient.py` et sa voix, rien d'autre ; son
suffixe est `MEDIA_SUFFIXE=-b`.
⛔⛔ **Elle rapporte à `local_3fb33443-f048-4e42-80fe-7e8554051864`, qui est la session
arrêtée.** Son rapport tombera donc dans le vide. ⭐ **Va lui demander ses chiffres
directement** (`SendMessage` vers son id), et **remesure** : § 10.6, et maintenant sur les
NEUF familles, pas cinq.

### ⛔ LE VERROU OÙ TOUT S'ARRÊTE, ET IL N'EST PAS TECHNIQUE
**L'étape D du § 10.4 : les voix doivent-elles passer par Frédéric avant les WAV ?** La
question a été posée au chef d'orchestre **quatre fois** et n'a pas reçu de réponse. ⛔
**Rien de la suite ne part avant** — ni WAV, ni marques, ni planche, ni HD. ⭐ C'est la
seule chose qui bloque la série, et elle n'appartient ni à cette session ni à la suivante.

### ⭐⭐ LES CINQ LEÇONS DE CETTE GARDE, ET ELLES SE RESSEMBLENT TOUTES
Elles sont détaillées à leur place ; les voici rassemblées, parce que le prochain les
repaiera sinon :
1. ⛔⛔ **Un instrument dit COMBIEN il a regardé, ou son zéro ne vaut rien.** Trois fois
   aujourd'hui : « 14 voix ouvertes » n'en couvrait que 6 ; « 0 bloc » était sous 3,0 et
   non sous la règle de 2,6 ; « 0 défaut » comptait 5 familles sur 9.
2. ⛔⛔ **Un repli qui rattrape une mesure cache que la mesure est morte.** Le 168/168 est
   sorti d'une branche de secours pendant que la branche principale ne matchait rien.
3. ⛔⛔ **Nommer une source sans la relire coûte le temps du lecteur suivant.** Le 180 du
   § 4.4 n'y était pas, l'identifiant de session lu dans un chemin de dossier n'était pas
   le bon, et `git check-ignore` avec un slash final désignait une ligne vide.
4. ⛔⛔ **Optimiser une mesure en casse une autre, en silence.** Borner la tangente en y a
   réparé un débordement et créé une tangente de 0,24 de large que rien ne voit.
5. ⛔⛔ **Un code de sortie n'est pas une mesure.** Le dry run détaché par `&` rend 0 et
   meurt à mi-course.
6. ⛔⛔ **Un calcul qui MODÉLISE le socle au lieu de le lui demander est une seconde
   implémentation, et deux implémentations divergent en silence.** Le dégagement de « C »
   était du bon ordre de grandeur et du MAUVAIS CÔTÉ de la courbe (§ 9.1ter, B) : seule
   l'image l'a tranché. **Un dégagement se mesure sur le mobject que le socle a posé.**
⭐ **Et ce qui a sauvé chaque fois : un SECOND instrument qui contredit le premier.**
`git status` contre `git check-ignore`, la fraîcheur contre le code de sortie, la version
sans repli contre la version avec.

## ⭐⭐⭐ 10.9 TROISIÈME RELÈVE (01/12, ~08:35) — ⛔ LIS CECI AVANT LE § 10.7

La troisième session à tenir cette note s'arrête ici, à la règle du § 10.1.

### CE QUI EST FINI, ET MESURÉ PAR MOI
- ✅ **La garde n'est plus borgne** : douze familles lues sur douze émises, le compte
  imprimé, deux gardes contre la rechute, et un étalon de 28 cas **vu rougir**
  (§ 9.1quater). Commit `e5c217b85`.
- ✅ **Les seize sont remesurés** par un vrai dry run : **0 défaut franc sur 168/168
  écrans**, 1 ligne informative, et les quatre autres instruments à 0 faute avec leurs
  dénominateurs. Le tableau complet est au § 9.1quater. ⛔ **Les chiffres du § 9.1bis ne
  valent plus** : ils portaient sur cinq familles.
- ✅ **E2 est corrigé** par `der-e6-e8`, et sa trouvaille vaut plus que les sept
  marqueurs : la collision était le symptôme d'une **figure fausse** (triangle rouge posé
  sur la courbe bleue, alors que la voix disait l'inverse depuis 06:51).
- ✅ **Le § 6.1 ne porte plus sa phrase fausse**, et le trou des voisines est mesuré sans
  être corrigé (§ 9.1quinquies).

### ✅ CE QUI ÉTAIT EN VOL EST RETOMBÉ — ⛔ PLUS RIEN NE TOURNE
**`der-e6-e8` (`local_0795fe06-223c-47af-b482-b23cc28e957d`) a fini** : « R : 6x » est
corrigé (`681d265b3`), vérifié **à l'image** au zoom ×8, et je l'ai remesuré moi-même
(§ 9.1ter-bis). Son journal `e2` est de nouveau à jour : **0 périmé sur 16**. Elle est
**idle**, elle ne tient plus rien, et elle a reçu l'ordre de ne **rien** lancer.
⚠️ Et je lui ai retiré le droit d'écrire dans cette note : **elle te rapporte, tu écris.**
Deux sessions sur un même fichier le tronquent l'une pour l'autre sans un mot — ce projet
a déjà perdu 2 605 lignes comme ça.
⭐ **Les trois PNG de sa planche sont dans SON scratchpad**, hors dépôt : si tu as besoin
de revoir `01-situation` ou `02-idee` à l'image, c'est à elle qu'on redemande un chemin —
⛔ et pas un rendu neuf, qui coûterait le verrou pour rien.
### ⛔ LA SEULE SESSION ACTIVE DE LA FAMILLE, C'EST CELLE QUI TIENT CETTE NOTE
Vérifié par `list_sessions` : les onze autres sont à l'arrêt, chef compris. ⛔ **Et ton
propre identifiant ne se lit QUE par `get_session` avec `self`** — la deuxième relève
avait donné aux filles l'UUID lu dans le chemin de son dossier de travail, qui n'était pas
le sien (§ 10.5). Celui de la troisième est `local_27b20fd8-15bc-4d11-b2c1-dd3207db3dfb`.

### ⛔ LE VERROU OÙ TOUT S'ARRÊTE, ET IL N'A PAS BOUGÉ
**L'étape D du § 10.4 : les voix doivent-elles passer par Frédéric avant les WAV ?** La
question est **chez Frédéric** depuis ce matin, le chef a dit qu'il prévient. ⛔ **Rien de
la suite ne part avant** — ni WAV, ni marques, ni planche de série, ni HD. ⭐ Ce n'est ni
à toi ni à tes filles de la relancer.

### ⭐⭐ LES TROIS LEÇONS DE CETTE GARDE, ET ELLES NE SONT PAS NEUVES
1. ⛔⛔ **Un faux témoin coûte plus cher qu'un témoin absent.** `SERRE` était *dans* le
   tableau et n'a jamais rien regardé : son zéro se lisait comme une bonne nouvelle. Une
   famille absente se trouve en relisant le socle ; un faux témoin, non.
2. ⛔⛔ **Un étalon au vert du premier coup ne prouve rien tant qu'on ne l'a pas vu
   rougir** — et ma première contre-épreuve ne testait qu'une garde *cassée*, pas
   *borgne*. C'est elle, corrigée, qui a trouvé une vraie faute chez moi.
3. ⛔⛔ **Une liste tenue à la main à côté d'un registre finit toujours par en diverger.**
   Le tableau d'état hier, ma ligne de sortie aujourd'hui, et le § 6.1 qui déclarait
   orphelin un garde-fou qui criait. **Trois fois la même forme en deux jours.**
⭐ Et ce qui a sauvé chaque fois, encore : **un second instrument qui contredit le
premier** — `ripgrep` contre `grep -r` sur `SERRE`, les journaux contre les scènes sur
A = 8 · B = 8 · C = 8, la fraîcheur contre mon propre dry run sur E2.

## 10.7 ⛔ LE PROCHAIN GESTE, DANS L'ORDRE EXACT

1. **Lire ce § 10, puis le § 4 (le manifeste) et le § 9 (l'état mesuré).** Rien d'autre
   n'est nécessaire pour reprendre.
2. **Demander leurs chiffres aux deux filles** (§ 10.5), puis **remesurer soi-même**
   (§ 10.6) — ⛔ un seul dry run à la fois dans le dépôt.
3. **Tenir ce § 9 à jour** : le tableau des 16, avec écrans, BORD/SERRE/ABSENT/AVANCE/
   RETARD et pire débit de lecture, **tous mesurés sur l'état final**.
4. Quand les 16 sont écrits et mesurés : **rapporter au chef** et attendre sa parole
   pour l'étape D (les voix à faire valider). ⛔ Rien de la suite ne part avant.
5. ⭐ **Et appliquer la règle de relève à soi-même** (§ 10.1) : à 65 %, on s'arrête, on
   écrit, on commite, on passe la main.

---

# ⭐⭐⭐ 11. QUATRIÈME RELÈVE (01/12, ~12:20 → ~13:10) — LES WAV SONT FAITS

> ⛔⛔ **LE § 12 EST PLUS RÉCENT QUE CELUI-CI : COMMENCE PAR LUI.** Il ne périme aucun
> chiffre du § 11 (ils ont tous été remesurés et ils tiennent), mais il **bloque
> l'étape G** : 12 défauts visuels ont été trouvés en regardant les 168 écrans, et
> aucun des cinq contrôles ni aucune des 14 familles du dry run ne les voit.
>
> ⛔ **Lis ce § 11 AVANT le § 10.7** : il est le plus récent, et il périme plusieurs
> chiffres des § 9.1bis / 9.1quater — nommément **tous** les « AUDIT-AVANCE 0 » et
> « RETARD 0 », et le pire débit de lecture.

**Le verrou de l'étape D est LEVÉ.** Frédéric a tranché : les voix partent sans
relecture préalable. Commits `7480d5764` et `565a64a8e`.

## 11.1 CE QUI EST FAIT, ET MESURÉ PAR MOI

| ce qu'on mesure | le chiffre | **sur combien** |
|---|---|---|
| WAV | **168 clips**, `public/sons/terminale-der-*` | 8 × 15 + 8 × 6 |
| durée de parole, à `ffprobe` | **5 511,67 s = 1 h 31 min 51,7 s** | les 168 |
| · contre-mesure par le module `wave` (frames/rate) | 5 511,67 s, **écart 0,000 s** | les 16 épisodes |
| fichiers de marques | **16**, **13 586 marques**, 16 empreintes md5 distinctes | 16/16 |
| rapport « dernière marque / durée du WAV » | min **0,745** · moyenne **0,929** · **max 0,986** | **168 clips**, jamais > 1 |
| `fichier_marques` posé | **16 scènes** (les deux socles gardent leur `None`) | 16/16 |
| dry run des 16, **AVEC marques** | **0 défaut franc** · **36 lignes à lire** | **168/168 écrans · 14 familles lues sur 14 émises** |
| · le détail | BORD 0 · AUDIT-ABSENT 0 · RECOUVREMENT 0 · HORS-CADRE 0 · AMBIGU 0 · BAS 0 · HORS-FENETRE 0 · **RETARD 0** | les 16 journaux |
| · les 36 à lire | **35 `AUDIT-AVANCE`** + 1 `PLACE` « 2/6 » (informatif, S5) | voir § 11.3 |
| ⭐⭐ temps de lecture, **MODE RÉEL** | **pire 2,20 mots/s** | **465 blocs · 168/168 écrans** |
| ancres | 0 faute · 478 `au_mot`/`au_fin` + 136 de socle | 16/16 épisodes |
| contrôleur de contenu | 0 faute · 1 183 contrôles recalculés | 16/16 épisodes |
| fraîcheur | **0 journal périmé** | 16/16 paires |
| ⭐ ancres dans l'ordre de la voix (instrument NEUF) | **0 en arrière** · 5 ambigus, **lus, 0 défaut** | 415 ancres littérales · 104 clips |

**Les étalons, tous vus crier :** marques (vu crier à −18 **et** à +25) · `dry-derivation.sh`
**34/34** (28/29 avant, voir § 11.4) · ordre des ancres **3/3** · ancres **6/6** ·
contrôleur **15/15** · temps de lecture **16 cas réels**.

### ⭐⭐ ET LE MODE, PARCE QUE LE DÉBIT N'A DE SENS QU'AVEC LUI (§ 7)
**Le 2,20 est le MODE RÉEL** : `temps-de-lecture-derivation.py --muet`, qui lit les
bornes `ECRAN` d'un dry run — et ce dry run a tourné **avec les marques**, donc ces
bornes sont celles du film sonorisé. ⭐ Vérifié avant de le croire : la dernière borne
`ECRAN` de chaque journal suit la somme des WAV de l'épisode (e1 : 504,73 s de borne
pour 481,73 s de WAV, l'écart étant les 14 marges + respirations).

⛔⛔ **Le nom `--muet` de ce mode est devenu FAUX** : il décrivait un dry run sans WAV.
C'est aujourd'hui le seul mode qui mesure le film. Le mode par défaut (`main_parole`)
reste une **prédiction** sur un débit constant de 2,529 mots/s, et c'est lui qui rendait
le **2,52** des § 9.1bis/quater. ⏳ Renommer l'option est une bonne idée et je ne l'ai
pas faite : elle est citée dans des commentaires et dans cette note.

⭐ Les deux chiffres, côte à côte : **mode PAROLE 2,52 sur 481 blocs** · **mode RÉEL
2,20 sur 465 blocs**. Les deux sont sous la **RÈGLE** de 2,6, pas seulement sous le
seuil de 3,0 de l'outil.

⚠️ 481 contre 465 : le mode réel mesure **16 blocs de moins**, un par épisode. Je ne
suis pas allé voir lequel. ⏳ À regarder par la suivante — un dénominateur qui bouge
sans qu'on sache pourquoi est exactement ce que cette note reproche aux autres.

## 11.2 ⭐⭐⭐ LE MOTEUR QUANTIFIE LE DÉBIT, ET ÇA RENVERSE LA LECTURE DE LA RÈGLE

La règle « **`-Debit -6` AUX DEUX ÉTAPES** » est partout dans cette note et dans celle
du logarithme, avec la bonne raison : `generer-voix.ps1` a pour défaut **−18**,
`marques_dump.ps1` **−10**, et deux débits différents font glisser tous les `au_mot`
**en silence**. ⭐ Je l'ai étalonnée, et la mesure dit quelque chose que personne
n'avait écrit. **Sept synthèses du MÊME clip de 505 caractères par `generer-voix.ps1` :**

| `-Debit` | −6 | −8 | −10 | −12 | −14 | **−16** | **−18** |
|---|---|---|---|---|---|---|---|
| durée du WAV | 37,770 s | 37,770 | 37,770 | 37,770 | 37,770 | **42,168** | **42,168** |

**Il y a donc des PALIERS, et une frontière entre −14 et −16.** Trois conséquences :

1. ⭐ **L'accident le PLUS probable ne fait RIEN.** Oublier `-Debit -6` sur
   `marques_dump.ps1` le fait retomber à **−10**, qui est le **même palier** que −6 :
   la même voix, les mêmes cues. Mesuré : les marques de `der_defi` prises à −6 et à
   −10 ont le **même md5** (`620aa5a3…`), aux 1 543 marques près.
2. ⛔ **L'accident qui fait mal est l'autre** : oublier `-Debit -6` sur
   `generer-voix.ps1`, qui retombe à **−18**, de l'autre côté de la frontière. Le WAV
   s'allonge de 11,6 % sans que les marques bougent.
3. ⛔⛔ **ET C'EST UN PIÈGE D'ÉTALONNAGE.** Un étalon fabriqué à −10 laisse
   l'instrument **MUET** — mesuré, **0 cri sur 21 clips de deux épisodes** — et on en
   conclurait qu'il dort. Il n'y avait **rien à voir**. ⭐ **Étalonner à −18** (ou à
   +25) : vu crier les deux fois.

⚠️ **La règle reste entière** : elle ne devient pas facultative parce que deux valeurs
partagent un palier. Elle est juste **moins fragile d'un côté et aussi fragile
qu'annoncé de l'autre**. Tout est écrit dans le bandeau de
`manim/poste2/verifier-marques-derivation.py`.

⚠️ **Et j'ai failli lire cette mesure à l'envers.** Voyant les md5 identiques entre
−6 et −10, ma première hypothèse a été « mon `-Debit -6` n'a pas pris, PowerShell
avale l'argument négatif » — c'est-à-dire la catastrophe exacte que la tâche nommait.
⭐ Ce qui l'a tranché : `-Debit:-6` (liaison explicite par deux-points) rend le **même**
fichier, et le WAV réel de `01-image` fait **37,770 s** — le palier de −6 — et non les
42,168 s du défaut −18. **Deux mesures contre une hypothèse.**

## 11.3 ⛔⛔⛔ DEUX FAUX TÉMOINS DE PLUS, DE L'ESPÈCE DE `SERRE`

Les § 9.1bis et 9.1quater annoncent **« AUDIT-AVANCE 0 »** et **« RETARD 0 »** sur
16/16. Les deux chiffres ne valaient **rien**, et pour la raison la plus pure :

- **`AUDIT-AVANCE` est structurellement muet sans marques.** `canvas_proportion.py:481`
  calcule `tps[0] = max(marques avant i, ou 0.0) + _debut_voix`. Sans marques la liste
  est vide, donc `tps[0] = _debut_voix`, et `t0` lui est **toujours** supérieur : le
  test `t0 < tps[0] − 0,06` ne peut jamais être vrai.
- **`RETARD` de même** : `au_mot` de `proba_bin_defi.py:91` sort par
  `return super().au_mot(...)` **avant** son `print` quand il n'y a pas de marques, et
  `au_pos` de `der_ecrans.py:1100` ne crie que `if self._marques()`.

⭐ **Avec les marques, du premier coup : 35 `AUDIT-AVANCE` et 2 `RETARD`.**

### ⭐⭐ ET LE SECOND INSTRUMENT QUI DIT SI C'EST GRAVE : LA SÉRIE VOISINE, EN LIGNE
⛔ Avant de crier au défaut, j'ai mesuré les journaux du **LOGARITHME** — 12 vidéos
**que des élèves regardent depuis ce matin**, marques chargées :

| | AUDIT-AVANCE | RETARD | épisodes | **par épisode** |
|---|---|---|---|---|
| **logarithme** ⚠️ en production | **24** | 5 (de 0,41 à 1,39 s) | 12 | **2,00** |
| **dérivation** | **35** | 2 → **0 après correction** | 16 | **2,19** |

✅ **Donc 35 `AUDIT-AVANCE` n'est PAS une régression : c'est l'état d'une série
livrée.** La cause est structurelle et lisible dans la liste : 26 des 35 sont sur un
clip de **question** (`04-question`, `07-question`, `02-question`), où l'énoncé
s'affiche **en bloc** pendant que la voix le lit sur 3 à 6 s. Le plus gros écart est
`e7 05-appliquer « 40 » (« Les 40 mètres de Léa ») 18,54 s`.

⭐ **Et le socle nomme déjà le remède** : la docstring de `au_fin`
(`der_ecrans.py:1105`) raconte que la série analyse en avait **163** faute de ce helper,
et que la série espace en a réparé 35 sur 40 avec lui. ⏳ **Décision à prendre par la
suivante, pas par moi** : baisser les 35 avec `au_fin` est un chantier d'écriture sur
11 épisodes, et la série voisine a été livrée avec le même taux. ⛔ Ce n'est pas un
bloqueur pour les planches ni pour les HD.

### ⛔⛔ LES 2 `RETARD`, EUX, ÉTAIENT DE VRAIES FAUTES — ET DE LA MÊME FORME
**Une ancre qui regarde en arrière.** Corrigées toutes les deux, et remesuré : **0
`RETARD` sur les 16**.

1. **E3 `03-theoreme`, RETARD 26,07 s.** `au_fin("c'est g")` est **ambigu** : l'extrait
   est dans le clip **deux fois** — pos **36** (« g rond f de x, c'est g de f de x »,
   la définition) et pos **545** (« Puis on met à la puissance 4 : c'est g », la
   décomposition). `au_fin` prend `n = 1`, donc la première : la chaîne visait 4,13 s
   de clip quand la voix en était à 30 s, et `au_pos` n'attend pas un instant déjà
   passé — **la chaîne paraissait sur « DÉCOMPOSER », 18 s avant son mot.**
   → `self.au_fin("c'est g", 2)`.
2. **E7 `07b-reponse`, RETARD 4,48 s.** Les deux ancres étaient dans le **désordre de
   la voix** : le graphe sur un mot de la position **210**, puis la ligne d'algèbre sur
   un mot de la **146**. → les deux blocs remis dans l'ordre que la voix dicte.
   ⭐ `g1` ne dépend pas de `G` (il se place sur ses propres coordonnées), donc le
   remonter ne change **que son instant**, pas sa place à l'écran.

### ⭐ L'INSTRUMENT NEUF — `manim/poste2/ordre-ancres-derivation.py`
Une faute trouvée **deux fois le même jour** mérite un instrument. Il lit les sources et
les voix, **ne rend aucun Manim**, et mesure les deux formes : l'**extrait ambigu**
(`n = 1` sur un extrait présent plusieurs fois) et l'**ancre en arrière** (deux ancres
d'un même clip dans le désordre). Étalon **3/3**, les deux fautes réelles refabriquées
dans une copie hors dépôt et **vues rougir**.

⚠️⚠️ **Et `AMBIGU`, le garde du socle, ne couvre PAS ce cas.** Son seul `print` est dans
`der_ecrans_short.py:216`, sur `au_mot`. Donc **rien sur les 8 paysages**, et **rien sur
`au_fin` nulle part**. Son zéro dans la ligne du dry run ne regarde pas les paysages —
c'est un troisième faux témoin, plus discret que les deux autres parce que la famille
EST émise, mais par le socle de l'autre format.

⛔ **Je n'ai pas touché au socle** : seize épisodes y sont mesurés, et une correction de
socle périme leurs seize journaux. ⏳ Brancher un garde d'ambiguïté sur `au_mot` **et**
`au_fin` du socle paysage est le candidat propre, pour le jour où le socle repart.

### ✅ ET LES 5 EXTRAITS AMBIGUS RESTANTS SONT CLOS — LUS UN PAR UN
L'instrument en trouve **5** sur les 16. ⛔ Un instrument signale des **candidats**, pas
des verdicts : j'ai mesuré sur les marques l'écart entre l'instant **pris** (1ʳᵉ
occurrence) et celui de la 2ᵈᵉ, puis lu le texte de la voix.

| | écart | lecture |
|---|---|---|
| E2 `03-theoreme` « de hauteur v » | +3,11 s | 1ʳᵉ bonne (« bande de largeur u ′ et de hauteur v ») |
| E2 `04b-reponse` « fois 1 sur x » | +2,89 s | 1ʳᵉ bonne |
| ⚠️ E2 `09b-correction` « v prime vaut 1 » | **+22,05 s** | **1ʳᵉ bonne** : elle tombe sur le PREMIER exercice (« u ′ vaut 2x, et v ′ vaut 1 »), qui est justement celui que l'écran affiche |
| E3 `06-piege` « doit être positif ou nul » | +3,00 s | 1ʳᵉ bonne |
| S2 `01-image` « sa hauteur est v » | +5,65 s | 1ʳᵉ bonne |

✅ **0 défaut sur 5.** ⭐ Le cas à +22 s est celui qui compte : l'écart était énorme et
la lecture a quand même dit « rien à corriger ». **Un gros chiffre n'est pas un défaut,
et seule la lecture du texte le dit.**

## 11.4 LES DEUX GARDES « MARQUES », REMIS EN ÉCHEC — ET L'ÉTALON QUI A ROUGI

Le § 9.1 point 3 l'exigeait « dans le même geste que la pose de `fichier_marques` » :
fait. `dry-derivation.sh` :

- « SANS MARQUES » et « aucune bannière MARQUES » (paysages) redeviennent un **échec** ;
- ⭐⭐ **avec un COMPTEUR** (`nb_marques`) et sa ligne de récapitulatif. ⛔ Sans lui, un
  garde qui ne nourrit aucun compteur laisse le résumé annoncer « 0 défaut » pendant
  qu'une ligne est rouge — la faute du 01/12 sous sa forme la plus pure ;
- ⭐⭐ **l'état se COMPOSE** (`SANS-MARQUES+A CORRIGER`) **au lieu de s'écraser.** Ma
  première version posait `etat="ECHEC(…)"` tout court, après la ligne « A CORRIGER » :
  un épisode à la fois sans marques **et** avec un RECOUVREMENT ne montrait plus que le
  premier. *Optimiser une mesure en en cassant une autre*, leçon n° 4, et je l'ai
  refaite ;
- ⭐ **le short n'a pas d'angle mort** : son socle n'imprime que la bannière négative,
  mais `dire()` l'imprime au PREMIER écran — donc un short à 6 ECRAN qui ne porte pas
  « SANS MARQUES » a forcément chargé ses marques, et le garde « écrans ≠ attendu »
  ferme l'autre moitié.

### ⛔⛔ ET `etalon-dry-derivation.sh` A ROUGI SUR UN CAS QUI N'ÉTAIT PAS LE MIEN
Le cas « AUDIT-AVANCE → compté » attendait le motif littéral **« AUDIT-AVANCE 1 »**.
C'était juste tant que le journal source en portait **zéro** — et il en portait zéro
**parce qu'il n'y avait aucune marque**. Le jour des WAV, e1 est passé à 3 et l'étalon
a crié : **ce n'est pas la garde qui avait changé, c'est sa BASE.**

⭐⭐ **Un étalon qui attend un compte ABSOLU est couplé à l'état de son échantillon.**
D'où `essai_incr`, qui mesure la base sur le journal intact puis vérifie **base + 1**.
C'est « devant un zéro, demander d'abord sur combien » appliqué à un étalon.
L'étalon passe de **28/29 à 34/34**, avec quatre cas neufs sur les gardes MARQUES.

⚠️ **Trois fautes de ma main dans ce seul fichier, et elles méritent leur ligne** :
`local src` non affecté sous `set -u` (le message désignait la ligne du `cp`, pas celle
du `case` — j'ai cherché au mauvais endroit) ; des `\n` devenus **littéraux** dans un
patch Python, qui ont écrasé trois appels sur **une seule ligne** (`$tag` valait alors
`\n`, et rien ne matchait) ; et une contre-épreuve qui exigeait le silence sur **tout**
au lieu de porter sur ce que j'avais corrigé. ⭐ Les trois ont été trouvées par
l'étalon lui-même ou par `bash -n`, aucune par relecture.

## 11.5 ⚠️ LES 9 ⚠️ DU CONVERTISSEUR, MESURÉS ET CLOS

`cues2marques-espace.py` a imprimé **9 avertissements** sur 4 épisodes (« `0,05 `
introuvable dans le texte », « saut de 155 caractères : marque en trop », sur `0,05`,
`256`, `400`, `200`, `150`). ⛔ Ne pas les lire comme des marques perdues sans mesurer.

**Mesuré** : pour chaque couple (clip, jeton), **toutes** les occurrences du jeton dans
le texte ont **leur propre marque** — 1/1, 2/2, 4/4, 3/3, 3/3, 1/1. Les cues jetées
étaient les **sur-émissions WinRT** (3 cues par décimale, double émission
« nombre + mot »), pas des mots. **0 mot sans marque.**

⭐ Et même si un mot en perdait une, `au_mot` prend « la dernière marque à ou avant la
position » : l'objet reculerait d'un mot, il ne se désynchroniserait pas en cascade.

## 11.6 ⛔ CE QUI N'EST PAS FAIT, ET QU'IL NE FAUT PAS CROIRE FAIT

- ⛔ **0 planche `-ql`, 0 écran regardé à l'image, 0 HD.** L'étape F et l'étape G du
  § 10.4 sont **entières**. ⚠️ Et les cinq contrôles ne disent **rien** de l'image :
  c'est sur un short que le texte sort du cadre sans un mot.
- ⛔ **Le PORTAGE de la garde élargie dans `dry-logarithme.sh`, `dry-sinus-cosinus.sh`
  et `dry-tvi.sh` n'est PAS fait** (§ 9.1quinquies, « ce qui reste à faire »). Le chef
  l'a demandé comme tâche de second plan et je ne l'ai pas prise : les WAV ont ouvert
  trois chantiers de mesure qui ont rempli la garde. ⭐ Le modèle reste
  `manim/poste2/dry-derivation.sh` + `etalon-dry-derivation.sh`, et
  `familles-marqueurs.py` dit où on en est (dérivation ✅ 11/11 · logarithme ⛔ 5/9 ·
  sinus-cosinus ⛔ 6/8 · TVI ✅ 5/5). ⛔ **Lecture seule sur ces trois séries : leurs
  CONTRÔLEURS, jamais une scène, jamais un socle, jamais un contenu.** Et ⭐ `SERRE` y
  est un faux témoin : le brancher sur ce qui est réellement émis, ou le retirer du
  tableau.
- ⛔ **Rien n'est poussé.** Rien sur R2, aucune clé dans `lib/videos/videos-r2.json`,
  aucune ligne dans `notion_ressources`, rien sur YouTube.
- ⏳ Les 35 `AUDIT-AVANCE` (§ 11.3) : **une décision, pas un défaut.**
- ⏳ Les 16 blocs d'écart entre les deux modes du temps de lecture (§ 11.1).
- ⏳ Renommer `--muet`, dont le nom est devenu faux (§ 11.1).

## 11.7 ⛔ LE PROCHAIN GESTE, DANS L'ORDRE EXACT

1. **Lire ce § 11, puis le § 10 (le mandat et les interdits), puis le § 4 (le
   manifeste).** Les § 9.1bis et 9.1quater sont de l'HISTOIRE : leurs chiffres de débit
   et leurs zéros d'AUDIT-AVANCE/RETARD ne valent plus.
2. ⛔ **Remesurer soi-même** avant d'écrire un chiffre (§ 10.6), plus les deux neufs :

```
python -X utf8 manim/poste2/verifier-marques-derivation.py
python -X utf8 manim/poste2/ordre-ancres-derivation.py
python -X utf8 manim/poste2/ordre-ancres-derivation.py --etalon
RELIRE=1 bash manim/poste2/dry-derivation.sh          # sans relancer Manim
bash manim/poste2/etalon-dry-derivation.sh            # doit rendre 34/34
python -X utf8 manim/poste2/temps-de-lecture-derivation.py --muet   # le MODE REEL
python -X utf8 manim/poste2/fraicheur-derivation.py
```

3. **ÉTAPE F — les 16 planches `-ql`**, recopier `planches-logarithme.sh` en
   `planches-derivation.sh`. ⛔ **Une seule fille rend à la fois** ; `media_dir` =
   `manim/scripts/terminale/media-der`. ⚠️ Un short se rend en `-r 480,854` et Manim le
   range dans **`854p15`**. ⛔⛔ **La planche ne montre JAMAIS un écran de QUESTION** :
   les 16 s'extraient à `ffmpeg -ss` depuis la ligne `ECRAN` du dry run, **et au ZOOM,
   pas à la vignette**.
4. **ÉTAPE F bis — REGARDER chaque planche à l'image**, avant tout HD.
   ⭐ Et trois défauts connus que seule l'image sortira, déjà nommés dans cette note :
   `g_tangente` borne la tangente **symétriquement** (§ 9.1, 1quater — une tangente de
   0,24 de large est plausible à tous les instruments) ; `pile()` rapetisse un bloc de
   gauche en silence (1sexies) ; et une étiquette **traversée par une courbe** n'est vue
   par personne (§ 6.1).
5. **ÉTAPE G — les 16 HD, UN PAR UN.** ⛔ Jamais un lot. Le verrou
   `%TEMP%/eleveai-rendu-hd.lock` ne se force ni ne se contourne. Cinq contrôles entre
   chaque, et ⛔⛔ **la fraîcheur porte sur le `-ql` AUTANT que sur le HD**.
6. ⏳ **La tâche de second plan** (§ 11.6) pendant les rendus.
7. ⭐ **Et la règle de relève à soi-même** (§ 10.1) : à 65 %, on s'arrête, on écrit, on
   commite, on prévient le chef — qui est le seul à pouvoir démarrer la remplaçante.

## 11.8 ⭐⭐ LES QUATRE LEÇONS DE CETTE GARDE

1. ⛔⛔ **Un garde conditionné à une donnée absente rend un zéro qui ressemble à une
   bonne nouvelle.** `AUDIT-AVANCE`, `RETARD` et `au_pos` étaient tous les trois muets
   **par construction** faute de marques, et leurs zéros ont traversé trois relèves.
   C'est `SERRE` une troisième fois, et la forme est toujours la même : **un témoin qui
   ne regarde rien doit se taire, pas acquitter.** ⭐ Le signe à chercher : un `print`
   derrière un `if`, et la condition qui n'est jamais vraie dans l'état du jour.
2. ⭐⭐ **La série voisine EN PRODUCTION est l'étalon le moins cher qui existe.** Devant
   35 `AUDIT-AVANCE`, la question n'était pas « est-ce beaucoup ? » mais « combien en a
   la série que Frédéric a livrée ? ». Réponse en une commande : 24 sur 12 épisodes.
   **Un chiffre sans point de comparaison n'est pas une mesure, c'est une impression.**
3. ⭐⭐ **Un étalon qui attend un compte ABSOLU est couplé à l'état de son
   échantillon** — et il rougit le jour où l'échantillon change, en accusant la garde.
4. ⛔⛔ **Mon premier réflexe devant les md5 identiques a été la catastrophe, et c'était
   faux.** « Le `-Debit -6` n'a pas pris » était l'hypothèse la plus coûteuse et la plus
   disponible ; la vraie réponse était un **palier du moteur**. ⭐ Ce qui l'a tranché
   n'est pas la relecture du script, c'est d'avoir fait **varier le réglage et mesuré la
   sortie** — sept fois.

# ⭐⭐⭐ 12. CINQUIÈME RELÈVE (01/12, ~13:10 → ~15:00) — LES PLANCHES SONT FAITES, ET REGARDÉES

> ⛔ **Lis ce § 12 AVANT le § 11.7** : il est le plus récent. Il ne périme aucun chiffre
> du § 11 (je les ai tous remesurés, ils tiennent).

## ⭐⭐⭐ 12.0 LA TROUVAILLE PRINCIPALE : ON NE REGARDAIT QUE 12 À 14 ÉCRANS SUR 15

⛔⛔ **La planche de contact rate DEUX écrans par paysage PAR CONSTRUCTION, et personne
ne le savait.** Ce n'est pas un détail d'outillage : c'est la raison pour laquelle les
douze défauts du § 12.2 sortent aujourd'hui et pas avant. Les relèves précédentes n'ont
rien manqué par négligence — **elles regardaient un échantillon qui se croyait complet.**

`scripts/planche-video.py` garde la **dernière image de chaque écran** et détecte la
coupure sur la **chute de pixels allumés d'un `clear()`**. Or :

1. ⛔⛔ **un écran de QUESTION n'est jamais effacé avant sa réponse** — la réponse hérite
   de sa figure, c'est le principe même de ces épisodes. Les deux écrans sont donc vus
   comme **UN SEUL**, et l'image gardée est celle de la **RÉPONSE**. L'énoncé et ses
   trois propositions ne paraissent sur **aucune planche**. **−2 par paysage, −1 par
   short**, systématiquement ;
2. ⛔ **et l'écart n'est même pas constant** : mesuré sur les 16, la planche annonce
   **12, 13 ou 14** écrans là où il y en a 15 (e5 : 12 · e2 : 14), et **5 ou 6** là où
   il y en a 6. Un `clear()` partiel coupe en trop, un fondu lent ne coupe pas assez.

| ce que montre la planche | ce qu'il y a |
|---|---|
| 12 à 14 écrans par paysage | **15** |
| 5 à 6 par short | **6** |
| **~196 écrans sur les 16** | **168 réels, dont 24 de question jamais montrés** |

⭐⭐ **Une planche de contact ne prouve donc pas qu'on a vu les écrans. Elle prouve
qu'on a vu ceux qu'un seuil de luminance a bien voulu couper.** Et elle a l'air
complète : rien, sur l'image, ne dit qu'il en manque deux.

⭐ **Le remède ne consiste pas à régler le seuil** — un meilleur seuil resterait une
devinette. `manim/poste2/ecrans-derivation.sh` prend la liste des écrans **dans le
JOURNAL du dry run**, qui la connaît, et en extrait un par un à l'image pleine, à
l'instant où le contenu est complet. **168 sur 168 attendues, 0 échec**, et il refuse
si le MP4 **ou le journal** est plus vieux que le script.

⛔ **Ce que ça veut dire pour les séries voisines** : le logarithme, sinus-cosinus et
TVI ont tous été validés à la planche de contact. **Leurs écrans de question n'ont donc
jamais été regardés non plus** — ni les 1 à 3 autres que le seuil a sautés par épisode.
⚠️ Ce n'est pas une accusation, c'est une mesure : `ecrans-derivation.sh` se recopie en
dix minutes pour chacune. **C'est une décision du chef, pas de cette session.**

## 12.1 ⛔⛔ CE QUE ÇA A SORTI : 12 DÉFAUTS VISUELS, ET AUCUN INSTRUMENT NE LES VOIT

**168 écrans sur 168 regardés à l'image pleine, un par un.** Résultat :

| | combien | sur combien |
|---|---|---|
| écrans regardés | **168** | 168 (154 vus un par un + 14 couverts par 2 groupes d'images **identiques au bit près**, md5) |
| ⛔⛔ **défauts visuels francs** | **12** | sur 168 écrans · **10 épisodes sur 16** |
| ⚠️ défauts visuels mineurs | **4** | étiquette traversée, Ti-Margo qui mord |
| ✅ fautes de mathématiques | **0** | les 168, calculs refaits |
| ce qu'en disent les 14 familles du dry run | **0 BORD · 0 RECOUVREMENT · 0 HORS-CADRE · 0 AMBIGU · 0 BAS** | 16/16 épisodes |

⭐⭐ **C'est la démonstration la plus nette qu'ait produite ce chantier : un zéro sur
quelque chose de visuel ne prouve rien.** La garde élargie est juste, son étalon est
vu crier sur douze familles, son dénominateur est imprimé — et elle ne voit **aucun**
de ces douze défauts, parce qu'aucun n'est de son ressort. Un texte posé **par-dessus
une figure** n'est pas un `RECOUVREMENT` au sens du socle : le socle teste les places
libres **entre blocs de texte**, pas entre un bloc et un graphe.

### LES 12 FRANCS, UN PAR UN — ⛔ chacun a été revu à un second instant pour écarter l'artefact d'extraction

**A. Un texte écrit PAR-DESSUS une figure (6)**
| | écran | ce qu'on voit |
|---|---|---|
| 1 | **e1 `07b-reponse`** | « (√x)′ = 1/(2√x) » couvre le graphe : l'étiquette d'axe « 2 », la courbe, et le label « √x ». La ligne verte du bas traverse les graduations « 1 » et « 4 » |
| 2 | **e7 `07b-reponse`** | « x dans [0 ; 5] » est posé sur les graduations 0,1,2,3,4,5 **et** sur le « 1 » de l'axe vertical |
| 3 | **e8 `07b-reponse`** | l'étiquette orange « v ′(t) = 5e^(−t/2)(1 − t/2) » est en travers de la courbe ; « sur [0 ; 10] » couvre les graduations « 2 » et « 10 » |
| 4 | ⛔⛔ **e8 `09b-correction`** | **le pire** : tout le tableau de variations (ligne x, ligne f′, ligne f, les filets, les flèches rouge et verte, les valeurs −0,41 / −1 / e²) est dessiné **sur** la courbe et ses axes. Illisible — « −2 » paraît deux fois, le « x » du tableau est sur l'axe |
| 5 | **e4 `03-theoreme`** | le titre « La règle » est **recouvert** par la formule « F(x) = u(v(x)) » |
| 6 | **e8 `04b-reponse`** | « un PRODUIT, et dedans une COMPOSÉE » déborde dans la colonne de QUESTION et passe **sur la pastille A** et sa boîte |

**B. Un texte écrit PAR-DESSUS une boîte de proposition (4) — les shorts**
| | écran | ce qu'on voit |
|---|---|---|
| 7 | **s3 `02b-reponse`** | « f(1) = 3, puis g(3) = 5 » sur la boîte C grisée |
| 8 | **s5 `02b-reponse`** | « B inverse les deux signes » sur « un MAXIMUM » |
| 9 | **s6 `02b-reponse`** | « pente −3, écart (x − 2) » sur la boîte C **sélectionnée** et sur sa coche |
| 10 | **s8 `02b-reponse`** | « f ′(x) = e^(−x)(1 − x) » sur la boîte C grisée |

**C. Un trait orange qui traverse un texte et finit dans le vide (2)**
| | écran | ce qu'on voit |
|---|---|---|
| 11 | **e1 `04b-reponse`** | un segment orange part de « 5x⁴ » en diagonale et **barre** « A : la puissance est bonne, le 5 manque » au mot « puissance », puis s'arrête dans le noir |
| 12 | **e6 `04b-reponse`** | le même trait barre « sur x²/4, en a = 4 : » au niveau du « = » |

⭐ **Les deux traits ont la même forme** — un `g_tangente` ou une amorce de flèche qui
ne trouve pas sa cible. ⚠️ Et ils sont tous les deux sur un `04b-reponse` : c'est une
piste, pas une conclusion.

**D. Les 4 mineurs, à lire, pas forcément à corriger**
- **e6 `06-piege`** : la tangente horizontale orange passe à travers l'étiquette d'axe « 3 ».
- **e8 `01-situation`** et **e8 `04-question`** : l'étiquette « v(t) » est traversée par sa propre courbe.
- ⚠️ **s2 `01-image`** : **Ti-Margo mord le bas de « ce qu'on JETTE »** — c'est la famille
  `BAS`, et `BAS` compte **0** sur cet épisode. Le garde regarde la position du bloc
  dans le repère, pas le pixel de la mascotte.

### ⭐⭐ ET CE QUI A FAIT TROUVER CES DOUZE-LÀ, NOMMÉMENT
⛔ **Pas la planche de contact.** `scripts/planche-video.py` garde la dernière image de
chaque écran et coupe sur la chute de pixels d'un `clear()`. **Mesure sur les 16 :** il
détecte **12, 13 ou 14** écrans là où il y en a 15, et **5 ou 6** là où il y en a 6.
Deux écarts de natures opposées :
1. un écran de **QUESTION** n'est pas effacé avant sa réponse (elle hérite de sa
   figure) : les deux sont vus comme **UN**, et l'image gardée est celle de la
   **RÉPONSE**. L'énoncé ne paraît sur **aucune** planche (−2 par paysage, −1 par short) ;
2. et ce n'est **pas** un décalage constant : e5 n'en montre que **12**, e2 et s6 en
   montrent **un de plus**. La détection par seuil de luminance n'est ni exacte ni
   monotone.
⭐ **Une planche de contact ne prouve donc pas qu'on a vu les 15 écrans. Elle prouve
qu'on a vu ceux qu'un seuil a bien voulu couper.** D'où `ecrans-derivation.sh`.

## ⭐⭐⭐ 12.1bis LES DOUZE DÉFAUTS ONT QUATRE CAUSES, ET CE SONT DES RÈGLES

> ⛔ **Ce § est le plus utile du § 12, et c'est lui qu'il faut lire si on n'en lit
> qu'un.** Douze défauts, ce sont douze anecdotes ; quatre causes, ce sont quatre
> règles qu'on peut appliquer à la prochaine série AVANT de la rendre. **Aucune des
> quatre n'est une faute de goût** : chacune est une mécanique du socle ou une
> habitude d'écriture, et chacune se vérifie en lisant le code, pas en regardant
> l'écran. ⭐ Demandé sous cette forme par le chef d'orchestre : *une cause nommée vaut
> dix corrections.*

### RÈGLE 1 (socle) — ⛔⛔ UN OBJET HORS REGISTRE RESTE À L'ÉCRAN
`g_tangente()`, `g_secante()`, `g_triangle_pente()` et `g_pt()` **rendent un mobject et
ne l'inscrivent nulle part**. `g_effacer(G)` ne connaît que `G.ax`, `G.etiq`,
`G.courbes` et `G.etiquettes`. Un objet posé sur un écran de QUESTION et non inscrit
**survit** à l'effacement de la réponse.
⭐ **Le remède passe par le registre, jamais par un `FadeOut` ajouté à la main** :
`G.courbes = list(getattr(G, "courbes", [])) + [tg]`. La docstring de `g_effacer` le dit
déjà — « un contournement par épisode est un contournement qu'un épisode oubliera » —
et `der_tangente.py:604` l'applique correctement ailleurs dans le même fichier.
⚠️ **Comment la vérifier sans rendre** : chercher un `g_*()` passé directement à
`self.add(...)` sur un écran dont la réponse appelle `g_effacer`. Deux sites sur la
série, e1 `04b` et e6 `04b`, et le `grep` les a trouvés tous les deux.
⏳ **Le vrai remède est dans le socle** (que `g_tangente` inscrive elle-même), et il
n'a pas été fait : une correction de socle périmerait les 16 planches et les 168 écrans
déjà regardés. **À faire le jour où le socle rouvre.**

### RÈGLE 2 (socle) — ⛔⛔ UN ÉCRAN DE RÉPONSE HÉRITE DE SA QUESTION, FIGURE COMPRISE
Un `b-reponse` ne fait **jamais** de `clear()` : c'est voulu, il garde les cartes. Mais
il garde **aussi** tout ce que la question a posé dans la colonne de gauche — et s'il y
trace sa propre figure, les deux se superposent.
⚠️ **Et `g_effacer` n'y peut rien** quand les objets de la question ne sont pas dans un
`graphe()` : une droite graduée faite de `plan_axes()`, une bande, une étiquette libre,
un bloc de données. **Il n'y a alors rien pour les reprendre, et rien ne le dit.**
⭐ **Le remède : la question REND ses objets à son appelant**, et la réponse les efface
avant de tracer. e7 et e8 le font maintenant (`return cartes, pause, rebours, fig_q`).
⚠️ **Comment la vérifier** : tout objet ajouté dans un `question_*()` hors d'un `G` doit
apparaître dans son `return`.

### RÈGLE 3 (écriture) — ⛔⛔ UNE COTE ÉCRITE EN DUR À CÔTÉ D'UN DÉCOR QUI BOUGE
Six des douze défauts viennent d'un **nombre écrit à la main** là où il fallait
**interroger le mobject que le socle venait de poser** :
- quatre shorts posaient leur bloc de réponse à une ordonnée fixe (−1,85 / −1,90 /
  −2,05) sous une pile de cartes **dont la hauteur dépend du nombre de lignes des
  propositions** ;
- e7 et e8 bornaient leur colonne de gauche à `xmax=6,2`, **la marge du CADRE et non le
  bord des cartes**, donc le texte filait sous la colonne de droite.
⛔⛔ **ET TROIS DES QUATRE SHORTS PORTAIENT UN COMMENTAIRE QUI ANNONÇAIT LA MESURE** :
« on ne devine pas sa cote : elle est mesurée sur la pile de cartes de ce short ». Elle
ne l'était pas. ⭐ **Une phrase qui annonce une mesure sans la faire coûte plus cher
qu'un silence : elle décourage le lecteur suivant de vérifier.** C'est « nommer une
source sans la relire » (leçon n° 3 du § 10.8) appliqué à sa propre scène.
⭐ **Le remède, et il tient en une ligne** :
`bas = min(float(c.get_bottom()[1]) for c in cartes)` ·
`xm = min(float(c.get_left()[0]) for c in cartes) - 0.25`.
C'est la leçon n° 6 du § 10.8 : *un calcul qui MODÉLISE le socle au lieu de le lui
demander est une seconde implémentation, et deux implémentations divergent en silence.*
⚠️ **Comment la vérifier** : chercher une ordonnée ou un `xmax` littéral dans un
`reponse_*()`. Il ne devrait pas y en avoir.

### RÈGLE 4 (ce qu'aucun garde ne couvre) — ⛔⛔ DEUX OBJETS CHACUN DANS LE CADRE
e4 écrivait sa formule **sur son titre** ; e8 posait son **tableau de variations sur la
courbe**, sur toute la largeur. Les deux objets sont **chacun dans la marge**, donc
`BORDS=1` se tait ; et `RECOUVREMENT` **ne compare que des blocs de TEXTE entre eux**,
jamais un texte et une figure, ni un texte et une carte.
⛔ **C'est l'angle mort le plus large de l'outillage, et il est structurel** : la série
continuité l'avait déjà payé trois fois, la docstring de `titre_ecran` le raconte pour
la colonne de DROITE — il est revenu par la ligne du DESSOUS.
⭐ **Il n'y a pas de remède automatique ici, et c'est le point** : la seule mesure qui
voit la règle 4 est **l'œil sur les 168 écrans**. Les trois autres règles se vérifient
en lisant le code ; celle-ci, non.

⚠️ **Une cinquième, mineure mais de la même famille** : le garde `BAS` vit dans
`EcransDer.sous()`. Un bloc qui ne passe pas par `sous()` — tous ceux des shorts —
n'est **jamais** mesuré, et `BAS` rend 0. Ti-Margo mordait « ce qu'on JETTE » sur s2
pendant que le compteur affichait zéro. ⭐ Et même quand il crie, `BAS` annonce une
morsure **conditionnelle** (« SI sa droite dépasse 5,3 ») **sans jamais mesurer cette
condition** : il crie sur la moitié d'un ET, donc il rend des candidats, pas des
verdicts. C'est ce qui a rendu le `BAS` du logarithme faux positif (§ 12.3).

## 12.2 CE QUI EST FAIT, ET MESURÉ PAR MOI

**Commit `fb457eb60`** — 8 fichiers, **rien de poussé**.

| ce qu'on mesure | le chiffre | sur combien |
|---|---|---|
| planches `-ql` | **16**, 0 échec, **656 s** | 16/16, MP4 datés 13:27 → 13:37 |
| · la garde de fraîcheur | MP4 postérieur à son script **et** à son socle | 16/16, 0 refus |
| écrans de question extraits à part, au zoom | **24** | 8×2 paysages + 8×1 shorts |
| images plein cadre, un écran = une image | **168 sur 168 attendues**, 0 échec | 854×480 (paysages) · 480×854 (shorts) |
| les 8 instruments du § 11, remesurés | **tous identiques au § 11** | voir ci-dessous |

⭐ **Les huit remesures, faites avant de produire quoi que ce soit** : marques
**168 clips / 13 586 marques / 0 faute**, rapport max **0,986** · ordre des ancres **5
ambiguës (les 5 connues et closes) + 0 en arrière sur 415** · son étalon **3/3** ·
dry run **0 défaut franc · 36 lignes à lire · 14/14 familles · 168/168 écrans** ·
`etalon-dry-derivation.sh` **34/34** · temps de lecture **MODE RÉEL, pire 2,20 mots/s
sur 465 blocs, 168/168 écrans** · fraîcheur **0 journal périmé sur 16** · ancres
**478 + 136, 0 faute** · contrôleur de contenu **0 faute**.

### LES DEUX OUTILS NEUFS
- **`manim/poste2/planches-derivation.sh`** — recopié de `planches-logarithme.sh`, avec
  ses trois gardes, **plus une quatrième** : l'extraction des écrans de QUESTION à
  `ffmpeg -ss` depuis la ligne `ECRAN` du journal, à l'instant « début de la réponse
  moins 1,2 s ». ⚠️ `ffmpeg` **existe** sur ce poste (`/c/ffmpeg/bin/ffmpeg`) : le
  bandeau de `scripts/planche-video.py` qui dit le contraire est périmé.
- **`manim/poste2/ecrans-derivation.sh`** — les 168 écrans, un par un, **sans rendre un
  seul Manim** : il travaille sur les MP4 `-ql` déjà là et sur les journaux. Il refuse
  si le MP4 **ou le journal** est plus vieux que le script, et il dit **combien
  d'images sur combien d'écrans attendus**.

## 12.3 ✅ LA TÂCHE DE SECOND PLAN EST FINIE — LES 4 SÉRIES SONT À n/n

`python -X utf8 manim/poste2/familles-marqueurs.py` :
**dérivation 11/11 · logarithme 9/9 · sinus-cosinus 8/8 · TVI 5/5**, et **0 faux témoin**.

| | avant | après | ce qui est arrivé |
|---|---|---|---|
| logarithme | 5/9 | **9/9** | AMBIGU, BAS, RECOUVREMENT et VALEUR-AXE entrent dans la table |
| sinus-cosinus | 6/8 | **8/8** | AMBIGU et BAS entrent |
| TVI | 5/5 | **5/5** | le trou n'existait pas ; c'est le **denominateur** et les deux gardes anti-rechute qui manquaient |

⭐⭐ **`SERRE` est branchée sur ce qui est RÉELLEMENT émis** : **retirée** du logarithme
(aucune de ses sources ne l'émet — ses `print` sont dans `trigo_ecrans.py` et un fichier
de 5e), **gardée** sur sinus-cosinus où `trigo_ecrans.py` l'émet pour de vrai, **absente**
de TVI. La règle n'est pas « SERRE dedans » ou « SERRE dehors » : **un témoin qui ne
regarde rien doit se taire, pas acquitter.**

### ✅ LE PORTAGE A SORTI UN `BAS` DANS UNE SÉRIE EN PRODUCTION — ET IL EST CLOS
**`e1-ln_definition` porte un `BAS`** — « le bloc descend à **−2.77**, sous −2,15 — il
mordra Ti-Margo si sa droite dépasse 5,3 ». Il dormait dans un journal que personne ne
grepait, et je l'ai remonté au chef parce que **le logarithme est en ligne**.

✅ **Le chef l'a tranché le 01/12, à l'image du HD en production, et c'est un FAUX
POSITIF** : le marqueur tombe entre `07b-reponse` (301,33) et `08-rediger` (336,27) ;
le bloc « une horizontale, même très basse, coupe ln en UN seul point » s'arrête à
≈ **−4,2** en unités Manim, soit **21 % de la largeur**, quand la morsure était annoncée
à partir de **+5,3**, soit **87 %**. **Plus de neuf unités d'écart, aucun contact.**
C'est au § 30 de `manim/REPRISE-logarithme-terminale.md`. ⛔ **Ne rouvre rien.**

⭐ Et la leçon n'est pas « le signalement était inutile » : il était juste au moment où
il a été fait, et c'est la LECTURE de l'image qui l'a fermé. **Le garde `BAS` annonce
une morsure conditionnelle (« SI sa droite dépasse 5,3 ») et ne mesure jamais cette
condition** — il crie sur la moitié d'un ET. Un instrument qui ne mesure qu'un des deux
termes de sa propre condition rend des candidats, pas des verdicts.

⏳ Restent 2 `VALEUR-AXE` à l'essai 2/4, informatifs, non lus.

### LES TROIS ÉTALONS, ET ILS ONT ÉTÉ **VUS ROUGIR**
| | sur la garde réelle | sur une garde **amputée d'une famille** |
|---|---|---|
| `etalon-dry-logarithme.sh` | **33/33** | 31/33 (BAS ne crie plus, et le compte tombe de 12/12) |
| `etalon-dry-sinus-cosinus.sh` | **28/28** | 26/28 (SERRE) |
| `etalon-dry-tvi.sh` | **29/29** | 26/29 (AUDIT-ABSENT) |

⭐ L'amputation choisie est le cas **BORGNE** (une famille retirée de la table), pas le
cas **CASSÉ** : c'est la leçon n° 2 du § 10.9. ⭐⭐ Et la garde n° 2 a rattrapé les trois
fois : la famille retirée est ressortie en **« FAMILLE INCONNUE »**. La protection ne
vient plus d'un compteur qu'on espère utile.

⚠️ **L'ancien `etalon-dry-logarithme.sh` ne prouvait rien** : il fabriquait un témoin
puis le `grep`ait **lui-même**, famille par famille — il vérifiait que `grep` sait
compter, pas que la garde lit. Et il écrivait ce témoin **dans les vrais journaux**.

### ⚠️ DEUX CHANGEMENTS DE LECTURE SUR TVI, MESURÉS AVANT D'ÊTRE FAITS
1. **Les compteurs sont ancrés.** L'ancien bandeau disait « `grep "^ECRAN"` SOUS-COMPTE » —
   vrai du journal **brut**, faux après le `tr "\r" "\n"`. Mesure des deux façons sur les
   5 journaux : ECRAN 75/75, MARQUES 5/5, QUESTION 10/10, AUDIT-AVANCE 64/64,
   AUDIT-ABSENT 0/0, AUDIT-TARD 150/150, RETARD 3/3, BORD 0/0 — **identiques**. Sur les
   trois séries, l'ancre ne change **qu'un seul chiffre** : le BORD du logarithme passe
   de 1 à 0, et ce 1 était le faux positif connu (« D'ABORD LE DOMAINE »).
2. ⚠️⚠️ **`AUDIT-AVANCE` passe de « défaut franc » à « à lire » sur TVI.** Les 5 journaux
   en portent **64**, soit **12,8 par épisode** : les 5/5 sortaient « A CORRIGER » en
   permanence, et un instrument qui crie partout ne se lit plus. Le registre le classe
   « à lire », comme les trois autres séries.
   ### ⏳⏳ ET C'EST UN POINT OUVERT, PAS UN DOSSIER CLASSÉ
   ⛔ **12,8 par épisode, c'est SIX FOIS le taux des voisines** — logarithme **2,00**
   (24 sur 12 épisodes), dérivation **2,19** (35 sur 16). Sur une série **en production
   depuis le 27/11**. Un facteur six entre deux séries bâties sur le même socle n'est
   pas du bruit : ou bien les écrans de TVI affichent vraiment des nombres avant que la
   voix les dise, ou bien quelque chose de propre à cette série fausse le compte.
   ⭐ **Le chef a confirmé le 01/12 que c'est SON chantier**, pas celui de la session
   qui tient cette note, et qu'il ne doit pas détourner de la dérivation. La liste
   complète est imprimée à la fin de `dry-tvi.sh`, les plus fréquents d'abord.
   ⛔ **Personne ne l'a encore lue.** Reclasser la famille ne la lit pas.

## ✅ 12.3bis LES 12 DÉFAUTS SONT CORRIGÉS ET RELUS (01/12, ~15:00 → ~16:00)

**Le chef a tranché : correction ici, par la session qui a regardé.** Sa raison vaut
d'être gardée — *passer la main coûterait la seule chose qui ne se transmet pas, le
regard déjà posé sur les 168 écrans ; une description écrite d'un défaut visuel perd
toujours quelque chose.*

**La boucle imposée, et elle n'est pas négociable : corriger → refaire le `-ql` →
RELIRE ses écrans → et seulement alors le HD.** ⛔ Jamais « je corrige les dix, puis je
relis tout » : une correction d'encombrement en crée souvent une autre à côté, et c'est
arrivé **deux fois** ce jour-là.

| | état | mesuré |
|---|---|---|
| les 12 défauts francs | ✅ **corrigés et relus à l'image** | 16/16 épisodes re-mesurés |
| le mineur `BAS` de s2 | ✅ corrigé | Ti-Margo ne mord plus |
| dry run des 16 | **0 défaut franc · 14/14 familles · 168/168 écrans** | après correction |
| ⏳ 3 étiquettes traversées par leur courbe | **non corrigées, nommées** | e6 `06`, e8 `01`, e8 `04` |

### ⛔⛔ DEUX CORRECTIONS ONT ÉCHOUÉ, ET LES DEUX L'ONT DIT
1. **Les cinq shorts.** Descendre les blocs sous les cartes les a fait passer **sous le
   plancher** (−3,18 à −3,48) ou toucher celui du dessus. Le garde a CRIÉ.
   ⭐ Puis la mesure a donné le vrai chiffre : la bande libre sous les cartes vaut
   **0,04 · 0,09 · 0,12 · 0,43 · 0,46 unité**. Y empiler le second bloc demandait de le
   réduire à **11 %, 14 %, 19 %, 61 % et 74 %** — à ce point-là ce n'est plus un texte.
   **Les deux versions, la défectueuse et la mienne, étaient deux symptômes du même
   fait : il n'y a pas de place en dessous.**
   ⭐ **Le second bloc REMPLACE donc le premier** : ils sont séquentiels dans la voix,
   donc les montrer l'un après l'autre ne coûte **aucun mot** et les rend lisibles. Et
   vérifié à l'image : **la bonne réponse reste sur sa carte surlignée**, donc le bloc
   remplacé ne coûte rien à ce que l'élève emporte.
   ⏳ **Si on veut les deux ensemble, il faut libérer de la place AU-DESSUS** (effacer
   les cartes perdantes), pas en dessous. **C'est de la pédagogie, pas de la mise en
   page** — décision ouverte.
2. ⛔⛔ **e8 n'a pas rendu pendant une demi-heure sans que je le voie.** Itérer un
   `VGroup` rend ses ENFANTS, et c'est le GROUPE qui est dans `self.mobjects` : le
   filtre vidait la liste et `play()` sans animation lève `ValueError`. La scène
   s'arrêtait à **10 écrans sur 15**.
   ⛔ **Et j'avais passé tout le lot dans un `tail -40`** : code de sortie 0, dernières
   lignes vertes, un épisode entier manquant au milieu. *Un code de sortie n'est pas une
   mesure — une sortie tronquée non plus.* ⭐ Seul le **compte d'écrans** du dry run l'a
   attrapé : une scène qui s'arrête au dixième rend un MP4 parfaitement valide,
   simplement plus court.

### ⚠️⚠️ ET MA PREMIÈRE LECTURE DES 168 ÉCRANS AVAIT MANQUÉ UN DÉFAUT
`e6 04b` : à 854×480 je l'avais lu comme « le texte va jusqu'au bord ». **Au zoom ×8,
son « va » se pose sur le bord de la carte A** — 12 pixels d'encre rouge dans la bande
des cartes, lignes y 182-193.
⭐⭐ **Mesuré sur l'image plutôt que généralisé** : le code porte **42 `xmax` littéraux**
au-delà du bord des cartes, sur les 8 paysages — et sur les **24 écrans de réponse, UN
SEUL déborde vraiment**. `gauche()` ne réduit que si le texte est plus large, donc les
41 autres sont des candidats qui ne se réaliseront jamais. Les « corriger » aurait
périmé deux HD déjà faits pour une image identique.
⛔ **Un instrument rend des candidats, la lecture rend des verdicts** — et une lecture à
854×480 ne rend pas de verdict sur un recouvrement de douze pixels.

## ⏳ 12.3ter L'ÉTAT DES HD, ÉPISODE PAR ÉPISODE — ⭐ C'EST LE TABLEAU À REPRENDRE

## ⛔⛔ ET D'ABORD UNE CORRECTION : « UNE HEURE PAR PAYSAGE » ÉTAIT FAUX

J'ai écrit dans ce § , et dit au chef, qu'un HD de paysage prenait **environ une heure**
et que les seize demandaient **une dizaine d'heures**. ⛔ **C'était un souvenir, pas une
mesure.** J'avais soustrait l'heure de fin d'un rendu d'une heure de lancement que je
n'avais jamais relevée.

⭐ **Mesuré sur les quatre premiers HD, horodatage du log contre horodatage du MP4 :**

| | e1 | e2 | e3 | e5 |
|---|---|---|---|---|
| rendu | 8,6 min | 9,6 min | 8,9 min | 10,8 min |
| vidéo | 515,1 s | 577,2 s | 531,4 s | 650,3 s |
| **minutes de rendu par minute de vidéo** | **1,00** | **1,00** | **1,00** | **1,00** |

⭐⭐ **Un HD rend en TEMPS RÉEL, à 1,00 près, et le ratio est le même à deux décimales
sur les quatre.** C'est un repère bien plus utile qu'une durée : il se transporte d'un
épisode à l'autre et d'une série à l'autre.

**Les 8 paysages = 4 806 s de vidéo = 80 min.** Donc **~80 min de machine pour les huit**,
pas une journée. ⚠️ Et **le verrou reste partagé** avec les autres séries : un HD d'ici
attend derrière un HD de sinus-cosinus, et c'est voulu — l'attente, elle, n'est pas dans
ces 80 minutes.

⛔ **La leçon est ancienne et je l'ai repayée** : *un chiffre non mesuré est un
souvenir*. Celui-là serait parti dans la planification du chef et dans la note de ma
remplaçante.

| | écrit | relu à l'image | HD | les cinq contrôles |
|---|---|---|---|---|
| **e1** `der_formules` | ✅ corrigé (2) | ✅ | ✅ | **5/5** · 515,10 s vs 514,73 (0,37) · 1920×1080 · queue +2,05 · 0 bord |
| **e2** `der_somme_produit_quotient` | ✅ sans défaut | ✅ | ✅ | **5/5** · 577,23 s vs 576,86 (0,37) · 1920×1080 · queue +2,07 · 0 bord |
| **e3** `der_composee_ecrire` | ✅ sans défaut | ✅ | ✅ | **5/5** · 531,37 s vs 531,06 (0,30) · 1920×1080 · queue +2,07 · 0 bord |
| **e4** `der_composee` | ✅ corrigé (1) | ✅ **+ relu dans le HD** | ✅ | **5/5** · 618,08 s vs 617,67 (0,42) · 1920×1080 · queue +2,06 · 0 bord |
| **e5** `der_variation` | ✅ sans défaut | ✅ | ✅ | **5/5** · 650,33 s vs 650,06 (0,27) · 1920×1080 · queue +2,06 · 0 bord |
| **e6** `der_tangente` | ✅ corrigé (2) | ✅ **+ remesuré dans le HD : 0 pixel** | ✅ | **5/5** · 621,83 s vs 621,53 (0,30) · 1920×1080 · queue +2,06 · 0 bord |
| **e7** `der_optimisation` | ✅ corrigé (2) | ✅ **+ relu dans le HD** | ✅ | **5/5** · 638,93 s vs 638,66 (0,27) · 1920×1080 · queue +2,07 · 0 bord |
| **e8** `der_defi` | ✅ corrigé (3) | ✅ **+ relu dans le HD** | ✅ | **5/5** · 656,00 s vs 655,60 (0,40) · 1920×1080 · queue +2,07 · 0 bord |
| **s1** `der_formules_short` | ✅ | ✅ | ✅ | **5/5** · 115,20 s vs 115,07 (0,13) · 1080×1920 · queue +1,66 |
| **s2** `…_quotient_short` | ✅ corrigé (1) | ✅ **+ relu dans le HD** | ✅ | **5/5** · 143,18 s vs 143,00 (0,18) · 1080×1920 · queue +1,66 |
| **s3** `der_composee_ecrire_short` | ✅ corrigé (1) | ✅ | ✅ | **5/5** · 114,75 s vs 114,60 (0,15) · 1080×1920 · queue +1,66 |
| **s4** `der_composee_short` | ✅ | ✅ | ✅ | **5/5** · 136,43 s vs 136,33 (0,10) · 1080×1920 · queue +1,67 |
| **s5** `der_variation_short` | ✅ corrigé (1) | ✅ | ✅ | **5/5** · 134,43 s vs 134,20 (0,23) · 1080×1920 · queue +1,65 |
| **s6** `der_tangente_short` | ✅ corrigé (1) | ✅ **+ relu dans le HD** | ✅ | **5/5** · 147,40 s vs 147,27 (0,13) · 1080×1920 · queue +1,65 |
| **s7** `der_optimisation_short` | ✅ | ✅ | ✅ | **5/5** · 128,13 s vs 128,07 (0,07) · 1080×1920 · queue +1,67 |
| **s8** `der_defi_short` | ✅ corrigé (1) | ✅ | ✅ | **5/5** · 129,91 s vs 129,73 (0,18) · 1080×1920 · queue +1,66 |

### ✅✅✅ LA SÉRIE EST COMPLÈTE — 16/16 RENDUS, 80 CONTRÔLES AU VERT, 0 ÉCHEC
**5 858 s de HD = 1 h 37 min 38 s**, 8 paysages en 1920×1080 et 8 shorts en 1080×1920.
⭐ Frédéric a tranché le 01/12 : **on garde les durées des shorts, aucun mot n'est
coupé.** Les huit partent donc de 1 min 55 à 2 min 27, texte inchangé.

### ⭐⭐ ET LES DEUX REPÈRES, MIS À L'ÉPREUVE SUR UN FORMAT QU'ILS N'AVAIENT PAS VU
Les repères avaient été étalonnés sur des paysages de 8 à 11 min. **Deux prédictions
écrites AVANT de rendre le premier short** (`manim/poste2/.prediction-shorts.txt`) :

| | prédit | mesuré | |
|---|---|---|---|
| queue audio | +1,65 à +1,67 | **+1,65 à +1,67** | ✅ **tenue** |
| écart `-ql`/HD | 0,10 à 0,20 | **0,07 à 0,23** | ⛔ **trop étroite** |

⭐ **La queue se transporte parce que ce n'est pas la VALEUR qui est stable, c'est
l'ÉCART à la valeur calculée** : 1,7 s attendus en short contre 2,1 en paysage, et dans
les deux cas la mesure tombe **0,03 à 0,05 s en dessous**. C'est l'arrondi à l'image, et
il ne dépend ni du format ni de la longueur.

⛔ **L'écart, lui, m'a corrigée.** La direction était juste — 0,07–0,23 contre 0,27–0,42,
donc bien plus petit — et l'estimation par le rapport d'écrans (6/15 → 0,11–0,17)
attrapait le centre. **Mais pas la dispersion.**
⭐⭐ Ce que la mesure apprend, et que je n'avais pas vu : **la MOYENNE suit le nombre
d'écrans, la DISPERSION est ABSOLUE.** Paysages : moyenne ≈ 0,34, étendue ±0,08.
Shorts : moyenne ≈ 0,15, **étendue ±0,08 aussi**. La fourchette ne se contracte pas
quand la vidéo raccourcit.
⭐ **Le repère juste est donc : écart ≈ 0,022 s par écran, ± 0,08 s**, et non une
fourchette proportionnelle. ⛔ Un repère qu'on transporte sans le remettre à l'épreuve
sur un format neuf devient un faux témoin de plus — et celui-ci l'aurait été sur s7
(0,07) comme sur s5 (0,23).

### ✅✅ LES HUIT PAYSAGES SONT RENDUS ET CONTRÔLÉS — 8/8, 40/40 CONTRÔLES AU VERT

**4 809 s de HD = 1 h 20 de vidéo**, en 1920×1080, et les **cinq contrôles au vert sur
les huit** : 40 contrôles, 0 échec.

| | e1 | e2 | e3 | e4 | e5 | e6 | e7 | e8 |
|---|---|---|---|---|---|---|---|---|
| HD (s) | 515,10 | 577,23 | 531,37 | 618,08 | 650,33 | 621,83 | 638,93 | 656,00 |
| écart au `-ql` | 0,37 | 0,37 | 0,30 | 0,42 | 0,27 | 0,30 | 0,27 | 0,40 |
| queue audio | +2,05 | +2,07 | +2,07 | +2,06 | +2,06 | +2,06 | +2,07 | +2,07 |

⭐⭐ **Les deux colonnes de droite sont des REPÈRES, et c'est leur stabilité qui en fait
des instruments.** L'écart `-ql`/HD tient dans **0,27–0,42 s** sur huit vidéos de 8 min 35
à 10 min 56 : c'est l'arrondi au cadre entre 15 et 60 images/s. La queue audio tient dans
**+2,05 à +2,07 s** pour 2,1 attendue — soit **0,03 à 0,05 s** sous la valeur calculée,
l'arrondi à l'image près.
⭐ **Un écart qui sortirait de 0,27–0,42, ou une queue qui sortirait de +2,05–2,07,
mériterait qu'on regarde pourquoi — bien avant les 2 s et les 0,6 s de tolérance.**
⛔ **La tolérance dit quand REFUSER, le repère dit quand S'ÉTONNER**, et n'avoir que le
premier laisse passer tout ce qui dérive sans franchir le seuil. C'est la forme de tous
les défauts trouvés ce jour-là.

## 12.4 ⛔⛔ CE QUI N'EST PAS FAIT, ET QU'IL NE FAUT PAS CROIRE FAIT

- ⛔⛔ **LES HD DE SHORTS SONT INTERDITS, ET CE N'EST PAS TECHNIQUE.** Frédéric veut
  plafonner les shorts à **1 min 58**. Mesure du chef : **six sur huit dépassent**
  (jusqu'à 2 min 27), il faudrait retirer **111 s** alors que le silence disponible est
  de **78 s** — tenir le plafond veut dire couper **~244 mots**. ⛔ **Sa réponse n'est
  pas venue.** Si c'est « coupe », les shorts repartent à l'écriture et leurs planches
  seront à refaire : un HD fait maintenant serait à jeter. **Les 8 shorts s'arrêtent
  après leur planche relue — elle l'est.**
- ⏳ **Les HD de paysages, eux, partent.** Voir le tableau du § 12.3ter pour l'état exact.
- ⛔ **Rien n'est poussé.** Rien sur R2, aucune clé dans `lib/videos/videos-r2.json`,
  aucune ligne dans `notion_ressources`, rien sur YouTube.
- ⏳ Les 3 étiquettes traversées par leur propre courbe : cosmétiques, **décision**.
- ⏳ Les 64 `AUDIT-AVANCE` de TVI (§ 12.3) : **chantier du chef**, à lire.
- ⏳ Les 35 `AUDIT-AVANCE` de la dérivation (§ 11.3) : une décision, pas un défaut.
- ⏳ Les 16 blocs d'écart entre les deux modes du temps de lecture (§ 11.1).
- ⏳ ⚠️ **Les séries voisines n'ont jamais eu leurs écrans de question regardés** non
  plus (§ 12.0) : `ecrans-derivation.sh` se recopie en dix minutes. **Décision du chef.**

## 12.5 ⛔ LE PROCHAIN GESTE, DANS L'ORDRE EXACT

1. **Lire le § 12.0 (la trouvaille), puis le § 12.1bis (les quatre causes), puis le
   § 12.3ter (l'état des HD).** Le reste est de l'histoire utile mais pas urgente.
2. ✅ **Les 8 paysages sont FAITS** — 8/8 rendus, 40 contrôles au vert (§ 12.3ter).
   ⛔ **Il n'y a rien à refaire de ce côté**, sauf si un épisode est recorrigé : le
   contrôle de fraîcheur le dira (le HD deviendrait plus vieux que son script).
3. ⛔⛔ **LE SEUL GESTE QUI RESTE EST SUSPENDU À FRÉDÉRIC : les 8 shorts.** S'il dit
   « garde les durées », on enchaîne les 8 HD sans rien changer —
   `bash manim/poste2/hd-derivation.sh s1` … `s8`, puis les cinq contrôles, un par un.
   ⚠️ **~16 min de machine pour les huit** (1,00 min par min de vidéo, et ils font
   ~2 min chacun). S'il dit « coupe », ils repartent à l'écriture et **leurs planches
   seront à refaire** — c'est pour ça qu'aucun n'a été rendu.
   ⛔ Jamais un lot, et le verrou ne se force ni ne se contourne.
4. ⭐ **Si un épisode doit être recorrigé** : corriger → `dry-derivation.sh <tag>` →
   `planches-derivation.sh <tag>` → `ecrans-derivation.sh <tag>` → **regarder les
   images** → HD. Les scripts refusent un MP4 ou un journal périmé, c'est voulu.
5. ⛔ **Et ne jamais tronquer la sortie d'un lot.** Capturer dans un fichier, puis
   grepper les codes de sortie ET les lignes d'état. La demi-heure perdue sur e8 vient
   de là.
6. ⭐ **La règle de relève** (§ 10.1) : à 65 %, on s'arrête, on écrit, on commite, on
   prévient le chef.

## 12.6 ⭐⭐ LES QUATRE LEÇONS DE CETTE GARDE

1. ⛔⛔ **Un instrument juste, étalonné, au dénominateur imprimé, peut être aveugle au
   défaut qui compte.** La garde de la dérivation lit 14 familles sur 14 émises, son
   étalon la voit crier sur douze, et elle rend **0 BORD · 0 RECOUVREMENT · 0 HORS-CADRE**
   sur une série qui porte **12 défauts visuels**. Ce n'est pas une panne : aucun de ces
   douze n'est de son ressort. ⭐ **La bonne question devant un zéro n'est pas seulement
   « sur combien ? », c'est « sur combien, ET de quoi ? ».**
2. ⛔⛔ **Un échantillonneur qui choisit lui-même ce qu'il montre décide de ce qu'on
   regarde.** La planche de contact saute 2 écrans sur 15 **par construction**, et 1 à 3
   de plus **par accident de seuil** — et elle a l'air complète. ⭐ Le remède n'est pas
   un meilleur seuil : c'est de prendre la liste **dans le journal**, qui la connaît.
3. ⭐⭐ **Un gros chiffre n'est pas un défaut, et un petit écart peut en être un.** Le
   trait orange de e1 fait quelques dizaines de pixels ; il barre une phrase. Le tableau
   de e8 couvre un quart de l'écran ; c'est le même type de faute. **Seule la lecture de
   l'image tranche**, et aucun compteur ne la remplace.
4. ⭐ **Un étalon se pose sur un échantillon dont on a MESURÉ l'état.** `e1-ln_definition`
   porte un vrai `BAS` et `e1-continuite_reconnaitre` un vrai `RETARD` : posés là, les
   contre-épreuves « journal intact → aucun A CORRIGER » auraient accusé la garde d'un
   cri légitime. Les deux étalons se posent donc sur `e2`.

---

# ⭐⭐ 13. DEUX POINTS DU § 12.4 SONT FERMÉS (01/12, ~14:20)

> ⚠️ **Écrit par la session des WAV**, qui tient le § 11 — pas par celle qui tient le
> § 12. Les deux ont travaillé en même temps sur des fichiers différents.
> ⛔ **Ce § est un AJOUT pur** (`cat >>`, qui n'ouvre pas le fichier en lecture) : c'est
> la seule écriture qui ne peut pas tronquer un fichier qu'une autre session écrit. ⛔ Je
> n'ai donc **pas** raturé les deux lignes du § 12.4 ci-dessous — les barrer aurait
> demandé une relecture-réécriture, et c'est exactement le geste qui a coûté 2 605
> lignes à ce projet.

Le § 12.4 liste encore ces deux lignes comme ouvertes. **Elles ne le sont plus :**

| la ligne du § 12.4 | état | commit |
|---|---|---|
| ⏳ « Les 16 blocs d'écart entre les deux modes du temps de lecture » | ✅ **FERMÉ** | `222745c61` |
| ⏳ « Renommer `--muet`, dont le nom est devenu faux » | ✅ **FERMÉ** | `74ab0db12` |

## 13.1 ✅ LES 16 BLOCS : LA CAUSE, ET POURQUOI ON NE LES A PAS MODÉLISÉS

**La cause, mesurée** : `if fin is None: continue` dans `mesurer`. Le **dernier** écran
d'un épisode n'a pas de borne de fin — la ligne `ECRAN` suivante n'existe pas — donc ses
blocs étaient sautés. Les 16 sont exactement les pages d'abonnement : `11-abonne` sur
les 8 paysages, `04-abonne` sur les 8 shorts, un bloc chacune.
⛔ Et l'outil **ne le disait pas** : « 0 bloc au-dessus du seuil sur 465 blocs » cachait
16 blocs jamais regardés.

### ⛔⛔ CE QUE J'AI FAILLI FAIRE, ET L'ÉTALONNAGE QUI L'A ARRÊTÉ
Les WAV existent depuis ce matin, donc `fin = deb + WAV + marge + RESPIRATION` est
tentant. ⭐ **Je l'ai étalonnée AVANT de l'utiliser**, contre les **152 écrans dont les
DEUX bornes existent** :

| écart « prédiction − borne réelle » | min | médiane | max |
|---|---|---|---|
| sur 152 écrans | **−5,005 s** | +0,020 s | **+0,370 s** |
| au-delà de 1 s d'écart | **32 écrans sur 152** (21 %) | | |

La médiane est excellente et la formule est **fausse une fois sur cinq** : un
`self.play(...)` posé **après** `attendre_voix` allonge l'écran, et la formule ne le voit
pas. ⛔ Utilisée telle quelle, elle aurait publié des chiffres d'allure mesurée bâtis sur
un modèle faux à 5 s près — *un calcul qui MODÉLISE le socle au lieu de le lui demander
est une seconde implémentation* (§ 10.8, leçon n° 6).

### ⭐⭐ MAIS LE SIGNE DE L'ÉCART SAUVE LA MESURE, ET C'EST LE POINT
L'écart est presque toujours **négatif** et ne dépasse jamais **+0,370 s** dans l'autre
sens. Donc `WAV + marge + RESPIRATION − 0,370` est une **borne INFÉRIEURE sûre** de la
durée à l'écran, donc `mots / cette durée` est une **borne SUPÉRIEURE sûre du débit**.
⭐ Et un **majorant suffit** à la seule question qu'on pose : *ce bloc dépasse-t-il
2,6 mots/s ?*

**Mesuré sur les 16 : 0,67 mots/s au MAXIMUM** (6 mots en plus de 9 s — ce sont les
pages d'abonnement). Donc **0 bloc peut dépasser la règle**, et la série est couverte :
**465 mesurés + 16 majorés = 481/481**, le même dénominateur que le mode PAROLE.
⛔ L'outil n'écrit pas un *débit* pour ces blocs, il écrit un **MAJORANT**, et sa ligne
de sortie emploie ce mot. `SUR_ESTIME = 0.370` est une constante **nommée**, avec la
mesure dont elle vient et l'ordre de la remesurer si le socle change sa respiration.

### ⭐ ET LE VERDICT A ÉTÉ VU BASCULER — `--etalon-majorants`, **9/9**
Un « 0 peut dépasser la RÈGLE » qu'on n'a jamais vu tomber de l'autre côté ne se
distingue pas d'une ligne décorative.
1. l'état réel : les 16 annoncés non mesurables, majorés, verdict 0 au-dessus ;
2. la RÈGLE abaissée à 0,5 (sous le majorant réel de 0,67) → le verdict passe à **16**
   et ne dit plus 0. ⭐ On ne fabrique **aucune fausse mesure** : on déplace le seuil ;
3. les WAV hors de vue → il **REFUSE** de majorer et dit « ce bloc n'est PAS couvert »,
   au lieu de se taire ;
4. contre-épreuve : tout remis en place, le 0,67 et le verdict 0 reviennent.

## 13.2 ✅ `--muet` DEVIENT `--bornes`

Le nom disait **l'inverse** de ce que le mode fait. Il lit les bornes `ECRAN` d'un dry
run ; il s'appelait `--muet` parce qu'AVANT les WAV ces bornes ne décrivaient aucun film
sonorisé. Depuis que les 16 marques sont posées, **c'est le seul mode qui mesure le film
réel**, et c'est le mode PAROLE (par défaut) qui est une prédiction.
⚠️ `--muet` reste **accepté** et **n'est pas silencieux** : il imprime qu'il est périmé
et nomme son remplaçant. Il est cité dans des commentaires, dans cette note et dans des
briefs déjà envoyés ; le retirer d'un coup ferait échouer une commande recopiée de bonne
foi.
⭐ Et le bandeau du fichier dit maintenant les **deux** modes avec leurs chiffres et
leurs dénominateurs, puisque le § 7 interdit de citer un débit sans son mode.

## 13.3 ⭐⭐ L'ÉTALON DE `familles-marqueurs.py` ÉTAIT AU ROUGE SUR UN ÉTAT SAIN

J'ai remesuré moi-même le portage du § 12.3, et **les quatre séries sont bien à n/n** :
dérivation 11/11 · logarithme 9/9 · sinus-cosinus 8/8 · TVI 5/5. Les trois étalons neufs
relancés par moi : **33/33 · 28/28 · 29/29**.
⭐ Et `fb457eb60` n'a touché que **8 fichiers, tous dans `manim/poste2/`** — 0 scène,
0 socle, 0 contenu : la lecture seule sur les trois séries en production tient.

⛔⛔ **MAIS L'INSTRUMENT QUI DIT CE n/n AVAIT UN ÉTALON À 8 CAS AU VERT SUR 10.** Ses
deux derniers cas s'appelaient « il doit VOIR un trou réel là où il y en a un » et
prenaient le **logarithme** pour échantillon. Le trou du logarithme ayant été bouché vers
13:30, l'étalon ne trouvait plus de trou et **accusait l'instrument** — un étalon au
rouge sur un état sain, ce qui se lit « ne te fie pas à son n/n ».

⭐⭐ **ET C'EST LA TROISIÈME FOIS LE MÊME JOUR, SOUS LA MÊME FORME** : un étalon qui
s'appuie sur l'état d'une série **vivante** est couplé à cet état, et il rougit le jour
où quelqu'un répare la chose qu'il prenait pour décor.

| | l'étalon | ce sur quoi il s'appuyait | corrigé par |
|---|---|---|---|
| 1 | `etalon-dry-derivation.sh` | « AUDIT-AVANCE **1** » — un 1 qui n'était qu'une base de ZÉRO due à l'absence de marques | `essai_incr`, qui mesure la base puis vérifie base + 1 |
| 2 | `ordre-ancres-derivation.py` | le silence sur **tout**, alors que E3 porte un extrait ambigu réel | la contre-épreuve porte sur ce qu'on a CORRIGÉ (l'ordre) |
| 3 | `familles-marqueurs.py` | le **trou du logarithme**, bouché à 13:30 | il **FABRIQUE** son trou |

✅ **Corrigé** (`14f175dbe`) : on copie `dry-derivation.sh` **hors du dépôt** et on retire
`AUDIT-AVANCE` de sa table `FAM_A_LIRE`. La famille reste émise par le code **et**
présente dans les journaux, donc le trou est réel et il a un coût mesurable.
**Vu crier, et pour la BONNE raison** — vérifié à la main, pas au seul code de sortie :
il nomme « AUDIT-AVANCE » comme famille émise et non lue, sort « **35 MARQUEUR(S)
TOMBÉ(S) DANS LE TROU, sur 16 journaux** » avec leurs lignes, et ne pose **aucun** ✅.
L'étalon passe de **8/10 à 11/11**, et il dit maintenant « ⛔ L'ÉTALON NE PASSE PAS »
quand il échoue, au lieu de laisser lire son compte.
⚠️ Et si l'échantillon change, il le **DIT** et compte deux échecs, au lieu de sauter les
cas en silence.

## 13.4 ⛔ CE QUE JE N'AI PAS FAIT, ET POURQUOI

- ⛔ **Aucun Manim.** `derivation-hd` rendait pendant toute cette garde. J'ai vérifié
  avant de lancer quoi que ce soit que les trois étalons neufs ne contiennent **0**
  `manim render` et tournent en `RELIRE=1` avec `JOURNAUX=` détournés.
- ⛔ **Je n'ai pas raturé les deux ⏳ du § 12.4**, et la raison est au bandeau de ce § :
  une rature demande une relecture-réécriture du fichier, et une autre session l'écrit.
  **Un seul rédacteur par fichier** — le chef tranche qui.
- ⏳ **Le renommage de `--muet` n'est pas propagé** aux commentaires ni aux briefs qui le
  citent. L'alias prévient, donc rien ne casse, mais la citation reste à corriger le jour
  où quelqu'un relit ces commentaires.
- ⏳ **Les 35 `AUDIT-AVANCE`** (§ 11.3) restent une **décision**, pas un défaut.

## 13.5 ⭐⭐ LA LEÇON, ET ELLE EST UNE SEULE

⛔⛔ **Un étalon qui s'appuie sur l'état réel du dépôt est un étalon à durée de vie.**
Trois sur trois, le même jour, se sont mis au rouge non pas parce que leur garde avait
changé, mais parce que **le décor avait été réparé**. Et chacun accusait alors
l'instrument qu'il était censé défendre, ce qui est le pire sens de l'erreur : un étalon
au rouge sur un état sain apprend au lecteur à ne plus le croire.
⭐ **Un étalon FABRIQUE sa faute** — une copie hors dépôt, un seuil déplacé, une table
amputée — et il la fabrique **à partir de l'état du jour**, jamais à partir d'un défaut
qu'il espère y trouver.
⭐ Et le corollaire, qui vaut pour les chiffres autant que pour les étalons : **quand un
instrument contredit un état qu'on croit sain, l'une des deux choses est fausse, et ce
n'est pas toujours l'état.** Les trois fois, c'était l'étalon.

## 13.6 ⭐⭐ LES 5 AMBIGUS ENTRENT DANS UNE TABLE — UN OUTIL TOUJOURS ROUGE NE SE LIT PLUS

`ordre-ancres-derivation.py` rendait un **échec** sur l'état qu'on venait de déclarer
sain : ses 5 extraits ambigus sont relus et clos (§ 13 ci-dessus), mais il les comptait
encore comme des défauts. ⛔⛔ **Et un instrument toujours rouge ne se lit plus.** C'est
le pendant exact du faux témoin : un témoin qui crie toujours acquitte aussi sûrement
qu'un témoin qui se tait toujours — dans les deux cas on arrête de le consulter.

✅ **`LUS_ET_CLOS`** (commit `fed3a722b`) déclare les cinq, et **exige la RAISON écrite**
de pourquoi la première occurrence est la bonne — pas « vérifié », pas « OK » : la phrase
de la voix qui le prouve, plus l'écart mesuré sur les marques. Un ambigu déclaré reste
**compté et affiché avec sa raison** : l'instrument ne cache pas ce qu'il a décidé de
taire, il ne fait plus crier, c'est tout. Code de sortie **0** sur l'état courant, pour
que son silence veuille enfin dire quelque chose.

⛔⛔ **Et la table elle-même est surveillée**, parce qu'une liste tenue à la main à côté
d'un registre finit toujours par en diverger. Si un extrait déclaré clos est réécrit, sa
ligne acquitte une ancre qui n'existe plus : l'instrument crie « DÉCLARATION QUI NE
DÉSIGNE PLUS AUCUNE ANCRE AMBIGUË » et dit de retirer la ligne.

L'étalon passe de 3 à **5 cas**, tous vus crier ou se taire — dont le n° 4, une
déclaration orpheline fabriquée exprès.

### ⚠️ ET UN QUATRIÈME ÉTALON COUPLÉ À SON ÉCHANTILLON, LE MÊME JOUR
Le cas n° 1 de cet étalon attendait « **≥ 2** ambigus » sur E3. Il est devenu faux **au
moment où j'ai posé la table**, puisque le second ambigu de E3 y est maintenant déclaré.
⭐ Quatrième fois le 01/12 : **un étalon qui attend un compte ABSOLU se couple à l'état
de son échantillon.** Corrigé en « ≥ 1 », avec la raison écrite sur place — parce que le
prochain qui lira ce seuil se demandera pourquoi il n'est pas 2.

---

# ⭐⭐⭐ 14. UNE RÈGLE GÉNÉRALE : UN ÉTALON NE SE SERT JAMAIS D'UNE SÉRIE VIVANTE COMME CAS DE TEST

> ⛔ **Ce § n'est pas un rapport de garde, c'est une règle.** Elle vaut pour les quatre
> séries de terminale et pour toutes celles qui viendront. Elle a été payée **quatre
> fois le 01/12/2026**, par quatre instruments différents, et chaque fois la même chose
> s'est produite. Demandée par le chef d'orchestre sous cette forme : *« assure-toi que
> ce soit écrit comme une règle générale, pas comme quatre réparations »*.

## 14.1 LA RÈGLE

**Un étalon qui prend l'état réel du dépôt pour cas de test cesse de tester le jour où
le dépôt change.** Et il ne s'arrête pas en silence : il se met au **rouge**, en
accusant l'instrument qu'il était censé défendre — ou il reste au **vert** pour une
raison qui n'a plus rien à voir avec ce qu'il vérifiait.

⭐⭐ **Un étalon FABRIQUE sa faute.** Une copie hors dépôt qu'on ampute, un seuil qu'on
déplace, une table dont on retire une ligne, une source qu'on cache. Il la fabrique
**à partir de l'état du jour**, jamais à partir d'un défaut qu'il espère trouver dans
le dépôt.

⛔⛔ **Et c'est la même famille que tout ce qui a été trouvé ce jour-là** : un instrument
qui **suppose** au lieu de **regarder**. `SERRE` supposait qu'un socle l'émettait. Le
tableau d'état supposait cinq familles sur quatorze. `familles-marqueurs.py` supposait la
forme d'une garde. Un étalon couplé suppose que son décor ne bougera pas.

## 14.2 LES QUATRE CAS, COMME PREUVE — ET ILS N'ONT PAS LA MÊME TÊTE

| | l'étalon | ce qu'il prenait pour décor | ce qui a changé | ce qu'il s'est mis à dire |
|---|---|---|---|---|
| 1 | `etalon-dry-derivation.sh` | le motif littéral **« AUDIT-AVANCE 1 »** | les marques sont arrivées : la base est passée de 0 à 3 | ⛔ « la garde n'a PAS crié » — faux, elle avait compté 4 |
| 2 | `ordre-ancres-derivation.py` | le **silence sur tout** après correction | E3 porte encore un ambigu réel, non corrigé | ⛔ « il crie à tort » — c'est l'attente qui était fausse |
| 3 | `familles-marqueurs.py` | le **trou du logarithme** | le trou a été bouché à 13:30 (9/9) | ⛔ **8 cas au vert sur 10** pendant que les 4 séries étaient à n/n |
| 4 | `ordre-ancres-derivation.py` | le seuil **« ≥ 2 ambigus »** sur E3 | j'ai posé `LUS_ET_CLOS`, le 2ᵈ ambigu est devenu déclaré | ⛔ aurait dit « reste muet sur une faute réelle » |

⭐ **Deux formes, et il faut les reconnaître toutes les deux** :

- **le COMPTE ABSOLU** (cas 1 et 4) : l'étalon attend « famille = 1 », « ≥ 2 défauts ».
  Il est couplé à la **base** de son échantillon. ⭐ Le remède est un helper
  d'**incrément** : mesurer la base sur l'état intact, injecter, vérifier **base + 1**.
  C'est `essai_incr` dans `etalon-dry-derivation.sh`.
- **le DÉFAUT EMPRUNTÉ** (cas 2 et 3) : l'étalon se sert d'un vrai défaut d'une vraie
  série comme fixture. Il est couplé à la **réparation** de ce défaut. ⭐ Le remède est
  de **fabriquer** : `familles-marqueurs.py` copie `dry-derivation.sh` hors du dépôt et
  retire `AUDIT-AVANCE` de sa table `FAM_A_LIRE` — la famille reste émise par le code
  **et** présente dans les journaux, donc le trou est réel et il a un coût mesurable
  (35 marqueurs).

## 14.3 ⭐ LE TEST À APPLIQUER À UN ÉTALON, ET IL TIENT EN UNE QUESTION

> **« Si quelqu'un répare le défaut sur lequel ce cas s'appuie, que dit mon étalon ? »**

- *« Il reste vert »* → le cas ne teste plus rien, et personne ne le saura.
- *« Il devient rouge »* → il accusera l'instrument, et on apprendra à ne plus le croire.
- *« Il ne peut pas être réparé, je le fabrique »* → ✅ c'est le bon.

⛔ Et le corollaire, qui vaut pour les chiffres autant que pour les étalons : **quand un
instrument contredit un état qu'on croit sain, l'une des deux choses est fausse — et ce
n'est pas toujours l'état.** Les quatre fois, c'était l'étalon.

⭐⭐ **Un étalon au rouge sur un état sain est plus coûteux qu'un étalon absent** :
il apprend au lecteur suivant à ignorer la ligne rouge. C'est exactement la leçon du faux
témoin (§ 10.9), retournée — et son pendant, découvert le même jour, est l'instrument
**toujours rouge** : `ordre-ancres-derivation.py` sortait un échec sur un état lu et
déclaré sain, jusqu'à ce que `LUS_ET_CLOS` déclare les cinq ambigus **avec leur raison
écrite**. **Un témoin qui crie toujours acquitte aussi sûrement qu'un témoin qui se tait
toujours.**

⚠️ Et une table d'acquittement est elle-même une liste tenue à la main à côté d'un
registre : `LUS_ET_CLOS` est donc surveillée, et une déclaration qui ne désigne plus
aucune ancre fait crier l'instrument.

## 14.4 ⛔⛔ ET L'INCIDENT DE COMMIT DU 01/12, AVEC SA CAUSE — PARCE QU'ELLE EST ORGANISATIONNELLE

**Ce qui s'est passé.** Mon commit `b84f46dcb`, annoncé « le § 13.6 » et rien d'autre, a
emporté le **§ 12.0 de `derivation-hd`** (la trouvaille sur la planche de contact qui
rate deux écrans par paysage) alors qu'il était **en cours d'écriture, non commité**,
plus une retouche d'une ligne du § 12.
⭐ **Rien n'a été perdu** : tout est dans le commit, mot pour mot, et les 12 corrections
de `derivation-hd` sont bien dans `7070cf3a3` — revérifié par le chef. Ce qui était faux,
c'est le **message**, et un message qui sous-décrit son commit coûte le temps du prochain
qui cherche d'où vient une ligne. Rectifié par `43f762c66`, **sans amender** : une autre
session peut avoir déjà lu cet historique, donc on corrige le registre par un commit de
plus.

### LA CAUSE TECHNIQUE, ET C'EST UN FAUX GARDE
Ma commande était :
```
git status --porcelain -- <la note> && cat >> <la note> && git add <la note> && git commit
```
⛔⛔ **`git status --porcelain` rend 0 même quand il imprime des lignes.** Il ne dit pas
« le fichier est propre », il dit « j'ai regardé ». La chaîne `&&` a donc continué pendant
que le ` M` s'affichait **sous mes yeux** : j'ai lu le signal, la machine ne l'a pas lu.
⭐ **Les gardes justes**, et ils rendent un code :
```
git diff --quiet -- <fichier>              # code 1 si le fichier est modifie
git diff --quiet --cached -- <fichier>     # code 1 si quelque chose est deja indexe
test -z "$(git status --porcelain -- <fichier>)"
```
⭐⭐ Et la maison le disait déjà sous un autre nom : **un code de sortie n'est pas une
mesure** (§ 10.8, leçon n° 5 — le dry run détaché par `&` qui rend 0 et meurt à
mi-course). Ici c'est l'inverse exact et la même faute : **un code de sortie pris pour
une mesure qu'il ne fait pas.**

### ⭐⭐ LA CAUSE ORGANISATIONNELLE, ET C'EST ELLE QUI COMPTE
**Deux sessions écrivaient le même dépôt, et aucune des deux ne savait que l'autre
écrivait.** Le chef a lancé `derivation-hd` sur les planches et les HD en me croyant
arrêtée à 65 % ; j'ai repris à 36 %. Il l'a nommé lui-même : une faute d'organisation,
pas une faute de session.
⛔ **Ce qui ne protège pas** : la bonne volonté, les territoires de fichiers annoncés
dans un brief, et la lecture attentive d'un `git status`. Les trois étaient en place.
⭐ **Ce qui protège** :
1. **Une seule session écrit une série à la fois**, et le passage de l'une à l'autre est
   un **geste explicite du chef** — on ne le déduit pas d'un pourcentage de contexte
   supposé ;
2. **un garde qui rend un code** devant toute écriture d'un fichier partagé (§ 14.4) ;
3. ⭐ **l'ajout pur** (`cat >> fichier`) pour une note que plusieurs sessions
   enrichissent : il n'ouvre pas le fichier en lecture, donc il ne peut pas le
   **tronquer**. ⛔ C'est la relecture-réécriture qui a coûté 2 605 lignes à ce projet,
   et c'est pour ça que les § 11, 13 et celui-ci sont des **appends** et que les deux
   lignes ⏳ du § 12.4 n'ont **pas** été raturées.
   ⚠️ Mais l'ajout pur ne protège **que de la troncature** : il ne dit pas si quelqu'un
   d'autre a du travail non commité dans le fichier. Les deux gardes vont ensemble.

## 14.5 CE QUE CETTE SESSION LAISSE, ET ELLE S'ARRÊTE LÀ

**`derivation-hd` est seule sur cette série** à partir de maintenant : elle corrige,
relit et rend. ⛔ Plus aucune écriture de ma part dans `manim/scripts/terminale/der_*`,
plus aucun commit après celui-ci.
⭐ **Aucune session fille** n'a été démarrée par cette garde — vérifié par
`list_sessions {"linked": true}` : aucune ligne ne porte mon identifiant en `startedBy`.
Rien ne tourne pour moi.

Les six commits de cette seconde moitié de garde :

| commit | ce qu'il porte |
|---|---|
| `14f175dbe` | l'étalon de `familles-marqueurs.py` fabrique son trou (8/10 → 11/11) |
| `222745c61` | les 16 blocs du dernier écran : **majorés** à 0,67 mots/s, 481/481 couverts |
| `74ab0db12` | `--muet` devient `--bornes` (ancien nom accepté, mais il prévient) |
| `2ba690447` | le § 13 |
| `fed3a722b` | `LUS_ET_CLOS` : les 5 ambigus déclarés avec leur **raison**, et la table surveillée |
| `b84f46dcb` · `43f762c66` | le § 13.6, et la rectification de registre |

⛔ **Rien n'est poussé** (50 commits d'avance sur `origin/poste2`), rien sur R2, aucune
clé dans `lib/videos/videos-r2.json`, aucune ligne de coach, rien sur YouTube.
