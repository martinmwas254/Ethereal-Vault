// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import type { User } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "ethereal-vault",
  "appId": "1:221672890889:web:70e57d992a112459a40ed8",
  "storageBucket": "ethereal-vault.firebasestorage.app",
  "apiKey": "AIzaSyCN7Hii6WBI0dXP6Jq_iz2a2S8wpieHxFg",
  "authDomain": "ethereal-vault.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "221672890889"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export const signInWithGoogle = (): Promise<User> => {
    return new Promise((resolve, reject) => {
        signInWithPopup(auth, provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential?.accessToken;
                // The signed-in user info.
                const user = result.user;
                resolve(user);
            })
            .catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = GoogleAuthProvider.credentialFromError(error);
                reject(error);
            });
    });
};
