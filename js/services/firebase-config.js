import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, setDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";

export const firebaseConfig = {
    apiKey: "AIzaSyDummyKeyForZeroCostDeploymentPlaceholder",
    authDomain: "escala-grupo-musical.firebaseapp.com",
    projectId: "escala-grupo-musical",
    storageBucket: "escala-grupo-musical.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef"
};

let app, db, auth;
try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
} catch (e) {
    console.warn("Firebase rodando em modo offline / fallback local:", e);
}

export { db, auth, collection, getDocs, addDoc, deleteDoc, doc, setDoc, signInWithEmailAndPassword, signOut, onAuthStateChanged };


