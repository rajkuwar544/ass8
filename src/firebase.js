// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuYR4qBXMSIMT3O2qa4eibrHmgokwpwF0",
  authDomain: "ritikfirebase1.firebaseapp.com",
  projectId: "ritikfirebase1",
  storageBucket: "ritikfirebase1.firebasestorage.app",
  messagingSenderId: "488036716104",
  appId: "1:488036716104:web:0669172c25de88f477927d",
  measurementId: "G-TBKE0Z5YZH",
  databaseURL:"https://ritikfirebase1-default-rtdb.firebaseio.com"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
