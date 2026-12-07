// MACLIVA MULTI-PAGE E-COMMERCE ENGINE
const MACLIVA_STUDIO_WHATSAPP = '918660819023';
const CART_STORAGE_KEY = 'macliva_cart_v2';
const PIN_STORAGE_KEY = 'macliva_pincode';

let cart = [];
try {
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if (saved) cart = JSON.parse(saved) || [];
} catch (e) { cart = []; }

function saveCart() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
}

function showToast(message) {
  let toast = document.getElementById('maclivaToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'maclivaToast';
    toast.style.cssText = 'position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#232B22;color:#fff;padding:12px 22px;border-radius:9999px;font-size:13.5px;font-weight:500;z-index:12000;box-shadow:0 12px 30px rgba(0,0,0,0.2);opacity:0;transition:opacity 0.2s ease;pointer-events:none;';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2400);
}

function renderProductCardHtml(product) {
  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-media-wrap">
        <a href="product.html?id=${product.id}" style="display:block; width:100%; height:100%; text-decoration:none;">
          <div class="product-badges">
            <span class="badge-pill badge-bestseller">${product.badge}</span>
          </div>
          <img src="${product.image}" alt="${product.title}" class="product-img" loading="lazy">
        </a>
        <div class="card-hover-tools">
          <button type="button" class="card-tool-btn" title="Quick View" aria-label="Quick View" onclick="event.stopPropagation(); openQuickModal('${product.id}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
        <button type="button" class="card-hover-cta" onclick="event.stopPropagation(); addToBag('${product.id}')">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <span>Shop Now &middot; Add to Bag</span>
        </button>
      </div>

      <div class="product-body">
        <span class="product-category">${product.categoryLabel}</span>
        <h3 class="product-title"><a href="product.html?id=${product.id}" style="color:inherit;text-decoration:none;">${product.title}</a></h3>
        <div class="product-price-row">
          <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
          <span class="original-price">₹${product.originalPrice.toLocaleString('en-IN')}</span>
          <span class="save-tag">${product.discount}</span>
        </div>
      </div>
    </article>
  `;
}

function addToBag(productId, qty = 1, openDrawer = true) {
  const product = MACLIVA_PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`Added "${product.title}" to Bag`);
  if (openDrawer) toggleCartDrawer(true);
}

function updateCartQty(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById('navCartCount');
  if (badge) badge.innerText = totalQty;
  const drawerBadge = document.getElementById('cartDrawerCount');
  if (drawerBadge) drawerBadge.innerText = totalQty;

  const listEl = document.getElementById('cartItemsList');
  const footerEl = document.getElementById('cartFooter');
  if (!listEl) return;

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div class="empty-cart-msg">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#BDC3C7" stroke-width="1.5" style="margin: 0 auto 12px;"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <p style="font-weight: 500; color: var(--charcoal);">Your Macliva bag is empty</p>
        <p style="font-size: 13px; margin-top: 4px;">Explore our 25 curated home sculptures and decor pieces.</p>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (footerEl) footerEl.style.display = 'block';
  const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);
  const subEl = document.getElementById('cartSubtotal');
  if (subEl) subEl.innerText = '₹' + subtotal.toLocaleString('en-IN');

  listEl.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
        <div class="cart-qty-ctrl">
          <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', -1)">&minus;</button>
          <span style="font-size:13px;font-weight:600;min-width:18px;text-align:center;">${item.qty}</span>
          <button type="button" class="qty-btn" onclick="updateCartQty('${item.id}', 1)">&plus;</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCartDrawer(show) {
  const bd = document.getElementById('cartBackdrop');
  if (!bd) return;
  if (show) {
    updateCartUI();
    bd.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    bd.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function handleCartBackdropClick(e) {
  if (e.target.id === 'cartBackdrop') toggleCartDrawer(false);
}

function toggleCheckoutForm(show) {
  const modal = document.getElementById('checkoutModalBackdrop');
  if (!modal) return;
  if (show) {
    if (cart.length === 0) {
      showToast('Add a piece to your bag first.');
      return;
    }
    toggleCartDrawer(false);
    const total = cart.reduce((s, item) => s + item.price * item.qty, 0);
    const sumEl = document.getElementById('checkoutOrderSummary');
    if (sumEl) {
      sumEl.innerHTML = cart.map(i => `<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>${i.title} &times; ${i.qty}</span><strong>₹${(i.price*i.qty).toLocaleString('en-IN')}</strong></div>`).join('') +
        `<div style="border-top:1px solid var(--border-color);margin-top:8px;padding-top:8px;display:flex;justify-content:space-between;font-weight:700;"><span>Total (Free Pan-India Shipping)</span><span>₹${total.toLocaleString('en-IN')}</span></div>`;
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function submitCheckoutOrder(e) {
  e.preventDefault();
  const name = document.getElementById('coName')?.value.trim() || 'Guest';
  const phone = document.getElementById('coPhone')?.value.trim() || '';
  const city = document.getElementById('coCity')?.value.trim() || '';
  const total = cart.reduce((s, item) => s + item.price * item.qty, 0);
  const orderId = 'MCL-' + Math.floor(100000 + Math.random() * 900000);
  showToast(`Order ${orderId} confirmed for ${name}!`);
  cart = [];
  saveCart();
  updateCartUI();
  toggleCheckoutForm(false);
  const box = document.getElementById('checkoutSuccessBox');
  if (box) {
    box.innerHTML = `<strong>Order ${orderId} Placed!</strong> Thank you, ${name}. Dispatching to ${city || 'your address'} within 24&ndash;48 hrs (Free Pan-India Delivery). Total: ₹${total.toLocaleString('en-IN')}.`;
  }
}

function checkPincodePrompt() {
  const pin = prompt('Enter your 6-digit delivery pincode:', '560038');
  if (pin && /^\d{6}$/.test(pin.trim())) {
    const label = pin.trim().startsWith('56') ? pin.trim() + ' Bangalore' : pin.trim() + ' (3–5 Days)';
    try { localStorage.setItem(PIN_STORAGE_KEY, label); } catch (e) {}
    const el = document.getElementById('pincodeDisplay');
    if (el) el.innerHTML = 'Deliver to: <strong>' + label + '</strong>';
    showToast('Free Pan-India delivery available to ' + pin.trim() + ' (3–5 days)');
  }
}

function toggleMobileNav(show) {
  const d = document.getElementById('mobileNavDrawer');
  if (!d) return;
  if (show) {
    d.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    d.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Compact Quick View Popup
function setQvAngle(imgUrl, badgeName, btnEl) {
  const qvImg = document.getElementById('qvImg');
  if (qvImg) {
    qvImg.style.opacity = '0.5';
    setTimeout(() => { qvImg.src = imgUrl; qvImg.style.opacity = '1'; }, 100);
  }
  const badge = document.getElementById('qvAngleBadge');
  if (badge) badge.innerText = badgeName;
  document.querySelectorAll('#qvAngleGallery .qv-thumb-btn').forEach(b => {
    b.style.borderColor = 'transparent';
    b.style.opacity = '0.6';
  });
  if (btnEl) {
    btnEl.style.borderColor = 'var(--primary)';
    btnEl.style.opacity = '1';
  }
}

function openQuickModal(productId) {
  const p = MACLIVA_PRODUCTS.find(item => item.id === productId);
  if (!p) return;
  const angles = getProductAngles(p);
  document.getElementById('qvImg').src = angles[0].img;
  document.getElementById('qvAngleBadge').innerText = angles[0].name;
  document.getElementById('qvCategory').innerText = p.categoryLabel;
  document.getElementById('qvTitle').innerText = p.title;
  document.getElementById('qvPrice').innerHTML = `₹${p.price.toLocaleString('en-IN')} <span style="font-size:13px;color:var(--text-muted);text-decoration:line-through;margin-left:6px;">₹${p.originalPrice.toLocaleString('en-IN')}</span> <span class="save-tag" style="margin-left:6px;">${p.discount}</span>`;
  document.getElementById('qvDesc').innerText = p.description;
  document.getElementById('qvSpecs').innerHTML = `
    <div><strong>Material:</strong> ${p.material}</div>
    <div><strong>Dimensions:</strong> ${p.dimensions}</div>
    <div><strong>Weight:</strong> ${p.weight}</div>
    <div><strong>Delivery:</strong> Free Pan-India (3&ndash;5 Days)</div>
  `;
  const qvGallery = document.getElementById('qvAngleGallery');
  if (qvGallery) {
    qvGallery.innerHTML = angles.map((a, idx) => `
      <button type="button" class="qv-thumb-btn" onclick="setQvAngle('${a.img}', '${a.name}', this)" style="border: 2px solid ${idx === 0 ? 'var(--primary)' : 'transparent'}; opacity: ${idx === 0 ? '1' : '0.6'}; border-radius: 6px; overflow: hidden; padding: 0; background: #FFFFFF; cursor: pointer; width: 100%; aspect-ratio: 1 / 1; transition: all 0.15s ease;">
        <img src="${a.img}" alt="${a.name}" style="width: 100%; height: 100%; object-fit: cover; display: block;">
      </button>
    `).join('');
  }
  document.getElementById('qvAddBtn').onclick = () => {
    addToBag(p.id, 1, true);
    closeQuickModal();
  };
  const fullBtn = document.getElementById('qvFullPageBtn');
  if (fullBtn) {
    fullBtn.onclick = () => { window.location.href = 'product.html?id=' + p.id; };
  }
  const modal = document.getElementById('quickModal');
  if (modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeQuickModal() {
  const modal = document.getElementById('quickModal');
  if (modal) modal.classList.remove('open');
  document.body.style.overflow = '';
}

function handleModalBackdropClick(e) {
  if (e.target.id === 'quickModal') closeQuickModal();
}

function openWhatsAppConcierge(msg) {
  const text = msg || 'Hello Macliva Home Decor Studio, I am browsing your collection and would like assistance.';
  window.open('https://wa.me/' + MACLIVA_STUDIO_WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
}

function toggleFaq(el) {
  const item = el.closest('.faq-item') || el.parentElement;
  if (!item) return;
  item.classList.toggle('open');
  const icon = el.querySelector('span:last-child');
  if (icon) icon.innerText = item.classList.contains('open') ? '−' : '+';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeQuickModal();
    toggleCartDrawer(false);
    toggleCheckoutForm(false);
    toggleMobileNav(false);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  try {
    const savedPin = localStorage.getItem(PIN_STORAGE_KEY);
    if (savedPin) {
      const el = document.getElementById('pincodeDisplay');
      if (el) el.innerHTML = 'Deliver to: <strong>' + savedPin + '</strong>';
    }
  } catch (e) {}
  updateCartUI();
});
