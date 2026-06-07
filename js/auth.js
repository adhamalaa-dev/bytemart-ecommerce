// login — uses User class from models.js

let form = document.getElementById("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let email = document.getElementById("Email").value.trim();
    let password = document.getElementById("Password").value;

    let user = User.login(email, password);

    if (user) {
        showToast("Login successful", "success");
        setTimeout(() => window.location.href = "home.html", 1000); // slight delay to see toast
    } else {
        showToast("Invalid email or password", "error");
    }
});
