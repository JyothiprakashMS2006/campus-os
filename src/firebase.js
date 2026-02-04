import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBxkgpN3Lu1g4nIJ_r83ZGXzVdQc-bFiYI",
    authDomain: "campusos-da808.firebaseapp.com",
    projectId: "campusos-da808",
    storageBucket: "campusos-da808.firebasestorage.app",
    messagingSenderId: "153151865704",
    appId: "1:153151865704:web:ff7c6c64bb4c97b3ec8cdd",
    measurementId: "G-P4VEP18S2D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const analytics = getAnalytics(app);

export { auth, db, analytics };
