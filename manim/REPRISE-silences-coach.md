# Les silences du coach, en maths et en français — mesure du 02/12/2026

Branche `poste2`. **Rien n'a été corrigé, rien n'a été poussé.** C'est une mesure.
Périmètre tenu : **maths + français seulement**, 25 paires classe × matière.

Les instruments, tous en lecture seule, tous relançables :

```powershell
npx tsx scripts/coach-silences-demarrage.ts
npx tsx scripts/coach-silences-portes.ts
git show origin/main:lib/videos/videos-r2.json > <registre.json>
npx tsx scripts/coach-silences-boutons.ts --registre=<registre.json> --reseau
npx tsx scripts/coach-silences-prod.ts --micros=terminale-spe/maths,6e/maths,seconde/maths
```

`manim/poste2/coach-silences-prediction.md` porte ma prédiction, écrite **avant** la
première mesure. Je m'étais trompé sur presque tout (voir la dernière section).

---

## ⛔⛔ CE QUI EST CASSÉ EN PRODUCTION, MAINTENANT : 26 BOUTONS MORTS EN CE1

**13 micros de fractions du CE1 portent 26 boutons vidéo qui répondent 404.**
Mesuré, pas lu : les 26 clés appelées sur `www.eleveai.fr`, aux **deux** adresses
(`/api/video-lecteur/<clé>` et `/video/<clé>`) → **52 appels, 52 fois 404**.

Les clés : `margo-fra-ce1-partage`, `-demi`, `-quart`, `-tiers`, `-unitaires`,
`-representer`, `-vocabulaire`, `-comparer`, `-complement`, `-ajouter`,
`-jusqu-a-un`, `-plus-on-partage`, `-defi`, et le `-short` de chacune.

Les micros touchées : `ce1_fraction_partage`, `_demi`, `_quart`, `_tiers`,
`_unitaires`, `_representer`, `_vocabulaire`, `_comparer_meme_denominateur`,
`_comparer_unitaires`, `_complement_1`, `_additionner`, `_inferieure_1`,
`_fraction_defi`.

⭐⭐ **Ces 26 lignes sont apparues PENDANT cette session.** Ma première passe, à
15 h 53, lisait 144 lignes en CE1 ; la seconde, ~45 min plus tard, en lisait 170.
Les 26 clés sont absentes du registre **déployé** (`origin/main`) **et** de la
copie de travail (`lib/videos/videos-r2.json`) : vérifié, 0 sur 26 dans chacun.
Quelqu'un a écrit les lignes de `notion_ressources` avant que les vidéos existent
au registre.

**Ma lecture : l'élève est perdu.** Pas « gênant » : un enfant de CE1 clique sur
la caméra bleue d'une leçon de fractions et reçoit « Cette vidéo n'est pas encore
sur le site ». Treize micros d'affilée, sur la notion centrale du niveau.
Le remède est une décision de contenu — retirer les 26 lignes jusqu'au déploiement
du registre, ou déployer le registre — et ce n'est pas mon territoire.

⚠️ Et c'est un défaut qui **se reproduira** : rien n'empêche d'écrire dans
`notion_ressources` une clé que le registre ne connaît pas. `coach-silences-boutons.ts`
le voit en 40 secondes, mais personne ne le lance.

---

## Famille 1 — le démarrage : rien ne tombe, sur 2 164 essais au SITE

| ce qui a été mesuré | sur combien | tombé | ma lecture |
| --- | ---: | ---: | --- |
| départs de notion, moteur appelé en local (638 notions × 2 modes) | 1 276 | **0** | — |
| départs de notion, `POST /api/coach/start` sur **la production** | 1 276 | **0** | — |
| départs de micro sur la production (3 paires, × 2 modes) | 888 | **0** | — |
| listes de visibilité confrontées au registre | 4 | **0** | — |
| rendu réel au navigateur, `seconde/francais` | 1 | **0** | — |

⭐⭐ **Pourquoi la mesure en local ne suffisait pas, et c'est le piège de la
journée.** Le moteur appelé en local lit les banques de la COPIE DE TRAVAIL. Or
`poste2` diverge de `origin/main` sur les banques de **`terminale-spe/maths`,
`6e/maths` et `seconde/maths`** (dont `micros-pauvres.bank.ts`, 668 lignes,
supprimé localement). Un zéro obtenu en local ne disait **rien du site** sur ces
trois paires. D'où `coach-silences-prod.ts`, qui pose la même question au site :
2 164 essais, 0 échec.

**Le rendu, vraiment regardé.** `/coach/serie?classe=seconde&matiere=francais` sur
la production, dans un onglet d'arrière-plan NEUF : **un seul `<main>`**, hydraté
(`__react*` présent sur le `<main>`, pas sur `body`), fil d'Ariane « SECONDE >
Français », clic sur « Commencer » → `POST /api/coach/start` **200** et une vraie
question à l'écran (« un troupeau de vaches immense », 4 propositions). Ce n'est
pas un code de retour : c'est le texte de l'énoncé lu dans le DOM.

**Les portes.** Quatre listes écrites à la main décident de ce qu'un élève peut
cliquer : `components/accueil/matieres.ts` (maths et français),
`app/coach-ia/[matiere]/page.tsx` (`CLASSES` et `FRANCAIS_READY_CLASSES`). Les
quatre s'accordent avec `CLASSES_PAR_MATIERE` : **0 classe servie sans pastille,
0 pastille sans paquet.**

⚠️ **Angle mort nommé, et il est le même que trois accidents passés :**
`scripts/verifier-combinaisons-coach.ts` ne compare que le registre à
`loadKnowledgeV4`, **jamais les listes d'affichage**. Ouvrir une classe demain
oblige à la nommer à **cinq** endroits, et rien ne le dira. Ma lecture :
**gênant aujourd'hui, et c'est l'endroit où le prochain silence naîtra.**

---

## Famille 2 — les boutons : le format ne ment plus, et le 27/11 est périmé

| ce qui a été mesuré | sur combien | tombé | ma lecture |
| --- | ---: | ---: | --- |
| clés appelées en production, aux 2 adresses | 4 348 appels (2 174 clés) | **0** | — |
| redirections vers YouTube | 4 348 appels | **0** | — |
| **clés absentes du registre déployé (2ᵉ passe)** | 2 512 lignes | **26** | **l'élève est perdu** |
| format annoncé ≠ champ `short` du registre | 2 486 lignes | **0** | — |
| bouton « Vidéo » servant un short alors qu'un paysage existe | 1 229 micros | **0** | — |
| case verticale servant un paysage | 1 229 micros | **0** | — |
| lignes sous une **notion** que le coach ne connaît pas | 2 486 | **1** | gênant |
| lignes sous une **micro** que le coach ne connaît pas | 2 486 | **0** | — |
| lignes sur une micro/notion masquée | 2 486 | 22 | choix assumé le 27/11 |
| micros à **short seul** | 1 229 | 58 | chantier vidéo, pas un bug |
| micros à **paysage seul** | 1 229 | 28 | — |

✅ **Les deux avertissements de la note du 27/11 sont PÉRIMÉS, et c'est mesuré.**
Le correctif des 42 micros **est en ligne** : `/api/notion-videos?matiere=maths&classe=4e`
renvoie bien `short` par ligne sur la production (`4e-prop-proportionnalite-short-graphique`
→ `short: true`), et le second bouton (la case verticale) est sur `origin/main`.
Ne plus propager « pas en ligne ».

⛔ **La ligne mal rangée de 1ʳᵉ spé est toujours là** : `exponentielle_etude`
n'existe pas au catalogue (la bonne notion est `exponentielle`). Signalée le
27/11, non corrigée. **Gênant** : la vidéo existe, elle répond 200, et aucun
bouton ne s'affiche jamais. Personne ne le verra sans relancer l'instrument.

### ⛔ Le français n'a AUCUN bouton vidéo — zéro ligne, pas « peu »

Lu dans la base, **paginé** (le piège des 1 000 lignes de Supabase) :
`notion_ressources` compte **2 512 lignes, toutes de type `video`, toutes en
maths**. Aucune ligne de français, sur aucune des 10 classes.

Conséquence chiffrée : les **1 019 micros visibles du coach de français**
(CP 96 · CE1 125 · CE2 128 · CM1 105 · CM2 116 · 6e 123 · 5e 92 · 4e 69 · 3e 69 ·
2de 96) n'affichent jamais ni bouton « Vidéo » ni case verticale.

**Ma lecture : gênant, et ce n'est pas un bug — c'est un chantier de production
qui n'a pas commencé.** Le code est prêt : `BoutonVideoCompetence` ne rend rien
quand il n'y a pas de ligne, exactement comme prévu. Je le signale parce qu'un
tableau « boutons morts : 0 » dirait le contraire de ce qui se passe : sur
10 paires sur 25, il n'y a pas de bouton du tout.

---

## Famille 3 — les replis : quatre, dans un seul fichier, et ils sont étiquetés

45 fichiers du chemin du coach balayés (`lib/tutor-v4/**`, `app/coach/serie/**`,
`app/api/coach/**`, `app/api/notion-videos`, `lib/videos/lienVideo.ts`).

### Les quatre qui servent AUTRE CHOSE — tous dans `lib/tutor-v4/selection/selector.ts`

```
findNotion                 : pack.notions.find(...)      ?? pack.notions[0]
findMicro                  : pack.microSkills.find(...)  ?? pack.microSkills[0]
selectWeakestMicroInNotion : micros.length === 0         -> pack.microSkills[0]
selectWeakestMicroInNotion : sorted[0]                   ?? pack.microSkills[0]
```

**Mesuré sur la production, pas lu :**
`POST /api/coach/start {classe:"6e", matiere:"maths", notion:"__notion_qui_nexiste_pas__"}`
→ **HTTP 200**, question de `algo_programmation / algo_sequence` (la **première**
notion de la 6e), `error: null`. Aucune trace, aucun avertissement.

⭐ **Et le `throw` qui devait l'empêcher est du code mort.**
`tutorEngineV4.ts` fait `const notion = findNotion(...); if (!notion) throw new
Error("Notion inconnue")`. `findNotion` ne rend jamais `undefined` : la ligne ne
s'exécutera jamais. Le garde existe sur le papier et pas dans la machine.

**Mais l'étiquette, elle, est honnête — et c'est ce qui change la gravité.**
Mesuré au navigateur, production, un seul `<main>` hydraté :
`/coach/serie?classe=6e&matiere=maths&notion=fraction_sens` (qui n'est **pas** une
notion de 6e) affiche **« 6E > Maths > Algorithmique et programmation »** — la
notion réellement servie. Deux mécanismes y concourent : le client valide
`?notion=` contre le catalogue (`TutorV4Client.tsx:1140`) et retombe sur
`options[0]`, puis le serveur réaligne (`setNotion(typed.pair.notionId)`).

**Ma lecture : gênant, pas « l'élève est perdu ».** L'élève travaille une vraie
notion de sa classe, correctement nommée. C'est **le prof** qu'on laisse dans le
noir : il partage un lien vers une notion renommée ou absente, ses élèves font
autre chose, et rien ne le lui dit. Une notion renommée au BO redirige en silence
TOUS les anciens liens vers la première notion de la classe.

### ✅ Le repli de CLASSE — le bug du 27/11 — est corrigé ET déployé

Mesuré au navigateur sur la production, `/coach/serie?classe=a1&matiere=maths` :

> 🧭 **Cette adresse ne mène à aucun entraînement**
> Il n'y a pas encore d'exercices de Maths pour A1.
> *Rien n'a été remplacé en douce : plutôt que de t'ouvrir le programme d'une
> autre classe, le coach préfère te le dire.*

Et `POST /api/coach/start` sur une paire non servie rend **404
`combinaison-non-servie`** avec une phrase lisible (étalonné sur
`terminale-spe/francais` et `cp/economie`). Le fil d'Ariane ne ment plus.

### Les `default:` et les `catch` restants

- **6 `default:`** : 5 dans `catalog.ts`. Celui des maths rend la 6e, mais il est
  **injoignable par le chemin du coach** — mesuré : l'API refuse la paire en 404
  avant d'y arriver. Les 4 autres (espagnol, IA, économie, anglais) sont hors
  périmètre. 3 `default:` dans `TutorV4Client.tsx` : des libellés et des couleurs,
  **cosmétiques**.
- **2 `catch` qui fabriquent un silence**, non mesurés en panne réelle —
  **angle mort assumé** :
  - `app/coach/serie/BoutonVideoCompetence.tsx:30` — `.catch(() => ({notion:{}, micro:{}}))` :
    si `/api/notion-videos` tombe, **tous** les boutons vidéo de la page
    disparaissent sans un mot. Indistinguable d'une classe sans vidéo.
  - `app/api/notion-videos/route.ts` — une erreur Supabase rend `ok: true, videos: {}`.
    L'API annonce le succès d'une lecture qui a échoué.
  Ma lecture des deux : **gênant**. Ils ne servent rien de faux, ils servent le
  vide en le faisant passer pour un état normal.
- `tryBuildPair`'s `catch { return null }` déclenche le repli vers une **autre
  micro de la même notion**. Étalonné (voir ci-dessous) : une micro sans question
  est servie par une autre, sans un mot. Aujourd'hui aucune micro n'est dans ce
  cas, donc **le repli ne mord pas** — mais c'est lui qui mordra le jour où une
  micro sera déclarée sans banque.

---

## Famille 4 — le vide : aucune micro sans question, mais 18 items hors d'atteinte

| ce qui a été mesuré | sur combien | tombé | ma lecture |
| --- | ---: | ---: | --- |
| micros visibles **sans aucun item** | 3 331 | **0** | — |
| micros visibles à **un seul item figé** (injouable) | 3 331 | **0** | — |
| départs de micro, moteur local (× 2 modes) | 6 662 | **0** | — |
| micro demandée / **autre micro servie** | 6 662 | **0** | — |
| items rangés **hors du pack du moteur** | 24 993 | **18** | gênant |
| divergences entre les **deux** registres de connaissance | 50 comparaisons | **0** | — |

3 331 micros visibles sur 3 493 déclarées (162 masquées), 24 993 items de banque.

⭐ **Les deux registres de connaissance s'accordent.** `catalog.ts` (ce que la
page propose, via `buildKnowledge*`) et `loadKnowledgeV4` (ce que le moteur sert)
sont deux listes distinctes — c'est ce couple qui avait fait servir du CE1 à la
2de en français le 14/08. Comparés brutes à brutes (`{ tout: true }`, sinon on
fabrique des divergences égales à la liste des masquées) : **0 écart** sur les
50 comparaisons (25 paires × notions et micros).

### ⛔ Les 18 items de CM1 que personne ne peut atteindre

`lib/tutor-v4/questionBank/cm1/maths/multiplication.bank.ts` contient **18 items**
rangés sous `multiplication / multiplication_table`. **La micro
`multiplication_table` n'existe pas au CM1** : elle n'est déclarée qu'au CM2
(`knowledge/maths/cm2/microSkills.ts:108`). Le CM1 déclare six micros de
multiplication — `_mental`, `_posee`, `_puissance_dix`, `_probleme`,
`_decimale_posee`, `_defi` — et pas celle-là.

Ce ne sont pas des doublons du CM2 : le CM2 a ses propres 22 items sur cette micro.
Dix-huit questions sur les tables, écrites pour le CM1, qu'aucun élève de CM1
n'atteindra jamais, et aucun outil ne le dit.

**Ma lecture : gênant.** Rien ne casse, l'élève voit un coach complet. Mais la
notion la plus travaillée du CM1 a perdu sa micro « connaître les tables », et le
travail d'écriture est payé pour rien. Deux issues possibles — déclarer la micro
au CM1, ou ranger les 18 items sous une micro existante — et les deux sont des
décisions de contenu.

---

## ⭐⭐ Comment c'est mesuré — et les deux fois où MON instrument a menti

**Chaque garde a été étalonnée par injection d'un faux, puis le faux retiré.**
Une garde qu'on n'a pas vue crier n'est pas une garde.

| faux injecté | ce que l'outil a crié |
| --- | ---: |
| `--faux=micro-vide` (une micro déclarée sans item) | 25 micros vides **+ 50 déviations** |
| `--faux=un-seul-fige` (un seul item, figé) | 24 cris |
| `--faux=notion-vide` (une notion inconnue) | 50 déviations |
| `--faux=cle-absente` (clé vidéo inventée) | 14 cris |
| `--faux=format-inverse` (champ `short` inversé) | 2 412 cris · 1 143 bouton=short · 1 149 case=paysage |
| `--faux=liste-courte` / `--faux=liste-longue` | 1 cri chacun, du bon côté |
| `--faux=paire-non-servie` (API de prod) | 2 cris, 404 lisible |
| clé inventée appelée en prod | 404 · et `aaaaaaaaaaa` → **307 vers YouTube** |

### ⛔ Mon instrument a regardé moins qu'il ne le disait. Deux fois.

1. **La garde de notion n'existait pas.** Mon premier jet ne vérifiait que
   « l'appel n'a pas levé ». Avec une notion inventée injectée, il rendait
   **0 échec** — parce que `findNotion` rend la première notion au lieu de lever.
   J'ai cru tenir un zéro ; je tenais un instrument qui ne comparait pas la
   **notion servie** à la **notion demandée**. C'est l'étalonnage, et lui seul,
   qui l'a montré. Garde ajoutée, puis re-crié : 50/50.

2. **Mon dénominateur était faux de 26.** L'instrument des boutons annonçait
   « 144 lignes » en CE1 quand l'API en rendait 170. J'ai d'abord cherché le
   bogue dans mon comptage ; c'étaient 26 lignes **réellement insérées en base
   pendant la session**. Mais je ne pouvais pas le savoir, faute d'une garde.
   L'instrument compte désormais les lignes de la réponse **avant** de les lire,
   et **s'arrête** si les deux nombres divergent — c'est ce refus qui a mis les
   26 boutons morts sous les yeux.

### Les autres règles tenues

- Le registre vidéo lu est **le déployé** (`git show origin/main:…`), jamais la
  copie de travail : `poste2` est en retard sur ce qui est servi.
- Aucun `|| echo 0`, aucun `catch` qui rende une liste vide : une paire qui ne
  charge pas est comptée **en échec**, et l'instrument sort en code 1 s'il tombe.
- L'échec cherché **au début** de chaque sortie, jamais au `tail`.
- Navigateur : **un onglet neuf d'arrière-plan par mesure**, `<main>` compté
  (deux = la mesure ne vaut rien), hydratation testée **sur le `<main>`**.
- ⛔ Aucune mesure de visibilité par `?classe=` : les listes de l'accueil ont été
  confrontées au registre, séparément.

---

## ⚠️ Ce que je n'ai PAS pu mesurer

1. **Le rendu au navigateur de 24 paires sur 25.** Seule `seconde/francais` a été
   menée jusqu'à une question lue dans le DOM. Les 24 autres sont couvertes par
   `POST /api/coach/start` sur la production (2 164 essais, 0 échec) — c'est la
   même API que le bouton appelle, mais ce n'est pas le même objet qu'un écran
   regardé. Un défaut purement d'affichage m'aurait échappé.
2. **Les deux `catch` de silence, en panne réelle.** Je n'ai pas fait tomber
   `/api/notion-videos` pour voir disparaître les boutons. Le défaut est lu dans
   le code, pas mesuré.
3. **Une notion que seul le déployé déclarerait.** La liste des notions envoyées à
   la production vient du registre **local**. Si `origin/main` en déclare une de
   plus, elle n'a pas été testée.
4. **Les micros de 22 paires sur la production.** Seules les 3 paires dont les
   banques divergent d'`origin/main` ont eu leurs 888 micros appelées au site ;
   les 22 autres n'ont que la mesure locale (où le code est identique au déployé).
5. **Le parcours complet d'un élève** : répondre, enchaîner, la remédiation par
   prérequis. Mesuré : la **première** question. `/api/coach/answer`,
   `/choose` et `/jump` n'ont pas été touchés.
6. **L'anglais, l'espagnol et l'IA** : hors périmètre, délibérément.

---

## Ma prédiction, écrite avant — et ce que j'ai eu faux

Écrite dans `manim/poste2/coach-silences-prediction.md` avant la première mesure.

| j'avais prédit | mesuré |
| --- | --- |
| 2 à 4 paires ne démarrent pas | **0** sur 25 |
| 10 à 60 clés absentes du registre | **0** à la 1ʳᵉ passe ; **26** apparues pendant la session |
| 5 à 50 formats inversés | **0** |
| 3 à 8 replis servant du faux | **4**, tous dans un fichier, tous étiquetés après coup |
| 30 à 150 micros sans question (1–5 %) | **0** sur 3 331 |
| ~22 paires en périmètre | **25** (maths 15 + français 10) |

**Le coach est en bien meilleur état que je ne le croyais.** Les quatre familles
de silence que le projet a payées cher — le `default:` du catalogue, le format
dans l'URL, les boutons morts, les micros vides — sont toutes fermées, et je l'ai
vérifié en faisant crier chaque garde.

La seule prédiction qui a tenu : *« au moins un de mes instruments regardera moins
qu'il ne le dit au premier jet »*. Elle a tenu deux fois.

Et le défaut le plus grave n'était dans aucune de mes cases : il est arrivé
**pendant la mesure**, par une écriture en base qu'aucun garde-fou ne regarde.
