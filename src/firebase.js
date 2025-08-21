// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBJau6FnMKBFMz_Ss83JYV5O9ckzgx9tec",
  authDomain: "cspl-8abd4.firebaseapp.com",
  projectId: "cspl-8abd4",
  storageBucket: "cspl-8abd4.firebasestorage.app",
  messagingSenderId: "378733055276",
  appId: "1:378733055276:web:656f04655adb63bb05b089",
  measurementId: "G-CESHXGK77G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };