import { initializeApp } from 'firebase/app';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDv1mnrG5A9Ni9aFTfHxzJGkw1USG1Pnbg",
  authDomain: "shams-nomsen.firebaseapp.com",
  projectId: "shams-nomsen",
  storageBucket: "shams-nomsen.firebasestorage.app",
  messagingSenderId: "160997105494",
  appId: "1:160997105494:web:6a7ff0675da6e403f800f7",
  measurementId: "G-4RB078SBY8"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storeConfigDocRef = doc(db, 'storefront', 'shams_nomsen_config');
export { getDoc, setDoc, onSnapshot };
