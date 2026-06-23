import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyABnacm2B9IuviYjifZ38fZNu_eumXc_dY",
  authDomain: "academic-system-ee87b.firebaseapp.com",
  projectId: "academic-system-ee87b",
  storageBucket: "academic-system-ee87b.firebasestorage.app",
  messagingSenderId: "741116585784",
  appId: "1:741116585784:web:2c11b5a55fd3d5e61983cd"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export default app;