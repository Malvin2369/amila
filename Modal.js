import { addToCart, updateCartUI } from '../cart.js';
import { addToWishlist } from '../wishlist.js'; // Add this import at the top
export function openProductModal(product) {
  if (!product) return;

  let modal = document.getElementById("product-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "product-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  document.body.style.overflow = "hidden";

  modal.innerHTML = `
        <div class="modal-content">
            <button class="close-modal">&times;</button>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${product.image_url}" alt="${product.name}">
                </div>
                <div class="modal-details">
                    <div class="modal-header-actions" style="display: flex; justify-content: space-between; align-items: center;">
                        <span class="modal-category">${product.category}</span>
                        <button class="action-icon-btn share-btn" title="Share Product" style="background:none; border:none; cursor:pointer;">
                            <i class="fas fa-share-alt"></i>
                        </button>
                    </div>
                    
                    <h2 style="font-family: 'Playwrite CU', cursive;">${product.name}</h2>
                    <p class="modal-price">R ${product.price}</p>
                    <p class="modal-description">${product.description || 'Premium quality from Amila Store.'}</p>
                    
                    <div class="purchase-actions" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 15px 0;">
                        <button class="cart-btn" style="padding: 10px; cursor: pointer; background: #1a1a1a; color: white; border-radius: 8px;">
                            <i class="fas fa-shopping-cart"></i> ADD TO CART
                        </button>
                        <button class="wishlist-btn" style="padding: 10px; cursor: pointer; background: #f0f0f0; border: 1px solid #ddd; border-radius: 8px;">
                            <i class="fas fa-heart"></i> WISHLIST
                        </button>
                    </div>

                    <button class="whatsapp-btn-large">
                        <i class="fab fa-whatsapp"></i> Order via WhatsApp
                    </button>

                    <div class="modal-footer-link">
                        <a href="category.html?type=${encodeURIComponent(product.category)}" class="category-redirect">
                            View more from <strong>${product.category}</strong> <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;

 // ... after modal.innerHTML = `...`

  modal.style.display = 'flex';

  // --- NEW: Define the container so the buttons can be found ---
  const modalBody = modal.querySelector('.modal-body'); 

  const closeModal = () => {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  };
  
  modal.querySelector(".close-modal").onclick = closeModal;
  window.onclick = (e) => { if (e.target == modal) closeModal(); };

  // --- ACTION LOGIC ---
  const addBtn = modalBody.querySelector('.cart-btn'); // Now modalBody works!
    
  addBtn.onclick = () => {
      addToCart(product);
      
      addBtn.innerHTML = `<i class="fas fa-check"></i> ADDED!`;
      addBtn.style.background = "#22c55e"; 
      
      updateCartUI();

      setTimeout(() => {
          addBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> ADD TO CART`;
          addBtn.style.background = "#1a1a1a"; 
      }, 2000);
  };

  // ... rest of your share and wishlist logic

  // --- RE-ATTACHED CLOSING LOGIC ---
  
  
  modal.querySelector(".close-modal").onclick = closeModal;
  window.onclick = (e) => { if (e.target == modal) closeModal(); };

  // --- ACTION LOGIC ---
  modal.querySelector(".share-btn").onclick = async () => {
    try {
      await navigator.share({
        title: product.name,
        text: `Check out this ${product.name} at Amila Store!`,
        url: window.location.href,
      });
    } catch (err) {
      alert("Link copied to clipboard!");
      navigator.clipboard.writeText(window.location.href);
    }
  };

    
 // 3. CORRECTED CART BUTTON LOGIC
    
addBtn.onclick = () => {
    addToCart(product);
    
    // Visual feedback
    addBtn.innerHTML = `<i class="fas fa-check"></i> ADDED!`;
    addBtn.style.background = "#22c55e";
    
    updateCartUI();

    setTimeout(() => {
        addBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> ADD TO CART`;
        addBtn.style.background = "#1a1a1a"; 
    }, 2000);
};


  modal.querySelector(".wishlist-btn").onclick = (e) => {
    addToWishlist(product);
    e.target.closest("button").classList.add("active");
    e.target.closest("button").innerHTML = `<i class="fas fa-heart" style="color: red;"></i> SAVED`;
};
}