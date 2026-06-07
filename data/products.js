// Products data — fetched from FakeStore API


var products = []; // global, filled after fetch

fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
    .then(data => {
        products = data.map(item => ({
            id:          item.id,
            name:        item.title,
            price:       Math.round(item.price * 50), // convert USD → EGP (approx)
            quantity:    10,
            category:    item.category.toLowerCase(),
            image:       item.image,
            description: `<p>${item.description}</p>`
        }));

        // Signal that products are ready
        document.dispatchEvent(new Event("productsReady"));
    })
    .catch(err => {
        console.error("Failed to load products from API:", err);
    });
