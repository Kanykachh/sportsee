# SportSee

Page profil du tableau de bord SportSee, une application de coaching sportif. Elle affiche l'activité de l'utilisateur sous forme de graphiques : activité quotidienne, durée moyenne des sessions, types d'activité, score du jour et chiffres clés.

Projet réalisé dans le cadre du parcours Développeur Web d'OpenClassrooms.

## Technologies

- React 19, avec Vite
- Recharts pour les graphiques
- Sass pour les styles
- PropTypes et JSDoc pour documenter les composants

## Prérequis

- Node.js (le projet a été développé avec la version 22) et npm
- Le back-end SportSee fourni par OpenClassrooms : https://github.com/OpenClassrooms-Student-Center/SportSee

## Installation

### 1. Lancer le back-end

```bash
git clone https://github.com/OpenClassrooms-Student-Center/SportSee.git sportsee-backend
cd sportsee-backend
npm install
npm run dev
```

L'API répond sur http://localhost:3000. Seuls les utilisateurs 12 et 18 existent.

### 2. Lancer le front-end

```bash
git clone https://github.com/Kanykachh/sportsee.git
cd sportsee
npm install
cp .env.example .env
npm run dev
```

La page s'ouvre à l'adresse affichée dans le terminal (par défaut http://localhost:5173).

## Réglages (fichier .env)

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `VITE_USE_MOCK` | `true` : données simulées, pas besoin du back-end. `false` : appels à l'API | `false` |
| `VITE_API_URL` | Adresse du back-end | `http://localhost:3000` |

Après une modification du `.env`, il faut relancer `npm run dev`.

## Choisir l'utilisateur

L'utilisateur se choisit dans l'adresse de la page :

- http://localhost:5173/?id=12 (utilisateur par défaut si aucun id n'est donné)
- http://localhost:5173/?id=18

Un id inconnu, un id qui n'est pas un nombre entier ou une API éteinte affichent un message d'erreur.

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Lance le serveur de développement |
| `npm run build` | Crée la version de production dans `dist/` |
| `npm run preview` | Sert la version de production en local |
| `npm run lint` | Vérifie le code avec oxlint |

## Organisation du code

```
src/
  services/    appels à l'API (api.js), données simulées (mockApi.js, mockData.js)
               et userService.js, le seul point d'entrée vers les données
  models/      fonctions de formatage des données (formatters.js)
  hooks/       useUserData : chargement des données, états chargement / erreur
  utils/       lecture de l'id dans l'adresse
  pages/       Dashboard, la page profil
  components/  en-tête, barre latérale, graphiques, cartes, messages
  styles/      variables Sass, styles globaux, couleurs des graphiques
  assets/      logo et icônes
```

## Choix techniques

- Les composants n'appellent jamais l'API eux-mêmes. Ils passent par `userService.js`, qui choisit entre les données simulées et l'API selon `VITE_USE_MOCK`.
- Les données sont mises en forme avant l'affichage, dans `formatters.js`. Le format n'est pas le même pour tous les utilisateurs (le score s'appelle `todayScore` pour l'un et `score` pour l'autre) : les composants reçoivent toujours la même structure.
- `fetch` ne considère pas une réponse 404 comme une erreur : `api.js` vérifie `response.ok`.
- Les quatre appels partent en même temps avec `Promise.all`. Si l'un échoue, la page affiche un seul message d'erreur.
- La page est prévue pour ordinateur et reste lisible à partir de 1024 × 780 px. En dessous de 1340 px de large, les cartes des chiffres clés passent sous les graphiques.

## Écarts avec les User Stories

- US #10 : les chiffres clés (calories, protéines, glucides, lipides) sont annoncés sur `/user/:id/activity`. Ils se trouvent en réalité dans `/user/:id` (`keyData`), c'est donc cette route qui est utilisée.
- US #12 : les jours de la semaine sont en abscisse et la durée en ordonnée, comme dans les données de l'API (l'US indique l'inverse).
- US #1 et #2 (navigations) sont au backlog : elles sont affichées comme sur la maquette, sans liens pour l'instant.

## Remarque sur le build

`npm run build` signale un fichier JavaScript de plus de 500 Ko. C'est la taille de Recharts. Il s'agit d'un avertissement, pas d'une erreur.
