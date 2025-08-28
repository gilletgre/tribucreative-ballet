# Escape Game – Ballet (Netlify Ready)

## Installation
```
npm install
npm run dev
```

## Configuration des extraits YouTube
Édite `src/App.jsx` et remplace `VIDEO_ID_*` dans la constante `AUDIO` par tes liens YouTube (tu peux garder `&t=XXs` pour démarrer à un instant précis).

## Build
```
npm run build
```

## Déploiement Netlify
- Ajoute ce repo à Netlify (Build: `npm run build`, Publish: `dist`) ou
- CLI : `netlify deploy --build` puis `netlify deploy --prod`

Le routage SPA est déjà configuré via `netlify.toml`.
