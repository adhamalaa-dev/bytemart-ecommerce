// Update cart badge
let countEl = document.getElementById("cartCount");
if (countEl && typeof getCartCount === "function") {
    countEl.textContent = getCartCount();
}
