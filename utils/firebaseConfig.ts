// utils/firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBsa4TkoqCqcGKE9W33uBmIWAU_lBg_uwg",
  authDomain: "solmere-e3c1d.firebaseapp.com",
  projectId: "solmere-e3c1d",
  storageBucket: "solmere-e3c1d.appspot.com",
  messagingSenderId: "754631294900",
  appId: "1:754631294900:web:90c51806e77c1b2032fce1",
  measurementId: "G-HKYYCLYEE1"
};

console.log('Initializing Firebase...');

// Initialize Firebase
const app = initializeApp(firebaseConfig);
console.log('Firebase app initialized:', app);

const auth = getAuth(app);
console.log('Auth initialized:', auth);
console.log('Auth app property:', auth.app);

const db = getFirestore(app);
console.log('Firestore initialized:', db);

export { auth, db };
export default firebaseConfig;