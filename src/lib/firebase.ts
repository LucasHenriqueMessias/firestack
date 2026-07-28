// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAn2cREgNTQoXMjpDf_QLYfQo7YTiw71og",
  authDomain: "firestack-bra.firebaseapp.com",
  projectId: "firestack-bra",
  storageBucket: "firestack-bra.firebasestorage.app",
  messagingSenderId: "271745840828",
  appId: "1:271745840828:web:8a34aaac828a19322482b9",
  measurementId: "G-BN1X11JFKS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics only on client side
let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, db, analytics };
