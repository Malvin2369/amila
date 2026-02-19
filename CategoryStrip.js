export function initCategoryStrip(containerId) {
    const root = document.getElementById(containerId);
    if (!root) return;

    // EXACT strings from your Supabase 'category' column
    const categories = [
        { name: "Ads Component", label: "Deals", icon: "🏷️", color: "#ff5a5f" },
        { name: "Women Section", label: "Women", icon: "👗", color: "#febd69" },
        { name: "Men Section", label: "Men", icon: "👔", color: "#232f3e" },
        { name: "Kids Section", label: "Kids", icon: "🧸", color: "#00a8e1" },
        { name: "Jewelary Section", label: "Jewelry", icon: "💎", color: "#37475a" },
        { name: "Ads Component", label: "Gadgets", icon: "📱", color: "#131921" }
    ];

    root.innerHTML = `
    <section class="category-strip-container">
        <h3 class="strip-title">Featured Categories</h3>
        <div class="strip-wrapper">
            <button class="nav-arrow left" onclick="this.nextElementSibling.scrollBy({left: -200, behavior: 'smooth'})">❮</button>
            <div class="strip-scroll">
                ${categories.map(cat => `
                    <div class="category-item" 
                         onclick="window.location.href='category.html?type=${encodeURIComponent(cat.name)}'" 
                         style="cursor: pointer;">
                        <div class="category-circle" style="background-color: ${cat.color}">
                            <span>${cat.icon}</span>
                        </div>
                        <p>${cat.label}</p>
                    </div>
                `).join('')}
            </div>
            <button class="nav-arrow right" onclick="this.previousElementSibling.scrollBy({left: 200, behavior: 'smooth'})">❯</button>
        </div>
    </section>
    `;
}