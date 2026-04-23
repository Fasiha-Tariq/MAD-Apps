import { initializeApp, getApps, getApp } from "firebase/app";
import {
  initializeAuth,
  getReactNativePersistence
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAKLndyAE36HyRzJ71OrNYXItJ3TLE-7kk",
  authDomain: "notesapp-97a52.firebaseapp.com",
  projectId: "notesapp-97a52",
  storageBucket: "notesapp-97a52.firebasestorage.app",
  messagingSenderId: "322647366655",
  appId: "1:322647366655:web:fffe67e9d9e2b36d25a5ca"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// ✅ FIX WARNING HERE
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export const db = getFirestore(app);