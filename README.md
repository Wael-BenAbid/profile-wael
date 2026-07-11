# Wael Ben Abid — Portfolio

Portfolio interactif : Développeur Full Stack & Designer Graphique.

- **Design** signature "duo dev/visuel" : curseur custom, fond mesh réactif, galerie type contact-sheet (photos + vidéos), timeline animée, dock de navigation flottant, bouton WhatsApp flottant.
- **Panel admin** (`/admin`) protégé par Firebase Auth (email/mot de passe **ou** Google) avec 4 pages :
  - **Messages** — messages & offres reçus via le formulaire de contact, statut lu/non-lu.
  - **Médias** — photos/vidéos, upload depuis l'appareil **ou** par lien (YouTube, Vimeo, mp4 direct).
  - **Hero** — texte, rôles et photo affichés en haut du site.
  - **Paramètres** — email, téléphone, localisation et réseaux sociaux (GitHub, Instagram, Facebook, WhatsApp, LinkedIn, X, TikTok).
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

1. Activer les providers **Email/Password** et **Google** dans Firebase Console → Authentication → Sign-in method.
2. Créer un utilisateur (Email/Password) avec l'email défini dans `VITE_ADMIN_EMAIL`, ou se connecter directement avec ce compte Google.
3. Se connecter sur `/admin/login`. Toutes les pages `/admin/*` vérifient que l'email connecté correspond à `VITE_ADMIN_EMAIL`.

## Notification email des messages (optionnel)

Le formulaire de contact enregistre toujours le message dans Firestore (visible dans `/admin`). Pour recevoir un **vrai email** à chaque nouveau message :

1. Créer un compte gratuit sur [emailjs.com](https://www.emailjs.com/).
2. Connecter ta boîte mail (Gmail) comme "Email Service" → note le **Service ID**.
3. Créer un template avec les variables `{{from_name}}`, `{{reply_to}}`, `{{message_type}}`, `{{message}}` → note le **Template ID**. Mets `{{reply_to}}` en "Reply-To" du template pour pouvoir répondre directement à l'expéditeur.
4. Copier ta **Public Key** (Account → API Keys).
5. Renseigner les 3 valeurs dans `.env` (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`), rebuild et redeploy.

Sans ces clés, le site fonctionne normalement — seule la notification email est désactivée.

## Structure

```
src/
  components/       sections publiques (Hero, Gallery, Timeline, Dock, Contact, ...)
  pages/            Home + admin (Login, AdminLayout, Messages, Media, HeroEditor, SettingsPage)
  hooks/            useAuth, useMedia, useProfile (Firestore realtime)
  lib/              firebase.ts, types.ts, seedMedia.ts, emailNotify.ts, videoEmbed.ts
```
