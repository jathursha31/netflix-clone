import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";

// Firebase config - .env.local file-la irunthu varum
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Config illainaa app crash aagaama irukka, Firebase-a start pannaama vidurom
export const isFirebaseReady = Boolean(firebaseConfig.apiKey);

const app = isFirebaseReady ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

// Firebase error code-a padikkura maathiri message-aa maathurom
// eg: "auth/invalid-credential" -> "Invalid Credential"
const showError = (error) => {
  console.log(error);
  const code = error.code ? error.code.split('/')[1].split('-').join(" ") : error.message;
  toast.error(code.replace(/\b\w/g, c => c.toUpperCase()));
}

const notReady = () => {
  toast.error("Firebase setup pannala - .env.local-la Firebase config podunga");
}

const signup = async (name, email, password) => {
  if (!isFirebaseReady) return notReady();
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
  } catch (error) {
    showError(error);
  }
}

const login = async (email, password) => {
  if (!isFirebaseReady) return notReady();
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    showError(error);
  }
}

const logout = () => {
  if (!isFirebaseReady) return notReady();
  signOut(auth);
}

export { auth, login, signup, logout };
