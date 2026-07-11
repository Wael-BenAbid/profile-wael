# Wael Ben Abid — Portfolio

Portfolio interactif : Développeur Full Stack & Designer Graphique.

- **Design** signature "duo dev/visuel" : curseur custom, fond mesh réactif, galerie type contact-sheet (photos + vidéos), timeline animée, dock de navigation flottant.
- **Panel admin** (`/admin`) protégé par Firebase Auth : upload/gestion des photos & vidéos (Storage + Firestore), lecture des messages de contact.
- Stack : React 19, TypeScript, Vite, Tailwind CSS 4, Motion (Framer Motion), Firebase (Auth, Firestore, Storage, Hosting), React Router.

## Développement local

```bash
npm install
cp .env.example .env   # renseigner les clés Firebase
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Build & déploiement

```bash
npm run build
firebase deploy
```

## Panel admin

1. Activer le provider **Email/Password** dans Firebase Console → Authentication.
2. Créer un utilisateur avec l'email défini dans `VITE_ADMIN_EMAIL`.
3. Se connecter sur `/admin/login`.

## Structure

```
src/
  components/   sections & UI (Hero, Gallery, Timeline, Dock, ...)
  pages/        Home + admin (Login, Dashboard, ProtectedRoute)
  hooks/        useAuth, useMedia (Firestore realtime)
  lib/          firebase.ts, types.ts, seedMedia.ts
```
