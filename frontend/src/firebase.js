
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Paste your Firebase configuration below

  // Pa// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBp0A4Oi0MeZL0Q0tvsxbCvW8DGf5Pk1is",
  authDomain: "agrosmart-21e44.firebaseapp.com",
  projectId: "agrosmart-21e44",
  storageBucket: "agrosmart-21e44.firebasestorage.app",
  messagingSenderId: "425446092887",
  appId: "1:425446092887:web:ff067e90016394ce253312",
  measurementId: "G-JYWMHS4G7G"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Google login provider
export const googleProvider = new GoogleAuthProvider();
