// ====================================
// HUMUS FASHION WARDROBE — SCRIPT.JS
// ====================================

// ------------------------
// CART STORAGE
// ------------------------
let cart = JSON.parse(localStorage.getItem("humusCart")) || [];

// ------------------------
// DRESS DATABASE
// ------------------------
const dressDatabase = {
    trendy: [
        { id: 1,  name: "Modern Casual",   price: "$45.99", image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800" },
        { id: 2,  name: "Urban Chic",      price: "$52.99", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800" },
        { id: 3,  name: "Summer Style",    price: "$49.99", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800" },
        { id: 4,  name: "Street Fashion",  price: "$54.99", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800" }
    ],
    traditional: [
        { id: 5,  name: "Royal Saree",     price: "$79.99", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800" },
        { id: 6,  name: "Silk Elegance",   price: "$74.99", image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=800" },
        { id: 7,  name: "Ethnic Grace",    price: "$68.99", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800" }
    ],
    casual: [
        { id: 8,  name: "Relaxed Comfort", price: "$35.99", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800" },
        { id: 9,  name: "Weekend Ready",   price: "$39.99", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800" },
        { id: 10, name: "Daily Fashion",   price: "$42.99", image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?w=800" }
    ],
    party: [
        { id: 11, name: "Party Queen",   price: "$92.99", image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800" },
        { id: 12, name: "Sparkle Night", price: "$88.99", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800" },
        { id: 13, name: "Red Carpet",    price: "$95.99", image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800" }
    ]
};

// ------------------------
// SHOW COLLECTIONS
// ------------------------
function showDresses(category, btnEl) {
    const grid  = document.getElementById("dresses-grid");
    const title = document.getElementById("dresses-title");
    if (!grid || !title) return;

    // Update active button styling
    if (btnEl) {
        document.querySelectorAll(".collection-categories .btn-primary").forEach(b => b.classList.remove("active-cat"));
        btnEl.classList.add("active-cat");
    }

    grid.innerHTML = "";
    title.textContent = category.charAt(0).toUpperCase() + category.slice(1) + " Collection ✨";

    dressDatabase[category].forEach(dress => {
        grid.innerHTML += `
        <div class="dress-item">
            <img src="${dress.image}" class="dress-img" alt="${dress.name}" loading="lazy">
            <div class="dress-info">
                <h3>${dress.name}</h3>
                <p>${dress.price}</p>
                <button class="btn-primary" onclick="quickAddCart('${dress.name}','${dress.price}')">Add To Cart</button>
            </div>
        </div>`;
    });

    document.getElementById("dresses-display")?.scrollIntoView({ behavior: "smooth" });
}

// ------------------------
// ADD TO CART
// ------------------------
function quickAddCart(name, price) {
    cart.push({ id: Date.now(), name, price });
    saveCart();
    showNotification(`${name} added to cart 💕`);
}

function addToCart() {
    const styleEl = document.getElementById("dress-style");
    const style   = styleEl ? styleEl.value : "Custom";
    cart.push({ id: Date.now(), name: `Custom ${style} Dress`, price: "$59.99" });
    saveCart();
    showNotification("Custom Dress Added 🎉");
}

// ------------------------
// SAVE & UPDATE CART
// ------------------------
function saveCart() {
    localStorage.setItem("humusCart", JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    document.querySelectorAll(".cart-count").forEach(el => el.textContent = cart.length);
}

// ------------------------
// CART PAGE
// ------------------------
function loadCartPage() {
    const container  = document.getElementById("cart-items-list");
    const emptyCart  = document.getElementById("empty-cart");
    const cartPage   = document.querySelector(".cart-page");
    const totalItems = document.getElementById("total-items");
    const totalPrice = document.getElementById("total-price");

    if (!container) return;

    container.innerHTML = "";

    if (cart.length === 0) {
        if (cartPage)  cartPage.style.display  = "none";
        if (emptyCart) emptyCart.style.display  = "block";
        return;
    }

    if (cartPage)  cartPage.style.display  = "block";
    if (emptyCart) emptyCart.style.display = "none";

    let total = 0;

    cart.forEach(item => {
        const priceNum = parseFloat(item.price.replace("$","")) || 0;
        total += priceNum;

        container.innerHTML += `
        <div class="cart-item-card">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p class="cart-item-price">${item.price}</p>
            </div>
            <button class="btn-secondary remove-btn" onclick="removeCartItem(${item.id})">Remove</button>
        </div>`;
    });

    if (totalItems) totalItems.textContent = cart.length;
    if (totalPrice) totalPrice.textContent = "$" + total.toFixed(2);
}

// ------------------------
// REMOVE ITEM
// ------------------------
function removeCartItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    loadCartPage();
}

// ------------------------
// PLACE ORDER
// ------------------------
function placeOrder() {
    if (cart.length === 0) { showNotification("Your cart is empty!"); return; }
    localStorage.removeItem("humusCart");
    cart = [];
    window.location.href = "order-success.html";
}

// ------------------------
// CONTACT FORM
// ------------------------
function sendContactMessage(event) {
    event.preventDefault();
    showNotification("Message Sent Successfully 💌");
    event.target.reset();
}
function sendMessage() { sendContactMessage({ preventDefault:()=>{}, target:{ reset:()=>{} } }); }

// ------------------------
// SEARCH
// ------------------------
function searchProducts() {
    const input = document.getElementById("searchInput");
    if (!input) return;
    const search = input.value.toLowerCase().trim();
    document.querySelectorAll(".dress-item").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(search) ? "" : "none";
    });
}
function searchDresses() { searchProducts(); }

// ------------------------
// DRESS PREVIEW
// ------------------------
function updateDressPreview() {
    const picker = document.getElementById("base-color");
    const dress  = document.getElementById("dress-color");
    if (picker && dress) {
        dress.style.background = `linear-gradient(160deg, ${picker.value}cc, ${picker.value})`;
    }
}

// ------------------------
// DARK MODE
// ------------------------
function toggleTheme() {
    document.body.classList.toggle("dark-mode");
    const btn = document.getElementById("darkModeBtn");
    if (btn) btn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    localStorage.setItem("humusTheme", document.body.classList.contains("dark-mode") ? "dark" : "light");
}

// ------------------------
// NOTIFICATIONS
// ------------------------
function showNotification(message) {
    const existing = document.querySelectorAll(".notification");
    existing.forEach(n => n.remove());

    const note = document.createElement("div");
    note.className = "notification";
    note.textContent = message;
    note.style.cssText = `
        position:fixed; top:90px; right:20px;
        background:linear-gradient(135deg,#5C0A2E,#9B1252);
        color:white; padding:14px 24px; border-radius:50px;
        z-index:9999; font-weight:600; font-size:.92rem;
        box-shadow:0 8px 28px rgba(92,10,46,0.3);
        animation:slideInRight .3s cubic-bezier(0.4,0,0.2,1);
        font-family:'Inter',sans-serif;
    `;
    document.body.appendChild(note);
    setTimeout(() => {
        note.style.transition = "opacity .3s ease";
        note.style.opacity = "0";
        setTimeout(() => note.remove(), 300);
    }, 2500);
}

// ------------------------
// PAGE LOAD
// ------------------------
document.addEventListener("DOMContentLoaded", () => {
    // Restore theme
    if (localStorage.getItem("humusTheme") === "dark") {
        document.body.classList.add("dark-mode");
        const btn = document.getElementById("darkModeBtn");
        if (btn) btn.textContent = "☀️";
    }

    // Hide loader
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "opacity .5s ease";
            setTimeout(() => loader.style.display = "none", 500);
        }, 1000);
    }

    updateCartCount();
    loadCartPage();
    updateDressPreview();

    if (document.getElementById("dresses-grid")) {
        showDresses("trendy", document.querySelector(".collection-categories .btn-primary"));
    }
});