// firebase.js
import "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js";
import "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js";
import "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js";

const firebaseConfig = {
  apiKey: "AIzaSyDIsbSe5jaGpY39WLI2OBP3FmWkiv3av7E",
  authDomain: "supermall-web-applicatio-37240.firebaseapp.com",
  databaseURL: "https://supermall-web-applicatio-37240-default-rtdb.firebaseio.com",
  projectId: "supermall-web-applicatio-37240",
  storageBucket: "supermall-web-applicatio-37240.firebasestorage.app",
  messagingSenderId: "404089023309",
  appId: "1:404089023309:web:8145855b3ea1188bca2504",
  measurementId: "G-L600F0Q6FJ"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// ✅ Expose globally
window.firebase = firebase;
window.auth = firebase.auth();
window.db = firebase.firestore();
