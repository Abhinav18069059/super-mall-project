// auth.js

document.addEventListener("DOMContentLoaded", () => {
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const loginBtn = document.getElementById("loginBtn");
  const signupBtn = document.getElementById("signupBtn");
  const logoutBtn = document.getElementById("logoutBtn");

  // Sign Up
  signupBtn?.addEventListener("click", async () => {
    try {
      const email = emailInput.value;
      const password = passwordInput.value;
      await auth.createUserWithEmailAndPassword(email, password);
      alert("✅ Account created! Now go to Firestore to set role.");
    } catch (error) {
      alert("❌ Sign Up failed: " + error.message);
    }
  });

  // Login
  loginBtn?.addEventListener("click", async () => {
    try {
      const email = emailInput.value;
      const password = passwordInput.value;
      await auth.signInWithEmailAndPassword(email, password);
      alert("✅ Logged in successfully!");
      window.location.href = "index.html"; // redirect
    } catch (error) {
      alert("❌ Login failed: " + error.message);
    }
  });

  // Logout
  logoutBtn?.addEventListener("click", async () => {
    try {
      await auth.signOut();
      alert("✅ Logged out successfully!");
    } catch (error) {
      alert("❌ Logout failed: " + error.message);
    }
  });
});