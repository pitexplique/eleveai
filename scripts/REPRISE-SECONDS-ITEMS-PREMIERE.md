# Reprise — les seconds items de Première maths (101 micros)

Ouvert le 28/11/2026, branche `poste2`. **Rien n'est poussé.**
Lot 1 fait et vérifié : commit `bfed8138d`.

---

## Pourquoi ce chantier

`scripts/mesurer-items-par-micro.ts premiere maths` : **101 des 210 micros**
n'avaient qu'UN générateur. En mode complet, le builder oppose deux énoncés —
un item unique ne peut pas former de paire.

Depuis le 28/11, `ACCEPTER_GABARIT_UNIQUE` (`tutorEngineV4.ts`) empêche la
panne : le second énoncé est alors un autre tirage du MÊME gabarit. Mêmes mots,
d'autres nombres. **Ce n'est pas un choix pour l'élève** — d'où ce chantier.

## Où j'en suis

| | |
| --- | ---: |
| micros qui vivent dans les deux modes | 109 → **122** |
| micros fragiles restantes | 101 → **88** |
| items en banque | 617 → **630** |

Tout tient dans UN fichier,
`lib/tutor-v4/questionBank/premiere/maths/automatismes-algebre-renfort.ts`,
branché une fois pour toutes dans l'`index.ts` de la banque : un lot de plus
n'a rien à rebrancher.

**Lot 1 (fait, `bfed8138d`)** — les 8 micros d'algèbre des automatismes
(`auto_developper_factoriser`, `auto_equations`).

**Lot 2 (fait, `c3f1de20e`)** — les 5 micros de `auto_signe_expression` et
`auto_formules`.

**Lot 3 (à faire)** — les 20 micros `auto_*` qui restent, et qui finissent la
partie 1 de l'épreuve : `auto_comparer` 3, `auto_ordres_unites` 3,
`auto_lecture_graphique` 3, `auto_resolution_graphique` 3, `auto_droites` 3,
`auto_indicateurs` 3, `auto_fractions_puissances` 2. Banques sources :
`automatismes-calcul.bank.ts`, `automatismes-proportions-stats.bank.ts`,
`lecture-graphique.bank.ts` — donc un fichier de renfort à côté de chacune,
à brancher dans l'index (le lot 1 n'a eu à le faire qu'une fois).

Puis les 68 restantes : `quad_*` (12), `expo_*` (17), `lin_*` (12),
`info_*` (14), `alea_*` (9), `auto_*` reliquat.

## ⭐ LA RÈGLE QUI DÉCIDE DE TOUT : un autre GESTE, pas un autre habillage

Un second item qui repose la même question sous d'autres mots ne sert à rien :
le mode complet montrerait deux fois le même travail. Avant d'écrire, lire
l'item 1 de la micro et choisir une **entrée différente**. Ce qui a marché pour
le lot 1 :

| l'item 1 fait… | le second fait… |
| --- | --- |
| le calcul complet | **cibler** un seul coefficient |
| une identité | **l'autre** identité du programme |
| le cas général | **le cas limite** (zéro, négatif, valeur interdite) |
| l'équation donnée | **la situation** à partir de laquelle on la pose |
| « résous » | **« combien de solutions »**, **« pour quelle valeur est-ce impossible »** |
| le coefficient positif | le coefficient **négatif** (le sens s'inverse) |

## La méthode, pas à pas

```powershell
# 1. Ce qui manque, et où
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 2. Après écriture — tous à l'EXÉCUTION, aucun à la lecture
npx tsx scripts/verifier-notion-item.ts                  # 13 classes vertes
node --experimental-strip-types scripts/verifier-generateurs.mjs premiere maths 600
npx tsx scripts/verifier-doublons-choix.ts premiere maths
npx tsx scripts/verifier-latex.ts
npx tsx scripts/verifier-devinabilite-runtime.ts premiere maths

# 3. Le compte a-t-il bougé du bon nombre ? (recompter, jamais déduire)
npx tsx scripts/mesurer-items-par-micro.ts premiere maths

# 4. Les paires se forment-elles VRAIMENT ? (serveur de dev)
npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths --mode=complete
```

⭐⭐ **Et l'étape que nul script ne remplace : relire les maths.** Un code de
sortie vert ne dit rien de la justesse d'un énoncé. Tirer deux exemples de
chaque item et les lire — j'ai relu 16 tirages, puis 6 de plus après retouche.
C'est ce qui a montré les deux seuls vrais défauts du lot, invisibles aux cinq
vérificateurs : un leurre `(x-2)(1)` qu'on écarte d'un coup d'œil, et deux fois
le nombre 8 dans le même énoncé de tarifs.

## Les contraintes de cette classe, non négociables

- **QCM pour toute réponse qui est une EXPRESSION.** « 4x^2-20x+25 » et
  « 25-20x+4x² » sont la même réponse pour un élève et deux chaînes pour la
  machine. Les NOMBRES passent en `short` (`number_equal` normalise la virgule).
- **Sans calculatrice** : tout se calcule de tête (l'épreuve est sans).
- ⛔ **Pas de discriminant** : hors programme. Les racines se lisent sur une
  forme factorisée.
- ⛔ **Suites géométriques à termes strictement positifs.**
- **Les quatre choix doivent S'EXCLURE** : aucun ne peut être « aussi juste ».
  Aucun instrument ne le voit.
- **La bonne réponse n'est pas la plus longue** (ni la plus courte) : deux
  leurres courts, deux longs.
- **Une figure dès qu'une question peut en porter une**, et des contextes réels
  (`lib/tutor-v4/knowledge/maths/premiere/situations.ts`, 30 situations rangées
  par notion — c'est le réservoir d'énoncés, pas de la décoration).
- ⛔ **Jamais un « soit f(x) = … » nu.**

## Pièges payés ici

1. **Les helpers de banque ne se recopient pas.** `automatismes-algebre.bank.ts`
   exporte maintenant `pick`, `shuffle`, `fr`, `makeChoices`, `exp`, `trinome` :
   le renfort les importe. Une copie dérive.
2. ⚠️ **Un QCM peut silencieusement passer à 3 choix.** `makeChoices`
   dédoublonne : si un leurre calculé tombe sur un autre, il disparaît, et rien
   ne le signale. Dans `auto_alg_equation_quotient`, l'opposé de la valeur
   interdite pouvait tomber sur la racine du numérateur. Vérifier chaque leurre
   calculé contre tous les autres, sur **des centaines de tirages**.
3. ⭐ **`tsc` a confirmé une analyse plutôt que de la contredire** : il a refusé
   un test `z !== interdite` entre deux listes disjointes. Un garde impossible
   est un garde qui ment sur ce qu'il protège.
4. ⛔ `scripts/verifier-devinabilite-runtime.ts premiere` **sans la matière**
   échoue sur « QuestionBank V4 introuvable pour premiere/francais ». Ce n'est
   pas un défaut : passer `premiere maths`. Même piège que
   `auditer-banque-runtime.ts`, qui est un instrument de français.
5. ⭐⭐ **Deux défauts que SEULE la relecture a vus**, sur les deux lots :
   un facteur « (x - 0) » quand la seconde racine tombait sur zéro, et « un
   ballon de 20 kg » parce que la masse était tirée indépendamment du mobile.
   Le second est le plus instructif : **juste au calcul, faux au monde**. Un
   énoncé invraisemblable fait douter l'élève de sa lecture, pas de son calcul.
   Lier les paramètres entre eux dès qu'un contexte les relie.
6. ⭐ **`tsc` a refusé deux tests impossibles** (`a === 1` sur une liste qui ne
   contient pas 1). Un garde impossible mentait sur ce qu'il protégeait : le
   compilateur a tranché plus vite qu'une relecture.
7. **2 anomalies LaTeX préexistantes en seconde** (`seconde_stat_lin_mult`,
   « espace après le `$` ouvrant — formule non rendue »). Pas de mon fait, pas
   touché : c'est du contenu de seconde, à porter à Frédéric.
