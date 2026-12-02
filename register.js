
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth,createUserWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore,doc,setDoc} 
from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyA32TuTWFKI8QcHq-ehIo11nqXFYkzkGxA",
    authDomain: "school-6fb43.firebaseapp.com",
    projectId: "school-6fb43",
    storageBucket: "school-6fb43.firebasestorage.app",
    messagingSenderId: "338353136310",
    appId: "1:338353136310:web:4eb68b86bb57ea49fcbc17",
    measurementId: "G-FJ28HLZMKP"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const signUpForm = document.getElementById("signup-form");
const submitButton = document.getElementById("submit-button");
function showMessage(message, type = "error") {
    const messageDiv = document.getElementById("signUpMessage");
    messageDiv.textContent = message;
    messageDiv.style.display = "block";
    messageDiv.style.opacity = "1";
    if (type === "success") {
        messageDiv.style.backgroundColor = "green";
    } else {
        messageDiv.style.backgroundColor = "red";
    }
}
signUpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    if (password !== confirmPassword) {
        showMessage("Passwords do not match!");
        return;
    }
    if (password.length < 6) {
        showMessage("Password must be at least 6 characters.");
        return;
    }
    submitButton.disabled = true;
    submitButton.textContent = "Creating Account...";
    try {
        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), {
            uid: user.uid,
            username: name,
            email: user.email,
            createdAt: new Date()
        });
        showMessage("Sign up successful! Redirecting...", "success");
        setTimeout(() => {
            window.location.href = "loginpage-Human.html";
        }, 1500);
    } catch (error) {
        console.error("Signup Error:", error);
        switch (error.code) {
            case "auth/email-already-in-use":
                showMessage("Email already in use. Please use another email.");
                break;
            case "auth/invalid-email":
                showMessage("Invalid email address.");
                break;
            case "auth/weak-password":
                showMessage("Your password is too weak.");
                break;
            case "auth/network-request-failed":
                showMessage("Network error. Please check your internet connection.");
                break;
            default:
                showMessage("Something went wrong. Please try again.");
                break;
        }
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Sign Up";
    }
});
