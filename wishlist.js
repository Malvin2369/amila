// Initialize wishlist from localStorage
let wishlist = JSON.parse(localStorage.getItem('amila_wishlist')) || [];

export function addToWishlist(product) {
    const exists = wishlist.find(item => item.id === product.id);
    if (!exists) {
        wishlist.push(product);
        saveWishlist();
        alert("Added to wishlist! ❤️");
    } else {
        alert("Item already in wishlist.");
    }
}

export function removeFromWishlist(productId) {
    wishlist = wishlist.filter(item => item.id !== productId);
    saveWishlist();
    // Refresh the UI if we are on the wishlist page
    location.reload(); 
}

export function getWishlist() {
    return wishlist;
}

function saveWishlist() {
    localStorage.setItem('amila_wishlist', JSON.stringify(wishlist));
}