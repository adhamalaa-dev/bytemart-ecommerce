// theme system — dark / light toggle, scoped per user

// Apply stored theme on page load
function applyTheme() {
    let theme = localStorage.getItem(getUserKey("theme")) || "light";
    let isDark = theme === "dark";
    if (isDark) {
        document.body.classList.add("dark");
    } else {
        document.body.classList.remove("dark");
    }
    // Sync checkbox state
    let checkbox = document.getElementById("themeToggle");
    if (checkbox) checkbox.checked = isDark;
}

// Toggle theme and save preference
function toggleTheme() {
    document.body.classList.toggle("dark");
    let isDark = document.body.classList.contains("dark");
    localStorage.setItem(getUserKey("theme"), isDark ? "dark" : "light");
}

// Wire up toggle checkbox and apply saved theme
let themeToggleEl = document.getElementById("themeToggle");
if (themeToggleEl) {
    themeToggleEl.addEventListener("change", toggleTheme);
}

applyTheme();
