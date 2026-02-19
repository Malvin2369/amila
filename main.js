// 1. Import your components
import { initNavbar } from './components/Navbar.js';
import { initSlider } from './components/sliderComponent.js';
import { initCategoryStrip } from './components/CategoryStrip.js'; // New
import { initProductRow } from './components/productRow.js';
import { initFooter } from './components/Footer.js';
// Add this to your imports in main.js
import { openProductModal } from './components/Modal.js';
window.openProductModal = openProductModal; // Make it globally accessible

document.addEventListener('DOMContentLoaded', async () => {
    console.log("Amila Store Initializing...");

    // 2. Initialize Navbar (Order: 1st)
    // Targets <div id="navbar-root"></div>
    initNavbar('navbar-root');

    initCategoryStrip('category-strip-root');
    // 2. Load the Men's Section (Same function, different data!)
    await initProductRow('men-row-root', 'Men Section');
    // Other Sections [cite: 2026-01-15]
        await initProductRow('kids-row-root', 'Kids Section');
        await initProductRow('jewelary-row-root', 'Jewelary Section');
        
        // This handles your specific "Ads" category [cite: 2026-01-15]
        await initProductRow('ads-row-root', 'Ads');

    // Fetches from "Hot Right Now" category
    try {
        await initSlider('slider-root');
    } catch (err) {
        console.error("Slider failed to load:", err);
    }

    // 4. Initialize Product Rows (Order: 3rd)
    // You can call this multiple times for different sections
    try {
        // Women's Section Row
        await initProductRow('product-row-root', 'Women Section');
        
        
        // If you want a second row for Men, add another div in index.html and call:
        // await initProductRow('men-row-root', 'Men Section');
    } catch (err) {
        console.error("Product rows failed to load:", err);
    }

    // 5. Initialize Footer (Order: 4th)
    // initFooter('footer-root');

    initFooter('footer-root');
});