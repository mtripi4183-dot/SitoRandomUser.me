import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-analytics.js";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


const provider = new GoogleAuthProvider();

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
const analytics = getAnalytics(app);
const auth = getAuth();
console.log(analytics)

let token;
let user;
let email;

$("#googleLogin").on("click", function (e) {
    e.preventDefault();
    signInWithPopup(auth, provider)
        .then((result) => {
            const credential = GoogleAuthProvider.credentialFromResult(result);
            token = credential?.accessToken;
            user = result.user;
        })
        .catch((error) => {
            //errori vari gestione non completa ma rimane cosi
            alert("Errore login:", error.code, error.message);
            //messo per sicurezza
            email = error.customData?.email || null;
        });
});



onAuthStateChanged(auth, (currentUser) => {
    const $span = $("#spanUserImg");
    $span.empty();

    if (currentUser) {
        $("#googleLogin").hide();
        $("#loggedUsertag").text(currentUser.displayName);
        $("#googleLogOut").css("display", "block");

        // set css per evitare che si sfondi tutto
        $span.css({
            "background-color": "transparent",
            "border-color": "transparent",
            "padding": "0",
            "overflow": "hidden"
        });

        //in caso di errore l'ho messo (GESTIONE IMMAGINE)
        const $img = $("<img>", {
            src: currentUser.photoURL,
            alt: "Foto profilo",
        }).css({
            "display": "block",
            "width": "100%",
            "height": "100%",
            "object-fit": "cover",
            "border-radius": "50%",
            "border": "2px solid #FFF",
            "box-sizing": "border-box"
        });

        $span.append($img);

    } else {
        $("#googleLogin").show();
        $("#googleLogOut").css("display", "none");
        $("#loggedUsertag").text("");

        //altro css che si spacca tutto altrimenti NON TOCCARE

        $span.css({
            "background-color": "",
            "border-color": "",
            "padding": "",
            "overflow": ""
        });

        $span.append($("<i>", {
            id: "userUnlogged",
            class: "bi bi-person-fill"
        }));

        $("#loggedUsertag").text("Random User");
    }
});

$("#googleLogOut").on("click", function (e) {
    e.preventDefault();
    signOut(auth).catch((error) => {
        console.error("Errore logout:", error);
    });
});