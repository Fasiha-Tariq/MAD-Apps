import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyC758gOyOrWOYvUVyy0ID-I0N3OmkWy65E",
  authDomain: "shoppingapp-6525f.firebaseapp.com",
  projectId: "shoppingapp-6525f",
  storageBucket: "shoppingapp-6525f.firebasestorage.app",
  messagingSenderId: "1019610277026",
  appId: "1:1019610277026:web:0ed350ef98372bc3fae3fb"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

