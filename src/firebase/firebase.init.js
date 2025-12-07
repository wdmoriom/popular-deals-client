// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDN5svRbOORqwar4YvZji7kjk3UZC8KZOE",
  authDomain: "popular-deals.firebaseapp.com",
  projectId: "popular-deals",
  storageBucket: "popular-deals.firebasestorage.app",
  messagingSenderId: "180624515162",
  appId: "1:180624515162:web:06a59cf343bcf597753863"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);