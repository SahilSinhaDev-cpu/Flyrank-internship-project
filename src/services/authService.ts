import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import { auth } from './firebaseService';

function ensureAuth(): Auth {
  if (!auth) {
    throw new Error('Firebase Auth is not configured. Check your .env file.');
  }
  return auth;
}

function readableAuthError(error: unknown): Error {
  const code = (error as { code?: string }).code;
  const messages: Record<string, string> = {
    'auth/email-already-in-use': 'An account already exists with this email.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/invalid-credential': 'Incorrect email or password.',
    'auth/weak-password': 'Password must contain at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Try again later.',
  };
  return new Error(messages[code ?? ''] ?? 'Authentication failed. Please try again.');
}

export async function registerUser(email: string, password: string): Promise<User> {
  try {
    return (await createUserWithEmailAndPassword(ensureAuth(), email, password)).user;
  } catch (error) {
    throw readableAuthError(error);
  }
}

export async function loginUser(email: string, password: string): Promise<User> {
  try {
    return (await signInWithEmailAndPassword(ensureAuth(), email, password)).user;
  } catch (error) {
    throw readableAuthError(error);
  }
}

export async function logoutUser(): Promise<void> {
  const firebaseAuth = auth;
  if (firebaseAuth) {
    await signOut(firebaseAuth);
  }
}

export function subscribeToAuthChanges(callback: (user: User | null) => void) {
  const firebaseAuth = auth;
  if (!firebaseAuth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(firebaseAuth, callback);
}
