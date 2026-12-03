
const loginForm = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginBtn = document.getElementById("loginBtn");
const message = document.getElementById("message");

// SHOW / HIDE PASSWORD

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        password.type = "password";
        togglePassword.textContent = "Show";
    }

});

// LOGIN FORM VALIDATION

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    message.style.color = "red";

    if (emailValue === "" || passwordValue === "") {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (passwordValue.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        return;
    }

    loginBtn.disabled = true;
    loginBtn.querySelector("span").textContent = "Signing in...";

    message.style.color = "green";
    message.textContent = "Form validated successfully! Demo only.";

    setTimeout(function () {
        loginBtn.disabled = false;
        loginBtn.querySelector("span").textContent = "Sign In";
    }, 1200);

});

// FORGOT PASSWORD

document.getElementById("forgotPassword").addEventListener("click", function(event) {
    event.preventDefault();
    message.style.color = "#6869d6";
    message.textContent = "Password recovery is not connected yet.";
});

// SIGNUP LINK

document.getElementById("signupLink").addEventListener("click", function(event) {
    event.preventDefault();
    message.style.color = "#6869d6";
    message.textContent = "Registration page is coming soon.";
});
