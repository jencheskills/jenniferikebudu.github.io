// ========================================
// JENBEAUTY ONLINE STORE
// Shopping Cart & WhatsApp Checkout
// ========================================

const WHATSAPP_NUMBER = "2348169343878";
const BUSINESS_EMAIL = "jenbeautystore@gmail.com";

const products = [
  {
    id: 1,
    name: "Hydrating Face Serum",
    category: "Skincare",
    price: 8500,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "A lightweight serum for your skincare routine."
  },
  {
    id: 2,
    name: "Vitamin C Face Cream",
    category: "Skincare",
    price: 12000,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=600",
    description: "Daily moisturising cream."
  },
  {
    id: 3,
    name: "Gentle Facial Cleanser",
    category: "Skincare",
    price: 6500,
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600",
    description: "A gentle cleansing essential."
  },
  {
    id: 4,
    name: "Hair Growth Oil",
    category: "Haircare",
    price: 7500,
    image: "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=600",
    description: "Hair oil for your regular haircare routine."
  },
  {
    id: 5,
    name: "Nourishing Hair Shampoo",
    category: "Haircare",
    price: 9000,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600",
    description: "A hair cleansing essential."
  },
  {
    id: 6,
    name: "Hair Conditioner",
    category: "Haircare",
    price: 8500,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600",
    description: "A conditioning haircare essential."
  },
  {
    id: 7,
    name: "Everyday Lip Gloss",
    category: "Makeup",
    price: 4500,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600",
    description: "A beautiful lip gloss for everyday looks."
  },
  {
    id: 8,
    name: "Face Makeup Kit",
    category: "Makeup",
    price: 15000,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600",
    description: "Beauty essentials for your makeup routine."
  },
  {
    id: 9,
    name: "Body Moisturising Lotion",
    category: "Bodycare",
    price: 10000,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=600",
    description: "A daily body moisturising essential."
  },
  {
    id: 10,
    name: "Body Scrub",
    category: "Bodycare",
    price: 7000,
    image: "https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=600",
    description: "A body exfoliation essential."
  }
];

// ========================================
// GENERAL FUNCTIONS
// ========================================

function formatPrice(amount) {
  return "₦" + amount.toLocaleString("en-NG");
}

function toggleMenu() {
  document.getElementById("navigation")?.classList.toggle("show");
}

document.querySelectorAll(".year").forEach(element => {
  element.textContent = new Date().getFullYear();
});

document.querySelectorAll(".business-email").forEach(link => {
  link.href = `mailto:${BUSINESS_EMAIL}`;
});

// ========================================
// SHOPPING CART STORAGE
// ========================================

let cart = [];

try {
  const savedCart = localStorage.getItem("jenbeauty_cart");
  cart = savedCart ? JSON.parse(savedCart) : [];

  if (!Array.isArray(cart)) cart = [];
} catch (error) {
  cart = [];
}

function saveCart() {
  localStorage.setItem("jenbeauty_cart", JSON.stringify(cart));
}

// ========================================
// PRODUCT DISPLAY
// ========================================

function displayProducts(category = "All", search = "") {
  const grid = document.getElementById("productGrid");
  const noProducts = document.getElementById("noProducts");

  if (!grid) return;

  const filtered = products.filter(product => {
    const matchesCategory =
      category === "All" || product.category === category;

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const details = document.createElement("div");
    details.className = "product-details";

    const category = document.createElement("p");
    category.className = "product-category";
    category.textContent = product.category;

    const name = document.createElement("h3");
    name.textContent = product.name;

    const description = document.createElement("p");
    description.textContent = product.description;

    const price = document.createElement("strong");
    price.className = "price";
    price.textContent = formatPrice(product.price);

    const button = document.createElement("button");
    button.className = "btn order-btn";
    button.textContent = "Add to Cart 🛍️";

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    details.append(category, name, description, price, button);
    card.append(image, details);
    grid.appendChild(card);
  });

  if (noProducts) {
    noProducts.hidden = filtered.length !== 0;
  }
}

// ========================================
// ADD PRODUCT TO CART
// ========================================

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  saveCart();
  renderCart();

  alert(product.name + " added to your shopping cart!");
}

// ========================================
// CHANGE PRODUCT QUANTITY
// ========================================

function changeQuantity(productId, change) {
  const item = cart.find(product => product.id === productId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== productId);
  }

  saveCart();
  renderCart();
}

// ========================================
// REMOVE PRODUCT
// ========================================

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
}

// ========================================
// CLEAR CART
// ========================================

function clearCart() {
  if (cart.length === 0) return;

  if (confirm("Are you sure you want to clear your shopping cart?")) {
    cart = [];
    saveCart();
    renderCart();
  }
}

// ========================================
// DISPLAY SHOPPING CART
// ========================================

function renderCart() {
  const cartItems = document.getElementById("cartItems");

  if (!cartItems) return;

  cartItems.innerHTML = "";

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartCount").textContent =
    `${totalQuantity} item${totalQuantity === 1 ? "" : "s"}`;

  document.getElementById("totalItems").textContent = totalQuantity;

  document.getElementById("cartTotal").textContent =
    formatPrice(totalAmount);

  const checkoutBtn = document.getElementById("checkoutBtn");
  const clearBtn = document.getElementById("clearCartBtn");

  checkoutBtn.disabled = cart.length === 0;
  clearBtn.disabled = cart.length === 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <p class="empty-cart">
        Your shopping cart is empty.
        Start shopping to add your favourites!
      </p>
    `;
    return;
  }

  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("div");
    info.className = "cart-product-info";

    const name = document.createElement("h3");
    name.textContent = item.name;

    const price = document.createElement("p");
    price.textContent = formatPrice(item.price) + " each";

    const subtotal = document.createElement("strong");
    subtotal.textContent =
      formatPrice(item.price * item.quantity);

    info.append(name, price, subtotal);

    const controls = document.createElement("div");
    controls.className = "quantity-controls";

    const decrease = document.createElement("button");
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", "Decrease quantity");
    decrease.addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    const quantity = document.createElement("span");
    quantity.textContent = item.quantity;

    const increase = document.createElement("button");
    increase.textContent = "+";
    increase.setAttribute("aria-label", "Increase quantity");
    increase.addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.className = "remove-item";
    remove.addEventListener("click", () => {
      removeFromCart(item.id);
    });

    controls.append(decrease, quantity, increase);

    row.append(info, controls, remove);
    cartItems.appendChild(row);
  });
}

// ========================================
// WHATSAPP CHECKOUT
// ========================================


function checkout() {
  if (!cart.length) {
    alert("Your shopping cart is empty.");
    return;
  }

  const customerName = prompt("Please enter your full name:");
  if (!customerName || !customerName.trim()) {
    alert("Please enter your name.");
    return;
  }

  const customerPhone = prompt("Please enter your phone number:");
  if (!customerPhone || !customerPhone.trim()) {
    alert("Please enter your phone number.");
    return;
  }

  const deliveryAddress = prompt("Please enter your delivery address:");
  if (!deliveryAddress || !deliveryAddress.trim()) {
    alert("Please enter your delivery address.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  let orderMessage =
    `HELLO JENBEAUTY! 🛍️\n\n` +
    `NEW CUSTOMER ORDER\n\n` +
    `Customer: ${customerName.trim()}\n` +
    `Phone: ${customerPhone.trim()}\n` +
    `Delivery Address: ${deliveryAddress.trim()}\n\n` +
    `ORDER DETAILS:\n`;

  cart.forEach((item, index) => {
    orderMessage +=
      `\n${index + 1}. ${item.name}\n` +
      `Quantity: ${item.quantity}\n` +
      `Unit Price: ${formatPrice(item.price)}\n` +
      `Subtotal: ${formatPrice(item.price * item.quantity)}\n`;
  });

  orderMessage +=
    `\nTOTAL ITEMS: ${totalQuantity}\n` +
    `TOTAL AMOUNT: ${formatPrice(total)}\n\n` +
    `Please confirm product availability, delivery charges and payment instructions.\n\n` +
    `Thank you for shopping with JenBeauty!`;

  const number = WHATSAPP_NUMBER.replace(/\D/g, "");

  if (!/^234\d{10}$/.test(number)) {
    alert("The JenBeauty WhatsApp number is incorrect.");
    return;
  }

  const whatsappURL =
    "https://wa.me/" + number +
    "?text=" + encodeURIComponent(orderMessage);

  // Open WhatsApp in the current browser tab
  window.location.assign(whatsappURL);
}

// ========================================
// SEARCH AND CATEGORY FILTER
// ========================================

let activeCategory = "All";

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  searchInput.addEventListener("input", () => {
    displayProducts(activeCategory, searchInput.value);
  });
}

document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(btn => {
      btn.classList.remove("selected");
    });

    button.classList.add("selected");
    activeCategory = button.dataset.category;

    displayProducts(activeCategory, searchInput?.value || "");
  });
});

// ========================================
// CART BUTTONS
// ========================================

document.getElementById("checkoutBtn")?.addEventListener(
  "click", checkout
);

document.getElementById("clearCartBtn")?.addEventListener(
  "click", clearCart
);

// ========================================
// CONTACT FORM
// ========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      alert("Please complete all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const enquiry =
      `Hello JenBeauty!\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiry)}`,
      "_blank"
    );

    document.getElementById("formMessage").textContent =
      "Your enquiry is ready to send via WhatsApp.";

    contactForm.reset();
  });
}

// ========================================
// CONTACT WHATSAPP
// ========================================

const contactWhatsApp =
  document.getElementById("contactWhatsApp");

if (contactWhatsApp) {
  contactWhatsApp.href = `https://wa.me/${WHATSAPP_NUMBER}`;
}

// ========================================
// INITIALISE WEBSITE
// ========================================

displayProducts();
renderCart();
