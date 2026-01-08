
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth/web-extension";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAv4aE5FOEOuG9Ld19JXYEUcM4jO1OzEy8",
  authDomain: "travel4u-77b3c.firebaseapp.com",
  projectId: "travel4u-77b3c",
  storageBucket: "travel4u-77b3c.firebasestorage.app",
  messagingSenderId: "108227374326",
  appId: "1:108227374326:web:9bdfdce74c5a64a57010d7",
  measurementId: "G-PZNJHT7390"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth(app);
export const db=getFirestore(app);
export const googleProvider=new GoogleAuthProvider();

export default app;


