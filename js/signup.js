// signup — uses User class from models.js

document.getElementById("signupform").addEventListener("submit", (e) => {
    e.preventDefault();

    try {
        let name = document.getElementById("Name").value.trim();
        let age = document.getElementById("Age").value.trim();
        let email = document.getElementById("Email").value.trim();
        let password = document.getElementById("Password").value;

        // Empty check
        if (name === "" || age === "" || email === "" || password === "") {
            throw new Error("Please fill all the fields");
        }

        // Validation
        let nameRegex = /^[a-zA-Z\s]{3,}$/;
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        let passRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

        if (!nameRegex.test(name)) {
            throw new Error("Name must contain at least 3 letters only");
        }
        if (isNaN(age) || Number(age) < 18 || Number(age) > 100) {
            throw new Error("Age must be between 18 and 100");
        }
        if (!emailRegex.test(email)) {
            throw new Error("Please enter a valid email address");
        }
        if (!passRegex.test(password)) {
            throw new Error("Password must be at least 6 characters and contain letters and numbers");
        }
        if (password === name) {
            throw new Error("Password cannot be the same as name");
        }

        // Duplicate email check via User class
        if (User.emailExists(email)) throw new Error("Email already exists");

        // Create and save new User instance
        let newUser = new User(name, Number(age), email, password);
        newUser.save();

        showToast("Signup successful", "success");
        document.getElementById("signupform").reset();
        setTimeout(() => window.location.href = "index.html", 1000);

    } catch (error) {
        showToast(error.message, "error");
    }
});