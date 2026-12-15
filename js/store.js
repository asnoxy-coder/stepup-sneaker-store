// Shared store logic: purchases in localStorage, product stock and the cart counter in the header.
const PURCHASES_KEY = 'stepup-purchases';
const search = document.querySelector(".search");
const searchBtn = document.querySelector("#searchBtn");
const searchInput = document.querySelector("#searchInput");
// Delegation: cards are created later in catalog.js, and other pages have no .header/nav.
document.addEventListener("mousemove", (e) => {
  const el = e.target.closest(".card, #header, .header");
  if (!el) return;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--x", (e.clientX - rect.left) + "px");
  el.style.setProperty("--y", (e.clientY - rect.top) + "px");
});

function loadPurchases() {
  try {
    return JSON.parse(localStorage.getItem(PURCHASES_KEY)) || {};
  } catch {
    return {};
  }
}

function getProductById(id) {
  return products.find((product) => product.id === id);
}

function getAvailable(product) {
  return Math.max(0, product.inStock - (loadPurchases()[product.id] || 0));
}

function buyProduct(id, quantity) {
  const product = getProductById(id);
  if (!product || quantity < 1 || quantity > getAvailable(product)) return false;

  const purchases = loadPurchases();
  purchases[id] = (purchases[id] || 0) + quantity;
  localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
  updateCartBadge();
  return true;
}

function formatPrice(value) {
  return value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const total = Object.values(loadPurchases()).reduce((sum, qty) => sum + qty, 0);
  badge.textContent = total;
  badge.hidden = total === 0;
}

if (searchBtn && search && searchInput) {
  searchBtn.addEventListener("click", () => {
    search.classList.toggle("open");
    searchBtn.setAttribute("aria-expanded", String(search.classList.contains("open")));
    if (search.classList.contains("open")) {
      searchInput.focus();
    }
  });
}