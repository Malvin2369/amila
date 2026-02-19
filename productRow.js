import { supabase } from '../supabaseConfig.js';

export async function initProductRow(containerId, categoryName) {
    const root = document.getElementById(containerId);
    if (!root) return;

    const { data: items, error } = await supabase
        .from('products')
        .select('*')
        .eq('category', categoryName)
        .limit(10);

    if (error || !items || items.length === 0) return;

    root.innerHTML = `
    <section class="row-container">
        <div class="row-header">
            <h3>${categoryName}</h3>
            <button class="view-more" onclick="window.location.href='category.html?type=${categoryName}'"> View More</button>
        </div>
        <div class="row-scroll-wrapper">
            <div class="product-grid-scroll">
                ${items.map(item => `
                    <div class="store-card" id="card-${item.id}" style="cursor: pointer;">
                        <div class="card-image-wrapper">
                            <span class="top-pick-badge">TOP PICK</span>
                            <img src="${item.image_url}" alt="${item.name}">
                        </div>
                        <div class="card-info">
                            <h4 class="product-title">${item.name}</h4>
                            <div class="price-box">
                                <span class="current-price">R ${item.price}</span>
                            </div>
                            <div class="rating">
                                <i class="fas fa-star"></i> 4.8 (12)
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
            
        </div>
    </section>
    `;

    // Attach listeners safely using the specific item object
    items.forEach(item => {
        const card = root.querySelector(`#card-${item.id}`);
        if (card) {
            card.onclick = () => {
                console.log("Opening modal for:", item.name);
                openProductModal(item);
            };
        }
    });
}