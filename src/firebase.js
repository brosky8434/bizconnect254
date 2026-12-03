import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDlhdNLCq0rJodKg8ncKD6Bsf7Hahauf4M",
  authDomain: "bizconnect254.firebaseapp.com",
  projectId: "bizconnect254",
  storageBucket: "bizconnect254.firebasestorage.app",
  messagingSenderId: "831764723457",
  appId: "1:831764723457:web:676a1d8d1542e470bb8d00",
  measurementId: "G-ZQESTNZE0X"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);