import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

//Doc di salvataggio che verra importato nel index.js

const firebaseConfig = {

    apiKey: "AIzaSyCZYFcB8cQxubtLVzmPRDo-w62U42d-eY4",

    authDomain: "siterandomuser.firebaseapp.com",

    projectId: "siterandomuser",

    storageBucket: "siterandomuser.firebasestorage.app",

    messagingSenderId: "62484566400",

    appId: "1:62484566400:web:579c56702bcb8d0b4df165",

    measurementId: "G-PE8MZ1DS4L"

};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export async function salvaDati(dati1, dati2) {
    await auth.authStateReady();
    const user = auth.currentUser;
    if (!user) {
        return null;
    }
    try {
        //setta nel robo del db
        await setDoc(doc(db, "utenti", user.uid), {
            dati1,
            dati2
        }, { merge: false });

    } catch (error) {
        alert(error)
    }
}

export async function exportDati() {
    await auth.authStateReady();
    const user = auth.currentUser;
    if (!user) {
        return null;
    }
    try {
        //ref al doccs
        const docRef = doc(db, "utenti", user.uid);

        //scarica il docs da firebase
        const docSnap = await getDoc(docRef);

        //se esisete
        if (docSnap.exists()) {
            const dati = docSnap.data();
            console.log("dati db: ", dati);
            return dati;
        } else {
            console.log("Nessun Data");
            return null;
        }
    } catch (error) {
        alert(error)
        return null;
    }
}