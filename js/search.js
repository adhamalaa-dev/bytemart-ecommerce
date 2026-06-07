// Handles product searching

function searchProducts(products, term){

    if(term === "") return products;

    return products.filter(product =>
        product.name.toLowerCase().includes(term.toLowerCase())
    );

}