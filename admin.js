import { supabase } from './supabaseConfig.js';

const loginContainer = document.getElementById('login-container');
const adminDashboard = document.getElementById('admin-dashboard');
const btnLogin = document.getElementById('btn-login');
const productForm = document.getElementById('product-form');

// Handle Login
btnLogin.addEventListener('click', async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        alert("Access Denied: " + error.message);
    } else {
        showDashboard();
    }
});

// Show Dasboard
function showDashboard() {
    loginContainer.style.display = 'none';
    adminDashboard.style.display = 'block';
}

// Check if user is already logged in on page load
const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) showDashboard();
};
checkUser();

// --- UI TABS LOGIC ---
window.switchTab = async (tab) => {
    const postSection = document.getElementById('post-section');
    const inventorySection = document.getElementById('inventory-section');
    const ordersSection = document.getElementById('orders-section'); // New
    
    // Reset all
    postSection.style.display = 'none';
    inventorySection.style.display = 'none';
    ordersSection.style.display = 'none';

    if (tab === 'post') {
        postSection.style.display = 'block';
    } else if (tab === 'inventory') {
        inventorySection.style.display = 'block';
        loadInventory();
    } else if (tab === 'orders') {
        ordersSection.style.display = 'block';
        loadAdminOrders(); // New function below
    }
};

// --- POST PRODUCT LOGIC ---
productForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = "Publishing...";
    btn.disabled = true;

    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    const category = document.getElementById('p-category').value;
    const desc = document.getElementById('p-desc').value;
    const imageFile = document.getElementById('p-image-file').files[0];

    try {
        // 1. Upload Image to Supabase Storage
        const fileName = `${Date.now()}_${imageFile.name}`;
        const { data: imgData, error: imgErr } = await supabase.storage
            .from('product-images')
            .upload(fileName, imageFile);

        if (imgErr) throw imgErr;

        const { data: publicUrl } = supabase.storage
            .from('product-images')
            .getPublicUrl(fileName);

        // 2. Insert into Database
        const { error: dbErr } = await supabase.from('products').insert([{
            name,
            price: parseFloat(price),
            category,
            description: desc,
            image_url: publicUrl.publicUrl
        }]);

        if (dbErr) throw dbErr;

        alert("Product Published Successfully! 🔥");
        productForm.reset();
    } catch (err) {
        alert("Error: " + err.message);
    } finally {
        btn.innerText = "PUBLISH TO STORE";
        btn.disabled = false;
    }
});

// --- INVENTORY LOGIC ---
async function loadInventory() {
    const container = document.getElementById('inventory-list');
    if (!container) return;
    
    container.innerHTML = "<p>Loading items...</p>";

    const { data, error } = await supabase.from('products')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        container.innerHTML = "Error loading products.";
        return;
    }

    container.innerHTML = data.map(item => {
        // This is the secret sauce: 
        // We encode the item object to Base64 so it NEVER contains 
        // spaces, quotes, or line breaks that break the HTML.
        const encodedData = btoa(unescape(encodeURIComponent(JSON.stringify(item))));

        return `
            <div class="nav-btn" style="justify-content: space-between; height: auto; padding: 15px; margin-bottom:10px; background: white; border-radius: 12px; border: 1px solid #e2e8f0;">
                <div style="display:flex; align-items:center; gap: 15px;">
                    <img src="${item.image_url}" style="width: 60px; height: 60px; border-radius: 8px; object-fit: cover;">
                    <div>
                        <div style="font-weight:bold; color: #1e293b;">${item.name}</div>
                        <div style="font-size:0.85rem; color:#64748b;">R${item.price} | ${item.category}</div>
                    </div>
                </div>
                <div style="display:flex; gap: 20px; align-items: center;">
                    <button onclick="handleEditClick('${encodedData}')" style="background:none; border:none; color:#3b82f6; cursor:pointer; font-size: 1.2rem;">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteProduct('${item.id}')" style="background:none; border:none; color:#ef4444; cursor:pointer; font-size: 1.2rem;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Add this helper function to decode the data and open the modal
window.handleEditClick = (encodedData) => {
    try {
        const item = JSON.parse(decodeURIComponent(escape(atob(encodedData))));
        openEditModal(item);
    } catch (e) {
        console.error("Error decoding item data", e);
    }
};

window.deleteProduct = async (id) => {
    if (!confirm("Are you sure you want to delete this item?")) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (!error) loadInventory();
};

// Logout logic
document.getElementById('btn-logout').addEventListener('click', async () => {
    await supabase.auth.signOut();
    location.reload();
});

window.openEditModal = (item) => {
    document.getElementById('edit-modal').style.display = 'flex';
    document.getElementById('edit-p-id').value = item.id;
    document.getElementById('edit-p-name').value = item.name;
    document.getElementById('edit-p-price').value = item.price;
    document.getElementById('edit-p-category').value = item.category;
    document.getElementById('edit-p-desc').value = item.description;
    document.getElementById('edit-p-img-preview').src = item.image_url;
};

window.closeEditModal = () => {
    document.getElementById('edit-modal').style.display = 'none';
};

document.getElementById('btn-save-edit').addEventListener('click', async () => {
    const id = document.getElementById('edit-p-id').value;
    const name = document.getElementById('edit-p-name').value;
    const price = document.getElementById('edit-p-price').value;
    const category = document.getElementById('edit-p-category').value;
    const desc = document.getElementById('edit-p-desc').value;

    const { error } = await supabase.from('products').update({
        name,
        price: parseFloat(price),
        category,
        description: desc
    }).eq('id', id);

    if (error) {
        alert("Update failed: " + error.message);
    } else {
        alert("Product Updated! ✅");
        closeEditModal();
        loadInventory(); // Refresh the list
    }
});

async function updateOrderStatus(orderId, newStatus, date) {
    const { error } = await supabase
        .from('orders')
        .update({ 
            status: newStatus, 
            availability_date: date 
        })
        .eq('id', orderId);
        
    if (!error) alert("User will now see the status: " + newStatus);
}

async function loadAdminOrders() {
    const container = document.getElementById('admin-orders-list');
    const { data: orders, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        container.innerHTML = `<p>Error loading orders.</p>`;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-item-card" style="border: 1px solid #eee; padding: 15px; margin-bottom: 10px; border-radius: 8px;">
            <div style="display: flex; justify-content: space-between;">
                <strong>Order #${order.id.slice(0,8).toUpperCase()}</strong>
                <span>R ${order.total_price}</span>
            </div>
            <p style="font-size: 0.8rem; color: #666;">${new Date(order.created_at).toLocaleString()}</p>
            
            <div class="items-ordered" style="margin: 10px 0;">
                ${order.items.map(i => `<small>• ${i.name} (x${i.quantity})</small>`).join('<br>')}
            </div>

            <div class="status-actions" style="display: flex; gap: 10px; align-items: center;">
                <select id="status-${order.id}" style="padding: 5px;">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Packaging" ${order.status === 'Packaging' ? 'selected' : ''}>Packaging</option>
                    <option value="Ready" ${order.status === 'Ready' ? 'selected' : ''}>Ready for Collection</option>
                </select>
                <input type="text" id="date-${order.id}" placeholder="Ready Date" value="${order.availability_date || ''}" style="padding: 5px; width: 100px;">
                <button onclick="handleOrderUpdate('${order.id}')" style="background: #22c55e; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">
                    Update
                </button>
            </div>
        </div>
    `).join('');
}

// Make it global so the button can see it
window.handleOrderUpdate = async (id) => {
    const status = document.getElementById(`status-${id}`).value;
    const date = document.getElementById(`date-${id}`).value;

    const { error } = await supabase
        .from('orders')
        .update({ status, availability_date: date })
        .eq('id', id);

    if (error) alert("Update failed");
    else alert("Order Updated! ✅");
};