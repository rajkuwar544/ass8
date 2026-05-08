import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC0ylrjtMPXOGTyPssz-OqIGLKHQ8DP8wU",
  authDomain: "fir-auth-app-495611.firebaseapp.com",
  projectId: "firebase-auth-app-495611",
  storageBucket: "firebase-auth-app-495611.firebasestorage.app",
  messagingSenderId: "1029667369547",
  appId: "1:1029667369547:web:fb2d179c0c7f1433c293ce",
  measurementId: "G-PFQE3JFVR9",
  databaseURL:""
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
