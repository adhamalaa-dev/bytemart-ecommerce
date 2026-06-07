let container = document.getElementById("favoritesContainer");

// Update cart badge count on page load
function updateCartCount() {
    let countEl = document.getElementById("cartCount");
    if (countEl) countEl.textContent = getCartCount();
}
updateCartCount();

// render
function renderFavorites(list) {

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No favorites yet</p>";
        return;
    }

    list.forEach(product => {

        let card = document.createElement("div");
        card.className = "card";

        let currentFavorites = getFavorites();
        let isFavorite = currentFavorites.includes(product.id);

        card.innerHTML = `
            <button class="favorite-btn" aria-label="Toggle Favorite">${isFavorite ? "❤️" : "🤍"}</button>
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} EGP</p>
        `;

        card.addEventListener("click", () => {
            setCookie("productID", product.id);
            window.location.href = "product-details.html";
        });

        // favorite button
        let favBtn = card.querySelector(".favorite-btn");

        favBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(product.id);

            // Re-render UI immediately
            let updatedFavorites = getFavorites();
            let updatedFavoriteProducts = products.filter(p => updatedFavorites.includes(p.id));
            renderFavorites(updatedFavoriteProducts);
        });

        container.appendChild(card);

    });

}

// Wait for products to be fetched, then initialize
document.addEventListener("productsReady", () => {

    // get favorite ids
    let favorites = getFavorites();

    // filter products
    let favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    renderFavorites(favoriteProducts);

});