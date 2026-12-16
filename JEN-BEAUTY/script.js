// ========================================
// JENBEAUTY ONLINE STORE
// ========================================

// IMPORTANT: Replace with your real WhatsApp number.
// Nigerian example: 2348169343878
const WHATSAPP_NUMBER = "2348169343878";

const money = amount => new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
}).format(amount);

const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
}[char]));

const defaultProducts = [
    {
        id: 1,
        name: "Vitamin C Face Serum",
        category: "Skincare",
        price: 12500,
        description: "A brightening serum for radiant-looking skin.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
    },
    {
        id: 2,
        name: "Hydrating Face Moisturizer",
        category: "Skincare",
        price: 9500,
        description: "Everyday hydration for soft, comfortable skin.",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
    },
    {
        id: 3,
        name: "Gentle Facial Cleanser",
        category: "Skincare",
        price: 7500,
        description: "A gentle daily cleanser for a fresh skin feel.",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"
    },
    {
        id: 4,
        name: "Nourishing Hair Oil",
        category: "Haircare",
        price: 8000,
        description: "Hair oil for a nourished, smooth-looking finish.",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700"
    },
    {
        id: 5,
        name: "Beauty Makeup Set",
        category: "Makeup",
        price: 18000,
        description: "Beauty essentials for your makeup routine.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
    },
    {
        id: 6,
        name: "Luxury Body Lotion",
        category: "Bodycare",
        price: 11000,
        description: "Daily moisture for soft, smooth-looking skin.",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700"
    }
];

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}

let products = loadData("jenbeauty_products", defaultProducts);
let cart = loadData("jenbeauty_cart", []);
let orders = loadData("jenbeauty_orders", []);

function saveData() {
    localStorage.setItem("jenbeauty_products", JSON.stringify(products));
    localStorage.setItem("jenbeauty_cart", JSON.stringify(cart));
    localStorage.setItem("jenbeauty_orders", JSON.stringify(orders));
}

// ========================================
// PRODUCT DISPLAY
// ========================================

function displayProducts() {
    const list = document.getElementById("product-list");
    const search = document.getElementById("search-input").value.toLowerCase();
    const category = document.getElementById("category-filter").value;

    const filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.description.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        return matchesSearch && matchesCategory;
    });

    document.getElementById("empty-message").hidden = filtered.length > 0;

    list.innerHTML = filtered.map(product => `
        <article class="product-card">
            <img src="${escapeHTML(product.image)}"
                 alt="${escapeHTML(product.name)}"
                 loading="lazy"
                 onerror="this.src='https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty'">

            <div class="product-info">
                <span class="category">${escapeHTML(product.category)}</span>
                <h3>${escapeHTML(product.name)}</h3>
                <p>${escapeHTML(product.description)}</p>
                <strong class="price">${money(product.price)}</strong>
                <button class="add-button" onclick="addToCart(${Number(product.id)})">
                    Add to Cart +
                </button>
            </div>
        </article>
    `).join("");
}

document.getElementById("search-input")
    .addEventListener("input", displayProducts);

document.getElementById("category-filter")
    .addEventListener("change", displayProducts);

// ========================================
// SHOPPING CART
// ========================================

function addToCart(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveData();
    updateCart();
    alert(product.name + " added to your cart!");
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = count;

    const container = document.getElementById("cart-items");

    // Remove cart entries for products that no longer exist.
    cart = cart.filter(item => products.some(p => p.id === item.id));

    if (cart.length === 0) {
        container.innerHTML = "<p>Your cart is currently empty.</p>";
    } else {
        container.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            if (!product) return "";

            return `
                <div class="cart-item">
                    <div>
                        <h4>${escapeHTML(product.name)}</h4>
                        <p>${money(product.price * item.quantity)}</p>
                    </div>
                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${item.id}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn"
                            onclick="removeFromCart(${item.id})">✕</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const total = getTotal();

    document.getElementById("cart-total").textContent = money(total);
    document.getElementById("checkout-total").textContent = money(total);

    saveData();
}

function getTotal() {
    return cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

function changeQuantity(id, change) {
    const item = cart.find(product => product.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function openCart() {
    document.getElementById("cart-panel").classList.add("show");
    document.getElementById("cart-overlay").classList.add("show");
}

function closeCart() {
    document.getElementById("cart-panel").classList.remove("show");
    document.getElementById("cart-overlay").classList.remove("show");
}

// ========================================
// CHECKOUT
// ========================================

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add products first.");
        return;
    }

    closeCart();
    document.getElementById("checkout-modal").classList.add("show");
    updateCart();
}

function closeCheckout() {
    document.getElementById("checkout-modal").classList.remove("show");
}

document.getElementById("checkout-form")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
            alert("Please configure your valid WhatsApp business number in script.js first.");
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const name = document.getElementById("customer-name").value.trim();
        const phone = document.getElementById("customer-phone").value.trim();
        const address = document.getElementById("customer-address").value.trim();
        const note = document.getElementById("customer-note").value.trim();

        if (!name || !phone || !address) {
            alert("Please complete all required details.");
            return;
        }

        const total = getTotal();
        const orderNumber = "JB" + Date.now().toString().slice(-8);

        const orderLines = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            return `${product.name} x ${item.quantity} = ${money(product.price * item.quantity)}`;
        });

        const message = [
            "HELLO JENBEAUTY!",
            "",
            "NEW CUSTOMER ORDER",
            "Order reference: " + orderNumber,
            "",
            "CUSTOMER DETAILS",
            "Name: " + name,
            "Phone: " + phone,
            "Delivery address: " + address,
            "",
            "ORDER ITEMS",
            ...orderLines,
            "",
            "TOTAL: " + money(total),
            "",
            "Additional note: " + (note || "None"),
            "",
            "Please confirm product availability, delivery charges and payment details."
        ].join("\n");

        // Save a local order record on this browser.
        orders.push({
            orderNumber,
            name,
            phone,
            address,
            items: cart.map(item => ({ ...item })),
            total,
            date: new Date().toISOString()
        });

        saveData();

        const whatsappURL =
            "https://wa.me/" + WHATSAPP_NUMBER +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

        cart = [];
        saveData();
        updateCart();
        closeCheckout();
        this.reset();
        updateAdmin();

        alert("Your order has been prepared. Complete sending it in WhatsApp.");
    });

// ========================================
// ADMIN DASHBOARD
// ========================================

// DEMO ONLY. This PIN is not secure.
// Use backend authentication before a public launch.

const ADMIN_PIN = "1234";

function openAdmin() {
    document.getElementById("admin-modal").classList.add("show");
}

function closeAdmin() {
    document.getElementById("admin-modal").classList.remove("show");
}

document.getElementById("admin-login")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        const password = document.getElementById("admin-password").value;

        if (password === ADMIN_PIN) {
            document.getElementById("admin-dashboard").hidden = false;
            document.getElementById("admin-login").hidden = true;
            updateAdmin();
        } else {
            alert("Incorrect PIN. Please try again.");
        }
    });

function adminLogout() {
    document.getElementById("admin-dashboard").hidden = true;
    document.getElementById("admin-login").hidden = false;
    document.getElementById("admin-password").value = "";
    closeAdmin();
}

function updateAdmin() {
    document.getElementById("admin-product-count").textContent = products.length;
    document.getElementById("admin-order-count").textContent = orders.length;

    const list = document.getElementById("admin-product-list");

    list.innerHTML = products.map(product => `
        <div class="admin-product">
            <span>${escapeHTML(product.name)} — ${money(product.price)}</span>
            <button onclick="deleteProduct(${Number(product.id)})">Delete</button>
        </div>
    `).join("");
}

// ADD NEW PRODUCTS

document.getElementById("product-form")
    .addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("product-name").value.trim();
        const category = document.getElementById("product-category").value;
        const price = Number(document.getElementById("product-price").value);
        const image = document.getElementById("product-image").value.trim();
        const description = document.getElementById("product-description").value.trim();

        if (!name || !description || !Number.isFinite(price) || price <= 0) {
            alert("Please enter valid product information.");
            return;
        }

        if (image && !/^https?:\/\//i.test(image)) {
            alert("Please enter a valid image URL.");
            return;
        }

        const newProduct = {
            id: Date.now(),
            name,
            category,
            price,
            image: image || "https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty",
            description
        };

        products.push(newProduct);

        saveData();
        displayProducts();
        updateAdmin();

        this.reset();
        alert("New product added successfully!");
    });

// DELETE PRODUCTS

function deleteProduct(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    products = products.filter(product => product.id !== id);
    cart = cart.filter(item => item.id !== id);

    saveData();
    displayProducts();
    updateCart();
    updateAdmin();
}

// ========================================
// CONTACT WHATSAPP
// ========================================

document.getElementById("contact-whatsapp").addEventListener("click", function(event) {
    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        event.preventDefault();
        alert("Please configure your WhatsApp number in script.js.");
        return;
    }

    this.href = "https://wa.me/" + WHATSAPP_NUMBER +
        "?text=" + encodeURIComponent("Hello JenBeauty! I would like to make an enquiry.");
});

// ========================================
// INITIALISE STORE
// ========================================

displayProducts();
updateCart();
