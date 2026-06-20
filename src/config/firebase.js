import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyCsQaGrSIjEZBNh-icgQr-Dl51hzszFZMA",
  authDomain: "blog-post-e69fd.firebaseapp.com",
  projectId: "blog-post-e69fd",
  storageBucket: "blog-post-e69fd.firebasestorage.app",
  messagingSenderId: "712109169154",
  appId: "1:712109169154:web:567424ecce97cd5533e51b",
  measurementId: "G-KC0KE3809S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)

export const auth = getAuth(app)