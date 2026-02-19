// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJXC-Xp7a8N_FIgDs-rCmUMrI4gc9HOaA",
  authDomain: "projetofirebase-19c24.firebaseapp.com",
  projectId: "projetofirebase-19c24",
  storageBucket: "projetofirebase-19c24.firebasestorage.app",
  messagingSenderId: "855335049364",
  appId: "1:855335049364:web:658c7ed8116097a5c97c81"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);