import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD6dCBK5iQ--zXfWfbfOfpmUfvkwMPAhI4",
  authDomain: "library-app-94bca.firebaseapp.com",
  projectId: "library-app-94bca",
  storageBucket: "library-app-94bca.firebasestorage.app",
  messagingSenderId: "196387702160",
  appId: "1:196387702160:web:106c8a5a296c7a50bc5f15",
  measurementId: "G-WM9FC3T86L",
};

const app = initializeApp(firebaseConfig);

let db = getFirestore(app);

let auth = getAuth(app);

export { db , auth };
