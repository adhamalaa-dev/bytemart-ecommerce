let container = document.getElementById("cartContainer");
let totalEl = document.getElementById("cartTotal");

function renderCart() {

    container.innerHTML = "";

    let cart = getCart();

    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center;color:#888;grid-column:1/-1;'>Your cart is empty.</p>";
        totalEl.textContent = "Total: 0 EGP";
        return;
    }

    let grandTotal = 0;

    cart.forEach(item => {

        let product = products.find(p => p.id === item.id);
        if (!product) return;

        let itemTotal = product.price * item.qty;
        grandTotal += itemTotal;

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${product.price.toLocaleString()} EGP</p>

            <div class="qty-row">
                <button class="qty-btn decrease" aria-label="Decrease quantity">−</button>
                <span class="qty-display">${item.qty}</span>
                <button class="qty-btn increase" aria-label="Increase quantity">+</button>
            </div>

            <p>Subtotal: <strong>${itemTotal.toLocaleString()} EGP</strong></p>

            <button class="remove-btn" style="background-color:#e53935;margin-top:10px;">
                Remove
            </button>
        `;

        // increase qty
        card.querySelector(".increase").addEventListener("click", () => {
            addToCart(product.id, 1);
            renderCart();
        });

        // decrease qty
        card.querySelector(".decrease").addEventListener("click", () => {

            let cart = getCart();
            let item = cart.find(p => p.id === product.id);

            if (item.qty > 1) {
                item.qty--;
            } else {
                cart = cart.filter(p => p.id !== product.id);
            }

            saveCart(cart);
            renderCart();
        });

        // remove item
        card.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(product.id);
            renderCart();
        });

        container.appendChild(card);

    });

    totalEl.textContent = `Total: ${grandTotal.toLocaleString()} EGP`;

}

// Wait for products to be fetched, then render cart
document.addEventListener("productsReady", () => {
    renderCart();
});