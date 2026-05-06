import { auth, db } from './firebase-config.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// ✅ Registrar nuevo usuario
export async function registrarUsuario(email, password, nombre, rol, carrera = "", telefono = "") {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        await setDoc(doc(db, "usuarios", user.uid), {
            uid: user.uid,
            nombre: nombre,
            email: email,
            telefono: telefono,
            rol: rol,
            carrera: carrera,
            fechaCreacion: new Date(),
            activo: true,
            provider: "email"
        });

        return user;
    } catch (error) {
        console.error("❌ Error en registro:", error.message);
        throw error;
    }
}

// ✅ Iniciar sesión con email/password
export async function loginUsuario(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error("❌ Error en login:", error.message);
        throw error;
    }
}

// ✅ Iniciar sesión con Google
export async function loginConGoogle() {
    try {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        // Verificar si el usuario ya existe en Firestore
        const userDoc = await getDoc(doc(db, "usuarios", user.uid));
        if (!userDoc.exists()) {
            // Crear nuevo usuario Google
            await setDoc(doc(db, "usuarios", user.uid), {
                uid: user.uid,
                nombre: user.displayName || user.email.split('@')[0],
                email: user.email,
                telefono: "",
                rol: "estudiante", // Google users son estudiantes por defecto
                carrera: "",
                fechaCreacion: new Date(),
                activo: true,
                provider: "google"
            });
        }

        return user;
    } catch (error) {
        console.error("❌ Error Google Auth:", error.message);
        throw error;
    }
}

// ✅ Obtener rol del usuario
export async function obtenerRolUsuario(uid) {
    try {
        const userDoc = await getDoc(doc(db, "usuarios", uid));
        if (userDoc.exists()) {
            return userDoc.data().rol;
        }
        return null;
    } catch (error) {
        console.error("❌ Error obteniendo rol:", error.message);
        return null;
    }
}

// ✅ Cerrar sesión
export async function cerrarSesion() {
    try {
        await signOut(auth);
        console.log("✅ Sesión cerrada correctamente");
    } catch (error) {
        console.error("❌ Error al cerrar sesión:", error.message);
        throw error;
    }
}

// ✅ Traducir errores de Firebase a mensajes amigables
export function traducirErrorFirebase(errorCode) {
    const errores = {
        "auth/user-not-found": "El usuario no existe. Verifica tu correo.",
        "auth/wrong-password": "Contraseña incorrecta.",
        "auth/email-already-in-use": "Este correo ya está registrado.",
        "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
        "auth/invalid-email": "El correo electrónico no es válido.",
        "auth/operation-not-allowed": "El registro está deshabilitado.",
        "auth/too-many-requests": "Demasiados intentos fallidos. Intenta más tarde.",
        "auth/network-request-failed": "Error de conexión. Verifica tu internet."
    };
    return errores[errorCode] || "Error: " + errorCode;
}

// ✅ Validar formato de email
export function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ✅ Validar contraseña (mínimo 8 caracteres, mayúscula, número)
export function validarContraseña(password) {
    const minLength = password.length >= 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    return {
        valida: minLength && hasUpperCase && hasNumber,
        errores: {
            longitud: !minLength,
            mayuscula: !hasUpperCase,
            numero: !hasNumber
        }
    };
}

// ✅ Rate limiting - máximo 5 intentos en 15 minutos
export function verificarRateLimit(clave) {
    const ahora = Date.now();
    const datos = localStorage.getItem(`rateLimit_${clave}`);
    
    if (!datos) {
        localStorage.setItem(`rateLimit_${clave}`, JSON.stringify([ahora]));
        return { permitido: true, intentos: 1 };
    }

    const intentos = JSON.parse(datos);
    const hace15Min = ahora - (15 * 60 * 1000);
    const intentosRecientes = intentos.filter(t => t > hace15Min);

    if (intentosRecientes.length >= 5) {
        return { permitido: false, intentos: intentosRecientes.length };
    }

    intentosRecientes.push(ahora);
    localStorage.setItem(`rateLimit_${clave}`, JSON.stringify(intentosRecientes));
    return { permitido: true, intentos: intentosRecientes.length };
}