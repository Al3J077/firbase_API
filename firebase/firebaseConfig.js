import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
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

const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

export const db = getFirestore(app);