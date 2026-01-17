import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

/**
 * FIREBASE CONFIGURATION
 * 
 * Your actual Firebase project credentials from the console.
 */
const firebaseConfig = {
    apiKey: "AIzaSyAwFu1SsAz3SdxdmsIj-Lx1tVNzXV_NzS4",
    authDomain: "my-protfolio-d9faf.firebaseapp.com",
    projectId: "my-protfolio-d9faf",
    storageBucket: "my-protfolio-d9faf.firebasestorage.app",
    messagingSenderId: "774997311912",
    appId: "1:774997311912:web:903a6ae3cc495ca3759d9d",
    measurementId: "G-97R433PD9X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Analytics is optional and only works in browser environments
export const analytics = typeof window !== "undefined"
    ? isSupported().then(yes => yes ? getAnalytics(app) : null)
    : null;

export default app;
