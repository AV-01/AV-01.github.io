import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { browser, dev } from '$app/environment';

const firebaseConfig = {
    apiKey: "AIzaSyA9Wyh3JvvCZQotmYb0RcKchWPG2lR5efc",
    authDomain: "av-personal-site.firebaseapp.com",
    projectId: "av-personal-site",
    storageBucket: "av-personal-site.firebasestorage.app",
    messagingSenderId: "114016810980",
    appId: "1:114016810980:web:1ef40ba278e84e096fb9f1"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

if (dev && browser) {
    try {
        connectFirestoreEmulator(db, 'localhost', 8080);
    } catch (_) {
        // already connected
    }
}
