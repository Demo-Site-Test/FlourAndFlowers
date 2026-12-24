// Interactive Storefront Logic — Flour & Flowers by Pimidi
// Handles category filtering, quick-view modal, inquiry bag, FAQ accordion, and WhatsApp quote builder.

const state = {
  activeCat: 'all',
  bag: {},
  modalItemId: null,
};

const menuGrid = document.getElementById('menu-grid');
const bagCountEl = document.getElementById('bag-count');
const quoteBagBadgeEl = document.getElementById('quote-bag-badge');
const bagItemsEl = document.getElementById('bag-items');
const bagOverlay = document.getElementById('bag-overlay');
const previewEl = document.getElementById('whatsapp-preview');
const toastEl = document.getElementById('toast');
const productModal = document.getElementById('product-modal');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('opacity-0');
  toastEl.classList.add('opacity-100');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('opacity-100');
    toastEl.classList.add('opacity-0');
  }, 2200);
}

function totalBagQty() {
  return Object.values(state.bag).reduce((a, b) => a + b, 0);
}

function updateBagItem(id, delta) {
  const next = (state.bag[id] || 0) + delta;
  if (next <= 0) {
    delete state.bag[id];
  } else {
    state.bag[id] = next;
  }
  renderMenu();
  renderBag();
  updateWhatsAppPreview();
}

function renderMenu() {
  const list = state.activeCat === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === state.activeCat);

  menuGrid.innerHTML = list.map(item => {
    const qty = state.bag[item.id] || 0;
    return `
      <article class="product-card flex flex-col">
        <button type="button" data-open-modal="${item.id}" class="product-photo block w-full aspect-[4/5] overflow-hidden bg-parchment/60 mb-4 text-left">
          <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover" loading="lazy" />
        </button>
        <p class="eyebrow text-cocoa-soft mb-1">${item.tag}</p>
        <button type="button" data-open-modal="${item.id}" class="text-left font-serif text-base sm:text-lg text-cocoa-deep leading-snug mb-1.5 hover:underline underline-offset-4">
          ${item.name}
        </button>
        <p class="text-xs leading-relaxed text-cocoa-muted font-light mb-4 flex-1">${item.desc}</p>
        ${qty === 0 ? `
          <button type="button" data-add-id="${item.id}" class="w-full py-2.5 hairline-all bg-ivory/80 hover:bg-cocoa-deep hover:text-ivory text-cocoa-deep text-[11px] tracking-[0.14em] uppercase transition-colors">
            + Add to Inquiry Bag
          </button>
        ` : `
          <div class="flex items-center justify-between hairline-all bg-white">
            <button type="button" data-dec-id="${item.id}" aria-label="Decrease quantity" class="w-10 py-2 text-sm text-cocoa-deep hover:bg-linen transition-colors">−</button>
            <span class="text-xs font-medium text-cocoa-deep">${qty} in Bag</span>
            <button type="button" data-inc-id="${item.id}" aria-label="Increase quantity" class="w-10 py-2 text-sm text-cocoa-deep hover:bg-linen transition-colors">+</button>
          </div>
        `}
      </article>
    `;
  }).join('');
}

function renderBag() {
  const count = totalBagQty();
  bagCountEl.textContent = String(count);
  quoteBagBadgeEl.textContent = `${count} ${count === 1 ? 'item' : 'items'} selected`;

  const entries = Object.entries(state.bag);
  if (entries.length === 0) {
    bagItemsEl.innerHTML = `
      <div class="py-16 text-center">
        <p class="font-serif text-lg text-cocoa-deep mb-2">Your inquiry bag is empty</p>
        <p class="text-xs text-cocoa-muted font-light">Add cakes, bouquets, or savoury boxes from the menu to include them in your WhatsApp quote.</p>
      </div>
    `;
    return;
  }

  bagItemsEl.innerHTML = entries.map(([id, qty]) => {
    const item = MENU_ITEMS.find(i => i.id === id);
    if (!item) return '';
    return `
      <div class="flex gap-4 pb-4 hairline-b">
        <img src="${item.img}" alt="${item.name}" class="w-16 h-20 object-cover bg-linen shrink-0" />
        <div class="flex-1 min-w-0">
          <p class="eyebrow text-cocoa-soft">${item.tag}</p>
          <h3 class="font-serif text-sm text-cocoa-deep leading-snug mb-2">${item.name}</h3>
          <div class="flex items-center gap-3">
            <div class="inline-flex items-center hairline-all bg-white">
              <button type="button" data-bag-dec="${item.id}" class="px-2.5 py-1 text-xs text-cocoa-deep hover:bg-linen">−</button>
              <span class="px-2.5 text-xs text-cocoa-deep">${qty}</span>
              <button type="button" data-bag-inc="${item.id}" class="px-2.5 py-1 text-xs text-cocoa-deep hover:bg-linen">+</button>
            </div>
            <button type="button" data-bag-remove="${item.id}" class="text-[11px] text-cocoa-soft underline underline-offset-2 hover:text-cocoa-deep">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function buildWhatsAppMessage() {
  const name = (document.getElementById('q-name').value || '').trim();
  const occasion = document.getElementById('q-occasion').value;
  const date = document.getElementById('q-date').value;
  const fulfilment = document.getElementById('q-fulfilment').value;
  const notes = (document.getElementById('q-notes').value || '').trim();

  const lines = ['Hello Pimidi! I would like to request a quote from Flour & Flowers by Pimidi.'];
  if (name) lines.push(`Name: ${name}`);
  lines.push(`Occasion: ${occasion}`);
  if (date) lines.push(`Preferred Date: ${date}`);
  lines.push(`Fulfilment: ${fulfilment}`);

  const entries = Object.entries(state.bag);
  if (entries.length > 0) {
    lines.push('', 'Selected Items:');
    entries.forEach(([id, qty]) => {
      const item = MENU_ITEMS.find(i => i.id === id);
      if (item) lines.push(`- ${item.name} (x${qty})`);
    });
  }

  if (notes) {
    lines.push('', `Custom Notes: ${notes}`);
  }
  return lines.join('\n');
}

function updateWhatsAppPreview() {
  previewEl.textContent = buildWhatsAppMessage();
}

function setActiveCategory(cat) {
  state.activeCat = cat;
  document.querySelectorAll('[role="tab"]').forEach(btn => {
    btn.setAttribute('aria-selected', btn.dataset.cat === cat ? 'true' : 'false');
  });
  renderMenu();
}

function openBag() {
  bagOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeBag() {
  bagOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

function openModal(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  state.modalItemId = itemId;
  document.getElementById('modal-img').src = item.img;
  document.getElementById('modal-img').alt = item.name;
  document.getElementById('modal-tag').textContent = item.tag;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.desc;
  productModal.classList.remove('hidden');
  productModal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  productModal.classList.add('hidden');
  productModal.classList.remove('flex');
  document.body.style.overflow = '';
}

// Event Listeners
document.querySelectorAll('[role="tab"]').forEach(btn => {
  btn.addEventListener('click', () => setActiveCategory(btn.dataset.cat));
});

document.querySelectorAll('[data-occasion-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    setActiveCategory(btn.dataset.occasionFilter);
    const occSelect = document.getElementById('q-occasion');
    if (btn.dataset.occasionLabel) {
      occSelect.value = btn.dataset.occasionLabel;
      updateWhatsAppPreview();
    }
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('[data-quick-add]').forEach(btn => {
  btn.addEventListener('click', () => {
    updateBagItem(btn.dataset.quickAdd, 1);
    showToast('Added to your Inquiry Bag');
  });
});

menuGrid.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    updateBagItem(addBtn.dataset.addId, 1);
    showToast('Added to your Inquiry Bag');
    return;
  }
  const incBtn = e.target.closest('[data-inc-id]');
  if (incBtn) {
    updateBagItem(incBtn.dataset.incId, 1);
    return;
  }
  const decBtn = e.target.closest('[data-dec-id]');
  if (decBtn) {
    updateBagItem(decBtn.dataset.decId, -1);
    return;
  }
  const modalBtn = e.target.closest('[data-open-modal]');
  if (modalBtn) {
    openModal(modalBtn.dataset.openModal);
  }
});

bagItemsEl.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-bag-inc]');
  if (inc) updateBagItem(inc.dataset.bagInc, 1);
  const dec = e.target.closest('[data-bag-dec]');
  if (dec) updateBagItem(dec.dataset.bagDec, -1);
  const rem = e.target.closest('[data-bag-remove]');
  if (rem) {
    delete state.bag[rem.dataset.bagRemove];
    renderMenu();
    renderBag();
    updateWhatsAppPreview();
  }
});

document.getElementById('open-bag-btn').addEventListener('click', openBag);
document.getElementById('close-bag-btn').addEventListener('click', closeBag);
document.getElementById('bag-backdrop').addEventListener('click', closeBag);
document.getElementById('bag-to-quote-btn').addEventListener('click', () => {
  closeBag();
  document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('close-modal-btn').addEventListener('click', closeModal);
document.getElementById('modal-backdrop').addEventListener('click', closeModal);
document.getElementById('modal-add-btn').addEventListener('click', () => {
  if (state.modalItemId) {
    updateBagItem(state.modalItemId, 1);
    showToast('Added to your Inquiry Bag');
    closeModal();
  }
});
document.getElementById('modal-quote-btn').addEventListener('click', () => {
  if (state.modalItemId) {
    if (!state.bag[state.modalItemId]) updateBagItem(state.modalItemId, 1);
    closeModal();
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  }
});

mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('hidden');
  mobileMenuBtn.setAttribute('aria-expanded', String(!isHidden));
});
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

['q-name', 'q-occasion', 'q-date', 'q-fulfilment', 'q-notes'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', updateWhatsAppPreview);
  el.addEventListener('change', updateWhatsAppPreview);
});

document.getElementById('quote-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = encodeURIComponent(buildWhatsAppMessage());
  window.open(`https://wa.me/94781901094?text=${msg}`, '_blank', 'noopener');
  showToast('Opening WhatsApp with your quote...');
});

document.getElementById('copy-msg-btn').addEventListener('click', () => {
  const text = buildWhatsAppMessage();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Quote message copied');
    }).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
});

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast('Quote message copied');
  } catch (err) {
    showToast('Please select and copy the preview text');
  }
  document.body.removeChild(ta);
}

document.querySelectorAll('.faq-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    panel.classList.toggle('hidden', expanded);
    icon.textContent = expanded ? '+' : '−';
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeBag();
    closeModal();
  }
});

// Set default preferred date to 3 days from today
(function initDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  const iso = d.toISOString().split('T')[0];
  const dateInput = document.getElementById('q-date');
  dateInput.min = iso;
  dateInput.value = iso;
})();

renderMenu();
renderBag();
updateWhatsAppPreview();
  
