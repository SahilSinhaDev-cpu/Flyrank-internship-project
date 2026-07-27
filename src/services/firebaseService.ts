import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { get, getDatabase, ref, remove, set, type Database } from 'firebase/database';
import type { Movie } from '../types/movie';

const requiredEnv = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_DATABASE_URL',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
];

const missingEnv = requiredEnv.filter((key) => !import.meta.env[key]);

let app: FirebaseApp | null = null;
export let auth: Auth | null = null;
export let db: Database | null = null;

if (missingEnv.length > 0) {
  console.warn('Firebase configuration is missing. Auth and favorites are disabled.', missingEnv);
} else {
  app = initializeApp({
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
  });
  auth = getAuth(app);
  db = getDatabase(app);
}

function ensureDb(): Database {
  if (!db) {
    throw new Error('Firebase is not configured. Check your .env file.');
  }
  return db;
}

export async function addFavorite(uid: string, movie: Movie): Promise<void> {
  const database = ensureDb();
  await set(ref(database, `favorites/${uid}/${movie.imdbID}`), movie);
}

export async function removeFavorite(uid: string, imdbID: string): Promise<void> {
  const database = ensureDb();
  await remove(ref(database, `favorites/${uid}/${imdbID}`));
}

export async function getFavorites(uid: string): Promise<Movie[]> {
  const database = ensureDb();
  const snapshot = await get(ref(database, `favorites/${uid}`));
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val()) as Movie[];
}
