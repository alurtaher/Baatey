function toggleForm(form) {
  const signupForm = document.getElementById("signup-form");
  const loginForm = document.getElementById("login-form");
  signupForm.classList.toggle("hidden", form !== "signup");
  loginForm.classList.toggle("hidden", form !== "login");
  signupForm.style.animation = loginForm.style.animation =
    "fadeIn 0.5s ease-in-out";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^\+?\d{10,15}$/.test(phone);
}

function showError(elementId, show, message = null) {
  const errorElement = document.getElementById(elementId);
  errorElement.style.display = show ? "block" : "none";
  if (message) errorElement.textContent = message;
}

async function handleSignup() {
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const phone = document.getElementById("signup-phone").value.trim();
  const password = document.getElementById("signup-password").value;

  let isValid = true;

  if (!name) {
    showError("signup-name-error", true);
    isValid = false;
  } else {
    showError("signup-name-error", false);
  }

  if (!validateEmail(email)) {
    showError("signup-email-error", true);
    isValid = false;
  } else {
    showError("signup-email-error", false);
  }

  if (!validatePhone(phone)) {
    showError("signup-phone-error", true);
    isValid = false;
  } else {
    showError("signup-phone-error", false);
  }

  if (password.length < 6) {
    showError("signup-password-error", true);
    isValid = false;
  } else {
    showError("signup-password-error", false);
  }

  if (isValid) {
    try {
      const response = await axios.post("http://localhost:3000/user/signup", {
        name,
        email,
        phone,
        password,
      });

      alert("Sign Up Successful! Login please");
      document.getElementById("signup-name").value = "";
      document.getElementById("signup-email").value = "";
      document.getElementById("signup-phone").value = "";
      document.getElementById("signup-password").value = "";
      toggleForm('login');
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Signup failed";
      showError("signup-password-error", true, errorMessage);
    }
  }
}

async function handleLogin() {
  const emailOrPhone = document
    .getElementById("login-email-phone")
    .value.trim();
  const password = document.getElementById("login-password").value;

  let isValid = true;

  if (!validateEmail(emailOrPhone) && !validatePhone(emailOrPhone)) {
    showError("login-email-phone-error", true);
    isValid = false;
  } else {
    showError("login-email-phone-error", false);
  }

  if (!password) {
    showError("login-password-error", true);
    isValid = false;
  } else {
    showError("login-password-error", false);
  }

  if (isValid) {
    try {
      const response = await axios.post("http://localhost:3000/user/login", {
        loginIdentifier: emailOrPhone,
        password,
      });

      // Store token in localStorage
      localStorage.setItem("token", response.data.token);
      alert("Login Successful");
      console.log("Token:", response.data.token);
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Login failed";
      showError("login-password-error", true, errorMessage);
    }
  }
}
