# Construire le site sur GitHub, plus sur Vercel

**Pourquoi :** la construction du site (~10 min) coûte ~1,35 $ par push sur
Vercel (« Build CPU Minutes », 13,50 $ en décembre). Sur GitHub, elle est
**gratuite** : le dépôt est public, les minutes Actions sont illimitées.
Vercel garde tout le reste : eleveai.fr, les fonctions, les crons.

Le fichier `.github/workflows/deploy-vercel.yml` est déjà prêt. Tant que les
étapes 1 et 2 ne sont pas faites, il ne fait rien (avertissement jaune dans
l'onglet *Actions*) et Vercel construit comme avant.

Tu entres toi-même jeton et identifiants : ne les colle jamais dans une
conversation ni dans un fichier du dépôt.

## 1. Le jeton Vercel

vercel.com/account/tokens → **Create Token** → nom `github-actions`,
portée : ton équipe/compte qui porte eleveai, expiration : *No expiration*
(ou 1 an, à noter). Copie-le : il ne s'affiche qu'une fois.

## 2. Les trois secrets dans GitHub

github.com/pitexplique/eleveai → **Settings → Secrets and variables →
Actions → New repository secret**, trois fois :

| Nom | Où le trouver |
|---|---|
| `VERCEL_TOKEN` | le jeton de l'étape 1 |
| `VERCEL_ORG_ID` | Vercel → réglages de l'équipe → *General* → **Team ID** (compte perso : *Account Settings → General* → **Vercel ID**) |
| `VERCEL_PROJECT_ID` | Vercel → projet eleveai → *Settings → General* → **Project ID** |

Au push suivant sur `main`, **deux** constructions tournent (Vercel et GitHub) :
c'est normal, une seule fois. Vérifie dans GitHub → onglet **Actions** que
« Déploiement Vercel » finit en vert avec « ✅ En ligne : … », et que
eleveai.fr affiche bien la nouveauté. (Bouton *Run workflow* pour le lancer
sans push.)

## 3. Seulement après ce premier succès : couper la construction Vercel

Méthode retenue (la plus sûre : visible dans git, annulable par un commit,
GitHub reste relié à Vercel) — ajouter dans `vercel.json`, au même niveau que
`"regions"` :

```json
"git": { "deploymentEnabled": false },
```

Dis-le au chef d'orchestre, il fait le commit et le push sur ton ordre.
Ensuite la ligne « Build CPU Minutes » doit tomber à ~0 dans *Usage*.

**Retour en arrière** à tout moment : retirer cette ligne et pousser ;
Vercel reconstruit lui-même.

## Bon à savoir

- Le poste 2 (`poste2`) ne déploie rien, comme avant.
- Un push qui ne touche que `manim/`, `pub/` ou `scripts/*.py|ps1` ne
  redéploie pas (même règle qu'avant).
- Une variable d'environnement Vercel marquée **Sensitive** n'est pas lisible
  par GitHub au moment de la construction. Aujourd'hui seules les
  `NEXT_PUBLIC_…` servent à la construction : elles ne doivent pas être
  « Sensitive ». Les clés secrètes (Supabase, OpenAI, Stripe…) restent lues
  par Vercel au moment où le site tourne : rien à changer.
- Si le jeton expire : l'onglet *Actions* passe au rouge → refaire l'étape 1
  et remplacer `VERCEL_TOKEN`.
