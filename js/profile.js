// profile logic

document.addEventListener("DOMContentLoaded", () => {
    // Get the logged-in user
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Redirect to login if not authenticated
    if (!currentUser) {
        window.location.href = "index.html";
        return;
    }

    // Get DOM Elements 
    // (Make sure your profile.html uses these IDs for the inputs and buttons)
    let nameInput = document.getElementById("profileName");
    let ageInput = document.getElementById("profileAge");
    let emailInput = document.getElementById("profileEmail");
    
    let editBtn = document.getElementById("editProfileBtn");
    let saveBtn = document.getElementById("saveProfileBtn");

    // Populate form with current user data
    if (nameInput) {
        nameInput.value = currentUser.name;
        nameInput.setAttribute("readonly", true);
    }
    if (ageInput) {
        ageInput.value = currentUser.age;
        ageInput.setAttribute("readonly", true);
    }
    if (emailInput) {
        emailInput.value = currentUser.email;
        emailInput.setAttribute("readonly", true); // Email acts as a primary key, it should remain read-only
    }

    // Enable Edit Mode
    if (editBtn) {
        editBtn.addEventListener("click", (e) => {
            e.preventDefault();
            if (nameInput) nameInput.removeAttribute("readonly");
            if (ageInput) ageInput.removeAttribute("readonly");
            
            editBtn.style.display = "none";
            if (saveBtn) saveBtn.style.display = "inline-block";
            
            if (nameInput) nameInput.focus();
        });
    }

    // Save Edited Profile
    if (saveBtn) {
        saveBtn.addEventListener("click", (e) => {
            e.preventDefault();
            
            try {
                let newName = nameInput.value.trim();
                let newAge = ageInput.value.trim();

                if (newName === "" || newAge === "") {
                    throw new Error("Please fill all editable fields");
                }

                // Reusing validation logic from signup.js
                let nameRegex = /^[a-zA-Z\s]{3,}$/;
                if (!nameRegex.test(newName)) {
                    throw new Error("Name must contain at least 3 letters only");
                }
                if (isNaN(newAge) || Number(newAge) <= 0 || Number(newAge) > 100 || Number(newAge) < 18) {
                    throw new Error("Age must be between 18 and 100");
                }

                // 1. Update localStorage 'users' array
                let users = JSON.parse(localStorage.getItem("users")) || [];
                let userIndex = users.findIndex(u => u.email === currentUser.email);
                
                if (userIndex !== -1) {
                    users[userIndex].name = newName;
                    users[userIndex].age = Number(newAge);
                    localStorage.setItem("users", JSON.stringify(users));
                }

                // 2. Update 'currentUser' session
                currentUser.name = newName;
                currentUser.age = Number(newAge);
                localStorage.setItem("currentUser", JSON.stringify(currentUser));

                showToast("Profile updated successfully", "success");

                // Revert to Read-Only Mode
                if (nameInput) nameInput.setAttribute("readonly", true);
                if (ageInput) ageInput.setAttribute("readonly", true);
                
                saveBtn.style.display = "none";
                editBtn.style.display = "inline-block";

            } catch (error) {
                showToast(error.message, "error");
            }
        });
    }

    // Update cart badge
    let countEl = document.getElementById("cartCount");
    if (countEl && typeof getCartCount === "function") {
        countEl.textContent = getCartCount();
    }

    // Logout logic
    let logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("currentUser");
            window.location.href = "index.html";
        });
    }
});