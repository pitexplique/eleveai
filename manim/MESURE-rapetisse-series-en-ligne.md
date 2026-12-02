# MESURE — le rapetissement silencieux des textes, séries EN LIGNE
*02/12/2026 · autorisée par Frédéric · ⛔ MESURE SEULE, aucune correction*

## COMMENT, ET CE QUE ÇA NE DIT PAS
`manim/poste2/chef-sonde-rapetisse.py` emballe `Mobject.scale_to_fit_width` et
`..._height` **de Manim**, puis délègue à sa ligne de commande. ⭐ **Aucun socle n'est
modifié** — un rendu lit son socle à l'import, et ces socles servent des vidéos en ligne.
⭐ Elle voit donc **tous** les sites, pas seulement ceux qu'un garde couvre.

**Étalon, avant de servir** : sur `e6` des limites, où le garde du socle et la sonde
crient dans le même rendu, **22 = 22**, site par site (14 `t` + 4 `col` + 4
`carte_choix`), et le pire facteur **0,35** des deux côtés.
⛔ **Ce que la sonde ne voit pas** : un rapetissement fait autrement (`.scale(k)`, une
taille de police calculée), un texte déjà écrit trop petit, et **si une ligne est
lisible** — elle rend un facteur, pas un verdict.

## PREMIÈRE MOITIÉ : LES 35 PAYSAGES, TOUS MESURÉS
**35 vidéos sur 35, sonde armée 35 fois, 0 échec · 525 écrans mesurés sur 525.**

| série | vidéos | écrans | textes rapetissés | < 0,70 | < 0,50 | pire |
|---|---|---|---|---|---|---|
| dérivation | 8 | 120 | 143 | 19 | **1** | **0,458** |
| espace | 6 | 90 | 126 | 11 | **1** | **0,451** |
| continuité-TVI | 5 | 75 | 101 | 8 | 0 | 0,612 |
| logarithme | 6 | 90 | 79 | 3 | 0 | 0,620 |
| sinus-cosinus | 4 | 60 | 72 | 0 | 0 | 0,705 |
| produit scalaire | 6 | 90 | 24 | 0 | 0 | 0,782 |
| **TOTAL** | **35** | **525** | **545** | **41** | **2** | **0,451** |

⭐⭐ **LA LECTURE QUI COMPTE : seulement DEUX cas sous 0,50 dans toute la production.**
C'est la zone où vivaient les deux défauts des limites (0,35 et 0,41), tous deux vus
illisibles à l'œil. **Les 71 ne sont donc pas truffées du défaut** — il est rare, et il
est localisé.

### LES DEUX CAS SOUS 0,50, NOMMÉS
1. ⛔ **`terminale-espace-vecteurs`, écran `07-question`** — `col()` à **0,451**, contre
   0,840 pour « Mets pause, et choisis ! » juste à côté : **étendue 1,86×**. ⚠️ Et ce
   n'est pas une carte, **c'est l'ÉNONCÉ de la question** (« Le vecteur u a pour
   coordonnées 1 ; 2 ; 3, et le vecteur v… »). Le plus grave des deux.
2. **`terminale-der-defi`, écran `04-question`** — `carte_choix` à **0,458** (« A le
   produit et la composée ») contre 0,876 pour l'énoncé : **étendue 1,91×**, la plus
   grande de la production.

### L'ÉTENDUE : 26 ÉCRANS AU-DESSUS DE 1,35×
⭐⭐ Ce n'est pas le compte qui fait le défaut, c'est **l'écart entre deux blocs voisins** :
une ligne seule rapetissée ne gêne personne. Les 26 se concentrent sur les écrans de
**question** et de **réponse** — là où plusieurs lignes sœurs cohabitent.
⚠️ **Beaucoup sont probablement légitimes** : une carte de choix et un énoncé ne sont pas
écrits à la même taille. ⛔ **L'instrument ne peut pas trancher ça**, et il le dit.

## ⏳ CE QUI MANQUE POUR DÉCIDER, ET C'EST NOMMÉ
**La taille ABSOLUE en pixels.** Un facteur ne dit pas si une ligne est lisible sur un
téléphone : `0,60` d'un titre à 40 reste grand, `0,60` d'un corps à 26 ne l'est plus. La
note de la série espace raisonnait en pixels (« une question à 19 px », « 5,0 de large
donc 28 px ») — c'est la bonne unité. ⏳ La sonde sera rejouée **sur les seules vidéos
signalées**, en imprimant la taille de police et la hauteur après mise à l'échelle, pour
remplir la colonne *cosmétique · gênant · illisible sur un téléphone*.

## ⏳ SECONDE MOITIÉ : 31 SHORTS, EN COURS
⚠️ Et sur les limites, les shorts rapetissaient **serré** (0,66 à 0,85) pour **0 défaut** :
les trois cartes d'une question rapetissent **ensemble**. Si la production se comporte
pareil, les shorts seront le bon côté du dossier. ⛔ À mesurer, pas à supposer.

## ⛔ LES 6 VIDÉOS QUE CETTE MESURE NE COUVRE PAS, ET POURQUOI
`terminale-continuite-tvi` et ses **5 shorts** descendent de `gabarit_sixieme.py`, une
génération plus ancienne qui n'a **qu'un seul** site de rapetissement (`tableau_num`) et
**pas** la famille `t`/`col`/`sous`/`pose`. ⭐ Le défaut est né avec la génération
`*_ecrans*` : **il ne remonte pas au collège.**
