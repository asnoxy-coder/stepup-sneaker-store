// Product page: photo gallery, quantity picker and purchase. The product comes from the ?id= URL parameter.
const root = document.getElementById('product');
const product = getProductById(new URLSearchParams(location.search).get('id'));

function renderProduct() {
  if (!product) {
    root.innerHTML = '<p class="not-found">Product not found. <a href="index.html">Back to catalog</a></p>';
    return;
  }

  document.title = `${product.name} — STEPUP`;
  const available = getAvailable(product);

  root.innerHTML = `
    <div class="product-gallery">
      <div class="product-main glass">
        <img id="main-image" src="${product.images[0].src}" alt="${product.images[0].alt}">
      </div>
      <div class="product-thumbs">
        ${product.images.map((image, index) => `
          <button class="thumb glass ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="${image.alt}">
            <img src="${image.src}" alt="">
          </button>`).join('')}
      </div>
    </div>
    <div class="product-info">
      <h1>${product.name}</h1>
      <p class="price">${formatPrice(product.price)}</p>
      <p class="stock ${available ? '' : 'out'}">${available ? `In stock: ${available}` : 'Out of stock'}</p>
      <div class="qty-row">
        <label for="qty-input">Quantity</label>
        <div class="qty">
                  <button id="qty-minus" aria-label="Decrease">−</button>
          <input id="qty-input" type="number" min="1" max="${available}" value="1" ${available ? '' : 'disabled'}>
          <button id="qty-plus" aria-label="Increase">+</button>
        </div>
      </div>
      <p class="total">Total: <strong id="total"></strong></p>
      <button id="buy-btn" class="buy-btn" ${available ? '' : 'disabled'}>Buy</button>
      <p id="message" class="message" role="status"></p>
    </div>`;

  bindEvents();
  updateTotal();
}

function getQuantity() {
  const input = document.getElementById('qty-input');
  const max = getAvailable(product);
  const value = Math.floor(Number(input.value)) || 1;
  const quantity = Math.min(Math.max(value, 1), Math.max(max, 1));
  input.value = quantity;
  return quantity;
}

function updateTotal() {
  document.getElementById('total').textContent = formatPrice(product.price * getQuantity());
}

function bindEvents() {
  const input = document.getElementById('qty-input');

  document.querySelectorAll('.thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const image = product.images[thumb.dataset.index];
      const main = document.getElementById('main-image');
      main.src = image.src;
      main.alt = image.alt;
      document.querySelector('.thumb.active').classList.remove('active');
      thumb.classList.add('active');
    });
  });

  document.getElementById('qty-minus').addEventListener('click', () => {
    input.value = getQuantity() - 1;
    updateTotal();
  });
  document.getElementById('qty-plus').addEventListener('click', () => {
    input.value = getQuantity() + 1;
    updateTotal();
  });
  input.addEventListener('input', updateTotal);

  document.getElementById('buy-btn').addEventListener('click', () => {
    const quantity = getQuantity();
    const message = document.getElementById('message');
    if (buyProduct(product.id, quantity)) {
      renderProduct();
      const done = document.getElementById('message');
      done.textContent = `Thank you for your purchase! Bought: ${quantity} for ${formatPrice(product.price * quantity)}`;
      done.className = 'message ok';
    } else {
      message.textContent = 'Not enough stock available';
      message.className = 'message error';
    }
  });
}

renderProduct();
updateCartBadge();
