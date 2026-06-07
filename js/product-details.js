let productDetails = document.getElementById("productDetails");

// Update cart badge count on page load
function updateCartCount() {
    let countEl = document.getElementById("cartCount");
    if (countEl) countEl.textContent = getCartCount();
}
updateCartCount();

// Wait for products to be fetched, then initialize
document.addEventListener("productsReady", () => {

    // get id from cookie
    let cookieID = Number(getCookie("productID"));

    if (!cookieID) {
        window.location.href = "/html/home.html";
        return;
    }

    // display product details
    let product = products.find((p) => p.id === cookieID);

    if (!product) {
        productDetails.innerHTML = "Product not found";
        return;
    }

    saveRecentlyViewed(product.id);

    let favorites = getFavorites();
    let isFavorite = favorites.includes(product.id);

    productDetails.innerHTML = `
<div class="details-container" style="position: relative;">
    <button class="favorite-btn" id="favBtn" aria-label="Toggle Favorite">${isFavorite ? "❤️" : "🤍"}</button>

    <div class="details-image">
        <img src="${product.image}" alt="${product.name}">
    </div>

    <div class="details-info">
        <h1>${product.name}</h1>
        <p class="price">${product.price} EGP</p>
        <p class="category">${product.category}</p>

        <h3>Description</h3>
        <div>${product.description}</div>

        <div class="qty-row" style="justify-content: flex-start; margin-top: 30px; margin-bottom: 15px;">
            <button class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
            <span class="qty-display">1</span>
            <button class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
        </div>

        <button class="add-cart" id="addCartBtn" style="margin-top: 0; margin-bottom: 15px;">Add to Cart</button>

        <button onclick="window.location.href='home.html'" style="margin-top: 0; background-color: #6c757d;">
            Back to Home
        </button>
    </div>

</div>
`;

    let favBtn = document.getElementById("favBtn");
    favBtn.addEventListener("click", () => {
        toggleFavorite(product.id);
        let updatedFavorites = getFavorites();
        favBtn.innerHTML = updatedFavorites.includes(product.id) ? "❤️" : "🤍";
    });

    // track quantity
    let qty = 1;
    let qtyDisplay = document.querySelector(".qty-display");

    document.querySelector(".qty-minus").addEventListener("click", () => {
        if (qty > 1) {
            qty--;
            qtyDisplay.textContent = qty;
        }
    });

    document.querySelector(".qty-plus").addEventListener("click", () => {
        qty++;
        qtyDisplay.textContent = qty;
    });

    // add to cart event with animation
    let cartBtn = document.getElementById("addCartBtn");
    cartBtn.addEventListener("click", () => {
        addToCart(product.id, qty);
        updateCartCount();

        cartBtn.textContent = "Added!";
        cartBtn.disabled = true;
        setTimeout(() => {
            cartBtn.innerHTML = "Add to Cart";
            cartBtn.disabled = false;
        }, 1500);
    });

});
