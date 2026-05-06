// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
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
export { onAuthStateChanged };

console.log("✅ Firebase ICEPAL configurado correctamente");