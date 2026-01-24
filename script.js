const products = [
  // Fashion
  { id: 1, name: "Men T-Shirt", price: 899, category: "Fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab" },
  { id: 2, name: "jacket", price: 1699, category: "Fashion", image: "https://images.unsplash.com/photo-1520975916090-3105956dac38" },
  { id: 3, name: "Jeans", price: 2499, category: "Fashion", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246" },
  { id: 4, name: "Casual Shoes", price: 2999, category: "Fashion", image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77" },

  // Electronics
  { id: 5, name: "Laptop", price: 55000, category: "Electronics", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8" },
  { id: 6, name: "Smartphone", price: 18000, category: "Electronics", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
  { id: 7, name: "Wireless Earbuds", price: 3999, category: "Electronics", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df" },
  { id: 8, name: "Smart Watch", price: 6999, category: "Electronics", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30" },

  // Home
  { id: 9, name: "Table Lamp", price: 2199, category: "Home", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c" },
  { id: 10, name: "wooden chair", price: 1499, category: "Home", image: "https://images.unsplash.com/photo-1503602642458-232111445657" },
  { id: 11, name: "Sofa Cushion", price: 899, category: "Home", image: "https://images.unsplash.com/photo-1582582494700-7d37cfd6f2c5" },

  // Fitness
  { id: 12, name: "Yoga Mat", price: 999, category: "Fitness", image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e" },
  { id: 13, name: "Resistance Bands", price: 799, category: "Fitness", image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1" },
  { id: 14, name: "Kettlebell", price: 1999, category: "Fitness", image: "https://images.unsplash.com/photo-1517960413843-0aee8e2d471c" },

  // Accessories
  { id: 15, name: "Sunglasses", price: 1299, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083" },
  { id: 16, name: "Wrist Watch", price: 4999, category: "Accessories", image: "https://images.unsplash.com/photo-1518544887873-7e6c6d9c1d77" },
  { id: 17, name: "Cap", price: 699, category: "Accessories", image: "https://images.unsplash.com/photo-1528701800489-20be3c1a6f3a" }
];

let cart = [];
let currentCategory = "All";

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalEl = document.getElementById("total");
const searchInput = document.getElementById("search");

function displayProducts(items) {
  productList.innerHTML = "";
  items.forEach(p => {
    productList.innerHTML += `
      <div class="product">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

displayProducts(products);

function filterCategory(category) {
  currentCategory = category;
  applyFilters();
}

searchInput.addEventListener("input", applyFilters);

function applyFilters() {
  const text = searchInput.value.toLowerCase();
  const filtered = products.filter(p =>
    (currentCategory === "All" || p.category === currentCategory) &&
    p.name.toLowerCase().includes(text)
  );
  displayProducts(filtered);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);
  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price * item.qty;
    cartItems.innerHTML += `
      <div class="cart-item">
        ${item.name} (${item.qty})
        <button onclick="changeQty(${item.id}, -1)">−</button>
      </div>
    `;
  });
  totalEl.textContent = total;
}

function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  item.qty += change;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function showCheckout() {
  document.getElementById("checkout").classList.toggle("hidden");
}

function placeOrder() {
  alert("Order placed successfully!");
  cart = [];
  updateCart();
  document.getElementById("checkout").classList.add("hidden");
}
