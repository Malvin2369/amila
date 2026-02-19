// Initialize cart from localStorage or empty array
let cart = JSON.parse(localStorage.getItem('amila_cart')) || [];

export function addToCart(product) {
    // Check if item already exists to increment quantity
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
}

export function getCart() {
    return cart;
}

function saveCart() {
    localStorage.setItem('amila_cart', JSON.stringify(cart));
}

export function updateCartUI() {
    const counts = document.querySelectorAll('.cart-count, .count-pill');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    counts.forEach(el => {
        el.innerText = totalItems;
        // Hide badge if cart is empty
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}