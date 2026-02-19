// These paths assume categoryPage.js is in /js/components/
import { supabase } from '../supabaseConfig.js';
import { initNavbar } from './Navbar.js';
import { initFooter } from './Footer.js';
import { openProductModal } from './Modal.js';

// 1. Get Category from URL (e.g., category.html?type=Men%20Section)
const urlParams = new URLSearchParams(window.location.search);
const categoryType = urlParams.get('type');

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize standard layouts
    initNavbar('navbar-root');
    initFooter('footer-root');
    
  if (!categoryType) return;

    // 1. Update the Header HTML to include the Back Button
    const header = document.querySelector('.category-header');
    if (header) {
        header.innerHTML = `
            <div class="category-nav-top">
                <button class="back-btn" onclick="window.history.back()">
                    <i class="fas fa-chevron-left"></i> Back
                </button>
            </div>
            <h1 id="category-title">${categoryType}</h1>
            <p id="item-count">0 items found</p>
        `;
    }

    // Set the Heading to the Category Name
    document.getElementById('category-title').innerText = categoryType;

    // 2. Fetch ALL products in this category from Supabase
    const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', categoryType);

    if (error) {
        console.error("Supabase Error:", error);
        return;
    }
    
    // Update the item count text
    const countLabel = document.getElementById('item-count');
    if (countLabel) countLabel.innerText = `${products.length} products found`;

    const grid = document.getElementById('category-grid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 50px;">No items found in this section yet.</p>`;
        return;
    }

    // 3. Render the 2-column grid
    grid.innerHTML = products.map(item => `
        <div class="store-card grid-item" id="prod-${item.id}" style="cursor: pointer;">
            <div class="card-image-wrapper">
                <img src="${item.image_url}" alt="${item.name}" loading="lazy">
            </div>
            <div class="card-info">
                <h4 class="product-title">${item.name}</h4>
                <div class="price-box">
                    <span class="current-price">R ${item.price}</span>
                </div>
            </div>
        </div>
    `).join('');

    // 4. Attach click listeners for the Product Modal
    products.forEach(item => {
        const cardElement = document.getElementById(`prod-${item.id}`);
        if (cardElement) {
            cardElement.onclick = () => openProductModal(item);
        }
    });
});