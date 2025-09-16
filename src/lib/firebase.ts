
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "studio-8979543783-9f9ef",
  "appId": "1:201476731362:web:fe9f0e999593d1adc549bb",
  "storageBucket": "studio-8979543783-9f9ef.firebasestorage.app",
  "apiKey": "AIzaSyAPnAI7sjHUvVrFOGDahG3lS_5X8ASwV0Q",
  "authDomain": "studio-8979543783-9f9ef.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "201476731362"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
