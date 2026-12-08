/* ==========================================================================
   KOVA STUDIO — CATÁLOGO INTERATIVO, CARRINHO & CHECKOUT WHATSAPP
   ========================================================================== */

const WHATSAPP_NUMBER = '5511999999999'; // Substitua pelo número comercial (DDI + DDD + Número)
const FREE_SHIPPING_THRESHOLD = 299.0;
const PIX_DISCOUNT_RATE = 0.05;
const STORAGE_KEY = 'kova_store_cart_v1';

const PRODUCTS = [
  {
    id: 'kv-tee-heavy',
    sku: 'KV-TSH-01',
    name: 'Camiseta Heavyweight Core',
    category: 'camisetas',
    categoryLabel: 'Camisetas',
    price: 129.9,
    badge: 'MAIS VENDIDA',
    badgeType: 'emerald',
    material: '100% Algodão Egípcio 240g/m² • Gola canelada 3cm',
    fit: 'Boxy Urbano (ombro levemente estruturado)',
    measurements: 'P: 70x54cm | M: 72x56cm | G: 74x59cm | GG: 76x62cm',
    description:
      'Desenvolvida com malha encorpada de fio penteado 30.1 duplo. Não marca o corpo, não fica transparente e mantém a gola firme mesmo após uso intenso.',
    sizes: ['P', 'M', 'G', 'GG'],
    artwork: 'tee-dark'
  },
  {
    id: 'kv-jacket-apex',
    sku: 'KV-JKT-04',
    name: 'Jaqueta Corta-Vento Apex 3L',
    category: 'jaquetas',
    categoryLabel: 'Jaquetas',
    price: 349.9,
    badge: 'EDIÇÃO LIMITADA',
    badgeType: 'amber',
    material: 'Poliamida Ripstop 3 Camadas • Tratamento DWR',
    fit: 'Regular Técnico com ajuste na barra',
    measurements: 'P: 68x55cm | M: 70x58cm | G: 72x61cm | GG: 74x64cm',
    description:
      'Proteção contra vento frio e garoa leve com membrana respirável, zíper frontal selado e quatro bolsos funcionais com fechamento seguro.',
    sizes: ['P', 'M', 'G', 'GG'],
    artwork: 'jacket'
  },
  {
    id: 'kv-cargo-grid',
    sku: 'KV-PNT-02',
    name: 'Calça Cargo Articulada Grid',
    category: 'calcas',
    categoryLabel: 'Calças',
    price: 269.9,
    badge: 'ALTA MOBILIDADE',
    badgeType: 'emerald',
    material: 'Sarja Técnica com Elastano (97% Algodão / 3% Elastano)',
    fit: 'Tapered com pinças ergonômicas nos joelhos',
    measurements: 'P: 38-40 | M: 42 | G: 44 | GG: 46',
    description:
      'Cintura com elástico embutido e cordão interno, bolsos laterais de acesso rápido sem volume excessivo e barra ajustável.',
    sizes: ['P', 'M', 'G', 'GG'],
    artwork: 'cargo'
  },
  {
    id: 'kv-tee-mineral',
    sku: 'KV-TSH-07',
    name: 'Camiseta Supima Mineral Wash',
    category: 'camisetas',
    categoryLabel: 'Camisetas',
    price: 149.9,
    badge: 'TOQUE SUAVE',
    badgeType: 'emerald',
    material: 'Algodão Supima 220g/m² • Tingimento reativo fosco',
    fit: 'Regular Contemporâneo',
    measurements: 'P: 69x52cm | M: 71x55cm | G: 73x58cm | GG: 75x61cm',
    description:
      'Acabamento enzimático que garante toque macio imediato e visual estonado discreto em grafite profundo.',
    sizes: ['P', 'M', 'G', 'GG'],
    artwork: 'tee-mineral'
  },
  {
    id: 'kv-pack-nomad',
    sku: 'KV-ACC-03',
    name: 'Mochila Impermeável Nomad 22L',
    category: 'acessorios',
    categoryLabel: 'Acessórios',
    price: 289.9,
    badge: 'NOTEBOOK 16"',
    badgeType: 'emerald',
    material: 'Cordura 900D Revestida • Zíperes YKK Aquaguard',
    fit: 'Capacidade 22 Litros • Costado aerado',
    measurements: '46cm (A) x 30cm (L) x 16cm (P)',
    description:
      'Compartimento acolchoado suspenso para notebook de até 16 polegadas, bolso oculto antifurto nas costas e alça para mala de bordo.',
    sizes: ['Único'],
    artwork: 'backpack'
  },
  {
    id: 'kv-bottle-thermo',
    sku: 'KV-ACC-09',
    name: 'Garrafa Térmica Inox 750ml',
    category: 'acessorios',
    categoryLabel: 'Acessórios',
    price: 119.9,
    badge: '24H GELADO',
    badgeType: 'amber',
    material: 'Aço Inox 304 Parede Dupla a Vácuo • Pintura eletrostática',
    fit: '750ml • Tampa hermética com alça rígida',
    measurements: '25,5cm (A) x 7,8cm (Diâmetro)',
    description:
      'Mantém bebidas geladas por até 24 horas e quentes por 12 horas sem condensação externa na mochila.',
    sizes: ['Único'],
    artwork: 'bottle'
  }
];

/* Estado da Aplicação */
let selectedCategory = 'todos';
let searchQuery = '';
let sortOrder = 'featured';
const selectedSizes = {};
let cart = loadCartFromStorage();

PRODUCTS.forEach((product) => {
  selectedSizes[product.id] = product.sizes[0];
});

/* Referências DOM */
const productsGrid = document.getElementById('productsGrid');
const emptyCatalog = document.getElementById('emptyCatalog');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const filterPills = document.querySelectorAll('.filter-pill');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');

const cartDrawer = document.getElementById('cartDrawer');
const openCartBtn = document.getElementById('openCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const globalBackdrop = document.getElementById('globalBackdrop');
const cartCountBadge = document.getElementById('cartCountBadge');
const drawerItemCountText = document.getElementById('drawerItemCountText');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const drawerFooter = document.getElementById('drawerFooter');

const shippingMessage = document.getElementById('shippingMessage');
const shippingFill = document.getElementById('shippingFill');
const shippingProgressBar = document.getElementById('shippingProgressBar');

const cartSubtotalEl = document.getElementById('cartSubtotal');
const discountRowEl = document.getElementById('discountRow');
const cartDiscountEl = document.getElementById('cartDiscount');
const cartShippingLabelEl = document.getElementById('cartShippingLabel');
const cartGrandTotalEl = document.getElementById('cartGrandTotal');

const whatsappCheckoutForm = document.getElementById('whatsappCheckoutForm');
const customerNameInput = document.getElementById('customerName');
const customerLocationInput = document.getElementById('customerLocation');
const paymentMethodSelect = document.getElementById('paymentMethod');
const orderNotesInput = document.getElementById('orderNotes');
const checkoutErrorEl = document.getElementById('checkoutError');

const productModal = document.getElementById('productModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalContent = document.getElementById('modalContent');
const toastNotification = document.getElementById('toastNotification');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const consultantWhatsappBtn = document.getElementById('consultantWhatsappBtn');

/* ==========================================================================
   UTILITÁRIOS
   ========================================================================== */

function formatBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Falha silenciosa em navegação privada restrita
  }
}

let toastTimer = null;
function showToast(message) {
  toastNotification.textContent = message;
  toastNotification.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastNotification.classList.remove('show');
  }, 2600);
}

/* Ilustrações Vetoriais Técnicas por Produto (Zero risco de imagem quebrada) */
function getProductArtworkSVG(type) {
  const artworks = {
    'tee-dark': `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M98 34L122 24H158L182 34L224 62L204 98L184 86V176H96V86L76 98L56 62L98 34Z" fill="#1C222D" stroke="#495469" stroke-width="2"/>
        <path d="M118 24C125 36 155 36 162 24" stroke="#00E599" stroke-width="2.2"/>
        <line x1="96" y1="164" x2="184" y2="164" stroke="#343D50" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="140" y="108" text-anchor="middle" fill="#687385" font-family="JetBrains Mono, monospace" font-size="9">240G // HEAVY</text>
      </svg>`,
    jacket: `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M102 32L122 22H158L178 32L222 58L206 98L186 86V176H94V86L74 98L58 58L102 32Z" fill="#202734" stroke="#56637A" stroke-width="2"/>
        <path d="M118 22L140 38L162 22" stroke="#00E599" stroke-width="2"/>
        <line x1="140" y1="38" x2="140" y2="176" stroke="#00E599" stroke-width="1.8"/>
        <rect x="104" y="110" width="24" height="34" rx="3" stroke="#687385" stroke-width="1.5"/>
        <rect x="152" y="110" width="24" height="34" rx="3" stroke="#687385" stroke-width="1.5"/>
      </svg>`,
    cargo: `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M104 24H176L186 176H154L140 86L126 176H94L104 24Z" fill="#1B202B" stroke="#4D5970" stroke-width="2"/>
        <line x1="103" y1="38" x2="177" y2="38" stroke="#00E599" stroke-width="1.8"/>
        <rect x="92" y="76" width="16" height="34" rx="3" fill="#232936" stroke="#00E599" stroke-width="1.3"/>
        <rect x="172" y="76" width="16" height="34" rx="3" fill="#232936" stroke="#00E599" stroke-width="1.3"/>
      </svg>`,
    'tee-mineral': `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M100 34L122 24H158L180 34L220 60L202 95L182 84V176H98V84L78 95L60 60L100 34Z" fill="#242A36" stroke="#64728C" stroke-width="2"/>
        <path d="M120 24C126 35 154 35 160 24" stroke="#9AA4B2" stroke-width="2"/>
        <rect x="154" y="64" width="18" height="20" rx="2" stroke="#00E599" stroke-width="1.4"/>
      </svg>`,
    backpack: `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M122 34C122 24 158 24 158 34" stroke="#00E599" stroke-width="3" stroke-linecap="round"/>
        <rect x="94" y="36" width="92" height="138" rx="22" fill="#1D232F" stroke="#526078" stroke-width="2"/>
        <rect x="108" y="88" width="64" height="68" rx="10" fill="#151922" stroke="#3B4559" stroke-width="1.5"/>
        <line x1="108" y1="74" x2="172" y2="74" stroke="#00E599" stroke-width="2"/>
        <circle cx="140" cy="56" r="5" stroke="#00E599" stroke-width="1.5"/>
      </svg>`,
    bottle: `
      <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="124" y="22" width="32" height="16" rx="4" fill="#272F3E" stroke="#00E599" stroke-width="1.8"/>
        <path d="M116 46C116 40 164 40 164 46L168 62V172C168 176 164 178 160 178H120C116 178 112 176 112 172V62L116 46Z" fill="#1C222D" stroke="#56637A" stroke-width="2"/>
        <line x1="112" y1="68" x2="168" y2="68" stroke="#343D50" stroke-width="1.5"/>
        <text x="140" y="126" text-anchor="middle" fill="#00E599" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="13">KOVA</text>
      </svg>`
  };

  return artworks[type] || artworks['tee-dark'];
}

/* ==========================================================================
   RENDERIZAÇÃO DO CATÁLOGO
   ========================================================================== */

function getFilteredProducts() {
  const term = searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'todos' || product.category === selectedCategory;
    const matchesSearch =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.material.toLowerCase().includes(term) ||
      product.categoryLabel.toLowerCase().includes(term);

    return matchesCategory && matchesSearch;
  });

  if (sortOrder === 'price-asc') {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sortOrder === 'price-desc') {
    return [...filtered].sort((a, b) => b.price - a.price);
  }
  return filtered;
}

function renderCatalog() {
  const list = getFilteredProducts();

  if (list.length === 0) {
    productsGrid.innerHTML = '';
    emptyCatalog.classList.remove('hidden');
    return;
  }

  emptyCatalog.classList.add('hidden');

  productsGrid.innerHTML = list
    .map((product) => {
      const currentSize = selectedSizes[product.id] || product.sizes[0];
      const installmentValue = formatBRL(product.price / 3);
      const badgeClass = product.badgeType === 'amber' ? 'product-badge amber' : 'product-badge';

      const sizeButtonsHTML = product.sizes
        .map(
          (size) => `
          <button
            type="button"
            class="size-btn ${size === currentSize ? 'selected' : ''}"
            data-action="select-size"
            data-product-id="${product.id}"
            data-size="${size}"
            aria-pressed="${size === currentSize}"
          >
            ${size}
          </button>`
        )
        .join('');

      return `
        <article class="product-card" data-product-id="${product.id}">
          <div class="product-media" data-action="quick-view" data-product-id="${product.id}">
            <span class="${badgeClass}">${product.badge}</span>
            ${getProductArtworkSVG(product.artwork)}
            <button type="button" class="quick-view-btn" data-action="quick-view" data-product-id="${product.id}">
              Ver detalhes
            </button>
          </div>

          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-category-tag">${product.categoryLabel}</span>
              <span class="mono-tag">${product.sku}</span>
            </div>

            <h3 class="product-title">${product.name}</h3>
            <p class="product-material">${product.material}</p>

            <div class="size-selector-group">
              <span class="size-label">Tamanho: <strong>${currentSize}</strong></span>
              <div class="size-options">
                ${sizeButtonsHTML}
              </div>
            </div>

            <div class="product-footer">
              <div class="price-block">
                <span class="product-price">${formatBRL(product.price)}</span>
                <span class="product-installment">ou 3x de ${installmentValue} sem juros</span>
              </div>

              <button
                type="button"
                class="add-to-cart-btn"
                data-action="add-to-cart"
                data-product-id="${product.id}"
              >
                + Sacola
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   MODAL DE VISUALIZAÇÃO RÁPIDA
   ========================================================================== */

function openProductModal(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const currentSize = selectedSizes[product.id] || product.sizes[0];

  const sizeButtonsHTML = product.sizes
    .map(
      (size) => `
      <button
        type="button"
        class="size-btn ${size === currentSize ? 'selected' : ''}"
        data-action="modal-select-size"
        data-product-id="${product.id}"
        data-size="${size}"
      >
        ${size}
      </button>`
    )
    .join('');

  modalContent.innerHTML = `
    <div class="modal-visual">
      ${getProductArtworkSVG(product.artwork)}
    </div>
    <div>
      <span class="eyebrow">${product.sku} // ${product.categoryLabel}</span>
      <h2 id="modalProductTitle" style="font-family: var(--font-display); font-size: 1.55rem; margin-bottom: 0.5rem;">
        ${product.name}
      </h2>
      <p style="color: var(--text-secondary); font-size: 0.92rem; margin-bottom: 1rem;">
        ${product.description}
      </p>

      <table class="modal-specs-table">
        <tr>
          <td>Composição</td>
          <td>${product.material.split('•')[0].trim()}</td>
        </tr>
        <tr>
          <td>Modelagem</td>
          <td>${product.fit}</td>
        </tr>
        <tr>
          <td>Medidas</td>
          <td>${product.measurements}</td>
        </tr>
      </table>

      <div class="size-selector-group">
        <span class="size-label">Escolha o tamanho: <strong id="modalSelectedSizeLabel">${currentSize}</strong></span>
        <div class="size-options" id="modalSizeOptions">
          ${sizeButtonsHTML}
        </div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1.25rem;">
        <div>
          <span class="product-price">${formatBRL(product.price)}</span>
          <span class="product-installment" style="display:block;">5% OFF no Pix</span>
        </div>
        <button
          type="button"
          class="btn btn-primary"
          data-action="modal-add-to-cart"
          data-product-id="${product.id}"
        >
          Adicionar à Sacola
        </button>
      </div>
    </div>
  `;

  productModal.classList.remove('hidden');
  productModal.setAttribute('aria-hidden', 'false');
  globalBackdrop.classList.remove('hidden');
  document.body.classList.add('no-scroll');
}

function closeProductModal() {
  productModal.classList.add('hidden');
  productModal.setAttribute('aria-hidden', 'true');
  if (!cartDrawer.classList.contains('open')) {
    globalBackdrop.classList.add('hidden');
    document.body.classList.remove('no-scroll');
  }
}

/* ==========================================================================
   GERENCIAMENTO DO CARRINHO
   ========================================================================== */

function addToCart(productId) {
  const product = PRODUCTS.find((item) => item.id === productId);
  if (!product) return;

  const size = selectedSizes[product.id] || product.sizes[0];
  const cartKey = `${product.id}_${size}`;
  const existingItem = cart.find((item) => item.key === cartKey);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      key: cartKey,
      id: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      size,
      artwork: product.artwork,
      quantity: 1
    });
  }

  saveCartToStorage();
  renderCart();
  showToast(`${product.name} (${size}) adicionado à sacola.`);
}

function updateCartQuantity(cartKey, delta) {
  const index = cart.findIndex((item) => item.key === cartKey);
  if (index === -1) return;

  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCartToStorage();
  renderCart();
}

function removeFromCart(cartKey) {
  cart = cart.filter((item) => item.key !== cartKey);
  saveCartToStorage();
  renderCart();
}

function calculateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const isPix = paymentMethodSelect.value.startsWith('Pix');
  const discount = isPix ? subtotal * PIX_DISCOUNT_RATE : 0;
  const grandTotal = Math.max(0, subtotal - discount);
  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD;

  return {
    subtotal,
    totalItems,
    isPix,
    discount,
    grandTotal,
    freeShippingUnlocked
  };
}

function renderCart() {
  const totals = calculateCartTotals();

  cartCountBadge.textContent = String(totals.totalItems);
  drawerItemCountText.textContent =
    totals.totalItems === 1 ? '1 item selecionado' : `${totals.totalItems} itens selecionados`;

  /* Barra de Frete Grátis */
  const progressPct = Math.min(100, (totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  shippingFill.style.width = `${progressPct}%`;
  shippingProgressBar.setAttribute('aria-valuenow', String(Math.round(progressPct)));

  if (totals.freeShippingUnlocked) {
    shippingMessage.innerHTML = `Parabéns! Você desbloqueou <strong>Frete Grátis</strong> para todo o Brasil.`;
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
    shippingMessage.innerHTML = `Faltam <strong>${formatBRL(remaining)}</strong> para ganhar <strong>Frete Grátis</strong>`;
  }

  /* Itens */
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-state">
        <p>Sua sacola está vazia no momento.</p>
        <button type="button" class="btn btn-secondary" id="emptyExploreBtn">Explorar peças</button>
      </div>
    `;
    drawerFooter.classList.add('hidden');
    return;
  }

  drawerFooter.classList.remove('hidden');

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-thumb">
          ${getProductArtworkSVG(item.artwork)}
        </div>
        <div class="cart-item-info">
          <div class="cart-item-top">
            <span class="cart-item-title">${item.name}</span>
            <button type="button" class="remove-item-btn" data-action="remove-item" data-key="${item.key}">
              Remover
            </button>
          </div>
          <span class="cart-item-meta">TAM: ${item.size} &bull; ${item.sku}</span>
          <div class="cart-item-bottom">
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-action="decrease-qty" data-key="${item.key}" aria-label="Diminuir quantidade">-</button>
              <span class="qty-value">${item.quantity}</span>
              <button type="button" class="qty-btn" data-action="increase-qty" data-key="${item.key}" aria-label="Aumentar quantidade">+</button>
            </div>
            <span class="cart-item-price">${formatBRL(item.price * item.quantity)}</span>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  /* Resumo Financeiro */
  cartSubtotalEl.textContent = formatBRL(totals.subtotal);

  if (totals.isPix) {
    discountRowEl.classList.remove('hidden');
    cartDiscountEl.textContent = `- ${formatBRL(totals.discount)}`;
  } else {
    discountRowEl.classList.add('hidden');
  }

  cartShippingLabelEl.textContent = totals.freeShippingUnlocked
    ? 'GRÁTIS'
    : 'A combinar no WhatsApp';
  cartShippingLabelEl.style.color = totals.freeShippingUnlocked
    ? 'var(--accent-primary)'
    : 'var(--text-secondary)';

  cartGrandTotalEl.textContent = formatBRL(totals.grandTotal);
}

function openCartDrawer() {
  closeProductModal();
  cartDrawer.classList.add('open');
  cartDrawer.setAttribute('aria-hidden', 'false');
  openCartBtn.setAttribute('aria-expanded', 'true');
  globalBackdrop.classList.remove('hidden');
  document.body.classList.add('no-scroll');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('open');
  cartDrawer.setAttribute('aria-hidden', 'true');
  openCartBtn.setAttribute('aria-expanded', 'false');
  globalBackdrop.classList.add('hidden');
  document.body.classList.remove('no-scroll');
}

/* ==========================================================================
   FINALIZAÇÃO VIA WHATSAPP
   ========================================================================== */

function handleWhatsappCheckout(event) {
  event.preventDefault();
  checkoutErrorEl.classList.add('hidden');

  if (cart.length === 0) {
    checkoutErrorEl.textContent = 'Adicione pelo menos um produto antes de finalizar.';
    checkoutErrorEl.classList.remove('hidden');
    return;
  }

  const customerName = customerNameInput.value.trim();
  const customerLocation = customerLocationInput.value.trim();
  const paymentMethod = paymentMethodSelect.value;
  const notes = orderNotesInput.value.trim();

  if (!customerName || !customerLocation) {
    checkoutErrorEl.textContent = 'Preencha seu nome e bairro/CEP para gerar o pedido.';
    checkoutErrorEl.classList.remove('hidden');
    return;
  }

  const totals = calculateCartTotals();

  const itemsLines = cart
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.sku})\n   Tamanho: *${item.size}* | Qtd: *${item.quantity}* | Subtotal: ${formatBRL(item.price * item.quantity)}`
    )
    .join('\n\n');

  const lines = [
    'Olá, equipe *KOVA Studio*! Gostaria de finalizar meu pedido:',
    '',
    '*ITENS DO PEDIDO:*',
    itemsLines,
    '',
    '*RESUMO:*',
    `• Subtotal: ${formatBRL(totals.subtotal)}`,
    totals.isPix ? `• Desconto Pix (5%): -${formatBRL(totals.discount)}` : null,
    `• Frete: ${totals.freeShippingUnlocked ? 'Grátis (pedido acima de R$ 299)' : 'A calcular pelo CEP'}`,
    `• *Total Final: ${formatBRL(totals.grandTotal)}*`,
    '',
    '*DADOS PARA ENTREGA:*',
    `• Cliente: ${customerName}`,
    `• Localidade / CEP: ${customerLocation}`,
    `• Pagamento: ${paymentMethod}`,
    notes ? `• Observações: ${notes}` : null
  ].filter(Boolean);

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */

/* Filtros de Categoria */
filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((btn) => {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    });
    pill.classList.add('active');
    pill.setAttribute('aria-selected', 'true');
    selectedCategory = pill.dataset.category;
    renderCatalog();
  });
});

/* Links de Categoria no Rodapé */
document.querySelectorAll('[data-footer-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    const targetCat = link.dataset.footerCat;
    const matchingPill = document.querySelector(`.filter-pill[data-category="${targetCat}"]`);
    if (matchingPill) matchingPill.click();
  });
});

/* Busca e Ordenação */
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderCatalog();
});

sortSelect.addEventListener('change', (e) => {
  sortOrder = e.target.value;
  renderCatalog();
});

resetFiltersBtn.addEventListener('click', () => {
  selectedCategory = 'todos';
  searchQuery = '';
  sortOrder = 'featured';
  searchInput.value = '';
  sortSelect.value = 'featured';
  filterPills.forEach((btn) => {
    const isAll = btn.dataset.category === 'todos';
    btn.classList.toggle('active', isAll);
    btn.setAttribute('aria-selected', String(isAll));
  });
  renderCatalog();
});

/* Delegação de Eventos no Grid de Produtos */
productsGrid.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;

  const { action, productId, size } = actionEl.dataset;

  if (action === 'select-size') {
    selectedSizes[productId] = size;
    renderCatalog();
  } else if (action === 'add-to-cart') {
    addToCart(productId);
  } else if (action === 'quick-view') {
    openProductModal(productId);
  }
});

/* Delegação de Eventos no Modal */
modalContent.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;

  const { action, productId, size } = actionEl.dataset;

  if (action === 'modal-select-size') {
    selectedSizes[productId] = size;
    renderCatalog();
    openProductModal(productId);
  } else if (action === 'modal-add-to-cart') {
    addToCart(productId);
    closeProductModal();
    openCartDrawer();
  }
});

/* Delegação de Eventos no Carrinho */
cartItemsContainer.addEventListener('click', (e) => {
  if (e.target.id === 'emptyExploreBtn') {
    closeCartDrawer();
    document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) return;

  const { action, key } = actionEl.dataset;

  if (action === 'increase-qty') updateCartQuantity(key, 1);
  if (action === 'decrease-qty') updateCartQuantity(key, -1);
  if (action === 'remove-item') removeFromCart(key);
});

paymentMethodSelect.addEventListener('change', renderCart);
whatsappCheckoutForm.addEventListener('submit', handleWhatsappCheckout);

/* Controles de Abertura/Fechamento */
openCartBtn.addEventListener('click', openCartDrawer);
closeCartBtn.addEventListener('click', closeCartDrawer);
closeModalBtn.addEventListener('click', closeProductModal);

globalBackdrop.addEventListener('click', () => {
  closeCartDrawer();
  closeProductModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCartDrawer();
    closeProductModal();
  }
});

/* Botão Consultor WhatsApp no Hero */
consultantWhatsappBtn.addEventListener('click', () => {
  const msg = encodeURIComponent(
    'Olá, equipe KOVA Studio! Gostaria de tirar uma dúvida sobre tamanhos e peças da coleção.'
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
});

/* Menu Mobile */
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* Acordeão FAQ */
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
  });
});

/* Animação Suave de Entrada (IntersectionObserver) */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* Inicialização */
renderCatalog();
renderCart();
