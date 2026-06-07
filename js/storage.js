// Handles localStorage helpers


// ======= USER KEY HELPER =======

// Returns a key scoped to the current logged-in user
function getUserKey(base) {
    let user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) return base; // fallback (shouldn't happen on protected pages)
    return `${base}_${user.email}`;
}


// ======= FAVORITES =======

// get favorite ids (scoped to current user)
function getFavorites(){
    return JSON.parse(localStorage.getItem(getUserKey("favorites"))) || [];
}

// save favorite ids (scoped to current user)
function saveFavorites(favorites){
    localStorage.setItem(getUserKey("favorites"), JSON.stringify(favorites));
}


// ======= RECENTLY VIEWED =======

// get recently viewed (scoped to current user)
function getRecentlyViewed(){
    return JSON.parse(localStorage.getItem(getUserKey("recent"))) || [];
}

// save recently viewed (scoped to current user)
function saveRecentlyViewed(productId){

    let recent = getRecentlyViewed();

    // remove duplicate
    recent = recent.filter(id => id !== productId);

    // add newest at start
    recent.unshift(productId);

    // keep only last 4 items
    if(recent.length > 4){
        recent.pop();
    }

    localStorage.setItem(getUserKey("recent"), JSON.stringify(recent));

}
