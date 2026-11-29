# Les 49 clés orphelines, et les 10 titres à réécrire — prêt pour décision

28/11/2026 · branche `poste2` · **rien n'a été écrit en base**, rien n'a été poussé.

Tous les chiffres de cette page sortent d'une simulation lancée aujourd'hui :

```powershell
npx tsx scripts/brancher-cles-coach-orphelines.ts
```

Lecture seule par défaut. Les six gardes sont décrites en tête du script ;
l'anti-doublon se fait **par identifiant du registre**, pas par chaîne d'URL
(`/video/x` et `/video/x?format=short` désignent la même vidéo).

---

## ⛔ D'abord un correctif, parce que le chiffre du 27/11 n'était plus mesurable

Lancé sans `--cles=`, le script annonçait « 51 candidates » puis
« **Retenues : 0 | refusées : 0** ». Un zéro sans erreur et sans avertissement,
donc faux : `perimetre` était la **même référence** que `candidates`, et le
`candidates.length = 0` qui suit vidait les deux. Les six écritures du 27/11 y
ont échappé parce qu'elles passaient `--cles=`, où `filter` rend un tableau
neuf — le défaut ne mordait que la simulation complète, celle qui sert à
décider.

Corrigé (une copie avant le vidage). La simulation ci-dessous est la première
qui mesure réellement les 51.

## Le compte, mesuré aujourd'hui

| ce qui est mesuré | chiffre |
| --- | ---: |
| clés du registre déployé portant un lien coach, sans ligne de coach | **51** |
| retenues après les six gardes | **49** |
| refusées | **2** |
| dont shorts | 31 |
| dont paysages | 18 |
| lignes qui apporteraient une **première** vidéo à leur micro ou notion | **0** |

⭐ Ce dernier zéro est le chiffre qui compte pour décider : **aucune des 49 ne
comble un trou**. Chacune ajoute une deuxième ressource là où il y en a déjà
une — le plus souvent le short qui manque à côté du paysage, ou l'inverse.
Le gain est réel pour l'élève, il n'est pas urgent.

Les 2 refusées visent une micro masquée, donc la ligne ne s'afficherait jamais :
`youtube-h8veBP9mtMQ` (`seconde/racine_carree_2de/racine_domaine`) et
`youtube-pPQUPDx3aeA` (`seconde/geometrie_problemes_plan/geo_projete_orthogonal`).

## Par classe

| classe | lignes | dont shorts | ce que ça ajoute |
| --- | ---: | ---: | --- |
| seconde | 21 | 13 | 8 vidéos de notion (puissances, identités remarquables, réels, repère, arithmétique, développement, expressions littérales, affines) + 13 shorts de pièges |
| premiere-spe | 10 | 2 | 8 vidéos de notion + 2 shorts de trigonométrie — ⚠️ **les 10 titres sont des identifiants** (voir plus bas) |
| 6e | 10 | 8 | les 8 shorts des décimaux et de la distance + 2 vidéos de notion (entiers, décimaux) |
| 5e | 5 | 5 | les shorts des fractions (additionner ×2, multiplier, simplifier, rationnel) |
| 4e | 2 | 2 | les shorts « grandeur composée » et « pourcentages · Diagonale des Fous » |
| 3e | 1 | 1 | le short « Pense à un nombre » sur `affine_defi` |

## ⚠️ Les 10 clés de première spé : leur titre EST leur identifiant

Ce titre s'affiche à l'élève dans le modal du coach. Les brancher tels quels
mettrait « maths premiere second degre signe » sous les yeux d'un élève de
première. **C'est de l'écriture, donc ta décision** — je n'ai rien réécrit.

| # | clé du registre | titre actuel | destination coach |
| ---: | --- | --- | --- |
| 1 | `maths-premiere-exponentielle-calculer` | maths premiere exponentielle calculer | `exponentielle` (notion) |
| 2 | `maths-premiere-exponentielle-etude` | maths premiere exponentielle etude | `exponentielle` (notion) |
| 3 | `maths-premiere-exponentielle-resoudre` | maths premiere exponentielle resoudre | `exponentielle` (notion) |
| 4 | `maths-premiere-second-degre-equation` | maths premiere second degre equation | `second_degre` (notion) |
| 5 | `maths-premiere-second-degre-signe` | maths premiere second degre signe | `second_degre` (notion) |
| 6 | `maths-premiere-suites-arith-geo` | maths premiere suites arith geo | `suites` (notion) |
| 7 | `maths-premiere-trigonometrie-cercle` | maths premiere trigonometrie cercle | `trigonometrie` (notion) |
| 8 | `maths-premiere-trigonometrie-rouge-vert` | maths premiere trigonometrie rouge vert | `trigonometrie` (notion) |
| 9 | `maths-premiere-trigonometrie-short-valeurs` | maths premiere trigonometrie short valeurs | `trigonometrie` / `trig_valeurs` |
| 10 | `maths-premiere-trigonometrie-short-vent` | maths premiere trigonometrie short vent | `trigonometrie` / `trig_cos_sin` |

⛔ Les titres se corrigent **au registre** (`lib/videos/videos-r2.json`), pas en
base : le script recopie le titre du registre dans la ligne qu'il insère. Et
⛔ `node scripts/generer-videos-r2.mjs` n'est **pas** la voie : il efface du
registre toute vidéo non déclarée.

## Les trois façons d'y aller

1. **Les 39 hors première spé, maintenant** — les titres y sont tous propres.
   Il suffit de nommer les clés dans `--cles=` (garde de périmètre : le script
   s'arrête si une clé demandée n'est pas candidate).
2. **Tout, après réécriture des 10 titres** — rien ne part sous un libellé
   technique.
3. **Rien pour l'instant** — aucune des 49 ne comble un trou, et la vague du
   7 → 25/09 passe avant.

Le script ne décidera pas à ta place : sans `--ecrire` il ne touche à rien, et
sans `--cles=` il refuse de réduire un accord à « tout ce qu'il retient ce
jour-là ».

## Les listes exactes, clé par clé

Pour les avoir à l'écran, sans rien écrire :

```powershell
npx tsx scripts/brancher-cles-coach-orphelines.ts
```

La section « Détail des retenues » donne les 49, triées par classe, avec pour
chacune son format (short ou paysage), sa notion, sa micro et son titre.
