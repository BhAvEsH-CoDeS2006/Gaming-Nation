document.addEventListener("DOMContentLoaded", () => {
  if (!window.firebase) return;

  const auth = firebase.auth();

  const navAuthLink = document.querySelector('.site-nav a[href="login.html"]');
  const joinCtas = document.querySelectorAll(".join-btn");
  const authStatus = document.getElementById("authStatus");
  const authError = document.getElementById("authError");
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");

  function showError(message) {
    if (!authError) return;
    authError.textContent = message || "";
    authError.style.display = message ? "block" : "none";
  }

  function getInitials(email) {
    if (!email) return "U";
    const name = email.split("@")[0];
    const parts = name.split(/[._-]+/).filter(Boolean);
    const first = parts[0]?.[0] || name[0];
    const second = parts[1]?.[0] || name[1] || "";
    return (first + second).toUpperCase();
  }

  function shortenEmail(email) {
    if (!email) return "Signed in";
    if (email.length <= 18) return email;
    const [name, domain] = email.split("@");
    if (!domain) return email.slice(0, 15) + "...";
    const shortName = name.length > 8 ? name.slice(0, 8) + "..." : name;
    return shortName + "@" + domain;
  }

  function setNavLoggedIn(user) {
    if (!navAuthLink) return;
    const nav = navAuthLink.closest(".site-nav");
    const existing = nav ? nav.querySelector(".nav-user") : null;
    const existingAvatar = nav ? nav.querySelector(".nav-avatar") : null;

    if (user) {
      if (nav && !existing) {
        const avatar = document.createElement("span");
        avatar.className = "nav-avatar";
        avatar.textContent = getInitials(user.email);
        nav.insertBefore(avatar, navAuthLink);
        const span = document.createElement("span");
        span.className = "nav-user";
        span.textContent = shortenEmail(user.email);
        nav.insertBefore(span, navAuthLink);
      } else if (existing) {
        existing.textContent = shortenEmail(user.email);
        if (existingAvatar) existingAvatar.textContent = getInitials(user.email);
      }

      navAuthLink.textContent = "Logout";
      navAuthLink.href = "#logout";
      navAuthLink.onclick = async (e) => {
        e.preventDefault();
        await auth.signOut();
        window.location.href = "login.html";
      };
      joinCtas.forEach((cta) => { cta.style.display = "none"; });
      return;
    }

    navAuthLink.textContent = "Login";
    navAuthLink.href = "login.html";
    navAuthLink.onclick = null;
    if (existing) existing.remove();
    if (existingAvatar) existingAvatar.remove();
    joinCtas.forEach((cta) => { cta.style.display = ""; });
  }

  auth.onAuthStateChanged((user) => {
    setNavLoggedIn(user);
    if (authStatus) {
      authStatus.textContent = user ? `Signed in as ${user.email || "user"}` : "";
    }

    const requiresAuth = document.body?.dataset?.auth === "required";
    if (requiresAuth && !user && !location.pathname.endsWith("login.html")) {
      const next = encodeURIComponent(location.pathname.split("/").pop());
      window.location.href = `login.html?next=${next}`;
    }
  });

  async function applyPersistence(remember) {
    const mode = remember ? firebase.auth.Auth.Persistence.LOCAL : firebase.auth.Auth.Persistence.SESSION;
    await auth.setPersistence(mode);
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      showError("");
      const email = document.getElementById("loginEmail")?.value?.trim();
      const pass = document.getElementById("loginPassword")?.value;
      const remember = document.getElementById("rememberMe")?.checked;
      if (!email || !pass) return showError("Email and password required.");
      try {
        await applyPersistence(!!remember);
        await auth.signInWithEmailAndPassword(email, pass);
        const params = new URLSearchParams(window.location.search);
        const next = params.get("next");
        window.location.href = next ? decodeURIComponent(next) : "index.html";
      } catch (err) {
        showError(err.message || "Login failed.");
      }
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      showError("");
      const email = document.getElementById("signupEmail")?.value?.trim();
      const pass = document.getElementById("signupPassword")?.value;
      if (!email || !pass) return showError("Email and password required.");
      try {
        await auth.createUserWithEmailAndPassword(email, pass);
        const params = new URLSearchParams(window.location.search);
        const next = params.get("next");
        window.location.href = next ? decodeURIComponent(next) : "index.html";
      } catch (err) {
        showError(err.message || "Signup failed.");
      }
    });
  }

  const forgotLink = document.getElementById("forgotPassword");
  if (forgotLink) {
    forgotLink.addEventListener("click", async (e) => {
      e.preventDefault();
      showError("");
      const email = document.getElementById("loginEmail")?.value?.trim();
      if (!email) return showError("Enter your email first.");
      try {
        await auth.sendPasswordResetEmail(email);
        showError("Reset link sent to your email.");
      } catch (err) {
        showError(err.message || "Failed to send reset email.");
      }
    });
  }
});
