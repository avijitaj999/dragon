// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
console.log("inside fire _base config", import.meta.env.VITE_PASS)

const firebaseConfig = {
  apiKey: "AIzaSyA6prZ_PU4hQh3eUoAR6fNR4My70ikrQnQ",
  authDomain: "user-5e21f.firebaseapp.com",
  projectId: "user-5e21f",
  storageBucket: "user-5e21f.firebasestorage.app",
  messagingSenderId: "390253734929",
  appId: "1:390253734929:web:a585b64b8071753cfed5b0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);



export default app;