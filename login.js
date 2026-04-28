import { db } from "./firebase.js";
import { collection, addDoc, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ====== Signup Form Elements ======
const input_name = document.getElementById("username");
const input_email = document.getElementById("email");
const inputpassword = document.getElementById("password");
const check = document.getElementById("check");
const signupBtn = document.getElementById("signupBtn");

// ====== Login Form Elements ======
const signinEmail = document.getElementById("signinEmail");
const signinPassword = document.getElementById("signinPassword");
const signinBtn = document.getElementById("signinBtn");

// ====== Toggle Elements ======
const tabSignup = document.getElementById("tabSignup");
const tabSignin = document.getElementById("tabSignin");
const formSignup = document.getElementById("formSignup");
const formSignin = document.getElementById("formSignin");

// ============================================================
// Logic for Switching Between Signup and Signin
// ============================================================
tabSignup.addEventListener("click", () => {
    tabSignup.classList.add("active");
    tabSignin.classList.remove("active");
    formSignup.classList.remove("hidden");
    formSignin.classList.add("hidden");
});

tabSignin.addEventListener("click", () => {
    tabSignin.classList.add("active");
    tabSignup.classList.remove("active");
    formSignin.classList.remove("hidden");
    formSignup.classList.add("hidden");
});

// ============================================================
// SIGN UP (Create Account) Logic
// ============================================================
signupBtn.addEventListener("click", async function (event) {
    event.preventDefault();

    if (input_name.value === "" || input_email.value === "" || inputpassword.value === "") {
        alert("Please fill all fields");
        return;
    }
    if (inputpassword.value !== check.value) {
        alert("Passwords do not match");
        return;
    }

    try {
        await addDoc(collection(db, "users"), {
            name: input_name.value,
            email: input_email.value,
            password: inputpassword.value,
            createdAt: new Date()
        });
        alert("✅ Account Created Successfully! Welcome " + input_name.value);
        
        // Store name in localStorage to use across pages
        localStorage.setItem("userName", input_name.value);
        
        window.location.href = "about_us.html";
    } catch (error) {
        console.error("Firebase Error:", error);
        alert("❌ Error saving data. Please try again.");
    }
});

// ============================================================
// SIGN IN (Login) Logic
// ============================================================
signinBtn.addEventListener("click", async function (event) {
    event.preventDefault();

    const email = signinEmail.value;
    const password = signinPassword.value;

    if (email === "" || password === "") {
        alert("Please fill in all fields");
        return;
    }

    try {
        // Query to find user with matching email and password
        const q = query(collection(db, "users"), where("email", "==", email), where("password", "==", password));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            alert("✅ Welcome back, " + userData.name + "!");
            
            // Store name in localStorage to use across pages
            localStorage.setItem("userName", userData.name);
            
            window.location.href = "about_us.html";
        } else {
            alert("❌ Incorrect email or password.");
        }
    } catch (error) {
        console.error("Login Error:", error);
        alert("❌ Something went wrong. Please try again.");
    }
});

// ============================================================
// Function to update Login Button with User Name
// ============================================================
function updateLoginButton() {
    const savedName = localStorage.getItem("userName");
    const loginBtn = document.getElementById("colorBtn");
    const mobileLoginBtn = document.querySelector(".mobile-login-btn");

    if (savedName) {
        if (loginBtn) {
            loginBtn.textContent = savedName;
            // Optional: change link to profile or logout
        }
        if (mobileLoginBtn) {
            mobileLoginBtn.textContent = savedName;
        }
    }
}

// Run the check on page load
document.addEventListener("DOMContentLoaded", updateLoginButton);

// ============================================================
// Mobile Menu Logic
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            mobileNav.classList.toggle('active');
        });

        const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-login-btn');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                mobileNav.classList.remove('active');
            });
        });
    }
});
