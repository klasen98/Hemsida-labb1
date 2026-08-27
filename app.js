
const productList = document.getElementById("productList");
let products = [];

const cartData = {};
const cart = document.getElementById('cart');
const cartToggle = document.getElementById('cartToggle');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');

cartToggle.addEventListener('click', () => {
  cart.classList.remove('cartHidden');
});

cartClose.addEventListener('click', () => {
  cart.classList.add('cartHidden');
});



async function loadProducts() {
  try {
    const response = await fetch('./products.json');

    if(!response.ok) {
      throw new Error('Kan inte hämta produkter')
    }

    products = await response.json();
    renderProducts(products);

  } catch (error) {
    console.error('Fel vid hämtning av produkter:', error);
  }
}

function renderProducts(products) {
  productList.textContent = '';

  products.forEach(product => {
    const article = document.createElement('article');
    article.classList.add('produkt-skor');

    if (product.badge) {
      const badge = document.createElement('span');
      badge.classList.add('badge');
      if (product.badge === 'Rea') badge.classList.add('badge-rea');
      if (product.badge === 'Populär') badge.classList.add('badge-popu');
      badge.textContent = product.badge;
      article.appendChild(badge);
    }

    const img = document.createElement('img');
    img.src = product.image;
    img.alt = product.imageAlt;
    article.appendChild(img);

    const brand = document.createElement('h2');
    brand.textContent = product.brand;
    article.appendChild(brand);

    const name = document.createElement('h3');
    name.textContent = product.name;
    article.appendChild(name);

    const description = document.createElement('p');
    description.textContent = product.description;
    article.appendChild(description);

    const price = document.createElement('p');
    price.classList.add('price');
    price.textContent = `${product.price} kr`;
    article.appendChild(price);

    const buyRow = document.createElement('div');
    buyRow.classList.add('buy-row');

    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.classList.add('qty-input');
    qtyInput.value = 1;
    qtyInput.min = 1;
    buyRow.appendChild(qtyInput);

    const buyButton = document.createElement('button');
    buyButton.classList.add('buyButton');
    buyButton.dataset.name = product.name;
    buyButton.textContent = 'Lägg i varukorg';
    buyRow.appendChild(buyButton);

    article.appendChild(buyRow);
    productList.appendChild(article);

    buyButton.addEventListener('click', () => {
      const qty = parseInt(qtyInput.value) || 1;

      if (cartData[product.name]) {
        cartData[product.name] += qty;
      } else {
        cartData[product.name] = qty;
      }

      renderCart();
      alert(`Vara lagd i varukorg: ${product.name} (${qty} st)`);
    });
  });
}

function renderCart() {
  cartItems.textContent = '';

  Object.keys(cartData).forEach(productName => {
    const li = document.createElement('li');
    li.textContent = `${productName} – ${cartData[productName]} st`;
    cartItems.appendChild(li);
  });
}

loadProducts();

