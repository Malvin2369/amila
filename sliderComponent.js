import { supabase } from '../supabaseConfig.js';
import { openProductModal } from './Modal.js';

export async function initSlider(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    console.log("🔍 Debug: Fetching 'Hot Right Now' items...");

    const { data: items, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', 'Hot Right Now')
        .limit(5);

    if (error) {
        console.error("❌ Supabase Error:", error);
        return;
    }

    console.log("📦 Loaded Items:", items);

    root.innerHTML = `
    <div class="hero-slider">
        <div class="slider-track" id="slider-track">
            ${items.map((item, i) => `
                <div class="hero-slide ${i === 0 ? 'active' : ''}">
                    <img src="${item.image_url}" alt="${item.name}">
                    <div class="hero-overlay">
                        <div class="hero-text">
                            <span class="badge">HOT RIGHT NOW</span>
                            <h1>${item.name}</h1>
                            <p>Premium Quality | R${item.price}</p>
                            <button class="shop-now-btn debug-slider-btn" 
                                    data-id="${item.id}" 
                                    data-name="${item.name}">
                                VIEW PRODUCT
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="slider-dots" id="slider-dots">
            ${items.map((_, i) => `<span class="dot ${i === 0 ? 'active' : ''}"></span>`).join('')}
        </div>
    </div>
    `;

    // --- REFINED LISTENER LOGIC ---
    const buttons = root.querySelectorAll('.debug-slider-btn');
    
    buttons.forEach((btn, index) => {
        btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();

            // Match the button's data-id with the item in our array
            const productId = btn.getAttribute('data-id');
            const productData = items.find(i => i.id.toString() === productId);

            console.log(`click detected on Slide #${index + 1}`);
            console.log(`btn data-id: ${productId}`);
            console.log(`Found product data:`, productData);

            if (productData) {
                openProductModal(productData);
            } else {
                console.error("❌ Error: Could not find product data for ID", productId);
            }
        };
    });

    setupAutoSlide();
}

function setupAutoSlide() {
    let current = 0;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    if (slides.length === 0) return;

    const updateSlideLayers = (index) => {
        slides.forEach((slide, i) => {
            const btn = slide.querySelector('.shop-now-btn');
            if (i === index) {
                slide.style.zIndex = "20"; // Bring active slide to the very front
                slide.style.opacity = "1";
                if (btn) btn.style.pointerEvents = "auto"; // Enable clicking
            } else {
                slide.style.zIndex = "1";  // Push inactive slides to the back
                slide.style.opacity = "0";
                if (btn) btn.style.pointerEvents = "none"; // Disable clicking
            }
        });
    };

    // Initialize the very first view
    updateSlideLayers(0);

    if (window.sliderTimer) clearInterval(window.sliderTimer);

    window.sliderTimer = setInterval(() => {
        // Remove active class for CSS animations
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        
        current = (current + 1) % slides.length;
        
        // Add active class for CSS animations
        slides[current].classList.add('active');
        dots[current].classList.add('active');
        
        // Sync the physical layers and clickability
        updateSlideLayers(current);
    }, 5000);
}