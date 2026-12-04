(() => {
  'use strict';

  /* ------------------------------------------------------------------
     Settings (prices are in US dollars, the currency used in Panama)
  ------------------------------------------------------------------ */
  const TAX_RATE = 0.07;        // ITBMS sales tax in Panama
  const DELIVERY_FEE = 2.5;
  const DELIVERY_MIN = 10;
  const STORAGE_KEY = 'rooted-cart-v1';

  const CATEGORIES = [
    { id: 'brunch',   name: 'Breakfast & Brunch', note: 'Served all day',               color: '#F2B84B' },
    { id: 'bowls',    name: 'Bowls & Mains',      note: 'Lunch and dinner',             color: '#7DB653' },
    { id: 'snacks',   name: 'Snacks & Sides',     note: 'Made for sharing',             color: '#E8742A' },
    { id: 'drinks',   name: 'Coffee & Drinks',    note: 'Boquete coffee, fresh juices', color: '#4FA3A5' },
    { id: 'desserts', name: 'Desserts',           note: 'Baked in-house',               color: '#C98BB9' }
  ];

  const TAG_LABELS = { gf: 'Gluten-free', spicy: 'Spicy', pick: "Chef's pick" };

  const MENU = [
    // Breakfast & Brunch
    { id: 'avocado-toast', cat: 'brunch', icon: 'toast', price: 7.50, tags: ['pick'],
      name: 'Avocado Toast', desc: 'Sourdough, smashed avocado, cherry tomatoes, pumpkin seeds, and lime.' },
    { id: 'smoothie-bowl', cat: 'brunch', icon: 'bowl', price: 8.95, tags: ['gf'],
      name: 'Tropical Smoothie Bowl', desc: 'Açaí, banana, and mango topped with granola, coconut, and passion fruit.' },
    { id: 'yuca-hash', cat: 'brunch', icon: 'bowl', price: 9.25, tags: ['gf'],
      name: 'Yuca & Sweet Potato Hash', desc: 'Crispy roots, tofu scramble, black beans, and chimichurri.' },
    { id: 'plantain-pancakes', cat: 'brunch', icon: 'chips', price: 8.50, tags: [],
      name: 'Ripe Plantain Pancakes', desc: 'Fluffy plantain pancakes with maple syrup, banana, and toasted coconut.' },

    // Bowls & Mains
    { id: 'buddha-bowl', cat: 'bowls', icon: 'bowl', price: 11.50, tags: ['gf', 'pick'],
      name: 'Rooted Buddha Bowl', desc: 'Quinoa, roasted beet, chickpeas, kale, avocado, and lemon-tahini dressing.' },
    { id: 'jackfruit-tacos', cat: 'bowls', icon: 'taco', price: 9.95, tags: ['gf', 'spicy'],
      name: 'Smoky Jackfruit Tacos', desc: 'Three corn tortillas with jackfruit, cabbage slaw, and cashew crema.' },
    { id: 'bean-burger', cat: 'bowls', icon: 'burger', price: 12.50, tags: [],
      name: 'Black Bean Burger', desc: 'House black bean and walnut patty, vegan aioli, pickles, and yuca fries.' },
    { id: 'sancocho', cat: 'bowls', icon: 'soup', price: 8.75, tags: ['gf'],
      name: 'Vegan Sancocho', desc: 'Our plant-based take on Panama’s national soup with yuca, ñame, corn, and culantro.' },
    { id: 'coconut-rice-bowl', cat: 'bowls', icon: 'bowl', price: 10.50, tags: ['gf'],
      name: 'Coconut Rice & Lentils', desc: 'Arroz con coco, stewed lentils, fried plantain, and tangy curtido.' },

    // Snacks & Sides
    { id: 'patacones', cat: 'snacks', icon: 'chips', price: 6.50, tags: ['gf', 'pick'],
      name: 'Patacones with Guacamole', desc: 'Twice-fried green plantain with fresh guacamole and pico de gallo.' },
    { id: 'yuca-fries', cat: 'snacks', icon: 'chips', price: 4.50, tags: ['gf'],
      name: 'Yuca Fries', desc: 'Golden yuca fries with smoky chipotle dip.' },
    { id: 'empanadas', cat: 'snacks', icon: 'taco', price: 5.75, tags: [],
      name: 'Corn Empanadas (2)', desc: 'Crispy corn empanadas filled with seasoned jackfruit and peppers.' },

    // Coffee & Drinks
    { id: 'flat-white', cat: 'drinks', icon: 'cup', price: 3.75, tags: ['gf'],
      name: 'Oat Flat White', desc: 'Double shot of Boquete espresso with silky oat milk.' },
    { id: 'latte', cat: 'drinks', icon: 'cup', price: 4.25, tags: ['gf'],
      name: 'Coconut Latte', desc: 'Espresso with steamed coconut milk and a pinch of cinnamon.' },
    { id: 'cold-brew', cat: 'drinks', icon: 'cup', price: 4.50, tags: ['gf'],
      name: 'Boquete Cold Brew', desc: 'Steeped for 18 hours and served over ice.' },
    { id: 'matcha', cat: 'drinks', icon: 'cup', price: 4.95, tags: ['gf'],
      name: 'Matcha Latte', desc: 'Ceremonial matcha with almond milk, hot or iced.' },
    { id: 'pineapple-ginger', cat: 'drinks', icon: 'glass', price: 4.25, tags: ['gf'],
      name: 'Pineapple Ginger Juice', desc: 'Cold-pressed pineapple with fresh ginger and mint.' },
    { id: 'maracuya', cat: 'drinks', icon: 'glass', price: 3.95, tags: ['gf'],
      name: 'Passion Fruit Cooler', desc: 'Maracuyá, lime, and sparkling water over ice.' },
    { id: 'green-juice', cat: 'drinks', icon: 'glass', price: 5.25, tags: ['gf'],
      name: 'Green Juice', desc: 'Cucumber, celery, spinach, apple, and lemon.' },
    { id: 'coconut-water', cat: 'drinks', icon: 'glass', price: 3.50, tags: ['gf'],
      name: 'Fresh Coconut Water', desc: 'Served cold, straight from the coconut.' },

    // Desserts
    { id: 'chia-pudding', cat: 'desserts', icon: 'cake', price: 5.25, tags: ['gf'],
      name: 'Coconut Chia Pudding', desc: 'Chia, coconut milk, and mango with toasted coconut flakes.' },
    { id: 'brownie', cat: 'desserts', icon: 'cake', price: 4.75, tags: [],
      name: 'Dark Chocolate Brownie', desc: 'Fudgy brownie made with Panamanian cacao and sea salt.' },
    { id: 'banana-bread', cat: 'desserts', icon: 'cake', price: 3.95, tags: [],
      name: 'Banana Bread Slice', desc: 'Warm banana bread with walnuts and a little cinnamon.' },
    { id: 'tres-leches', cat: 'desserts', icon: 'cake', price: 5.95, tags: [],
      name: 'Vegan Tres Leches', desc: 'Sponge soaked in three plant milks with coconut cream on top.' }
  ];

  const PRODUCT_PHOTOS = {
    'avocado-toast': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=82',
    'smoothie-bowl': 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=900&q=82',
    'yuca-hash': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82',
    'plantain-pancakes': 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=82',
    'buddha-bowl': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=82',
    'jackfruit-tacos': 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=82',
    'bean-burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=82',
    'sancocho': 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82',
    'coconut-rice-bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=82',
    'patacones': 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=82',
    'yuca-fries': 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=82',
    'empanadas': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=82',
    'flat-white': 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=82',
    'latte': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=82',
    'cold-brew': 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=82',
    'matcha': 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=82',
    'pineapple-ginger': 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=82',
    'maracuya': 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=82',
    'green-juice': 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=900&q=82',
    'coconut-water': 'https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=900&q=82',
    'chia-pudding': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=82',
    'brownie': 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=82',
    'banana-bread': 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=82',
    'tres-leches': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=82',
  };

  /* ------------------------------------------------------------------
     Small helpers
  ------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = n => '$' + n.toFixed(2);
  const roundCents = n => Math.round(n * 100) / 100;
  const byId = id => MENU.find(m => m.id === id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICONS = {
    cup: '<path d="M12 24h34v12a14 14 0 0 1-14 14h-6A14 14 0 0 1 12 36z" fill="#fff"/><path d="M46 28h4a6 6 0 0 1 0 12h-4" fill="none" stroke="#fff" stroke-width="4"/><ellipse cx="29" cy="24" rx="17" ry="4" fill="#7A4B2A"/><path d="M22 14c-2 3 2 4 0 7M30 11c-2 3 2 4 0 7M38 14c-2 3 2 4 0 7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>',
    bowl: '<path d="M6 30h52a26 24 0 0 1-52 0z" fill="#fff"/><circle cx="20" cy="26" r="9" fill="#9CC95A"/><circle cx="34" cy="24" r="8" fill="#8E2A52"/><circle cx="45" cy="27" r="7" fill="#F2B84B"/><circle cx="29" cy="30" r="5" fill="#E0452F"/>',
    toast: '<rect x="8" y="14" width="48" height="38" rx="12" fill="#E9C98B"/><rect x="14" y="20" width="36" height="26" rx="8" fill="#9CC95A"/><ellipse cx="32" cy="33" rx="12" ry="8" fill="#DDE9A6"/><circle cx="26" cy="31" r="2.5" fill="#E0452F"/><circle cx="38" cy="35" r="2.5" fill="#E0452F"/>',
    burger: '<path d="M8 28a24 18 0 0 1 48 0z" fill="#E2A64E"/><rect x="8" y="30" width="48" height="5" rx="2.5" fill="#7DB653"/><rect x="8" y="36" width="48" height="8" rx="4" fill="#5B3A26"/><path d="M8 46h48a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8z" fill="#E2A64E"/><g fill="#fff"><circle cx="22" cy="20" r="1.6"/><circle cx="32" cy="16" r="1.6"/><circle cx="42" cy="21" r="1.6"/></g>',
    taco: '<path d="M6 46a26 26 0 0 1 52 0z" fill="#EBCB7A"/><circle cx="20" cy="33" r="6" fill="#7DB653"/><circle cx="32" cy="29" r="7" fill="#C98F4E"/><circle cx="44" cy="33" r="6" fill="#E0452F"/>',
    glass: '<path d="M16 12h32l-4 40a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z" fill="#fff" opacity=".92"/><path d="M18 26h28l-2 26a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4z" fill="#F2A33A"/><path d="M38 6l-4 22" stroke="#2D6A3E" stroke-width="3" stroke-linecap="round"/>',
    chips: '<circle cx="22" cy="24" r="12" fill="#E9B94A"/><circle cx="42" cy="28" r="12" fill="#F0C65E"/><circle cx="30" cy="42" r="12" fill="#E3AC3A"/><circle cx="47" cy="47" r="7" fill="#7DB653"/>',
    cake: '<path d="M8 36l48-10v22a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#F6E7C8"/><path d="M8 36l48-10v8L8 44z" fill="#6B3E2A"/><circle cx="40" cy="20" r="6" fill="#E0452F"/><path d="M40 14c0-4 3-6 6-6" fill="none" stroke="#2D6A3E" stroke-width="2.5" stroke-linecap="round"/>',
    soup: '<path d="M8 30h48a24 22 0 0 1-48 0z" fill="#fff"/><ellipse cx="32" cy="30" rx="24" ry="5" fill="#E9B94A"/><circle cx="23" cy="30" r="3" fill="#E0872E"/><circle cx="36" cy="29" r="3" fill="#F2D46B"/><path d="M22 20c-2 3 2 4 0 7M32 16c-2 3 2 4 0 7M42 20c-2 3 2 4 0 7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>'
  };
  const icon = name => `<svg viewBox="0 0 64 64" aria-hidden="true">${ICONS[name] || ICONS.bowl}</svg>`;

  /* ------------------------------------------------------------------
     Opening hours (Panama time, UTC-5)
  ------------------------------------------------------------------ */
  const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const hoursFor = dow => (dow === 0 || dow === 6) ? { open: 8, close: 21 } : { open: 7, close: 20 };
  const fmtHour = h => {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh}:00 ${ampm}`;
  };
  const fmtTime = (h, m) => {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hh = h % 12 === 0 ? 12 : h % 12;
    return `${hh}:${String(m).padStart(2, '0')} ${ampm}`;
  };

  function panamaNow() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Panama', year: 'numeric', month: '2-digit', day: '2-digit',
      weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    const get = t => parts.find(p => p.type === t).value;
    const dowMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    let h = parseInt(get('hour'), 10);
    if (h === 24) h = 0;
    return { dow: dowMap[get('weekday')], h, m: parseInt(get('minute'), 10), date: `${get('year')}-${get('month')}-${get('day')}` };
  }

  function renderOpenStatus() {
    const now = panamaNow();
    const today = hoursFor(now.dow);
    const minutes = now.h * 60 + now.m;
    const dot = $('#openDot');
    const text = $('#openStatus');
    if (minutes >= today.open * 60 && minutes < today.close * 60) {
      dot.className = 'dot open';
      text.textContent = `Open now · until ${fmtHour(today.close)}`;
    } else if (minutes < today.open * 60) {
      dot.className = 'dot closed';
      text.textContent = `Closed · opens today at ${fmtHour(today.open)}`;
    } else {
      const next = hoursFor((now.dow + 1) % 7);
      dot.className = 'dot closed';
      text.textContent = `Closed · opens tomorrow at ${fmtHour(next.open)}`;
    }
  }

  function renderHours() {
    const now = panamaNow();
    const order = [1, 2, 3, 4, 5, 6, 0];
    $('#hoursBody').innerHTML = order.map(d => {
      const h = hoursFor(d);
      return `<tr class="${d === now.dow ? 'today' : ''}"><th scope="row">${DAY_NAMES[d]}</th><td>${fmtHour(h.open)} – ${fmtHour(h.close)}</td></tr>`;
    }).join('');
  }

  /* ------------------------------------------------------------------
     Menu
  ------------------------------------------------------------------ */
  const menuState = { cat: 'all', gf: false, q: '' };

  function renderChips() {
    const chips = [{ id: 'all', name: 'All' }, ...CATEGORIES];
    $('#catChips').innerHTML = chips.map(c =>
      `<button type="button" class="chip" data-cat="${c.id}" aria-pressed="${menuState.cat === c.id}">${esc(c.name)}</button>`
    ).join('');
  }

  function cardHtml(item, color) {
    const tags = item.tags.map(t => `<span class="tag ${t === 'pick' ? 'pick' : ''}">${TAG_LABELS[t]}</span>`).join('');
    return `
      <article class="card">
        <div class="tile product-photo" style="--c:${color}">
          <img src="${PRODUCT_PHOTOS[item.id]}" alt="${esc(item.name)}" loading="lazy" decoding="async">
        </div>
        <div class="card-body">
          <div class="card-top"><h4>${esc(item.name)}</h4><span class="price">${money(item.price)}</span></div>
          <p class="desc">${esc(item.desc)}</p>
          ${tags ? `<div class="tags">${tags}</div>` : ''}
          <button type="button" class="btn btn-primary btn-sm" data-add="${item.id}" aria-label="Add ${esc(item.name)} to cart">Add to cart</button>
        </div>
      </article>`;
  }

  function renderMenu() {
    const q = menuState.q.trim().toLowerCase();
    let html = '';
    let total = 0;
    CATEGORIES.forEach(cat => {
      if (menuState.cat !== 'all' && menuState.cat !== cat.id) return;
      const items = MENU.filter(m => m.cat === cat.id)
        .filter(m => !menuState.gf || m.tags.includes('gf'))
        .filter(m => !q || (m.name + ' ' + m.desc).toLowerCase().includes(q));
      if (!items.length) return;
      total += items.length;
      html += `<div class="menu-cat"><h3>${esc(cat.name)} <small>${esc(cat.note)}</small></h3><div class="menu-grid">${items.map(i => cardHtml(i, cat.color)).join('')}</div></div>`;
    });
    $('#menuList').innerHTML = html;
    $('#menuEmpty').hidden = total > 0;
  }

  /* ------------------------------------------------------------------
     Cart
  ------------------------------------------------------------------ */
  let cart = {};
  let orderType = 'pickup';

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.keys(saved).forEach(id => { if (byId(id) && saved[id] > 0) cart[id] = saved[id]; });
    } catch (e) { cart = {}; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
  }
  const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);

  function totals() {
    const subtotal = roundCents(Object.entries(cart).reduce((sum, [id, q]) => sum + byId(id).price * q, 0));
    const tax = roundCents(subtotal * TAX_RATE);
    const delivery = orderType === 'delivery' && subtotal > 0 ? DELIVERY_FEE : 0;
    return { subtotal, tax, delivery, total: roundCents(subtotal + tax + delivery) };
  }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    toast(`${byId(id).name} added to your cart`);
  }
  function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
  }

  function renderCart() {
    $('#cartCount').textContent = cartCount();
    const body = $('#drawerBody');
    const foot = $('#drawerFoot');
    const ids = Object.keys(cart);

    if (!ids.length) {
      body.innerHTML = `<div class="empty-cart"><p>Your cart is empty. Add a coffee, a bowl, or a slice of Vegan Tres Leches.</p><button type="button" class="btn btn-primary" data-close-cart data-goto="#menu">Browse the menu</button></div>`;
      foot.innerHTML = '';
      return;
    }

    body.innerHTML = ids.map(id => {
      const it = byId(id);
      return `
        <div class="line">
          <div><div class="line-name">${esc(it.name)}</div><div class="line-unit">${money(it.price)} each</div></div>
          <div class="line-total">${money(it.price * cart[id])}</div>
          <div class="qty" role="group" aria-label="Quantity of ${esc(it.name)}">
            <button type="button" data-dec="${id}" aria-label="Remove one ${esc(it.name)}">−</button>
            <span aria-live="polite">${cart[id]}</span>
            <button type="button" data-inc="${id}" aria-label="Add one ${esc(it.name)}">+</button>
          </div>
        </div>`;
    }).join('');

    const t = totals();
    const belowMin = orderType === 'delivery' && t.subtotal < DELIVERY_MIN;
    foot.innerHTML = `
      <div class="seg" role="group" aria-label="Order type">
        <button type="button" data-type="pickup" aria-pressed="${orderType === 'pickup'}">Pickup (free)</button>
        <button type="button" data-type="delivery" aria-pressed="${orderType === 'delivery'}">Delivery</button>
      </div>
      <div class="totals">
        <div><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
        <div><span>ITBMS tax (7%)</span><span>${money(t.tax)}</span></div>
        ${orderType === 'delivery' ? `<div><span>Delivery fee</span><span>${money(t.delivery)}</span></div>` : ''}
        <div class="grand"><span>Total (USD)</span><span>${money(t.total)}</span></div>
      </div>
      ${belowMin ? `<p class="warn">Delivery needs a minimum order of ${money(DELIVERY_MIN)} before tax. Add ${money(DELIVERY_MIN - t.subtotal)} more or choose pickup.</p>` : ''}
      <button type="button" class="btn btn-primary" id="goCheckout" ${belowMin ? 'disabled' : ''}>Go to checkout</button>
      <button type="button" class="btn btn-ghost btn-sm" id="clearCart">Clear cart</button>`;
  }

  /* ------------------------------------------------------------------
     Layers (drawer, modal), toast
  ------------------------------------------------------------------ */
  let lastFocus = null;
  function openDrawer() {
    lastFocus = document.activeElement;
    $('#overlay').classList.add('show');
    const d = $('#drawer');
    d.classList.add('show');
    d.setAttribute('aria-hidden', 'false');
    renderCart();
    setTimeout(() => $('#drawerClose').focus(), 50);
  }
  function closeDrawer(restore = true) {
    $('#overlay').classList.remove('show');
    const d = $('#drawer');
    d.classList.remove('show');
    d.setAttribute('aria-hidden', 'true');
    if (restore && lastFocus) lastFocus.focus();
  }
  function openCheckout() {
    closeDrawer(false);
    renderCheckout();
    $('#checkoutModal').hidden = false;
    setTimeout(() => $('#checkoutClose').focus(), 50);
  }
  function closeCheckout() {
    $('#checkoutModal').hidden = true;
    if (lastFocus) lastFocus.focus();
  }

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ------------------------------------------------------------------
     Checkout
  ------------------------------------------------------------------ */
  function summaryHtml() {
    const t = totals();
    const rows = Object.keys(cart).map(id => `<div class="row"><span>${cart[id]} × ${esc(byId(id).name)}</span><span>${money(byId(id).price * cart[id])}</span></div>`).join('');
    return `
      <div class="summary">
        ${rows}
        <div class="row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
        <div class="row"><span>ITBMS tax (7%)</span><span>${money(t.tax)}</span></div>
        ${t.delivery ? `<div class="row"><span>Delivery fee</span><span>${money(t.delivery)}</span></div>` : ''}
        <div class="row grand"><span>Total (USD)</span><span>${money(t.total)}</span></div>
      </div>`;
  }

  function renderCheckout() {
    const isDelivery = orderType === 'delivery';
    $('#checkoutBody').innerHTML = `
      <div class="modal-body">
        <p><strong>${isDelivery ? 'Delivery' : 'Pickup'} order</strong> · ${isDelivery ? 'about 35–45 minutes' : 'ready in 15–20 minutes'}</p>
        ${summaryHtml()}
        <form id="checkoutForm" novalidate>
          <div class="form-grid">
            <div class="field">
              <label for="cName">Full name</label>
              <input id="cName" type="text" autocomplete="name" required>
              <p class="err" id="cNameErr"></p>
            </div>
            <div class="field">
              <label for="cPhone">Phone number</label>
              <input id="cPhone" type="tel" autocomplete="tel" placeholder="+507 6000-0000" required>
              <p class="err" id="cPhoneErr"></p>
            </div>
            ${isDelivery ? `
            <div class="field full">
              <label for="cAddress">Delivery address</label>
              <input id="cAddress" type="text" autocomplete="street-address" placeholder="Street, building, apartment, neighborhood" required>
              <p class="err" id="cAddressErr"></p>
            </div>` : ''}
            <div class="field full">
              <label for="cNotes">Notes for the kitchen <span class="optional">(optional)</span></label>
              <textarea id="cNotes" rows="2" placeholder="Allergies, no onions, extra napkins…"></textarea>
            </div>
          </div>
          <p class="note" style="margin-bottom:14px">${isDelivery ? 'Pay by cash or card when your order arrives.' : 'Pay at the counter by cash or card when you pick up.'}</p>
          <button type="submit" class="btn btn-primary">Place order · ${money(totals().total)}</button>
        </form>
      </div>`;
  }

  function setErr(inputId, errId, msg) {
    const input = $('#' + inputId);
    $('#' + errId).textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  }
  const phoneOk = v => v.replace(/[^\d]/g, '').length >= 7;
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  function submitCheckout(e) {
    e.preventDefault();
    const name = $('#cName').value.trim();
    const phone = $('#cPhone').value.trim();
    let ok = true;
    ok = setErr('cName', 'cNameErr', name ? '' : 'Enter your name.') && ok;
    ok = setErr('cPhone', 'cPhoneErr', phoneOk(phone) ? '' : 'Enter a valid phone number.') && ok;
    let address = '';
    if (orderType === 'delivery') {
      address = $('#cAddress').value.trim();
      ok = setErr('cAddress', 'cAddressErr', address.length >= 8 ? '' : 'Enter your full delivery address.') && ok;
    }
    if (!ok) { const bad = $('[aria-invalid="true"]', $('#checkoutForm')); if (bad) bad.focus(); return; }

    const ref = 'RT-' + String(Math.floor(1000 + Math.random() * 9000));
    const isDelivery = orderType === 'delivery';
    const summary = summaryHtml();
    $('#checkoutBody').innerHTML = `
      <div class="modal-body">
        <div class="confirm" tabindex="-1" id="orderDone">
          <h3>Thank you, ${esc(name.split(' ')[0])}! Your order is in.</h3>
          <p class="ref">Order ${ref}</p>
          <p>${isDelivery ? `We will deliver to <strong>${esc(address)}</strong> in about 35–45 minutes.` : 'Your order will be ready at the counter in 15–20 minutes.'}</p>
          ${summary}
          <p class="note">Demo site: this order was not sent to a real kitchen.</p>
          <button type="button" class="btn btn-primary" id="doneBtn">Back to the menu</button>
        </div>
      </div>`;
    cart = {};
    saveCart();
    renderCart();
    $('#orderDone').focus();
  }

  /* ------------------------------------------------------------------
     Reservations
  ------------------------------------------------------------------ */
  function dowOf(dateStr) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).getDay();
  }

  function fillTimes() {
    const sel = $('#rTime');
    const dateStr = $('#rDate').value;
    if (!dateStr) { sel.innerHTML = '<option value="">Choose a date first</option>'; return; }
    const { open, close } = hoursFor(dowOf(dateStr));
    const now = panamaNow();
    const isToday = dateStr === now.date;
    const options = [];
    for (let mins = open * 60; mins <= (close - 1) * 60; mins += 30) {
      if (isToday && mins < now.h * 60 + now.m + 30) continue;
      options.push(mins);
    }
    sel.innerHTML = options.length
      ? '<option value="">Select a time</option>' + options.map(m => `<option value="${m}">${fmtTime(Math.floor(m / 60), m % 60)}</option>`).join('')
      : '<option value="">No times left today</option>';
  }

  function initReserve() {
    const now = panamaNow();
    const dateInput = $('#rDate');
    dateInput.min = now.date;
    dateInput.value = now.date;
    $('#rGuests').innerHTML = Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${i === 1 ? 'selected' : ''}>${i + 1} ${i === 0 ? 'guest' : 'guests'}</option>`).join('');
    fillTimes();
    dateInput.addEventListener('change', fillTimes);

    $('#reserveForm').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#rName').value.trim();
      const phone = $('#rPhone').value.trim();
      const date = $('#rDate').value;
      const time = $('#rTime').value;
      const email = $('#rEmail').value.trim();
      let ok = true;
      ok = setErr('rName', 'rNameErr', name ? '' : 'Enter your name.') && ok;
      ok = setErr('rPhone', 'rPhoneErr', phoneOk(phone) ? '' : 'Enter a valid phone number.') && ok;
      ok = setErr('rDate', 'rDateErr', date && date >= panamaNow().date ? '' : 'Choose today or a future date.') && ok;
      ok = setErr('rTime', 'rTimeErr', time ? '' : 'Select a time.') && ok;
      ok = setErr('rEmail', 'rEmailErr', !email || emailOk(email) ? '' : 'Enter a valid email address.') && ok;
      if (!ok) { const bad = $('[aria-invalid="true"]', e.target); if (bad) bad.focus(); return; }

      const guests = Number($('#rGuests').value);
      const mins = Number(time);
      const [y, m, d] = date.split('-').map(Number);
      const pretty = new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
      const ref = 'TB-' + String(Math.floor(1000 + Math.random() * 9000));
      const notes = $('#rNotes').value.trim();

      const done = $('#reserveDone');
      done.innerHTML = `
        <h3>Table requested, ${esc(name.split(' ')[0])}!</h3>
        <p class="ref">Reservation ${ref}</p>
        <dl>
          <div><dt>Date</dt><dd>${esc(pretty)}</dd></div>
          <div><dt>Time</dt><dd>${fmtTime(Math.floor(mins / 60), mins % 60)}</dd></div>
          <div><dt>Guests</dt><dd>${guests}</dd></div>
          <div><dt>Phone</dt><dd>${esc(phone)}</dd></div>
          ${notes ? `<div><dt>Requests</dt><dd>${esc(notes)}</dd></div>` : ''}
        </dl>
        <p class="note">We hold your table for 15 minutes past your reservation time. Demo site: this request was not sent to a real restaurant.</p>
        <button type="button" class="btn btn-ghost" id="newReservation">Make another reservation</button>`;
      e.target.hidden = true;
      done.hidden = false;
      done.focus();
    });

    $('#reserveDone').addEventListener('click', e => {
      if (e.target.id === 'newReservation') {
        $('#reserveDone').hidden = true;
        const form = $('#reserveForm');
        form.hidden = false;
        form.reset();
        initDefaults();
        $('#rName').focus();
      }
    });
  }
  function initDefaults() {
    const now = panamaNow();
    $('#rDate').value = now.date;
    $('#rGuests').value = '2';
    fillTimes();
    $$('#reserveForm [aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'));
    $$('#reserveForm .err').forEach(el => { el.textContent = ''; });
  }

  /* ------------------------------------------------------------------
     Wire up events
  ------------------------------------------------------------------ */
  function init() {
    loadCart();
    renderChips();
    renderMenu();
    renderCart();
    renderOpenStatus();
    renderHours();
    initReserve();
    setInterval(renderOpenStatus, 60000);

    // Mobile navigation
    const nav = $('#nav');
    const toggle = $('#navToggle');
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });
    nav.addEventListener('click', e => {
      if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });

    // Menu filters
    $('#catChips').addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      menuState.cat = btn.dataset.cat;
      renderChips();
      renderMenu();
    });
    $('#gfOnly').addEventListener('change', e => { menuState.gf = e.target.checked; renderMenu(); });
    $('#menuSearch').addEventListener('input', e => { menuState.q = e.target.value; renderMenu(); });

    // Add to cart
    $('#menuList').addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (btn) addToCart(btn.dataset.add);
    });

    // Cart open / close
    $('#cartBtn').addEventListener('click', openDrawer);
    $$('[data-open-cart]').forEach(b => b.addEventListener('click', openDrawer));
    $('#drawerClose').addEventListener('click', () => closeDrawer());
    $('#overlay').addEventListener('click', () => closeDrawer());

    // Drawer actions (delegated)
    $('#drawer').addEventListener('click', e => {
      const t = e.target;
      if (t.closest('[data-inc]')) changeQty(t.closest('[data-inc]').dataset.inc, 1);
      else if (t.closest('[data-dec]')) changeQty(t.closest('[data-dec]').dataset.dec, -1);
      else if (t.closest('[data-type]')) { orderType = t.closest('[data-type]').dataset.type; renderCart(); }
      else if (t.id === 'clearCart') { cart = {}; saveCart(); renderCart(); }
      else if (t.id === 'goCheckout') openCheckout();
      else if (t.closest('[data-close-cart]')) {
        const target = t.closest('[data-close-cart]').dataset.goto;
        closeDrawer(false);
        if (target) { const el = $(target); if (el) el.scrollIntoView(); }
      }
    });

    // Checkout
    $('#checkoutClose').addEventListener('click', closeCheckout);
    $('#checkoutModal').addEventListener('click', e => { if (e.target.id === 'checkoutModal') closeCheckout(); });
    $('#checkoutBody').addEventListener('submit', e => { if (e.target.id === 'checkoutForm') submitCheckout(e); });
    $('#checkoutBody').addEventListener('click', e => { if (e.target.id === 'doneBtn') { closeCheckout(); const m = $('#menu'); if (m) m.scrollIntoView(); } });

    // Escape key closes any open layer
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!$('#checkoutModal').hidden) closeCheckout();
      else if ($('#drawer').classList.contains('show')) closeDrawer();
    });
  }

  init();
})();
