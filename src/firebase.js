// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtUHDIvhEYkPorK1JImCYLPaFTymbFwts",
  authDomain: "notes-sso-app.firebaseapp.com",
  projectId: "notes-sso-app",
  storageBucket: "notes-sso-app.firebasestorage.app",
  messagingSenderId: "433069298061",
  appId: "1:433069298061:web:42946c3e57517868af2dc4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);

export const signInWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth);
