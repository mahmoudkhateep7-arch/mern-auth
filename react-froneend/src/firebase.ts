import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-auth-e50d9.firebaseapp.com",
  projectId: "mern-auth-e50d9",
  storageBucket: "mern-auth-e50d9.firebasestorage.app",
  messagingSenderId: "1056080232467",
  appId: "1:1056080232467:web:c6930d2e4a4adbf4c43fe6",
  measurementId: "G-QJ529M0WBW"
};
export const app = initializeApp(firebaseConfig);