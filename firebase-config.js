
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDktnrHhQSX1O9Yz3al31NpjPcZ38K5Qec",
  authDomain: "nexora-7b996.firebaseapp.com",
  projectId: "nexora-7b996",
  storageBucket: "nexora-7b996.firebasestorage.app",
  messagingSenderId: "879895242728",
  appId: "1:879895242728:web:d6e2667b9ab26d6791265d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
