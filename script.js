let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}
function addToCart(name, price, image) {
  const existing = cart.find(item => item.name === name);
  if (existing) existing.qty += 1;
  else cart.push({ name, price, image, qty: 1 });
  saveCart();
  alert(name + " added to cart");
}
async function loadProducts() {
  const res = await fetch("products.json");
  allProducts = await res.json();
  renderProducts(allProducts);
}
function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";
  products.forEach(product => {
    const badgeClass = product.badge === "us" ? "us" : "china";
    const badgeText = product.badge === "us" ? "Ships From US - Fast" : "Ships From China";
    const stars = "★".repeat(product.stars) + "☆".repeat(5 - product.stars);
    grid.innerHTML += `
      <a href="product.html?id=${product.id}" class="product-link">
        <div class="product-card">
          <div class="badge ${badgeClass}">${badgeText}</div>
          <img src="${product.image}" alt="${product.title}">
          <h3 class="title">${product.title}</h3>
          <div class="price">$${product.price.toFixed(2)}</div>
          <div class="stars">${stars} <span>(${product.reviews})</span></div>
          <button class="add-btn" onclick="event.preventDefault(); addToCart('${product.title}', ${product.price}, '${product.image}')">Add to Cart</button>
        </div>
      </a>
    `;
  });
}
function filterAisle(aisle) {
  document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");
  if (aisle === "all") renderProducts(allProducts);
  else renderProducts(allProducts.filter(p => p.aisle === aisle));
}
function toggleMenu() {
  document.getElementById("aisleNav").classList.toggle("show");
}
updateCartCount();
loadProducts();

const aisles = ["All","Women","Men","Unisex","Kids","Shoes","Home","Tech","Sports","Décor","Beauty","Pet","Office","Tools","Jewelry","Toys","Car Parts","Garden","Grocery","Health","Bath","Cleaning","Furniture","Wedding","Phones","Computers","Audio","Activewear","Bags","Baby","Party"];

function buildFilters() {
  const container = document.getElementById("aisleFilters");
  if (!container) return;
  container.innerHTML = aisles.map(a => 
    `<button onclick="filterAisle('${a === "All" ? "all" : a}')" class="filter-btn${a === "All" ? " active" : ""}">${a}</button>`
  ).join("");
}
buildFilters();
document.querySelector(".search-btn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase().trim();
  if (!query) {
    renderProducts(allProducts);
    return;
  }
  const filtered = allProducts.filter(p =>
    p.title.toLowerCase().includes(query) ||
    p.aisle.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});

document.getElementById("searchInput").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    document.querySelector(".search-btn").click();
  }
});
