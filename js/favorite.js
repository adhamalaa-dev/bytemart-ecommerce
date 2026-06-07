// handles wishlist logic

function toggleFavorite(productId){

    let favorites = getFavorites();

    if(favorites.includes(productId)){
        favorites = favorites.filter(id => id !== productId);
    } else {
        favorites.push(productId);
    }

    saveFavorites(favorites);
}