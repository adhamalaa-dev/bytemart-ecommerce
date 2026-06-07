// Toast Notification System

function showToast(message, type = "success") {
    // Check if container exists, create if not
    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    // Create toast element
    let toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    // Append to container
    container.appendChild(toast);

    // Trigger animation (slight delay to allow DOM update)
    setTimeout(() => {
        toast.classList.add("show");
    }, 10);

    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        toast.addEventListener("transitionend", () => {
            toast.remove();
        });
    }, 3000);
}
