// Firebase config

  const firebaseConfig = {
  apiKey: "AIzaSyDIsbSe5jaGpY39WLI2OBP3FmWkiv3av7E",
  authDomain: "supermall-web-applicatio-37240.firebaseapp.com",
  projectId: "supermall-web-applicatio-37240",
  storageBucket: "supermall-web-applicatio-37240.firebasestorage.app",
  messagingSenderId: "404089023309",
  appId: "1:404089023309:web:bb7ffe7f6ce0db78ca2504",
  measurementId: "G-VL6QWFRT7Z"
};
firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();

// DOM Elements
const authBtn = document.getElementById('auth-btn');
const authModal = document.getElementById('auth-modal');
const authModalTitle = document.getElementById('auth-modal-title');
const authForm = document.getElementById('auth-form');
const authSubmit = document.getElementById('auth-submit');
const authError = document.getElementById('auth-error');
const toggleAuth = document.getElementById('toggle-auth');

let isLoginMode = true;

// Toggle modal
authBtn.addEventListener('click', () => {
    authModal.style.display = 'flex';
});

// Toggle between login/signup
toggleAuth.addEventListener('click', () => {
    isLoginMode = !isLoginMode;
    if(isLoginMode){
        authModalTitle.textContent = 'Login';
        authSubmit.textContent = 'Login';
        toggleAuth.textContent = "Don't have an account? Sign up";
    } else {
        authModalTitle.textContent = 'Sign Up';
        authSubmit.textContent = 'Sign Up';
        toggleAuth.textContent = "Already have an account? Login";
    }
});

// Auth form submit
authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        if(isLoginMode){
            await auth.signInWithEmailAndPassword(email, password);
            authBtn.innerHTML = '<i class="fas fa-user me-1"></i> My Account';
            authModal.style.display = 'none';
        } else {
            await auth.createUserWithEmailAndPassword(email, password);
            alert('Account created successfully! Please login.');
            isLoginMode = true;
            authModalTitle.textContent = 'Login';
            authSubmit.textContent = 'Login';
            toggleAuth.textContent = "Don't have an account? Sign up";
        }
        authError.textContent = '';
    } catch (error) {
        authError.textContent = error.message;
    }
});

// Check auth state
auth.onAuthStateChanged(user => {
    if(user){
        authBtn.innerHTML = '<i class="fas fa-user me-1"></i> My Account';
    } else {
        authBtn.innerHTML = '<i class="fas fa-user me-1"></i> Login';
    }
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you soon.');
    e.target.reset();
});
