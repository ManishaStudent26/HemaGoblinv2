import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import {initializeApp} from 'firebase/app';

const firebaseConfig = {
  port: import.meta.env.PORT || 3000,
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGE_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

const FirebaseStart=initializeApp(firebaseConfig);
const auth=getAuth(FirebaseStart)
const db =getFirestore(FirebaseStart)
export default {FirebaseStart, auth, db}