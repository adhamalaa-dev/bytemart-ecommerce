let productsContainer = document.getElementById("productsContainer");
let searchInput = document.getElementById("searchInput");
let filterButtons = document.querySelectorAll(".filters button");
let sortSelect = document.getElementById("sortSelect");
let recentContainer = document.getElementById("recentContainer");


// UI state
let searchTerm = "";
let selectedCategory = "all";
let sortOption = "default";


// Render products
function renderProducts(productsList) {

    productsContainer.innerHTML = "";

    if (productsList.length === 0) {
        productsContainer.innerHTML = "<p>No products found</p>";
        return;
    }

    productsList.forEach(product => {

        let card = document.createElement("div");
        card.className = "card";
        card.dataset.id = product.id;

        let favorites = getFavorites();
        let isFavorite = favorites.includes(product.id);

        // card (image, name, price, favorite button, quantity selector, add to cart button)
        card.innerHTML = `
            <button class="favorite-btn" aria-label="Toggle Favorite">${isFavorite ? "❤️" : "🤍"}</button>
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price} EGP</p>

            <div class="qty-row">
                <button class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
                <span class="qty-display">1</span>
                <button class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
            </div>

            <button class="add-cart">Add to Cart</button>
        `;

        // track quantity per card
        let qty = 1;
        let qtyDisplay = card.querySelector(".qty-display");

        // open product details
        card.addEventListener("click", () => {
            setCookie("productID", product.id);
            window.location.href = "product-details.html";
        });

        // favorite button event
        let favBtn = card.querySelector(".favorite-btn");
        favBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
            updateProducts();
        });

        // minus button
        card.querySelector(".qty-minus").addEventListener("click", (e) => {
            e.stopPropagation();
            if (qty > 1) {
                qty--;
                qtyDisplay.textContent = qty;
            }
        });

        // plus button
        card.querySelector(".qty-plus").addEventListener("click", (e) => {
            e.stopPropagation();
            qty++;
            qtyDisplay.textContent = qty;
        });

        // add to cart event with animation
        let cartBtn = card.querySelector(".add-cart");
        cartBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(product.id, qty);
            updateCartCount();
            // animation
            cartBtn.textContent = "Added!";
            cartBtn.disabled = true;
            setTimeout(() => {
                cartBtn.innerHTML = "Add to Cart";
                cartBtn.disabled = false;
            }, 1500);
        });

        productsContainer.appendChild(card);

    });

}


// Main update function
function updateProducts() {

    let updatedProducts = [...products];

    // SEARCH
    updatedProducts = searchProducts(updatedProducts, searchTerm);

    // CATEGORY
    updatedProducts = filterByCategory(updatedProducts, selectedCategory);

    // SORT
    if (sortOption === "priceLow") {
        updatedProducts.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "priceHigh") {
        updatedProducts.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "name") {
        updatedProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts(updatedProducts);

}


// Search event
searchInput.addEventListener("input", (e) => {

    searchTerm = e.target.value;
    updateProducts();

});


// Category filters
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;
        updateProducts();

    });

});


// Sorting
sortSelect.addEventListener("change", (e) => {

    sortOption = e.target.value;
    updateProducts();

});


// Recently viewed
function renderRecentlyViewed() {

    let recent = getRecentlyViewed();

    if (recent.length === 0) return;

    let recentProducts = products.filter(product =>
        recent.includes(product.id)
    );

    recentContainer.innerHTML = "";

    recentProducts.forEach(product => {

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
        `;

        card.addEventListener("click", () => {
            setCookie("productID", product.id);
            window.location.href = "product-details.html";
        });

        recentContainer.appendChild(card);

    });

}

// Update cart badge count
function updateCartCount() {
    let countEl = document.getElementById("cartCount");
    if (countEl) countEl.textContent = getCartCount();
}

// Wait for products to be fetched, then initialize
document.addEventListener("productsReady", () => {
    renderRecentlyViewed();
    updateProducts();
    updateCartCount();
});
