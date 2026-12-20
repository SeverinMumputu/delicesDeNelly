/* ==========================================================
   LES DÉLICES DE NELLY — interactions de la boutique
   Les prix sont volontairement laissés à null tant que la
   carte tarifaire officielle n'a pas été communiquée.
   ========================================================== */

const products = [
  {
    id: "plat-poulet",
    name: "Poulet à la congolaise",
    category: "plats",
    categoryLabel: "Plat congolais",
    description: "Une proposition de plat généreux aux saveurs du pays.",
    price: null,
    image: "https://tb-static.uber.com/prod/image-proc/processed_images/08595ab6f4840f08c4a4eac4c083d4cc/0e8f477e8f858732b95bd74b5e07a538.jpeg",
    alt: "Assortiment de plats cuisinés d'inspiration congolaise"
  },
  {
    id: "plat-poisson",
    name: "Poisson braisé",
    category: "plats",
    categoryLabel: "Plat congolais",
    description: "Une suggestion de spécialité à partager.",
    price: null,
    image: "https://rs-menus-api.roocdn.com/images/0d3aee69-c221-4ad0-894c-238c92f76b05/image.jpeg?fit=crop&height=630&width=1200",
    alt: "Poisson grillé accompagné de garnitures"
  },
  {
    id: "plat-pondu",
    name: "Pondu maison",
    category: "plats",
    categoryLabel: "Plat congolais",
    description: "Une idée de recette traditionnelle à retrouver à la carte.",
    price: null,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    alt: "Plat cuisiné avec des légumes et des accompagnements"
  },
  {
    id: "samoussa-viande",
    name: "Samoussa à la viande",
    category: "samoussas",
    categoryLabel: "Samoussa",
    description: "Une farce savoureuse dans une enveloppe croustillante.",
    price: null,
    image: "https://naantandoori.net/assets/images/menu/Starters/Chicken%20Samosa.png",
    alt: "Samoussas dorés et croustillants"
  },
  {
    id: "samoussa-poisson",
    name: "Samoussa au poisson",
    category: "samoussas",
    categoryLabel: "Samoussa",
    description: "Une déclinaison marine, délicate et gourmande.",
    price: null,
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85",
    alt: "Petit chausson croustillant garni"
  },
  {
    id: "samoussa-poulet",
    name: "Samoussa au poulet",
    category: "samoussas",
    categoryLabel: "Samoussa",
    description: "Une valeur sûre pour vos pauses gourmandes.",
    price: null,
    image: "https://naantandoori.net/assets/images/menu/Starters/Chicken%20Samosa.png",
    alt: "Samoussas au poulet"
  },
  {
    id: "gateaux-assortis",
    name: "Petits gâteaux assortis",
    category: "patisserie",
    categoryLabel: "Pâtisserie",
    description: "De petites douceurs à présenter et à partager.",
    price: null,
    image: "https://www.kff.co.uk/images_products/HD_15499_3838b375fde7ee2328af43b23996d3f6.jpg",
    alt: "Assortiment de petits gâteaux décorés"
  },
  {
    id: "mini-cakes",
    name: "Mini cakes douceur",
    category: "patisserie",
    categoryLabel: "Pâtisserie",
    description: "Une touche sucrée pour les pauses et les célébrations.",
    price: null,
    image: "https://img1.wsimg.com/isteam/ip/7bdb07e3-050f-4ddb-821b-3a28002e7d29/IMG_1005.jpeg",
    alt: "Petits gâteaux glacés"
  }
];

const state = {
  filter: "all",
  search: "",
  cart: loadCart()
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const productGrid = $("#product-grid");
const cartDrawer = $("#cart-drawer");
const drawerBackdrop = $("#drawer-backdrop");
const paymentNotice = $("#payment-notice");

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("delicesNellyCart") || "{}");
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem("delicesNellyCart", JSON.stringify(state.cart));
  } catch (error) {
    console.warn("Le panier ne peut pas être mémorisé sur cet appareil.", error);
  }
}

function priceLabel(price) {
  if (typeof price !== "number" || !Number.isFinite(price)) return "Prix à confirmer";
  return `${new Intl.NumberFormat("fr-FR").format(price)} FC`;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function getVisibleProducts() {
  return products.filter((product) => {
    const categoryMatches = state.filter === "all" || product.category === state.filter;
    const query = state.search.trim().toLocaleLowerCase("fr");
    const searchMatches = !query || `${product.name} ${product.description} ${product.categoryLabel}`.toLocaleLowerCase("fr").includes(query);
    return categoryMatches && searchMatches;
  });
}

function renderProducts() {
  const visibleProducts = getVisibleProducts();
  if (!visibleProducts.length) {
    productGrid.innerHTML = '<div class="no-results">Aucun produit ne correspond à votre recherche.</div>';
    return;
  }

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt)}" loading="lazy">
        <span class="product-category">${escapeHTML(product.categoryLabel)}</span>
      </div>
      <div class="product-body">
        <h3>${escapeHTML(product.name)}</h3>
        <p class="product-description">${escapeHTML(product.description)}</p>
        <div class="product-bottom">
          <span class="product-price">${priceLabel(product.price)}</span>
          <button class="add-button" type="button" data-add="${escapeHTML(product.id)}" aria-label="Ajouter ${escapeHTML(product.name)} au panier">+</button>
        </div>
      </div>
    </article>
  `).join("");

  attachImageFallbacks(productGrid);
}

function attachImageFallbacks(root = document) {
  $$('img', root).forEach((image) => {
    if (image.dataset.fallbackReady) return;
    image.dataset.fallbackReady = "true";
    image.addEventListener("error", () => {
      image.parentElement?.classList.add("image-fallback");
    }, { once: true });
  });
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({ product: products.find((item) => item.id === id), quantity }))
    .filter((entry) => entry.product && Number.isInteger(entry.quantity) && entry.quantity > 0);
}

function cartQuantity() {
  return cartEntries().reduce((total, entry) => total + entry.quantity, 0);
}

function renderCart() {
  const entries = cartEntries();
  const total = cartQuantity();
  $("#cart-count").textContent = total;
  $("#mobile-cart-count").textContent = total;
  $("#drawer-count").textContent = `(${total})`;
  $("#cart-quantity-summary").textContent = total;
  $("#drawer-footer").hidden = entries.length === 0;

  if (!entries.length) {
    $("#cart-items").innerHTML = `
      <div class="empty-cart">
        <span class="empty-cart-icon">＋</span>
        <h3>Votre panier est vide</h3>
        <p>Quelques bonnes choses vous attendent dans notre carte.</p>
        <button class="button button-dark" id="continue-shopping" type="button">Voir la carte</button>
      </div>`;
    return;
  }

  $("#cart-items").innerHTML = entries.map(({ product, quantity }) => `
    <article class="cart-item">
      <div class="cart-item-image"><img src="${escapeHTML(product.image)}" alt="" loading="lazy"></div>
      <div>
        <h3>${escapeHTML(product.name)}</h3>
        <small>${priceLabel(product.price)}</small>
        <div class="quantity-control" aria-label="Quantité de ${escapeHTML(product.name)}">
          <button type="button" data-quantity="${product.id}" data-delta="-1" aria-label="Retirer un article">−</button>
          <span>${quantity}</span>
          <button type="button" data-quantity="${product.id}" data-delta="1" aria-label="Ajouter un article">+</button>
        </div>
      </div>
      <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Supprimer ${escapeHTML(product.name)}">×</button>
    </article>
  `).join("");
  attachImageFallbacks($("#cart-items"));
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;
  state.cart[productId] = (state.cart[productId] || 0) + 1;
  saveCart();
  renderCart();
  $("#status-message").textContent = `${product.name} ajouté au panier.`;
}

function updateQuantity(productId, delta) {
  const nextQuantity = (state.cart[productId] || 0) + delta;
  if (nextQuantity <= 0) delete state.cart[productId];
  else state.cart[productId] = nextQuantity;
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  delete state.cart[productId];
  saveCart();
  renderCart();
}

function openCart() {
  closeMobileMenu();
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.hidden = false;
  document.body.classList.add("no-scroll");
  requestAnimationFrame(() => drawerBackdrop.classList.add("visible"));
  $("#close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("visible");
  document.body.classList.remove("no-scroll");
  window.setTimeout(() => { drawerBackdrop.hidden = true; }, 260);
}

function showPaymentNotice() {
  if (cartQuantity() === 0) return;
  paymentNotice.hidden = false;
  document.body.classList.add("no-scroll");
  $("#close-notice").focus();
}

function closePaymentNotice() {
  paymentNotice.hidden = true;
  document.body.classList.remove("no-scroll");
  $("#confirm-order").focus();
}

function openMobileMenu() {
  const menu = $("#mobile-nav");
  menu.classList.add("open");
  menu.setAttribute("aria-hidden", "false");
  $("#menu-toggle").setAttribute("aria-expanded", "true");
  $("#menu-toggle").setAttribute("aria-label", "Fermer le menu");
}

function closeMobileMenu() {
  const menu = $("#mobile-nav");
  menu.classList.remove("open");
  menu.setAttribute("aria-hidden", "true");
  $("#menu-toggle").setAttribute("aria-expanded", "false");
  $("#menu-toggle").setAttribute("aria-label", "Ouvrir le menu");
}

function setFilter(filter) {
  state.filter = filter;
  $$(".filter-button").forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

// Filtrage et recherche
$$(".filter-button").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});
$("#product-search").addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

// Ajout au panier, gestion des quantités et suppression
productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});
$("#cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) updateQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.delta));
  if (removeButton) removeFromCart(removeButton.dataset.remove);
  if (event.target.closest("#continue-shopping")) {
    closeCart();
    $("#carte").scrollIntoView({ behavior: "smooth" });
  }
});

// Ouverture et fermeture du panier
$("#open-cart").addEventListener("click", openCart);
$("#mobile-open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
drawerBackdrop.addEventListener("click", closeCart);
$("#confirm-order").addEventListener("click", showPaymentNotice);

// Message temporaire sur le paiement
$("#close-notice").addEventListener("click", closePaymentNotice);
$("#notice-ok").addEventListener("click", closePaymentNotice);
paymentNotice.addEventListener("click", (event) => {
  if (event.target === paymentNotice) closePaymentNotice();
});

// Menu hamburger mobile
$("#menu-toggle").addEventListener("click", () => {
  const expanded = $("#menu-toggle").getAttribute("aria-expanded") === "true";
  if (expanded) closeMobileMenu();
  else openMobileMenu();
});
$$("#mobile-nav a").forEach((link) => link.addEventListener("click", closeMobileMenu));

// Raccourcis de filtre depuis les sections de présentation
$$('[data-quick-filter]').forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.quickFilter);
  });
});

// Carrousel des coups de cœur
const favoritesTrack = $("#favorites-track");
function scrollFavorites(direction) {
  const card = favoritesTrack.querySelector(".favorite-card");
  if (!card) return;
  const distance = card.getBoundingClientRect().width + 19;
  favoritesTrack.scrollBy({ left: distance * direction, behavior: "smooth" });
}
$("#carousel-prev").addEventListener("click", () => scrollFavorites(-1));
$("#carousel-next").addEventListener("click", () => scrollFavorites(1));
favoritesTrack.addEventListener("scroll", () => {
  const maxScroll = favoritesTrack.scrollWidth - favoritesTrack.clientWidth;
  const progress = maxScroll > 0 ? (favoritesTrack.scrollLeft / maxScroll) : 0;
  $("#carousel-progress-bar").style.width = `${33.33 + progress * 66.67}%`;
}, { passive: true });

// Fermeture clavier et liens d'ancrage
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!paymentNotice.hidden) closePaymentNotice();
    else if (cartDrawer.classList.contains("open")) closeCart();
    else closeMobileMenu();
  }
});

// Init
$("#current-year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
attachImageFallbacks();
