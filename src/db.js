// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBf7V73xG6Tr3RCOXbCdBbF7RU_LhXJkwM",
  authDomain: "contact-book-react-a7971.firebaseapp.com",
  projectId: "contact-book-react-a7971",
  storageBucket: "contact-book-react-a7971.firebasestorage.app",
  messagingSenderId: "79405937415",
  appId: "1:79405937415:web:4b561eb37a0ebacfaf0ba2",
  measurementId: "G-VYEQT6JDDP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;