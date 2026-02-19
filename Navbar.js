import { updateCartUI } from '../cart.js';

export function initNavbar(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
        <nav class="main-nav">
            <div class="nav-container">
                <div class="brand" onclick="window.location.href='index.html'" style="cursor:pointer">
                    <img src="assets/amy.png" alt="Logo" class="nav-logo">
                    <span class="brand-name">AMILA</span>
                </div>
                
                <div class="nav-actions">
                    <button class="icon-btn"><i class="fas fa-search"></i></button>
                    <button class="icon-btn" onclick="window.location.href='cart.html'">
                        <i class="fas fa-shopping-bag"></i>
                        <span class="cart-count">0</span>
                    </button>
                    <button class="icon-btn mobile-menu-toggle" id="hamburger-trigger"><i class="fas fa-bars"></i></button>
                </div>
            </div>
        </nav>

        <div id="side-drawer" class="drawer-overlay">
            <div class="drawer-content">
                <div class="drawer-header">
                    <div class="brand">
                        <img src="assets/amy.png" alt="Logo" class="nav-logo" style="height:30px">
                        <span class="brand-name" style="color:#333">AMILA</span>
                    </div>
                    <button id="close-drawer" class="icon-btn">&times;</button>
                </div>
                
                <ul class="drawer-links">
                    <li onclick="window.location.href='index.html'"><i class="fas fa-home"></i> Home</li>
                    
                    <li class="drawer-accordion">
                        <div class="accordion-header" id="category-dropdown-trigger">
                            <i class="fas fa-list"></i> <span>Category</span>
                            <i class="fas fa-chevron-down toggle-icon"></i>
                        </div>
                        <ul class="submenu" id="category-submenu">
                            <li onclick="window.location.href='category.html?type=Men%20Section'">Men</li>
                            <li onclick="window.location.href='category.html?type=Women%20Section'">Women</li>
                            <li onclick="window.location.href='category.html?type=Kids%20Section'">Kids</li>
                            <li onclick="window.location.href='category.html?type=Jewelary%20Section'">Jewelry</li>
                            <li onclick="window.location.href='category.html?type=Ads%20Component'">Gadgets</li>
                        </ul>
                    </li>

                    <li onclick="window.location.href='category.html?type=Hot%20Right%20Now'"><i class="fas fa-fire"></i> Deals</li>
                    <li onclick="window.location.href='cart.html'"><i class="fas fa-shopping-bag"></i> Cart</li>
                    <li onclick="window.location.href='wishlist.html'"><i class="fas fa-heart"></i> Wishes</li>
                    <li onclick="window.location.href='orders.html'"><i class="fas fa-box"></i> Orders</li>
                </ul>

                <div class="drawer-user-tab">
                    <div class="user-pill">
                        <i class="fas fa-user-circle"></i>
                        <span>Malvin</span>
                    </div>
                    <button class="logout-text">Logout</button>
                </div>

                <div class="drawer-admin-footer">
                    <a href="admin.html">Admin Login</a>
                    <span>v1.0.5</span>
                </div>
            </div>
        </div>
    `;

    // --- LOGIC ---
    const trigger = document.getElementById('hamburger-trigger');
    const closeBtn = document.getElementById('close-drawer');
    const drawer = document.getElementById('side-drawer');
    const accHeader = document.getElementById('category-dropdown-trigger');
    const submenu = document.getElementById('category-submenu');

    trigger.onclick = () => drawer.classList.add('open');
    closeBtn.onclick = () => drawer.classList.remove('open');
    drawer.onclick = (e) => { if (e.target === drawer) drawer.classList.remove('open'); };

    accHeader.onclick = () => {
        submenu.classList.toggle('active');
        accHeader.querySelector('.toggle-icon').classList.toggle('rotate');
    };
    updateCartUI();
}