import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyCsaDrMMFMna_-aXQfVpBVx7Cv7BaKAvtg",
    authDomain: "mobile-movie-app-ag-1.firebaseapp.com",
    projectId: "mobile-movie-app-ag-1",
    storageBucket: "mobile-movie-app-ag-1.firebasestorage.app",
    messagingSenderId: "599057637842",
    appId: "1:599057637842:web:be0710d5b8d4489a58e80b"
};

let app;
let auth;

if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(ReactNativeAsyncStorage)
    });
} else {
    app = getApp();
    auth = getAuth(app);
}

export { auth };

