// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcXt0oGqX0uY5DN8BCTxiMOmg5uUhxsik",
  authDomain: "fir-fighter-90efc.firebaseapp.com",
  projectId: "fir-fighter-90efc",
  storageBucket: "fir-fighter-90efc.firebasestorage.app",
  messagingSenderId: "334054064954",
  appId: "1:334054064954:web:dc8d8572458a7a2ec80603",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
