// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByU4wIcrTaqCQorci1nqhhGJGT2caZQ2o",
  authDomain: "alix-web-management.firebaseapp.com",
  projectId: "alix-web-management",
  storageBucket: "alix-web-management.firebasestorage.app",
  messagingSenderId: "18937879300",
  appId: "1:18937879300:web:ee1b56a6c7e71bd068ce51",
  measurementId: "G-3WL7VGH4ES"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

let analytics;
// Initialize Analytics only if supported (client-side)
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, analytics };
