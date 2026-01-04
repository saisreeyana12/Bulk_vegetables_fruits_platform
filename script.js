// Expanded product list with icons
const products = [
  { name: "Tomato", price: 20, icon: "🍅" },
  { name: "Potato", price: 15, icon: "🥔" },
  { name: "Apple", price: 120, icon: "🍎" },
  { name: "Banana", price: 40, icon: "🍌" },
  { name: "Carrot", price: 30, icon: "🥕" },
  { name: "Onion", price: 25, icon: "🧅" },
  { name: "Grapes", price: 60, icon: "🍇" },
  { name: "Mango", price: 100, icon: "🥭" },
  { name: "Orange", price: 50, icon: "🍊" },
  { name: "Pineapple", price: 80, icon: "🍍" },
  { name: "Watermelon", price: 30, icon: "🍉" },
  { name: "Papaya", price: 45, icon: "🍈" },
  { name: "Cucumber", price: 20, icon: "🥒" },
  { name: "Chili", price: 90, icon: "🌶️" },
  { name: "Corn", price: 35, icon: "🌽" },
  { name: "Peas", price: 70, icon: "🫛" },
  { name: "Strawberry", price: 150, icon: "🍓" },
  { name: "Lemon", price: 60, icon: "🍋" },
  { name: "Garlic", price: 110, icon: "🧄" },
  { name: "Ginger", price: 95, icon: "🫚" }
];


// Load products
const productDiv = document.getElementById("products");
productDiv.innerHTML = "";

products.forEach(p => {
  productDiv.innerHTML += `
    <div class="product-card">
      <span class="product-icon">${p.icon}</span>
      <div>
        ${p.name}<br>
        ₹${p.price} / kg
      </div>
    </div>
  `;
});


// Initialize storage
if (!localStorage.orders) {
  localStorage.orders = JSON.stringify([]);
}


// Place order
function placeOrder() {
  const orders = JSON.parse(localStorage.orders);

  const order = {
    id: orders.length + 1,
    buyer: buyerName.value,
    product: productName.value,
    quantity: quantity.value,
    address: address.value,
    status: "Pending"
  };

  orders.push(order);
  localStorage.orders = JSON.stringify(orders);

  orderMsg.innerText = "Order placed successfully! Order ID: " + order.id;
  loadAdminOrders();
}
// Slideshow images
const images = [
  "https://freshindiaorganics.com/cdn/shop/files/FIO_Banner3_2.jpg?v=1632811141", // fruits
  "https://freshindiaorganics.com/cdn/shop/files/FIO_Banner3_1.jpg?v=1632811191" // vegetables
];

let index = 0;
const slideImg = document.getElementById("slideshow");

// Change image every 2 seconds
setInterval(() => {
  index = (index + 1) % images.length;
  slideImg.src = images[index];
}, 2000);


// Track order
function trackOrder() {
  const orders = JSON.parse(localStorage.orders);
  const order = orders.find(o => o.id == orderId.value);

  trackMsg.innerText = order
    ? `Order Status: ${order.status}`
    : "Order not found";
}

// Admin orders
function loadAdminOrders() {
  const orders = JSON.parse(localStorage.orders);
  const adminDiv = document.getElementById("adminOrders");
  adminDiv.innerHTML = "";

  orders.forEach(o => {
    adminDiv.innerHTML += `
      <div class="order-card">
        <b> Order ID:</b> ${o.id}<br>
        <b> Buyer:</b> ${o.buyer}<br>
        Product: ${o.product}<br>
        Quantity: ${o.quantity}<br>
        Address: ${o.address}<br>
        Status: ${o.status}<br>
        ${o.status === "Pending"
          ? `<button onclick="markDelivered(${o.id})">Mark Delivered</button>`
          : `<span style="color:green;font-weight:bold;">Delivered</span>`}
      </div>
    `;
  });
}

// Update status
function markDelivered(id) {
  const orders = JSON.parse(localStorage.orders);
  const order = orders.find(o => o.id === id);
  order.status = "Delivered";
  localStorage.orders = JSON.stringify(orders);
  loadAdminOrders();
}

// Initial load
loadAdminOrders();
