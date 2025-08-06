
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, User } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

// Your web app's Firebase configuration - PLEASE REPLACE WITH YOUR OWN
const firebaseConfig = {
    apiKey: "your-api-key",
    authDomain: "astro-defender.firebaseapp.com",
    databaseURL: "https://astro-defender-default-rtdb.firebaseio.com",
    projectId: "astro-defender",
    storageBucket: "astro-defender.appspot.com",
    messagingSenderId: "your-sender-id",
    appId: "your-app-id"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getDatabase(app);

let currentUser: User | null = null;
onAuthStateChanged(auth, (user) => {
  currentUser = user;
});

// Sign in anonymously
export const signIn = async (): Promise<User | null> => {
  if (currentUser) {
    return currentUser;
  }
  try {
    const userCredential = await signInAnonymously(auth);
    return userCredential.user;
  } catch (error) {
    console.error("Anonymous sign-in failed:", error);
    return null;
  }
};
