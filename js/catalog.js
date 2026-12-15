// Home page: renders product cards; clicking a card opens product.html?id=...
// The optional query filters cards by name (used by the header search).
function renderCatalog(query = '') {
  const container = document.getElementById('products');
  const normalized = query.trim().toLowerCase();
  const visible = products.filter((product) => product.name.toLowerCase().includes(normalized));

  if (visible.length === 0) {
    container.innerHTML = '<p class="empty-results">No sneakers match your search.</p>';
    return;
  }

  container.innerHTML = visible.map((product) => {
    const available = getAvailable(product);
    return `
        <a class="card" href="product.html?id=${encodeURIComponent(product.id)}">
          <div class="photo">
            <img src="${product.images[0].src}" alt="${product.images[0].alt}">
          </div>
          <div class="card-details">
          <h3>${product.name}</h3>
          <div class="bottom">
            <span class="price">${formatPrice(product.price)}</span>
            <span class="stock ${available ? '' : 'out'}">${available ? 'In stock' : 'Out of stock'}</span>
          </div>
          </div>
        </a>
      `;
  }).join('');
}

renderCatalog();
updateCartBadge();

if (searchInput) {
  searchInput.addEventListener('input', () => renderCatalog(searchInput.value));
}
