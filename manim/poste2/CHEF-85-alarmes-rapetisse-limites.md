# Les 85 alarmes RAPETISSE des limites — relevé du chef, 02/12/2026

⛔⛔ **« 0 défaut franc » n'est pas « 0 alarme ».** La session des limites a
rapporté « dry run 126/126 écrans, 0 défaut franc, 17 familles sur 17 ». C'est
vrai. Et ses douze journaux portent **85 alarmes `RAPETISSE`**.

Un « défaut franc » est ce qu'un œil voit sur la planche. Une alarme est ce qu'un
instrument émet. Les deux comptes sont légitimes, **ils ne se remplacent pas**.

Source : `manim/poste2/dry-limites/*.log`, 12 journaux, aucun manquant.
Recompté le 02/12 à partir des journaux eux-mêmes, pas d'un rapport.

## Ce qui est FERMÉ : la devinabilité à la taille

Trois alarmes sur 85 viennent de `carte_choix()`, et les trois sont sur **le même
écran**, `e6 04-question` — `lim_defi` Q04 :

| carte | facteur |
|---|---|
| A | 0,59 |
| B | 0,62 |
| C ← la bonne (`q_reponse(cartes, 2)`) | **0,61** |

La bonne est **au milieu**. Écart maximum 0,62 / 0,59 = **1,051×**. C'est la seule
question de la série où une carte rapetisse — et c'est de là que sort le
« 1,05× » annoncé.

⭐ Et c'est normal que cette question-là garde des cartes longues : ses trois
cartes sont trois **méthodes**, qu'on ne peut pas réduire à une réponse nue comme
la règle de Frédéric le demande ailleurs. Le défaut y tombe autrement.

Contrôle indépendant sur les sources finales : **18 questions attendues, 18
LUES**, 0 liste de choix illisible, 0 hauteur inégale, 3 propositions partout.

## Ce qui ne l'est PAS : le texte qui porte la raison

Les 82 autres ne touchent pas les cartes. **35 des 85 tombent sous 0,75.**

Par type d'écran : `-finale` 22 · `-question` 20 · `b-reponse` 14 · `-accroche` 8
· `-theoreme` 6 · `-rediger` 4 · `-piege` 3 · le reste en miettes.

Par appelant : `t(larg=)` 43 · `pose()` 17 · `col()` 16 · `sous()` 5 ·
`carte_choix()` 3 · un `gauche()`, un `de()`, un `alimitedef()`.

Les plus sévères, toutes sur un écran de réponse, toutes par `t(larg=)` — la
cause même identifiée le matin et non encore purgée : une cote écrite en dur,
plus large que la bande réelle où le bloc est posé.

| facteur | écran | texte |
|---|---|---|
| 0,57 | `04b-reponse` | « C : c'est la VERTICALE, pas l'horizontale » |
| 0,59 | `07b-reponse` | « A : le signe du numérateur ne suffit pas » |
| 0,62 | `04b-reponse` | « B : c'est 1/(x − 2) qui change de signe » |
| 0,63 | `07b-reponse` | « C : une horizontale, pas une verticale » |
| 0,67 | `04b-reponse` | « B : 1/x ne vaut pas 1, il tend vers 0 » |
| 0,69 | `10-finale` | « Près d'une valeur interdite, il y a DEUX chemins… » |

À 0,57, un texte demandé à 32 px s'affiche à 18. C'est **l'élève qui vient de se
tromper, qui lit pourquoi**, et c'est cette ligne-là qui devient la plus petite de
l'écran. Et 22 sur `-finale` : le message à emporter rapetisse sur presque chaque
épisode.

## L'ordre donné

1. Les **35 sous 0,75** d'abord, en commençant par les **14 de `b-reponse`**.
2. Remède : **couper les LIGNES, jamais les mots**, et purger les `larg=` écrits
   en dur plus larges que la bande réelle.
3. Remesurer sur l'état final, et rendre **deux** nombres avec leur dénominateur :
   alarmes restantes sur 12 journaux, et combien sous 0,75.

⛔ **Aucun HD avant que ces 35 soient regardées à l'image.** Le périmètre est de
**8 HD** : 6 paysages et les 2 shorts sous 118 s de voix (`operations` 106,5 s et
`reference` 105,8 s ; les quatre autres dépassent).
