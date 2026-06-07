// cart helper functions

// get cart from localStorage (scoped to current user)
function getCart(){
    return JSON.parse(localStorage.getItem(getUserKey("cart"))) || [];
}

// save cart to localStorage (scoped to current user)
function saveCart(cart){
    localStorage.setItem(getUserKey("cart"), JSON.stringify(cart));
}

// add to cart
function addToCart(productId, qty = 1){
    let cart = getCart();
    let item = cart.find(p => p.id === productId);
    if(item){
        item.qty += qty;
    }else{
        cart.push({id: productId, qty: qty});
    }
    saveCart(cart);
}

// remove from cart
function removeFromCart(productId){
    let cart = getCart();
    cart = cart.filter(p => p.id !== productId);
    saveCart(cart);
}

// get total item count (sum of all qty)
function getCartCount(){
    let cart = getCart();
    return cart.reduce((total, item) => total + item.qty, 0);
}