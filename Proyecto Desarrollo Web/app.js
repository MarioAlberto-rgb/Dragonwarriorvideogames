//  IMPORTACIONES CORRECTAS PARA NAVEGADOR
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { getFirestore, doc, setDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

//  TU CONFIGURACIÓN
const firebaseConfig = {
  apiKey: "AIzaSyCD9Y7ALeDFoSIuKyuKQ-r4EY621BJ9zNU",
  authDomain: "loginapp-66d99.firebaseapp.com",
  projectId: "loginapp-66d99",
  storageBucket: "loginapp-66d99.firebasestorage.app",
  messagingSenderId: "67229650367",
  appId: "1:67229650367:web:f435e75911510905a1650a"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("Firebase conectado correctamente");

// =======================
// REGISTRO
// =======================
window.register = async function () {

  const nombre = document.getElementById("regNombre").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const consent = document.getElementById("regConsent").checked;

  //  Validaciones nuevas
  if (!nombre || !email || !password) {
    alert("Todos los campos son obligatorios");
    return;
  }

  if (password.length < 6) {
    alert("La contraseña debe tener al menos 6 caracteres");
    return;
  }

  if (!consent) {
    alert("Debes aceptar el aviso de privacidad");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(db, "usuarios", user.uid), {
      nombre: nombre,
      email: email,
      fechaRegistro: new Date()
    });

    alert("Registro exitoso");
    showLogin();

  } catch (error) {

    console.error("Error:", error);

    if (error.code === "auth/email-already-in-use") {
      alert("El correo ya está registrado");
    } else if (error.code === "auth/invalid-email") {
      alert("Correo inválido");
    } else {
      alert("Ocurrió un error, intenta de nuevo");
    }
  }
};

// =======================
// LOGIN
// =======================
window.login = async function () {

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (!email || !password) {
    alert("Ingresa correo y contraseña");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "indexP.html";

  } catch (error) {
    alert("Credenciales incorrectas");
  }
};

// =======================
//  RECUPERAR CONTRASEÑA
// =======================
window.resetPassword = async function(){

  const email = document.getElementById("loginEmail").value;

  if(!email){
    alert("Ingresa tu correo primero");
    return;
  }

  try{
    await sendPasswordResetEmail(auth, email);
    alert("Correo de recuperación enviado");
  }catch(error){
    alert("Error: " + error.message);
  }
};

// =======================
//  CAMBIO DE VISTAS
// =======================
window.showLogin = function () {
  document.getElementById("registerCard").classList.add("hidden");
  document.getElementById("loginCard").classList.remove("hidden");
};

window.showRegister = function () {
  document.getElementById("loginCard").classList.add("hidden");
  document.getElementById("registerCard").classList.remove("hidden");
};