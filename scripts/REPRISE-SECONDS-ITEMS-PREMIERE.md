# Reprise — les seconds items de Première maths

Chantier ouvert le 28/11/2026, poursuivi le 29. Branche `poste2`.
**Les commits de ce chantier sont poussés** (c'est le chef d'orchestre qui
pousse, jamais cette session). Rien n'a été écrit en base.

Cette note est écrite pour quelqu'un qui ne sait rien du chantier. Elle suffit
à reprendre : rien d'important n'est ailleurs.

---

## 1 · Le problème, en trois phrases

Le coach a deux vues. En vue **simple** il pose une question ; en vue
**complète** il en propose DEUX, à choisir. Pour servir une paire, il faut deux
items dans la banque pour la même micro-compétence.

À l'ouverture du chantier, **101 des 210 micros de Première maths n'avaient
qu'UN générateur**. Depuis le 28/11, le réglage `ACCEPTER_GABARIT_UNIQUE`
(`lib/tutor-v4/tutorEngineV4.ts`) empêche la panne : le coach tire alors deux
fois le même gabarit. Mêmes mots, d'autres nombres.

⭐ **Ce n'est pas un choix pour l'élève.** D'où ce chantier : écrire le second
item, pour de bon.

## 2 · Où en est le compte

Mesuré avec la commande du § 5, sur l'état final — jamais déduit d'un delta.

| | à l'ouverture | aujourd'hui |
| --- | ---: | ---: |
| micros qui vivent dans **les deux** modes | 109 | **122** |
| micros fragiles (1 seul générateur) | 101 | **88** |
| items en banque | 617 | **630** |
| micros mortes (0 item, ou 1 item figé) | 0 | **0** |

Et par l'API, en mode complet : **les 51 notions de Première démarrent**, 51/51.

**Lot 1 (fait)** — les 8 micros de `auto_developper_factoriser` et
`auto_equations`.
**Lot 2 (fait)** — les 5 micros de `auto_signe_expression` et `auto_formules`.

Les 13 items vivent dans **un seul fichier** :
`lib/tutor-v4/questionBank/premiere/maths/automatismes-algebre-renfort.ts`,
branché une fois pour toutes dans l'`index.ts` de la même banque. Son en-tête
porte un tableau qui dit, micro par micro, ce que fait l'item 1 et ce que fait
le second : **c'est le meilleur exemple à lire avant d'écrire le lot 3.**

## 3 · Le lot 3, micro par micro

Les **20 micros `auto_*`** qui restent. Elles finissent la **partie 1 de
l'épreuve anticipée** (6 points, QCM, 8 à 12 questions) : c'est le lot le plus
utile, et tous les élèves de la classe la passent.

| notion | micros fragiles | banque source |
| --- | --- | --- |
| `auto_comparer` | `auto_num_comparer_difference`, `auto_num_comparer_quotient`, `auto_num_fractions_comparer` | `automatismes-calcul.bank.ts` |
| `auto_ordres_unites` | `auto_num_calcul_mental`, `auto_num_ordre_grandeur`, `auto_num_vraisemblance` | `automatismes-calcul.bank.ts` |
| `auto_fractions_puissances` | `auto_num_fractions_operations`, `auto_num_ecritures` | `automatismes-calcul.bank.ts` |
| `auto_lecture_graphique` | `auto_fct_reperer_graphique`, `auto_fct_appartenance_courbe`, `auto_fct_estimer_seuil` | `lecture-graphique.bank.ts` |
| `auto_resolution_graphique` | `auto_fct_signe_graphique`, `auto_fct_variations_graphique`, `auto_fct_lire_croissance` | `lecture-graphique.bank.ts` |
| `auto_droites` | `auto_fct_lineaire_affine`, `auto_fct_tracer_droite`, `auto_fct_lire_equation_reduite` | `lecture-graphique.bank.ts` |
| `auto_indicateurs` | `auto_stat_moyenne`, `auto_stat_mediane`, `auto_stat_quartiles` | `automatismes-proportions-stats.bank.ts` |

⚠️ **Trois banques sources, donc trois fichiers de renfort** à créer et à
brancher chacun dans l'`index.ts` de la banque. Les lots 1 et 2 n'ont eu à le
faire qu'une fois, parce qu'ils partageaient la même banque.

⚠️ Les six micros graphiques (`auto_fct_*` des deux notions de lecture) portent
des **figures** : lire comment la banque source les construit avant d'écrire.
La figure naît DANS le `generate()`, jamais à côté.

**Après le lot 3, il restera 68 micros** : `expo_*` 17, `info_*` 14, `quad_*`
12, `lin_*` 12, `alea_*` 9, et 4 de reliquat. La commande du § 5 les liste
toujours à jour — ne pas se fier à ce chiffre-ci, qui périme.

## 4 · ⭐ LA RÈGLE QUI DÉCIDE DE TOUT : un autre GESTE, pas un autre habillage

Un second item qui repose la même question sous d'autres mots ne sert à rien :
le mode complet montrerait deux fois le même travail, et l'élève n'aurait
toujours pas de choix. **Avant d'écrire, lire l'item 1 de la micro, et prendre
une autre entrée.** Les treize gestes qui ont marché, sur les deux lots :

| quand l'item 1 fait… | le second fait… |
| --- | --- |
| le calcul complet | **cibler** un seul coefficient, sans tout développer |
| une identité remarquable | **l'autre** identité du programme |
| le cas général | **le cas limite** : zéro, négatif, valeur interdite |
| deux binômes | le facteur **`x` tout seul** (la solution 0 qu'on oublie) |
| donner l'équation | **la situation** à partir de laquelle on la pose |
| « résous » | **« combien de solutions »** · **« pour quelle valeur est-ce impossible »** |
| l'intervalle à trouver | **tester** quatre valeurs proposées |
| « où est-ce positif » | **« où ça s'annule »** (le calcul qui vient avant) |
| un coefficient positif | un coefficient **négatif** : le sens s'inverse |
| une lettre à remplacer | **deux** lettres, dont une de valeur négative |
| une formule à un piège | une formule à **deux** pièges |

⭐ Et le leurre n°1 doit être **l'erreur que l'élève commet vraiment** : le
double produit oublié, zéro qui serait négatif, le sens de l'inégalité gardé,
la racine du numérateur prise pour la valeur interdite.

## 5 · La méthode, pas à pas

```powershell
# 1 · Ce qui manque, et où — la source de vérité du chantier
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 2 · La FORME, après écriture : des centaines de tirages par item
npx tsx scripts/relire-seconds-items.ts <fichier de renfort> --controle

# 3 · ⭐⭐ LES MATHS : tirer des exemples et LES LIRE soi-même
npx tsx scripts/relire-seconds-items.ts <fichier de renfort> --exemples=3

# 4 · Les cinq garde-fous de la maison, tous à l'EXÉCUTION
npx tsx scripts/verifier-notion-item.ts
node --experimental-strip-types scripts/verifier-generateurs.mjs premiere maths 600
npx tsx scripts/verifier-doublons-choix.ts premiere maths
npx tsx scripts/verifier-latex.ts
npx tsx scripts/verifier-devinabilite-runtime.ts premiere maths

# 5 · Le compte a-t-il bougé du bon nombre ? (recompter, jamais déduire)
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 6 · Les paires se forment-elles VRAIMENT ? (sur un serveur npm run dev)
npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths --mode=complete
```

⭐⭐ **L'étape 3 est celle que nul script ne remplace.** Un code de sortie vert
ne dit rien de la justesse ni de la vraisemblance d'un énoncé. Sur les deux
lots, **tous les vrais défauts sont sortis de la lecture**, aucun des cinq
vérificateurs :

| défaut | ce qu'il était |
| --- | --- |
| un leurre `(x-2)(1)` | juste, mais on l'écarte d'un coup d'œil : il ne mesure rien |
| deux fois le nombre 8 dans un énoncé de tarifs | on relit trois fois pour savoir lequel est lequel |
| un facteur `(x - 0)` | juste au calcul, illisible à l'œil |
| « un ballon de 20 kg » | **juste au calcul, faux au monde** |

Le dernier est le plus instructif : un énoncé invraisemblable fait douter
l'élève de sa lecture, pas de son calcul. **Lier les paramètres entre eux dès
qu'un contexte les relie** (chaque mobile porte désormais ses masses
plausibles).

## 6 · Les contraintes de cette classe, non négociables

- **QCM pour toute réponse qui est une EXPRESSION.** « 4x^2-20x+25 » et
  « 25-20x+4x² » sont la même réponse pour un élève et deux chaînes pour la
  machine : on ne sanctionne pas une frappe. Les NOMBRES passent en `short`
  (`number_equal` normalise la virgule).
- **Sans calculatrice** : l'épreuve l'est, et `calculatriceAutorisee` est faux
  pour cette classe. Tout se calcule de tête.
- ⛔ **Pas de discriminant** : hors programme. Les racines se lisent sur une
  forme factorisée.
- ⛔ **Suites géométriques à termes strictement positifs.**
- **Les quatre choix doivent S'EXCLURE** : aucun ne peut être « aussi juste »
  que le bon. Aucun instrument ne le voit — c'est à la relecture de le dire.
- **La bonne réponse n'est ni la plus longue ni la plus courte** : deux leurres
  courts, deux longs. (`verifier-devinabilite-runtime` mesure, 35 % visé.)
- **Une figure dès qu'une question peut en porter une**, et des contextes réels
  tirés de `lib/tutor-v4/knowledge/maths/premiere/situations.ts` (30 situations
  rangées par notion : c'est le réservoir d'énoncés, pas de la décoration).
- ⛔ **Jamais un « soit f(x) = … » nu** : ces élèves ont besoin de graphiques,
  de tableaux et de situations concrètes.

## 7 · Les pièges payés, pour ne pas les repayer

1. ⭐⭐ **Un outil hors du dépôt meurt avec sa session.** La boucle de
   relecture et celle des 400 tirages ont vécu deux fois en `.tmp-` avant
   d'être écrites dans `scripts/relire-seconds-items.ts`. Sans ça, la session
   suivante repart de zéro — ou saute l'étape.
2. ⭐ **Cet outil a trouvé un défaut dès son premier passage** : un
   « $-2 \times 1 + 5$ » dans un contrôle numérique. Juste, mais illisible.
3. ⚠️ **Un QCM peut silencieusement passer à 3 choix.** `makeChoices`
   dédoublonne : si un leurre calculé tombe sur un autre, il DISPARAÎT sans un
   mot. Arrivé deux fois — l'opposé d'une valeur interdite qui tombait sur la
   racine du numérateur, et une racine à zéro. Vérifier chaque leurre calculé
   contre tous les autres, sur des centaines de tirages (`--controle` le fait).
4. ⭐ **`tsc` tranche plus vite qu'une relecture.** Il a refusé trois tests
   impossibles (`a === 1` sur une liste sans 1, `z !== interdite` entre deux
   listes disjointes). Un garde impossible ment sur ce qu'il protège.
5. **Les helpers de banque ne se recopient pas.**
   `automatismes-algebre.bank.ts` exporte désormais `pick`, `shuffle`, `fr`,
   `makeChoices`, `exp`, `trinome` : le renfort les importe. Une copie dérive.
6. ⛔ **`verifier-devinabilite-runtime.ts premiere` SANS la matière** échoue sur
   « QuestionBank V4 introuvable pour premiere/francais ». Ce n'est pas un
   défaut : passer `premiere maths`. Même piège que `auditer-banque-runtime.ts`,
   qui est un instrument de **français**.
7. ⛔ **Sous Windows, un `import()` dynamique veut une URL `file://`** :
   `import("C:\\…")` échoue sur « Received protocol 'c:' ». Utiliser
   `pathToFileURL`.
8. **2 anomalies LaTeX préexistantes en seconde** (`seconde_stat_lin_mult`,
   « espace après le `$` ouvrant — formule non rendue »). Pas de ce chantier,
   pas touché : c'est du contenu de seconde, à porter à Frédéric.
