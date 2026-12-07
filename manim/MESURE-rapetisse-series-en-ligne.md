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

---

# LE RAPPORT FINAL — LES 65 VIDÉOS EN LIGNE, PAR SÉRIE ET PAR GRAVITÉ
*02/12/2026 · **65 journaux lus sur 65**, sonde armée 65 fois, 0 non mesurée · 2 221 gestes lus*

## LES SEUILS, ET ILS SONT ÉTALONNÉS SUR DEUX RÉFÉRENCES DE LA MAISON
⛔ Un facteur ne dit pas si une ligne est lisible : la taille **absolue** le dit.
- **L'ŒIL** : les deux défauts des limites, jugés illisibles en les regardant, font
  **8,8 px** et **10,3 px** (facteurs 0,353 et 0,413 sur une police de 25).
- **LA MAISON** : `REPRISE-espace-terminale.md` appelle « défaut n° 3 » une question tombée à
  **19 px**, et sa correction l'a remontée à **28 px**.

| bande | seuil | ce qu'elle veut dire |
|---|---|---|
| **illisible** | < 11 px | l'œil a tranché à 8,8 et 10,3 px |
| **gênant** | 11 → 19 px | la maison a corrigé un 19 px |
| à surveiller | 20 → 27 px | sous la cible de 28 px |
| sain | ≥ 28 px | la cible de la correction espace |

⛔ **Ce que ces seuils ne sont pas** : une étude de lisibilité sur un téléphone réel. Ce sont
deux points d'ancrage. **Un cas « gênant » se REGARDE, il ne se corrige pas sur un nombre.**

## LE TABLEAU
| série | illisible | gênant | à surveiller | sain |
|---|---|---|---|---|
| dérivation | 0 | **18** | 101 | 24 |
| espace | 0 | **18** | 80 | 28 |
| dérivation (shorts) | 0 | **11** | 44 | 16 |
| logarithme (shorts) | 0 | **9** | 26 | 17 |
| sinus-cosinus (shorts) | 0 | **7** | 18 | 10 |
| continuité-TVI | 0 | **6** | 52 | 43 |
| logarithme | 0 | **5** | 52 | 22 |
| sinus-cosinus | 0 | **2** | 47 | 23 |
| espace (shorts) · produit scalaire · ps (shorts) | 0 | **0** | 21 | 28 |
| **TOTAL** | **0** | **76** | **441** | **211** |

⭐ Écartés, avec leur raison : **1 463 décors sans texte** et **30 badges de ceinture**
(geste voulu, 70 % du cadre, une fois par short dans 4 socles).

## ⭐⭐ LA LECTURE, ET C'EST ELLE QUI DÉCIDE
**AUCUN cas en production n'atteint la gravité des deux défauts des limites.** Le pire est à
**14,4 px** contre **8,8 px** pour celui que l'œil a jugé illisible : **4 fois moins grave en
surface**. La bande « illisible » est **vide sur les 65**.
⛔ Mais **76 cas sont à 19 px ou moins**, c'est-à-dire sous le seuil que la maison a elle-même
jugé digne d'une correction. Ils sont bornés et nommés.

### LES QUATRE PIRES, À REGARDER EN PREMIER
| px | série | écran | quoi |
|---|---|---|---|
| **14,4** | `espace-vecteurs` | `07-question` | ⛔ **l'ÉNONCÉ de la question** (« Le vecteur u a pour coordonnées… ») |
| **14,4** | `espace-vecteurs` | `04b-reponse` | « A : la somme, pas la différence » — la RAISON de l'erreur |
| **14,7** | `der-defi` | `04-question` | la carte « A le produit et la composée » |
| **14,8** | `espace-repere-coordonnees` | `04b-reponse` | « A : la somme, division oubliée » |

### ⭐⭐ ET 23 DES 76 ONT LA MÊME CAUSE, DÉJÀ DOCUMENTÉE ET JAMAIS APPLIQUÉE
**23 cas sont exactement au facteur 0,705** : c'est le **second garde-fou de `col()`**, celui
qui rétrécit tout ce qui descend sous Ti-Margo. ⛔ `REPRISE-espace-terminale.md` le décrit
comme **« défaut n° 4 : la CONCLUSION d'un écran devenue son plus petit texte »**, et **il
porte déjà son remède** : *« le bas de la colonne de droite est réservé aux lignes COURTES ;
une conclusion va à gauche, sous le repère, en grand. »*
⭐⭐ **Le remède est écrit depuis la série espace, et ces 23 écrans sont ceux où il n'a pas été
appliqué.** C'est le même motif que le § 8 : une note qui énonce la règle ne la fait pas
appliquer.

### PAR MÉTHODE
`col` **28** · `pose` **23** · `carte_choix` **14** · `t` **7** · `chaine` 3 · `gauche` 1.

## ⛔ CE QUI N'EST PAS MESURÉ, ET QUI EST NOMMÉ
- **La lisibilité réelle sur un téléphone.** Je rends des pixels dans le cadre Manim, pas un
  jugement. ⚠️ Et 40 % du trafic est mobile.
- **Les 6 vidéos de `terminale-continuite-tvi`**, qui descendent de `gabarit_sixieme.py` (un
  seul site de rapetissement, pas la famille `t`/`col`/`sous`/`pose`).
- **Un texte déjà écrit trop petit**, et un rapetissement fait autrement qu'avec
  `scale_to_fit_*`.
