
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyB6w3PDFFqBKO9spWcnTAqCX_-6a9cZk18",
  authDomain: "ask-me-app-d85ae.firebaseapp.com",
  projectId: "ask-me-app-d85ae",
  storageBucket: "ask-me-app-d85ae.firebasestorage.app",
  messagingSenderId: "665337209300",
  appId: "1:665337209300:web:fc959c19ad513e8cf83641",
  measurementId: "G-7T2YY9GF2R",
  databaseURL:"https://ask-me-app-d85ae-default-rtdb.firebaseio.com"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
