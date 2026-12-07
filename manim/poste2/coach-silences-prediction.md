# Prediction AVANT mesure -- silences du coach (maths + francais)

Ecrit le 02/12/2026, avant d'avoir ouvert le moindre instrument, avant d'avoir lu
les constats d'une session precedente. Perimetre : maths + francais seulement.

## Combien de paires classe x matiere en maths/francais ?
Je prevois ~22 paires (44 au total sur 5 matieres ; maths et francais sont les
deux seules reellement peuplees, donc elles doivent concentrer la majorite :
j'annonce entre 20 et 26).

## Famille 1 -- le demarrage
Prediction : **2 a 4 paires sur ~22 ne servent pas de premiere question**, et la
cause la plus probable n'est pas une exception mais une banque vide routee par
un repli. Candidats a priori : CP (le plus jeune, le plus recent), et une classe
de francais de lycee (1re/Tale francais, si elles existent).
Je prevois que le code de sortie HTTP sera 200 sur 100 % des paires : le silence
ne sera visible que dans le rendu.

## Famille 2 -- les boutons video
Prediction : sur les lignes de `notion_ressources` en maths/francais,
- cles absentes du registre : **entre 10 et 60 lignes** (le registre a ete
  regenere plusieurs fois et `generer-videos-r2.mjs` efface les non declarees).
- format inverse (bouton "Video" servant un short, ou case verticale servant du
  paysage) : **entre 5 et 50 cas**. Le bug des 42 micros a ete corrige, mais je
  prevois une rechute partielle sur les series recentes (espace Tale, ln, derivation,
  limites) parce que les socles ont ete pousses par plusieurs sessions en parallele.
Je prevois qu'au moins UNE ligne pointe vers une cle d'une AUTRE classe.

## Famille 3 -- les replis
Prediction : **3 a 8 replis** dans le chemin du coach rendent du contenu d'une
autre classe / matiere / notion au lieu de refuser. Le `default:` du catalogue a
ete corrige une fois ; je prevois qu'il en reste au moins un frere ailleurs
(builder cycle 4 a un repli muet connu : `gram-fonctions`). Je prevois aussi au
moins un `?? []` qui transforme "banque introuvable" en "0 question" sans bruit.

## Famille 4 -- le vide
Prediction : sur les micro-competences declarees en maths/francais (j'estime
~3 000 des 4 025), **entre 1 % et 5 % n'ont aucune question** derriere, soit 30 a
150 micros. Je prevois que l'ecran rendu dans ce cas n'est PAS un message clair
mais un chargement sans fin ou un ecran vide.

## Mon pari global
Le defaut le plus grave que je vais trouver ne sera pas dans la famille 1
(visible, donc deja corrige) mais dans la famille 2 ou 3 : un bouton ou un repli
qui sert du contenu plausible mais faux. Et je prevois qu'au moins un de MES
instruments regardera moins qu'il ne le dit au premier jet -- je dois donc
etalonner chaque garde par injection d'un faux.
