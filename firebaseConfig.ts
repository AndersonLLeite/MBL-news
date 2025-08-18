// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDJg43LwyG-h78kefHrWBuREal5LHtqbQ8",
  authDomain: "mbl-news-habbo.firebaseapp.com",
  projectId: "mbl-news-habbo",
  storageBucket: "mbl-news-habbo.firebasestorage.app",
  messagingSenderId: "737173534346",
  appId: "1:737173534346:web:b9701c7c47f6287228df73",
  measurementId: "G-D0FNT4Y9G9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);


