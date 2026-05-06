// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyCmgT5TeHW6b9RD2KKFFIgqHHoV_lR_78M",
//   authDomain: "asistencia-icepal-instituto.firebaseapp.com",
//   projectId: "asistencia-icepal-instituto",
//   storageBucket: "asistencia-icepal-instituto.firebasestorage.app",
//   messagingSenderId: "854175165927",
//   appId: "1:854175165927:web:3ea94b59010d968e656142"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);


// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// === CONFIGURACIÓN REAL DE ICEPAL ===
const firebaseConfig = {
  apiKey: "AIzaSyCmgT5TeHW6b9RD2KKFFIgqHHoV_lR_78M",
  authDomain: "asistencia-icepal-instituto.firebaseapp.com",
  projectId: "asistencia-icepal-instituto",
  storageBucket: "asistencia-icepal-instituto.firebasestorage.app",
  messagingSenderId: "854175165927",
  appId: "1:854175165927:web:3ea94b59010d968e656142"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log("✅ Firebase ICEPAL configurado correctamente");