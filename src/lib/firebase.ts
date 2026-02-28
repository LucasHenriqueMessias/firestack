// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, Analytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAP089CgwGm2En_PFuM-kYeV6fMeqH-r-8",
  authDomain: "yamidev-aa25d.firebaseapp.com",
  projectId: "yamidev-aa25d",
  storageBucket: "yamidev-aa25d.firebasestorage.app",
  messagingSenderId: "527031398635",
  appId: "1:527031398635:web:69621b504fdbe4bbc60eae",
  measurementId: "G-KQK9XHWC0F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics only on client side
let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
