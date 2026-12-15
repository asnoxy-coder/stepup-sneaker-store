const items = document.getElementById("items");
const totalPriceElement = document.getElementById("total-price");
const itemCount = document.getElementById("item-count");
const summaryCount = document.getElementById("summary-count");

function cancelCart(id) {
  const purchases = loadPurchases();
  delete purchases[id];
  localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));
  updateCart();
}

function updateCart() {
  const purchases = loadPurchases();
  const cartItems = products
    .map((product) => ({ product, quantity: Number(purchases[product.id]) }))
    .filter(({ quantity }) => Number.isSafeInteger(quantity) && quantity > 0);

  items.replaceChildren();

  if (cartItems.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-cart";
    const heading = document.createElement("h3");
    heading.textContent = "Your cart is empty";
    const description = document.createElement("p");
    description.textContent = "Pick a pair from the catalog to add it here.";
    const link = document.createElement("a");
    link.href = "index.html#catalog";
    link.textContent = "Go to catalog →";
    empty.append(heading, description, link);
    items.appendChild(empty);
  }

  cartItems.forEach(({ product, quantity }) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    const productUrl = `product.html?id=${encodeURIComponent(product.id)}`;
    const imageLink = document.createElement("a");
    imageLink.className = "item-image";
    imageLink.href = productUrl;
    imageLink.tabIndex = -1;
    imageLink.setAttribute("aria-hidden", "true");
    const image = document.createElement("img");
    image.src = product.images[0].src;
    image.alt = "";
    imageLink.appendChild(image);

    const info = document.createElement("div");
    info.className = "item-info";
    const name = document.createElement("a");
    name.className = "item-name";
    name.href = productUrl;
    name.textContent = product.name;
    const count = document.createElement("span");
    count.className = "item-quantity";
    count.textContent = `Quantity: ${quantity}`;
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent =     "Remove";
        removeButton.setAttribute("aria-label", `Remove ${product.name} from cart`);
    removeButton.addEventListener("click", () => cancelCart(product.id));
    info.append(name, count, removeButton);

    const price = document.createElement("strong");
    price.className = "item-price";
    price.textContent = formatPrice(product.price * quantity);
    row.append(imageLink, info, price);
    items.appendChild(row);
  });

  const quantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  itemCount.textContent = `${quantity} ${quantity === 1 ? "item" : "items"}`;
  summaryCount.textContent = `${quantity}`;
  totalPriceElement.textContent = formatPrice(total);
  updateCartBadge();
}

updateCart();
