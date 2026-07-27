# MovieApp

A React + TypeScript movie discovery app built with Vite. Search movies via the OMDb API, save personal favorites, and authenticate with Firebase.

## Features

- **Home page** loads a random set of movies on launch and supports live search.
- **Movie search** is validated (minimum 2 characters) and powered by OMDb.
- **Favorites** are stored per user in Firebase Realtime Database.
- **Authentication** with Firebase Auth (email / password), including login, registration, session persistence, and logout.
- **Protected routes** redirect unauthenticated users from Favorites to the Auth page.
- **MVVM-inspired architecture** separates models, view-models, and views.
- **Fallback movie data** lets the Home UI render demo content when the OMDb key is missing.

## Stack

- React 19 + TypeScript
- Vite
- React Router DOM
- OMDb API
- Firebase Authentication + Realtime Database

## Project structure

```text
src/
  components/
    Header/
    MovieCard/
  context/
    AuthContext.ts      # Auth context value
    AuthProvider.tsx    # Auth state provider
  hooks/
    useAuth.ts          # Auth consumer hook
  pages/
    auth/               # Auth MVVM
    favorites/          # Favorites MVVM
    home/               # Home MVVM
  services/
    authService.ts      # Firebase auth operations
    firebaseService.ts  # Firebase init + favorites DB helpers
    omdbMovieService.ts # OMDb search client
  types/
    movie.ts            # Movie and OMDb response types
  App.tsx
  main.tsx
  index.css
```

## Getting started

### Prerequisites

- Node.js 20+
- A free [OMDb API key](https://www.omdbapi.com/apikey.aspx)
- A Firebase project with **Email/Password** auth enabled and a **Realtime Database**

### Install

```bash
npm install
```

### Environment variables

Copy `.env.example` to `.env` and fill in your credentials:

```env
VITE_OMDB_API_KEY=your_omdb_key
VITE_OMDB_API_URL=https://www.omdbapi.com/

VITE_FIREBASE_API_KEY=your_firebase_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

> Never commit `.env` — it is already ignored by `.gitignore`.

### Run locally

```bash
npm run dev
```

The app will be available at `http://localhost:5174/` by default.

### Build for production

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Using the app

1. Open the Home page to see a random selection of movies.
2. Use the search bar to find movies by title.
3. Click **Add favorite** to save a movie (requires login).
4. Go to the **Favorites** page to view or remove saved movies.
5. Use **Login / Register** to create an account and persist favorites across sessions.

## Notes

- If `VITE_OMDB_API_KEY` is not set, the Home page still shows a small set of fallback movies so the UI remains testable. Live search will filter the same fallback list until an API key is added.
- If Firebase config values are missing, auth and favorites are disabled and the app runs in read-only demo mode.
- Realtime Database rules should be user-scoped before deployment:

```json
{
  "rules": {
    "favorites": {
      "$uid": {
        ".read": "auth != null && auth.uid === $uid",
        ".write": "auth != null && auth.uid === $uid"
      }
    }
  }
}
```

## Deployment

Deploy the `dist` folder to any static host (Vercel, Netlify, Firebase Hosting, etc.). Configure the same `VITE_` environment variables in your hosting dashboard.

## License

MIT
