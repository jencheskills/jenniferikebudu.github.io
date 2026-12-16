// JENBEAUTY STORE
const WHATSAPP_NUMBER = "2348169343878";

const money = amount => new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0
}).format(amount);

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

const defaultProducts = [
  {id:1,name:"Vitamin C Face Serum",category:"Skincare",price:12500,description:"A brightening serum for radiant-looking skin.",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"},
  {id:2,name:"Hydrating Face Moisturizer",category:"Skincare",price:9500,description:"Everyday hydration for soft, comfortable skin.",image:"https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"},
  {id:3,name:"Gentle Facial Cleanser",category:"Skincare",price:7500,description:"A gentle daily cleanser for a fresh skin feel.",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"},
  {id:4,name:"Nourishing Hair Oil",category:"Haircare",price:8000,description:"Hair oil for a nourished, smooth-looking finish.",image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700"},
  {id:5,name:"Beauty Makeup Set",category:"Makeup",price:18000,description:"Beauty essentials for your makeup routine.",image:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"},
  {id:6,name:"Luxury Body Lotion",category:"Bodycare",price:11000,description:"Daily moisture for soft, smooth-looking skin.",image:"https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700"}
];

function loadData(k, f) {
  try {
    return JSON.parse(localStorage.getItem(k)) || f;
  } catch {
    return f;
  }
}

let products = loadData("jenbeauty_products", defaultProducts);
let cart = loadData("jenbeauty_cart", []);
let orders = loadData("jenbeauty_orders", []);

const $ = id => document.getElementById(id);

function saveData() {
  localStorage.setItem("jenbeauty_products", JSON.stringify(products));
  localStorage.setItem("jenbeauty_cart", JSON.stringify(cart));
  localStorage.setItem("jenbeauty_orders", JSON.stringify(orders));
}

function displayProducts() {
  const list = $("product-list");
  if (!list) return;

  const search = $("search-input").value.toLowerCase();
  const category = $("category-filter").value;

  const filtered = products.filter(p =>
    (p.name.toLowerCase().includes(search) ||
     p.description.toLowerCase().includes(search)) &&
    (category === "All" || p.category === category)
  );

  $("empty-message").hidden = filtered.length > 0;

  list.innerHTML = filtered.map(p => `
    <article class="product-card">
      <img src="${escapeHTML(p.image)}"
        alt="${escapeHTML(p.name)}"
        loading="lazy"
        onerror="this.src='https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty'">
      <div class="product-info">
        <span class="category">${escapeHTML(p.category)}</span>
        <h3>${escapeHTML(p.name)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <strong class="price">${money(p.price)}</strong>
        <button class="add-button" onclick="addToCart(${Number(p.id)})">
          Add to Cart +
        </button>
      </div>
    </article>
  `).join("");
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const item = cart.find(x => x.id === id);

  item ? item.quantity++ : cart.push({id, quantity:1});

  saveData();
  updateCart();
  alert(p.name + " added to your cart!");
}

function getTotal() {
  return cart.reduce((s, i) => {
    const p = products.find(x => x.id === i.id);
    return s + (p ? p.price * i.quantity : 0);
  }, 0);
}

function updateCart() {
  cart = cart.filter(i => products.some(p => p.id === i.id));

  const count = cart.reduce((s, i) => s + i.quantity, 0);

  if ($("cart-count"))
    $("cart-count").textContent = count;

  const box = $("cart-items");

  if (box) {
    box.innerHTML = cart.length
      ? cart.map(i => {
          const p = products.find(x => x.id === i.id);

          return `
            <div class="cart-item">
              <div>
                <h4>${escapeHTML(p.name)}</h4>
                <p>${money(p.price * i.quantity)}</p>
              </div>
              <div class="quantity-controls">
                <button onclick="changeQuantity(${i.id},-1)">−</button>
                <span>${i.quantity}</span>
                <button onclick="changeQuantity(${i.id},1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${i.id})">✕</button>
              </div>
            </div>
          `;
        }).join("")
      : "<p>Your cart is currently empty.</p>";
  }

  if ($("cart-total"))
    $("cart-total").textContent = money(getTotal());

  if ($("checkout-total"))
    $("checkout-total").textContent = money(getTotal());

  saveData();
}

function changeQuantity(id, n) {
  const i = cart.find(x => x.id === id);
  if (!i) return;

  i.quantity += n;

  if (i.quantity <= 0)
    removeFromCart(id);
  else
    updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCart();
}

function openCart() {
  $("cart-panel")?.classList.add("show");
  $("cart-overlay")?.classList.add("show");
}

function closeCart() {
  $("cart-panel")?.classList.remove("show");
  $("cart-overlay")?.classList.remove("show");
}

function openCheckout() {
  if (!cart.length)
    return alert("Your cart is empty. Please add products first.");

  closeCart();
  $("checkout-modal").classList.add("show");
  updateCart();
}

function closeCheckout() {
  $("checkout-modal")?.classList.remove("show");
}


$("search-input")?.addEventListener("input", displayProducts);
$("category-filter")?.addEventListener("change", displayProducts);

$("checkout-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER))
    return alert("Please configure your WhatsApp business number in script.js first.");

  if (!cart.length)
    return alert("Your cart is empty.");

  const name = $("customer-name").value.trim();
  const phone = $("customer-phone").value.trim();
  const address = $("customer-address").value.trim();
  const note = $("customer-note").value.trim();

  if (!name || !phone || !address)
    return alert("Please complete all required details.");

  const total = getTotal();
  const ref = "JB" + Date.now().toString().slice(-8);

  const lines = cart.map(i => {
    const p = products.find(x => x.id === i.id);
    return `${p.name} x ${i.quantity} = ${money(p.price * i.quantity)}`;
  });

  const message = [
    "HELLO JENBEAUTY!",
    "",
    "NEW CUSTOMER ORDER",
    "Order reference: " + ref,
    "",
    "CUSTOMER DETAILS",
    "Name: " + name,
    "Phone: " + phone,
    "Delivery address: " + address,
    "",
    "ORDER ITEMS",
    ...lines,
    "",
    "TOTAL: " + money(total),
    "",
    "Additional note: " + (note || "None"),
    "",
    "Please confirm product availability, delivery charges and payment details."
  ].join("\n");

  orders.push({
    orderNumber: ref,
    name,
    phone,
    address,
    items: cart.map(i => ({...i})),
    total,
    date: new Date().toISOString()
  });

  saveData();

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message),
    "_blank"
  );

  cart = [];
  saveData();
  updateCart();
  closeCheckout();
  this.reset();
  updateAdmin();

  alert("Your order has been prepared. Complete sending it in WhatsApp.");
});

const ADMIN_PIN = "1234";

function openAdmin() {
  $("admin-modal")?.classList.add("show");
}

function closeAdmin() {
  $("admin-modal")?.classList.remove("show");
}

$("admin-login")?.addEventListener("submit", function(e) {
  e.preventDefault();

  if ($("admin-password").value === ADMIN_PIN) {
    $("admin-dashboard").hidden = false;
    $("admin-login").hidden = true;
    updateAdmin();
  } else {
    alert("Incorrect PIN. Please try again.");
  }
});

function adminLogout() {
  $("admin-dashboard").hidden = true;
  $("admin-login").hidden = false;
  $("admin-password").value = "";
  closeAdmin();
}

function updateAdmin() {
  if (!$("admin-product-count")) return;

  $("admin-product-count").textContent = products.length;
  $("admin-order-count").textContent = orders.length;

  $("admin-product-list").innerHTML = products.map(p => `
    <div class="admin-product">
      <span>${escapeHTML(p.name)} — ${money(p.price)}</span>
      <button onclick="deleteProduct(${Number(p.id)})">Delete</button>
    </div>
  `).join("");
}

$("product-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = $("product-name").value.trim();
  const category = $("product-category").value;
  const price = Number($("product-price").value);
  const image = $("product-image").value.trim();
  const description = $("product-description").value.trim();

  if (!name || !description || !Number.isFinite(price) || price <= 0)
    return alert("Please enter valid product information.");

  if (image && !/^https?:\/\//i.test(image))
    return alert("Please enter a valid image URL.");

  products.push({
    id: Date.now(),
    name,
    category,
    price,
    image: image || "https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty",
    description
  });

  saveData();
  displayProducts();
  updateAdmin();
  this.reset();

  alert("New product added successfully!");
});

function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?"))
    return;

  products = products.filter(p => p.id !== id);
  cart = cart.filter(i => i.id !== id);

  saveData();
  displayProducts();
  updateCart();
  updateAdmin();
}

$("contact-whatsapp")?.addEventListener("click", function(e) {
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    e.preventDefault();
    alert("Please configure your WhatsApp number in script.js.");
    return;
  }

  this.href = "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(
      "Hello JenBeauty! I would like to make an enquiry."
    );
});

function toggleMenu() {
  $("main-nav")?.classList.toggle("open");
}

displayProducts();
updateCart();
