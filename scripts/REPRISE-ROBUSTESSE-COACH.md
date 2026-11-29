# Reprise — rendre le coach robuste

Session du 28/11/2026, branche `poste2`. **Rien n'est poussé** : Frédéric pousse.
**Rien n'a été écrit dans `notion_ressources`.**

Suite de `scripts/REPRISE-COACH-SILENCIEUX.md` (audit du 27/11). Les deux bugs
que cet audit avait laissés ouverts sont corrigés ; la mesure a fait apparaître
un troisième défaut, plus large, qui attend une décision.

---

## ✅ Bug 1 — « Commencer » ne faisait rien : corrigé, et à deux niveaux

Reproduit avant de toucher au code, sur le serveur de dev :

```
POST /api/coach/start  {"classe":"terminale-spe","matiere":"francais",...}
→ 500  « Knowledge V4 introuvable pour terminale-spe/francais »
```

**La racine était partagée avec le bug 2** : 22 classes × 6 matières font 132
adresses possibles, et seules **44** ont un paquet de connaissances. Le
catalogue se repliait en silence (les cinq `default:` de `catalog.ts`), mais la
classe envoyée au moteur restait celle demandée.

Et le silence avait sa propre cause, distincte : `setFeedback` était bien
appelé, mais en **vue simple** — le défaut des petites classes — `feedback`
n'est rendu que dans la branche « une question est à l'écran ». Sans question,
le message partait dans une branche jamais montée. L'élève voyait le même
écran, le même bouton, aucun mot.

Ce qui a changé :

| fichier | ce qu'il fait maintenant |
| --- | --- |
| `lib/tutor-v4/combinaisons.ts` | **nouveau** — le registre des 44 paires servies, `analyserDemandeCoach()` rend une paire réelle ou un refus |
| `app/api/coach/start/route.ts` | **404** + phrase lisible si la paire n'a pas de paquet ; le 500 ne reste que pour l'imprévu, et son texte technique va dans la console du serveur, plus à l'élève |
| `app/coach/serie/TutorV4Client.tsx` | état `erreurDemarrage` à part de `feedback`, affiché dans les DEUX vues, avec un bouton « Réessayer » ; `res.json()` ne jette plus sur une réponse non-JSON |
| `app/coach/serie/TutorSimpleView.tsx` | la branche d'accueil affiche l'erreur à côté du bouton, dans une région `aria-live="assertive"` |

## ✅ Bug 2 — le fil d'Ariane qui mentait : la page refuse, en nommant

`normalizeClasse` et `normalizeMatiere` **sont parties** : c'étaient elles qui
remplaçaient en douce (toute classe inconnue → « 6e », toute matière inconnue →
« maths »). À la place, un écran de refus qui nomme ce qui a été demandé et
montre les classes réellement ouvertes dans cette matière.

Trois comportements, mesurés dans le navigateur :

| adresse | ce que l'élève lit |
| --- | --- |
| `?classe=terminale-spe&matiere=francais` | « Il n'y a pas encore d'exercices de **Français** pour **Terminale spé** » + les 10 classes ouvertes en français |
| `?classe=4eme&matiere=maths` | « Le coach ne connaît pas la classe **"4eme"** en Maths » + les 15 classes de maths |
| `?matiere=espagnol` (sans classe) | **A1 espagnol**, et le titre l'annonce — avant, c'était un 500 |

⭐ Une classe non nommée garde le défaut historique (6e / maths) quand la
matière la sert ; sinon elle prend la première classe de cette matière, au lieu
de tomber sur une paire inexistante.

## ✅ Les démarrages morts : 20 → 2 (corrigé le 28/11, accord de Frédéric)

Un seul réglage, `ACCEPTER_GABARIT_UNIQUE` en tête de `tutorEngineV4.ts`, passé
aux six points d'appel : un **générateur** unique suffit désormais à former une
paire, en mode complet aussi. Repasser cette ligne à `false` restitue
exactement l'ancien comportement.

| mode complet, 815 démarrages | avant | après |
| --- | ---: | ---: |
| servent une question | 795 | **813** |
| **ne démarrent pas** | 20 | **2** |

Recompté sur l'état final, pas déduit d'un delta ; zéro `HTTP 0` dans les deux
passages. **Mode simple remesuré après coup : 813 / 815**, les deux mêmes.

Les 2 qui restent sont `es_a2_adjectives` et `es_a2_time` en espagnol A2 :
**aucun item**, donc ce réglage ne les concerne pas. Il leur faut du contenu.

⛔ **Ce n'est pas « servir deux fois la même question ».** Le builder n'accepte
un item unique que s'il est `kind === "template"`, et tire la seconde option
dans le MÊME gabarit en écartant l'empreinte de la première. Vérifié par un clic
réel sur `premiere/lin_affine`, qui rendait 500 : « Choisis ta question »
affiche **A « f(0)=2 et f(2)=8 »** et **B « f(0)=3 et f(2)=7 »**. Un item FIGÉ
unique reste refusé — lui se dédoublerait à l'identique.

Et pas de régression là où deux items existent (mesuré en mode complet : les
deux options viennent-elles de deux items différents ?) :

| classe | deux items | même gabarit |
| --- | ---: | ---: |
| maths / 6e | **35 / 35** | 0 |
| français / CM2 | **27 / 27** | 0 |
| maths / première | 26 | 25 |

⏳ **Le vrai rattrapage reste le contenu** : A et B partagent ici la même
PHRASE, seuls les nombres changent. Les 101 seconds items manquants en première
maths sont comptés depuis le 23/11 par `scripts/mesurer-items-par-micro.ts`. Ce
réglage empêche la panne, il ne remplace pas le contenu.

## ⭐ Comment ces 20 notions ont été trouvées — 15 en Première maths

`scripts/verifier-demarrage-coach.ts` (nouveau) appelle `POST /api/coach/start`
sur chaque paire servie, notion par notion. **Aucun instrument n'appelait cette
adresse** : c'est pour ça que le 500 du 27/11 a vécu sans que rien ne le
signale. Il a trouvé un défaut en trois minutes.

### Tout le coach, en mode complet

**815 démarrages essayés** sur les 44 paires servies (toutes leurs notions),
serveur de dev, mode `complete` — aucun échec réseau dans ce passage :

| | |
| --- | ---: |
| servent une question | **795** |
| **ne démarrent pas** | **20** |

Les 20, par classe, et ce que le mode simple en dit :

| classe | notions mortes en complet | en mode simple |
| --- | ---: | --- |
| Maths **Première** | 15 | **0** — toutes démarrent |
| **Espagnol A2** | 2 (`es_a2_adjectives`, `es_a2_time`) | **2** — mortes aussi |
| Maths **Calculs du quotidien** | 1 (`pourcentages_quotidien`) | 0 |
| **IA Collège** | 1 (`m.1`) | 0 |
| **IA Lycée** | 1 (`m.1`) | 0 |

⭐ **18 des 20 démarrent en mode simple** : c'est la signature du cas « item
unique ». Seules les **2** notions d'espagnol A2 sont mortes dans les deux
modes.

⚠️ **Le passage global en mode simple n'est PAS mesuré.** Je l'avais lancé en
même temps que d'autres mesures : il a rendu 326 échecs, **tous** en `HTTP 0`
(`fetch failed`), **zéro 500** — mon propre serveur de dev saturé, pas le
coach. Chiffre jeté. Les colonnes « en mode simple » ci-dessus viennent de
passages séparés, paire par paire, serveur libre.

Pour la Première, les deux passages donnent :

| Première maths | notions qui démarrent |
| --- | ---: |
| mode **simple** | **51 / 51** |
| mode **complet** | **36 / 51** |

### ⚠️ Deux corrections à ce que j'ai écrit en route

1. **Le mode complet n'est le défaut de personne.** `defaultDisplayModeForClasse`
   (`lib/tutor-v4/displayMode.ts`) rend `"simple"` **sans même lire la classe**,
   depuis le 09/09/2026, et le client envoie toujours `display`. Si un passage
   sans `--mode=` donne les chiffres du complet, c'est que le **moteur**, lui,
   lit `input.displayMode === "simple"` (`tutorEngineV4.ts:546`) : paramètre
   absent ⇒ complet. C'est un défaut d'API, pas le mode de l'élève.
   **Donc ces 18 notions ne sont pas mortes pour un élève qui arrive
   normalement** — elles le deviennent dès qu'il appuie sur « Mode complet »,
   un bouton sans condition de classe dont le choix est retenu en
   `localStorage` (`tutorv4-mode-choisi`).
2. **Un instrument équivalent existait déjà** :
   `scripts/verifier-demarrage-tout.ts`, écrit le 23/11, qui balaie les mêmes
   44 paires dans les deux modes et compte **micro par micro** (plus fin que mes
   notions : il distingue la notion qui lève de celle qui *détourne en silence*
   vers une micro saine). Je ne l'avais pas vu. Ce que le mien ajoute, et c'est
   la seule raison de le garder : il passe par **`POST /api/coach/start`**, donc
   il mesure la route et le routage de classe — exactement là où était le 500 du
   27/11 — là où l'autre appelle `startTutorSessionV4` en direct et ne peut pas
   voir un défaut de route. **Les deux sont à lancer**, et mes 20 notions
   recoupent sans les contredire les constats du 23/11.

⭐⭐ **Jamais un chiffre de démarrage sans son mode.** La première mesure que
j'ai faite disait « 15 ne démarrent pas » sans dire dans quel mode — et le
`--mode=` que je croyais transmettre ne l'était pas (une substitution avait
échoué sans que je le voie). Les deux lignes ci-dessus sont refaites avec le
paramètre réellement envoyé.

L'erreur est « **Aucune paire disponible dans la notion X** » : le mode complet
sert une PAIRE de questions, le mode simple une seule. Les 15 correspondent
trait pour trait aux **15 micros de première qui n'ont qu'un item `fixed`** —
choix assumé le 15/08 (distinctions conceptuelles qui ne se paramètrent pas).

⛔ **Rien n'est corrigé là** : c'est du contenu (écrire un second item) ou du
moteur (servir la question unique au lieu de jeter), donc une décision de
Frédéric. Mais depuis le correctif, l'élève **lit** « Ça n'a pas démarré ·
Réessayer » au lieu de cliquer dans le vide.

### Un seul point de panne, deux causes

Tous les 500 qui restent dans le coach sortent de la **même ligne** —
`lib/tutor-v4/tutorEngineV4.ts:583`, « Aucune paire disponible dans la
notion X ». Relevé dans la console du serveur sur chaque échec, sans
exception. Mais deux choses différentes y mènent, et elles ne se corrigent pas
pareil :

| cas | symptôme | ce qui manque |
| --- | --- | --- |
| **Première maths**, 15 notions | échoue en complet, **passe en simple** | le moteur appelle le builder avec `allowSingleItem: isSimpleMode` : un item unique suffit en simple, pas en complet. La micro a **un** item, il en faut deux pour une paire. |
| **Espagnol A2**, 2 notions (`es_a2_adjectives`, `es_a2_time`) | échoue dans **les deux** modes | la banque n'a **aucun** item servable pour ces notions. Rejoint ce qui était déjà noté : « espagnol A2 : 6 lignes mortes dès le mode par défaut ». |

⭐ Deux leviers, donc : passer `allowSingleItem: true` aussi en mode complet
règle le premier cas d'un mot (au prix d'une seule question là où le complet en
propose deux : choix de produit) et **ne change rien** au second, qui demande
du contenu.

Pour reproduire :

```powershell
npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths --mode=complete
npx tsx scripts/verifier-demarrage-coach.ts --classe=premiere --matiere=maths --mode=simple
```

## ⏳ Les 49 clés orphelines, et les 10 titres : préparés, non écrits

Tout est dans **`scripts/DECISIONS-COACH-49-CLES.md`** : le compte par classe,
les 10 clés de première spé dont le titre est leur identifiant, et trois façons
d'y aller.

Le chiffre qui décide : **0 des 49 n'apporte une première vidéo** à sa micro ou
sa notion. Elles complètent toutes quelque chose de déjà pourvu.

⚠️ Et un correctif qu'il a fallu faire avant de pouvoir mesurer :
`brancher-cles-coach-orphelines.ts` annonçait « 51 candidates » puis
« Retenues : 0 | refusées : 0 », sans erreur. `perimetre` était la **même
référence** que `candidates`, que le `candidates.length = 0` suivant vidait. Le
défaut ne mordait que la simulation sans `--cles=` — donc exactement celle qui
sert à décider. Les six écritures du 27/11 y ont échappé.

---

## Les outils, tous en lecture seule

```powershell
# Le registre des combinaisons est-il d'accord avec le loader ? (44 / 44)
npx tsx scripts/verifier-combinaisons-coach.ts

# « Commencer » répond-il partout ? (--mode= OBLIGATOIRE pour un chiffre citable)
npx tsx scripts/verifier-demarrage-coach.ts --mode=complete
npx tsx scripts/verifier-demarrage-coach.ts --une-notion --mode=simple

# Les 49 clés orphelines, sans rien écrire
npx tsx scripts/brancher-cles-coach-orphelines.ts

# L'audit hebdomadaire du 27/11 (inchangé)
npx tsx scripts/verifier-coach-silencieux.ts --sortie=scripts/RAPPORT-COACH-SILENCIEUX.md
```

## Les pièges payés dans cette session

1. ⭐⭐ **Le navigateur intégré monte DEUX arbres React sur `/coach/serie`
   quand l'onglet est au premier plan.** Le DOM montre alors le fallback
   « Chargement du coach… » *et* un coach rendu avec des paramètres d'URL
   **vides** : `?classe=cp&display=simple` affichait « 6E > Maths » en mode
   complet. J'ai failli conclure à une régression de mon propre correctif.
   **Un onglet d'ARRIÈRE-PLAN, neuf, n'en monte qu'un**, et les paramètres y
   sont lus correctement — c'est le seul état où une mesure vaut quelque chose.
   La fonction pure a tranché : `analyserDemandeCoach` laisse passer les 44
   paires servies sans rien altérer (vérifié à l'exécution).
2. ⭐ **« `/coach/serie` ne rend pas en local » était faux.** L'audit du 27/11
   l'avait noté comme une observation à reproduire : c'est le piège du
   navigateur masqué ([[preview-navigateur-hydratation]]) plus 5 s de
   compilation dev (2 685 modules) et 3,5 Mo de JS à évaluer. La page rend.
3. ⭐ **Un onglet déjà utilisé ne réhydrate plus** : même `location.reload()`
   laisse le fallback. Un onglet neuf par mesure.
4. **Pour prouver un message d'erreur, patcher `window.fetch`** dans l'onglet
   avant de cliquer : `/api/coach/start` renvoie alors un 500 contrôlé, et le
   clic est un vrai clic. C'est ce qui a mesuré « Ça n'a pas démarré ·
   Réessayer » et sa région `aria-live`.
5. ⛔ **`tsx` ne charge pas un composant qui importe un `.css`** (KaTeX) : le
   rendu SSR d'un composant du coach dans un script `tsx` échoue sur
   `katex.min.css`. Voie sans issue, abandonnée.
6. **Un `assert` Python qui échoue n'écrit pas le fichier** — mais le script
   qui suit tourne quand même, sur l'ancien code, et rend un chiffre qui a
   l'air bon. C'est comme ça que j'ai mesuré deux fois le même mode en croyant
   en comparer deux.
7. ⭐⭐ **Deux mesures en parallèle sur le même serveur de dev se détruisent.**
   Le passage global en mode simple a rendu 326 échecs pendant qu'une autre
   mesure tournait : **tous** en `HTTP 0`, zéro 500. Un `fetch failed` ressemble
   à un défaut et n'en est pas. **Toujours séparer le code HTTP du code 0 avant
   d'annoncer un chiffre** — et une mesure à la fois.

## Ce qui attend une décision

1. ✅ **Tranché le 28/11 : `ACCEPTER_GABARIT_UNIQUE` passe à `true`** — 20
   notions mortes → 2 (voir plus haut). ⏳ Reste ouvert : les **101 seconds
   items** de première maths, pour que A et B ne partagent plus la même phrase,
   et les **2 notions d'espagnol A2** (`es_a2_adjectives`, `es_a2_time`) qui
   n'ont aucun item — là, seul du contenu répond.
2. **Les 49 clés orphelines** — `scripts/DECISIONS-COACH-49-CLES.md`.
3. **Les 10 titres de première spé** à réécrire au registre avant de brancher
   (⛔ pas avec `generer-videos-r2.mjs`, qui efface les non déclarées).
4. **Les 3 lignes mal rangées** du 27/11 (`exponentielle_etude`,
   `masse_mesurer` × 2) — toujours ouvertes, rien touché.
5. ⚠️ **Le correctif des 42 micros du 27/11 n'est toujours pas en ligne**, ni
   celui-ci : rien n'est poussé.

## Deux observations, pas des chantiers

- `notion_ressources` compte **2 118 lignes** aujourd'hui (2 101 après les six
  écritures du 27/11). Les **14 paires** classe × matière qu'elle utilise sont
  toutes servies par le coach : le refus n'ampute aucun lien construit depuis
  la base.
- Le serveur de dev a loggé une fois `SyntaxError: Unexpected end of JSON
  input` sur `page: '/coach/serie'`, pendant mes essais. Cause non établie, pas
  reproduite, non imputable : je la note pour ne pas l'oublier, pas comme un
  fait.
