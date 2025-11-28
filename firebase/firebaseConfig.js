import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyApHtFsjhqeAKkh2Wn7XFbGOkxGrjndNi8",
  authDomain: "dragonballapi-ad69d.firebaseapp.com",
  projectId: "dragonballapi-ad69d",
  storageBucket: "dragonballapi-ad69d.firebasestorage.app",
  messagingSenderId: "879701795584",
  appId: "1:879701795584:web:f2e25680083c2d53ec09e5"
};

// Inicializar la app
const app = initializeApp(firebaseConfig);

// Inicializar Auth con persistencia en React Native
initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

// Exportar instancias
export const auth = getAuth(app);
export const db = getFirestore(app);