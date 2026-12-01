// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQp7-XUz1pmGuZS1LpH0zV7dhnN5uEAnA",
  authDomain: "react-clases.firebaseapp.com",
  projectId: "react-clases",
  storageBucket: "react-clases.firebasestorage.app",
  messagingSenderId: "1063041943523",
  appId: "1:1063041943523:web:d05f9637f39103410582d6",
  measurementId: "G-EGETMYHZCB"
};  

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)