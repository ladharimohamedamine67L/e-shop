const products = [
  {
    id: 1,
    name: 'Veste Tailleur Noir',
    category: 'Vêtements',
    price: 189.99,
    description: 'Veste élégante à coupe ajustée, idéale pour une tenue chic et moderne.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Robe Satinée Champagne',
    category: 'Nouveautés',
    price: 149.99,
    description: 'Robe fluide en satin, parfait pour les soirées et événements raffinés.',
    image: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Sac Bandoulière Or',
    category: 'Accessoires',
    price: 99.99,
    description: 'Sac compact avec détails métalliques, idéal pour un look sophistiqué.',
    image: 'https://images.unsplash.com/photo-1521156998288-7064ba38ae6d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Chemise blanche premium',
    category: 'Vêtements',
    price: 79.99,
    description: 'Chemise en coton premium, confortable et facile à associer.',
    image: 'https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Bottes en cuir noir',
    category: 'Nouveautés',
    price: 219.99,
    description: 'Bottes haut de gamme avec semelle robuste et finition impeccable.',
    image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80',
  },
];

const cartKey = 'luxuryModeCart';

const getCart = () => {
  const saved = localStorage.getItem(cartKey);
  return saved ? JSON.parse(saved) : [];
};

const saveCart = (cart) => {
  localStorage.setItem(cartKey, JSON.stringify(cart));
};

const addToCart = (productId) => {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (item) {
    item.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  alert('Produit ajouté au panier');
};

const formatPrice = (value) => value.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' });

const renderProductCard = (product) => {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p>${product.category}</p>
    <p class="product-price">${formatPrice(product.price)}</p>
    <div class="product-actions">
      <button class="button button-primary" data-add="${product.id}">Ajouter au panier</button>
      <a class="button button-outline" href="product-details.html?id=${product.id}">Voir détails</a>
    </div>
  `;
  return card;
};

const renderProducts = (productList, container) => {
  if (!container) return;
  container.innerHTML = '';
  productList.forEach((product) => {
    container.append(renderProductCard(product));
  });
};

const handleProductActions = () => {
  document.addEventListener('click', (event) => {
    const addButton = event.target.closest('[data-add]');
    if (!addButton) return;
    const productId = Number(addButton.dataset.add);
    addToCart(productId);
  });
};

const getProductFromUrl = () => {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get('id'));
};

const renderDetailPage = () => {
  const productId = getProductFromUrl();
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const imageContainer = document.querySelector('.product-image');
  const infoContainer = document.querySelector('.product-info');
  if (imageContainer && infoContainer) {
    imageContainer.innerHTML = `<img src="${product.image}" alt="${product.name}" />`;
    infoContainer.querySelector('#detailName').textContent = product.name;
    infoContainer.querySelector('#detailCategory').textContent = product.category;
    infoContainer.querySelector('#detailDescription').textContent = product.description;
    infoContainer.querySelector('#detailPrice').textContent = formatPrice(product.price);
    infoContainer.querySelector('#detailAddButton').addEventListener('click', () => {
      addToCart(product.id);
    });
  }
};

const renderCartPage = () => {
  const cartItems = getCart();
  const cartContainer = document.getElementById('cartItems');
  const cartQuantity = document.getElementById('cartQuantity');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartContainer || !cartQuantity || !cartTotal) return;

  cartContainer.innerHTML = '';

  let total = 0;
  let quantity = 0;

  if (cartItems.length === 0) {
    cartContainer.innerHTML = '<p>Votre panier est vide.</p>';
  }

  cartItems.forEach((entry) => {
    const product = products.find((item) => item.id === entry.id);
    if (!product) return;

    const itemTotal = product.price * entry.quantity;
    total += itemTotal;
    quantity += entry.quantity;

    const item = document.createElement('article');
    item.className = 'cart-item';
    item.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="cart-item-info">
        <h3>${product.name}</h3>
        <p>${formatPrice(product.price)}</p>
      </div>
      <div class="cart-item-actions">
        <label for="qty-${entry.id}" class="sr-only">Quantité</label>
        <input id="qty-${entry.id}" type="number" min="1" value="${entry.quantity}" data-qty="${entry.id}" />
        <button class="button button-secondary" data-remove="${entry.id}">Supprimer</button>
      </div>
    `;
    cartContainer.append(item);
  });

  cartQuantity.textContent = quantity;
  cartTotal.textContent = formatPrice(total);
};

const updateCartItem = (productId, quantity) => {
  const cart = getCart();
  const itemIndex = cart.findIndex((entry) => entry.id === productId);
  if (itemIndex === -1) return;
  if (quantity <= 0) {
    cart.splice(itemIndex, 1);
  } else {
    cart[itemIndex].quantity = quantity;
  }
  saveCart(cart);
  renderCartPage();
};

const handleCartActions = () => {
  document.addEventListener('input', (event) => {
    const input = event.target.closest('[data-qty]');
    if (!input) return;
    const productId = Number(input.dataset.qty);
    const quantity = Math.max(1, Number(input.value));
    updateCartItem(productId, quantity);
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove]');
    if (!button) return;
    const productId = Number(button.dataset.remove);
    updateCartItem(productId, 0);
  });
};

const handleSearchAndFilter = () => {
  const searchInput = document.getElementById('searchBar');
  const categorySelect = document.getElementById('categoryFilter');
  const productGrid = document.getElementById('productGrid');

  if (!productGrid || !searchInput || !categorySelect) return;

  const applyFilters = () => {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categorySelect.value;

    const filteredProducts = products.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchValue) || product.description.toLowerCase().includes(searchValue);
      const matchesCategory = categoryValue === 'all' || product.category === categoryValue;
      return matchesSearch && matchesCategory;
    });

    renderProducts(filteredProducts, productGrid);
  };

  searchInput.addEventListener('input', applyFilters);
  categorySelect.addEventListener('change', applyFilters);
  applyFilters();
};

const init = () => {
  const featuredGrid = document.getElementById('featuredGrid');
  const productGrid = document.getElementById('productGrid');

  if (featuredGrid) {
    renderProducts(products.slice(0, 4), featuredGrid);
  }

  if (productGrid) {
    handleSearchAndFilter();
  }

  if (document.querySelector('.product-detail-page')) {
    renderDetailPage();
  }

  if (document.querySelector('.cart-page')) {
    renderCartPage();
  }

  handleProductActions();
  handleCartActions();
};

window.addEventListener('DOMContentLoaded', init);
