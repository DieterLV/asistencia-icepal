// // // js/auth.js
// // import { auth, db } from './firebase-config.js';
// // import { 
// //     createUserWithEmailAndPassword, 
// //     signInWithEmailAndPassword, 
// //     signOut 
// // } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// // import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// // // Registrar nuevo usuario
// // export async function registrarUsuario(email, password, nombre, rol, carrera = "") {
// //     try {
// //         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
// //         const user = userCredential.user;

// //         // Guardar datos adicionales en Firestore
// //         await setDoc(doc(db, "usuarios", user.uid), {
// //             uid: user.uid,
// //             nombre: nombre,
// //             email: email,
// //             rol: rol,                    // "docente" o "estudiante"
// //             carrera: carrera,
// //             fechaCreacion: new Date()
// //         });

// //         console.log("✅ Usuario registrado:", user.email);
// //         return user;
// //     } catch (error) {
// //         console.error("Error al registrar:", error.message);
// //         throw error;
// //     }
// // }

// // // Iniciar sesión
// // export async function loginUsuario(email, password) {
// //     try {
// //         const userCredential = await signInWithEmailAndPassword(auth, email, password);
// //         console.log("✅ Sesión iniciada:", userCredential.user.email);
// //         return userCredential.user;
// //     } catch (error) {
// //         console.error("Error al iniciar sesión:", error.message);
// //         throw error;
// //     }
// // }

// // // Cerrar sesión
// // export async function cerrarSesion() {
// //     try {
// //         await signOut(auth);
// //         console.log("✅ Sesión cerrada");
// //     } catch (error) {
// //         console.error("Error al cerrar sesión:", error);
// //     }
// // }


// // js/auth.js
// import { auth, db } from './firebase-config.js';
// import { 
//     createUserWithEmailAndPassword, 
//     signInWithEmailAndPassword, 
//     signOut 
// } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
// import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// export async function registrarUsuario(email, password, nombre, rol, carrera = "", telefono = "") {
//     try {
//         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;

//         await setDoc(doc(db, "usuarios", user.uid), {
//             uid: user.uid,
//             nombre: nombre,
//             email: email,
//             telefono: telefono,
//             rol: rol,
//             carrera: carrera,
//             fechaCreacion: new Date(),
//             activo: true
//         });

//         console.log("✅ Usuario registrado:", nombre);
//         return user;
//     } catch (error) {
//         console.error(error);
//         throw error;
//     }
// }

// export async function loginUsuario(email, password) {
//     try {
//         const userCredential = await signInWithEmailAndPassword(auth, email, password);
//         return userCredential.user;
//     } catch (error) {
//         throw error;
//     }
// }

// js/auth.js

// import { auth, db } from './js/firebase-config.js';
// import { 
//     createUserWithEmailAndPassword, 
//     signInWithEmailAndPassword, 
//     signOut 
// } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
// import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// export async function registrarUsuario(email, password, nombre, rol, carrera = "", telefono = "") {
//     try {
//         const userCredential = await createUserWithEmailAndPassword(auth, email, password);
//         const user = userCredential.user;

//         await setDoc(doc(db, "usuarios", user.uid), {
//             uid: user.uid,
//             nombre: nombre,
//             email: email,
//             telefono: telefono,
//             rol: rol,
//             carrera: carrera,
//             fechaCreacion: new Date(),
//             activo: true
//         });

//         return user;
//     } catch (error) {
//         throw error;
//     }
// }

// export async function loginUsuario(email, password) {
//     try {
//         const userCredential = await signInWithEmailAndPassword(auth, email, password);
//         return userCredential.user;
//     } catch (error) {
//         throw error;
//     }
// }

// export async function obtenerRolUsuario(uid) {
//     const userDoc = await getDoc(doc(db, "usuarios", uid));
//     if (userDoc.exists()) {
//         return userDoc.data().rol;
//     }
//     return null;
// }

// export async function cerrarSesion() {
//     await signOut(auth);
// }

// js/auth.js
import { auth, db } from './firebase-config.js';
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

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
            activo: true
        });

        return user;
    } catch (error) {
        console.error("Error en registro:", error);
        throw error;
    }
}

export async function loginUsuario(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return userCredential.user;
    } catch (error) {
        console.error("Error en login:", error);
        throw error;
    }
}

export async function obtenerRolUsuario(uid) {
    try {
        const userDoc = await getDoc(doc(db, "usuarios", uid));
        if (userDoc.exists()) {
            return userDoc.data().rol;
        }
        return null;
    } catch (error) {
        console.error("Error obteniendo rol:", error);
        return null;
    }
}