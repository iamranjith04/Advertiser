
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyBOraRy8T99m3iE94NQAwDFn5t5rc8-sgM",
  authDomain: "advertiser-7e30f.firebaseapp.com",
  projectId: "advertiser-7e30f",
  storageBucket: "advertiser-7e30f.firebasestorage.app",
  messagingSenderId: "447480395667",
  appId: "1:447480395667:web:e6a6c0f73989ee060a5a66",
  measurementId: "G-HSSYH4K311"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;