# Charte des vidéos du LYCÉE (2de → Tle)

Rédigée le 07/12/2026 à sa demande : « il va falloir une charte commune pour les vidéos », puis
« écris la charte pour le lycée ». Du CP à la 6e, ce sont les dessins animés Ti Margo, qui ont leurs propres règles :
cette charte ne les touche pas.

Elle complète `manim/REGLES.md` (procédure, synchro, ceintures, questions-pauses, fin), qui reste valable.
Une NOUVELLE vidéo de lycée suit cette charte. Les vidéos déjà rendues ne sont pas refaites.

---

## 0. Le fond : ARDOISE (✅ choisi par Frédéric le 07/12/2026 : « A, ardoise »)

Aujourd'hui, deux styles coexistent au lycée :

| | Équations différentielles, convexité… | Primitives et intégrales (05-06/12) |
|---|---|---|
| Fond | noir (défaut Manim, `exp_commun.py`) | papier quadrillé crème `#f7f3e8` (`lycee_commun.py`) |
| Encre | blanc + couleurs vives de `charte.py` | bleu nuit `#1f3a67`, un accent orange |
| Ti Margo | PNG en bas à droite, sur chaque écran | margouillat dessiné sur le mur, en haut à droite |

Le carnet clair a été validé le 05/12 (« excellent pour la terminale »). Le 07/12, Frédéric a remarqué que le fond
avait changé et m'a demandé mon avis.

**Proposition (A) — RECOMMANDÉE : le carnet, en version ARDOISE.**
On garde TOUT le style du carnet (quadrillage, une seule encre, un seul accent, margouillat sur le mur, métier en
pied de page), mais en clair sur un fond sombre :
- fond ardoise `#1b2733`, quadrillage clair très discret ;
- encre craie `#eef2f6` ; accent orange `#f59e4b` ; « c'est juste » en vert `#7bc96f` ; erreur en rouge `#ef6b6b`.

Pourquoi : on projette sans éblouir la classe (même raison que les énigmes passées sur ardoise le 19/11) ; c'est
reposant sur téléphone le soir ; on retrouve l'unité de la chaîne, où tout est sur fond sombre.

**Proposition (B) : garder le carnet clair** tel qu'il est validé. C'est sérieux, ça fait « manuel », les formules
LaTeX y sont très nettes. Mais c'est éblouissant une fois projeté.

✅ **A choisi le 07/12/2026.** Codé dans `lycee_commun.py` (`STYLE_LYCEE`, ardoise par défaut). Image d'essai : `manim/essai-style-lycee-ardoise.png`. La série primitives / intégrales reste en carnet clair (ses scripts posent `STYLE_LYCEE=clair`).

---

## 1. L'identité d'une vidéo de lycée

1. **Un métier ouvre la notion.** Une personne avec un prénom et un métier a un vrai problème de travail, et la notion
   le résout (Nora, analyste en cybersécurité ; Inès, technicienne de l'eau). C'est ce que Frédéric trouve
   « excellent » (06/12). Au moins la moitié des métiers sont MANUELS (avis de sa femme, 29/11). La Réunion reste rare,
   environ 1 vidéo sur 25.
2. **Le pied de page nomme le métier** pendant toute la vidéo (fil « Les maths des métiers »).
3. **Sobre, pas de dessin animé.** Pas de personnage qui parle : la voix est celle de Frédéric (synthèse), le héros est
   le lycéen « dans cinq ans ».
4. **Ti Margo est une signature.** ⛔ Depuis le 17/12/2026 (Frédéric : « je préfère Ti Margo pour le lycée », « Oui,
   partout ») : le VRAI Ti Margo au crayon, petit, en haut à droite, IMMOBILE. Le margouillat dessiné vu de dessus ne
   reste que dans les séries déjà rendues (primitives et intégrales, Python : `MARGO_LYCEE=dessin`). Il ne bouge qu'UNE
   fois par vidéo, à l'instant clé (l'erreur classique, l'idée qui débloque) : `margo_court` puis `margo_rentre`.
   Aucun titre ne passe dessous (largeur des titres ≤ 10,2 unités).
5. **Une notion de lycée = la ou les vidéos ET un simulateur** où l'élève agit sur le dessin (05/12, modèle
   `/simulateur-integrale`).

## 2. L'écriture

- **Les maths en vrai LaTeX** : toute formule passe par `MathTex` (`tex()` / `self.F()` de `lycee_commun.py`). Jamais
  `Text` pour une intégrale, une fraction, un exposant, exp, ln ou une dérivée. Jamais de « ^ » à l'écran.
- **Le texte** : police Segoe UI (linéale du carnet), phrases courtes, une idée par ligne.
- **Les tailles** : titre d'écran 44, texte courant 36, formule au même corps que le texte (`K_TEX = 1,45`).
  Rien sous 28 en paysage : c'est projeté au fond d'une classe.
- **Une seule couleur d'accent** par écran (l'orange) pour ce qui compte ; le vert n'est que pour « c'est juste »,
  le rouge que pour l'erreur. Pas d'arc-en-ciel.

## 3. Le déroulé d'un paysage (4 à 6 min)

1. Page de garde : nom de la notion, la question du métier, l'échelle des ceintures (la verte en couleur).
2. La situation du métier, dessinée (graphique, schéma), puis la traduction en maths.
3. 2 à 4 écrans de méthode animée, une idée par écran ; le théorème encadré.
4. 2 à 3 questions-pauses (QCM A/B/C, bonne réponse au hasard, compte à rebours, « mets pause »).
5. Retour au métier : la réponse chiffrée à son problème.
6. Le piège classique (c'est là que Ti Margo bouge).
7. « Au bac » : la rédaction attendue, en quelques lignes.
8. Défi + correction.
9. « Ce que tu as appris », titre en haut et centré.
10. La fin commune : « eleveai.fr ou YouTube @eleveai974 ».

**Le short (environ 45 s, 9:16), en Manim au lycée** : une affirmation fausse et chiffrée en accroche (le nénuphar),
on VOIT la réponse, une question-pause, « Réponds en commentaire ! », la même fin. Il renvoie à son paysage, publié
avant lui. Au lycée, le short compte pour 1/4 de l'effort, le paysage pour 3/4 (22/11).

## 4. Les contrôles avant le rendu HD

1. Voix + calage → dry run : 0 RETARD, 0 AUDIT-AVANCE. Comme l'audit ne lit pas `MathTex`, on vérifie aussi les formules
   sur les images.
2. Planche basse définition, relue à l'œil.
3. **Bords** : `python scripts/verifier-bords-video.py <mp4>` → 0 instant qui touche un bord. **Débordements au
   grossissement** : l'audit ×1,28 de la 6e (lot 5) a trouvé 29 textes qui sortaient de l'ardoise ; à reprendre pour le
   lycée.
4. Un SEUL rendu HD, puis relecture de la HD.

## 5. Ce qui reste à faire une fois la charte validée

- ✅ 07/12 : palette ardoise dans `lycee_commun.py`, image d'essai faite.
- Mettre une ligne dans `REGLES.md` : « Lycée : voir CHARTE-LYCEE.md » (l'exception au fond noir y est déjà notée).
- Les prochaines séries de lycée (2de, 1re, Tle) partent toutes de `lycee_commun.py`, plus de `exp_commun.py` seul.
