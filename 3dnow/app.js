const products = [
  { id: 'core-one', name: 'Prusa CORE One+ Kit', category: 'printers', price: 89900, badge: 'Featured', line: 'Enclosed CoreXY · 250 × 220 × 270 mm', description: 'Build your own enclosed CoreXY printer. The CORE One+ combines a rigid steel frame, automatic chamber ventilation and a compact footprint with room for taller parts.', specs: {'Build volume': '250 × 220 × 270 mm', 'Motion system': 'CoreXY', 'Frame': 'Enclosed steel', 'Assembly': 'Kit'}, source: 'prusa-core-one' },
  { id: 'mk4s', name: 'Original Prusa MK4S', category: 'printers', price: 84900, badge: 'Best seller', line: 'Open-frame FDM · 250 × 210 × 220 mm', description: 'An assembled open-frame workhorse for everyday printing. The MK4S pairs automatic first-layer calibration with a high-flow nozzle and improved part cooling.', specs: {'Build volume': '250 × 210 × 220 mm', 'Nozzle': '0.4 mm high-flow', 'Filament diameter': '1.75 mm', 'Assembly': 'Assembled'}, source: 'original-prusa-mk4s-3d-printer' },
  { id: 'xl', name: 'Original Prusa XL', category: 'printers', price: 189900, badge: 'Large format', line: 'Single toolhead · 360 × 360 × 360 mm', description: 'A large-format printer for full-size prototypes, props and production runs. Start with one Nextruder and expand the toolchanger as your projects grow.', specs: {'Build volume': '360 × 360 × 360 mm', 'Toolheads included': '1', 'Toolhead capacity': 'Up to 5', 'Heated bed': 'Segmented'}, source: 'original-prusa-xl-assembled-single-toolhead-3d-printer' },
  { id: 'pla', name: 'Prusament PLA Orange', category: 'filament', price: 2690, line: '1.75 mm · 1 kg spool', description: 'A bright orange PLA for display pieces, prototypes and everyday prints. The material prints at relatively low temperatures and comes wound on a one-kilogram spool.', specs: {'Material': 'PLA', 'Colour': 'Prusa Orange', 'Diameter': '1.75 mm', 'Net weight': '1 kg'}, source: 'prusament-pla-prusa-orange-1kg' },
  { id: 'petg', name: 'Prusament PETG Orange', category: 'filament', price: 2790, line: '1.75 mm · 1 kg spool', description: 'A tough filament with a glossy finish for practical parts, fixtures and workshop organisers.', specs: {'Material': 'PETG', 'Colour': 'Prusa Orange', 'Diameter': '1.75 mm', 'Net weight': '1 kg'}, source: 'prusament-petg-prusa-orange-1kg' },
  { id: 'nozzle', name: 'Prusa Brass Nozzle', category: 'parts', price: 1790, line: '0.4 mm · Nextruder', description: 'A 0.4 mm brass replacement nozzle for everyday printing with non-abrasive filament. The one-piece design fits compatible Nextruder hotends.', specs: {'Material': 'Brass', 'Diameter': '0.4 mm', 'Hotend': 'Nextruder'}, source: 'prusa-nozzle-brass-0-4-mm' },
  { id: 'core-l', name: 'Prusa CORE One L+', category: 'printers', price: 149900, badge: 'Enclosed', line: 'Large CoreXY · 300 × 300 × 330 mm', description: 'A larger enclosed CoreXY printer with an actively heated chamber for roomy builds and a wider range of materials.', specs: {'Build volume': '300 × 300 × 330 mm', 'Motion system': 'CoreXY', 'Chamber': 'Actively heated', 'Assembly': 'Assembled'}, source: 'prusa-core-one-l' },
  { id: 'mk4s-kit', name: 'Original Prusa MK4S Kit', category: 'printers', price: 62900, line: 'DIY kit · 250 × 210 × 220 mm', description: 'Build the MK4S from the frame up. This kit includes the parts to assemble an open-frame MK4S with automatic first-layer calibration.', specs: {'Build volume': '250 × 210 × 220 mm', 'Nozzle': '0.4 mm high-flow', 'Filament diameter': '1.75 mm', 'Assembly': 'Kit'}, source: 'original-prusa-mk4s-3d-printer-kit' },
  { id: 'pla-white', name: 'Prusament PLA Pristine White', category: 'filament', price: 2690, line: '1.75 mm · 1 kg spool', description: 'A clean white PLA for prototypes, desk accessories and models that will be painted.', specs: {'Material': 'PLA', 'Colour': 'Pristine White', 'Diameter': '1.75 mm', 'Net weight': '1 kg'}, source: 'prusament-pla-pristine-white-1kg' },
  { id: 'petg-black', name: 'Prusament PETG Jet Black', category: 'filament', price: 2790, line: '1.75 mm · 1 kg spool', description: 'Glossy black PETG for practical parts, cases and fixtures.', specs: {'Material': 'PETG', 'Colour': 'Jet Black', 'Diameter': '1.75 mm', 'Net weight': '1 kg'}, source: 'prusament-petg-jet-black-1kg' },
  { id: 'sheet', name: 'Prusa Smooth PEI Sheet', category: 'parts', price: 2990, line: 'Double-sided · MK4S / CORE One', description: 'A flexible spring steel sheet with a smooth PEI printing surface on both sides. A good match for everyday PLA prints.', specs: {'Surface': 'Smooth PEI', 'Coating': 'Double-sided', 'Compatibility': 'MK4S, CORE One+'}, source: 'spring-steel-sheet-with-smooth-double-sided-pei' }
];

const categories = {all: 'All products', printers: '3D printers', filament: 'Filament', parts: 'Parts'};
const delivery = {standard: {name: 'Standard delivery', duration: '2–4 business days'}, express: {name: 'Express delivery', duration: '1–2 business days'}};
const main = document.querySelector('main');
const basket = document.querySelector('#basket');
const searchToggle = document.querySelector('#search-toggle');
const searchForm = document.querySelector('#search-form');
const toast = document.querySelector('#toast');
const money = new Intl.NumberFormat('en-GB', {style: 'currency', currency: 'GBP'});
const localDate = new Intl.DateTimeFormat('en-GB', {day: 'numeric', month: 'short', year: 'numeric'});
const key = '3dnow-v1:';
let cart = read('basket', {});
let wishlist = read('wishlist', []);
let orderHistory = read('orders', []);
let toastTimer;
let trackingTimer;

function read(name, fallback) {
  try { return JSON.parse(localStorage.getItem(key + name)) ?? fallback; }
  catch { return fallback; }
}
function write(name, value) {
  try { localStorage.setItem(key + name, JSON.stringify(value)); }
  catch { /* Current session remains usable when storage is unavailable. */ }
}
function escapeHTML(value) {
  const entities = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  return String(value).replace(/[&<>"']/g, character => entities[character]);
}
function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}
function price(pence) {
  return money.format(pence / 100);
}
function photo(product, extra = '') {
  return `<img src="assets/${product.id}.webp" alt="${product.name}" ${extra}>`;
}
function items() {
  return products.filter(product => cart[product.id] > 0).map(product => ({...product, qty: cart[product.id]}));
}
function subtotal(lines) {
  return lines.reduce((sum, product) => sum + product.price * product.qty, 0);
}
function shippingCost(method, total) {
  return method === 'express' ? 995 : total >= 7500 ? 0 : 495;
}
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2500);
}
function cartChange(id, delta) {
  const quantity = Math.max(0, Math.min(99, (cart[id] || 0) + delta));
  if (quantity) cart[id] = quantity;
  else delete cart[id];
  write('basket', cart);
  updateCart();
}
function routeTo(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function navCrumbs(last, middle = '') {
  return `<div class="breadcrumb"><a href="#">Home</a><span>/</span>${middle}<span>${last}</span></div>`;
}
function card(product) {
  return `<article class="card">
    <div class="card-media"><a class="card-photo" href="#product/${product.id}" aria-label="View ${product.name}">
      ${product.badge ? `<span class="badge">${product.badge}</span>` : ''}
      ${photo(product, 'loading="lazy"')}
    </a>${wishlistButton(product)}</div>
    <div class="card-info">
      <p class="meta">${categories[product.category]}</p>
      <h3><a href="#product/${product.id}">${product.name}</a></h3>
      <p class="meta">${product.line}</p>
      <div class="card-bottom"><span class="price">${price(product.price)}</span>
      <button class="quick-add" data-add="${product.id}" aria-label="Add ${product.name} to basket">${icon('plus')}</button></div>
    </div>
  </article>`;
}
function catalog(title, description, results, active = 'all') {
  return `<section class="catalog" id="catalog" aria-labelledby="catalog-title">
    <div class="catalog-head">
      <div><h2 id="catalog-title">${title}</h2><p>${description}</p></div>
      ${active === null ? '' : `<div class="filters" aria-label="Filter products">${Object.entries(categories).map(([id, name]) => `<a class="filter ${id === active ? 'active' : ''}" ${id === active ? 'aria-current="page"' : ''} href="#shop/${id}">${id === 'all' ? 'All products' : name}</a>`).join('')}</div>`}
    </div>
    ${results.length ? `<div class="product-grid">${results.map(card).join('')}</div>` : '<div class="panel">No products match that search. Try a model name or a category.</div>'}
  </section>`;
}
function home() {
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <span class="eyebrow">${icon('bolt')} The 3D printing store</span>
      <h1 id="hero-title">Make it<br><span class="accent">real.</span></h1>
      <p>3D printers, filament and parts for whatever you’re making next.</p>
      <div class="actions"><a class="button primary" href="#shop/printers">Shop 3D printers</a><a class="button secondary" href="#shop/filament">Explore filament</a></div>
    </div>
    <a class="hero-visual" href="#product/core-one" aria-label="View Prusa CORE One+ Kit">
      ${photo(products[0], 'fetchpriority="high"')}
      <span class="hero-caption"><strong>Prusa CORE One+ Kit</strong><span>${price(products[0].price)}</span></span>
    </a>
  </section>
  <div class="service-strip">
    <a href="#shipping">${icon('truck')} UK delivery</a><a href="#track">${icon('cube')} Order tracking</a><a href="#about">${icon('shield')} 3D Pay checkout</a>
  </div>
  ${catalog('Shop the collection', 'Find your next machine or restock your workbench.', products.slice(0, 8))}
  <section class="projects-home flow"><div class="catalog-head"><div><h2>Shop by project</h2><p>Find a printer and materials for what you want to make.</p></div><a class="button secondary" href="#projects">All projects</a></div>
  ${projectCards()}</section>`;
}
function productPage(product) {
  return `<section class="page">
    ${navCrumbs(product.name, `<a href="#shop/${product.category}">${categories[product.category]}</a><span>/</span>`)}
    <div class="product-detail">
      <div class="detail-photo">${photo(product)}</div>
      <div class="detail-info">
        <span class="eyebrow">${categories[product.category]}</span>
        <h1>${product.name}</h1>
        <p class="price">${price(product.price)}</p>
        <p>${product.description}</p>
        <p class="stock">${icon('check')} In stock</p>
        <p><a class="text-link" href="#shipping">See shipping and delivery options</a></p>
        <div class="actions">
          <button class="button primary" data-add="${product.id}" data-open-basket>${icon('bag')} Add to basket</button>
          <button class="button secondary" data-buy="${product.id}">Buy now</button>
          ${wishlistButton(product)}
        </div>
        ${product.category === 'printers' ? `<p><a class="text-link" href="#compare/${product.id}">Compare with other printers</a></p>` : ''}
        <h2>Specifications</h2>
        <dl class="specs">${Object.entries(product.specs).map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <p class="meta">Product photography and specifications from <a class="text-link" href="https://www.prusa3d.com/product/${product.source}/">Prusa Research</a>.</p>
      </div>
    </div>
  </section>`;
}
function orderRows(lines, editable = false) {
  return lines.map(product => `<div class="order-row">
    ${photo(product)}
    <div><strong>${product.name}</strong>
      ${editable ? `<div class="quantity">
        <button data-quantity="${product.id}" data-delta="-1" aria-label="Decrease ${product.name} quantity">${icon('minus')}</button>
        <span aria-label="Quantity ${product.qty}">${product.qty}</span>
        <button data-quantity="${product.id}" data-delta="1" aria-label="Increase ${product.name} quantity">${icon('plus')}</button>
      </div><button class="remove" data-remove="${product.id}">Remove</button>` : `<div class="meta">Qty ${product.qty}</div>`}
    </div><strong>${price(product.qty * product.price)}</strong>
  </div>`).join('');
}
function summary(total, shipping) {
  return `<div class="summary-lines">
    <div><span>Subtotal</span><strong>${price(total)}</strong></div>
    <div><span>Delivery</span><strong>${shipping ? price(shipping) : 'Free'}</strong></div>
    <div class="summary-total"><span>Total</span><strong>${price(total + shipping)}</strong></div>
  </div>`;
}
function updateCart() {
  const lines = items();
  document.querySelector('#basket-count').textContent = lines.reduce((sum, item) => sum + item.qty, 0);
  document.querySelector('#basket-content').innerHTML = lines.length
    ? `${orderRows(lines, true)}<div class="basket-footer flow"><div class="summary-lines"><div><span>Subtotal</span><strong>${price(subtotal(lines))}</strong></div></div><a class="button primary wide" href="#checkout" data-close-basket>Checkout</a><button class="button secondary wide" data-close-basket>Continue shopping</button></div>`
    : '<div class="flow"><p>Your basket is empty.</p><a class="button primary" href="#shop/all" data-close-basket>Shop the collection</a></div>';
}
function checkout() {
  const lines = items();
  if (!lines.length) return '<section class="page flow"><h1>Checkout</h1><p>Your basket is empty.</p><div><a class="button primary" href="#shop/all">Shop the collection</a></div></section>';
  const total = subtotal(lines);
  return `<section class="page">
    ${navCrumbs('Checkout')}<h1>Checkout</h1>
    <form id="checkout-form" class="checkout-grid">
      <div class="flow">
        <section class="panel flow">
          <h2>Shipping information</h2>
          <div class="fields">
            <label class="field"><span>Full name</span><input name="name" autocomplete="shipping name" required maxlength="100"></label>
            <label class="field"><span>Email address</span><input name="email" type="email" autocomplete="email" required maxlength="150"></label>
            <label class="field full"><span>Address</span><input name="address" autocomplete="shipping street-address" required maxlength="160"></label>
            <label class="field"><span>Town or city</span><input name="city" autocomplete="shipping address-level2" required maxlength="80"></label>
            <label class="field"><span>Postcode</span><input name="postcode" autocomplete="shipping postal-code" required maxlength="12"></label>
            <label class="field full"><span>Country</span><select name="country" autocomplete="shipping country"><option value="GB">United Kingdom</option></select></label>
          </div>
          <button class="button secondary" type="button" data-fill-address>Use sample shipping details</button>
        </section>
        <section class="panel flow"><h2>Delivery method</h2>
          ${Object.entries(delivery).map(([method, info]) => `<label class="choice">
            <input type="radio" name="delivery" value="${method}" ${method === 'standard' ? 'checked' : ''}>
            <span><strong>${info.name} · ${shippingCost(method, total) ? price(shippingCost(method, total)) : 'Free'}</strong><small>${info.duration}</small></span>
          </label>`).join('')}
        </section>
        <section class="panel flow"><h2>Payment</h2><div class="choice"><span class="paymark">${icon('bolt')} 3D Pay</span><span class="muted">Instant approval</span></div></section>
      </div>
      <aside class="panel flow" aria-label="Order summary">
        <h2>Order summary</h2>
        <div id="checkout-items">${orderRows(lines)}</div>
        <div id="checkout-total" aria-live="polite">${summary(total, shippingCost('standard', total))}</div>
        <button class="button primary wide" type="submit">${icon('bolt')} Place order with 3D Pay</button>
        <p class="meta">Read our <a class="text-link" href="#terms" target="_blank" rel="noopener">Terms of service</a> and <a class="text-link" href="#privacy" target="_blank" rel="noopener">Privacy policy</a>.</p>
      </aside>
    </form>
  </section>`;
}
function placeOrder(form) {
  const lines = items();
  if (!lines.length) return;
  const details = new FormData(form);
  const method = details.get('delivery');
  const total = subtotal(lines);
  const order = {
    id: '3DN-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
    date: Date.now(),
    lines: lines.map(({id, name, price, qty}) => ({id, name, price, qty})),
    method,
    total,
    shipping: shippingCost(method, total),
    city: String(details.get('city')).trim()
  };
  orderHistory = [order, ...orderHistory].slice(0, 20);
  write('orders', orderHistory);
  cart = {};
  write('basket', cart);
  updateCart();
  routeTo('#confirmation/' + order.id);
}
function confirmation(order) {
  return `<section class="page narrow flow">
    ${navCrumbs('Order confirmation')}
    <div class="panel flow"><span class="stock">${icon('check')} 3D Pay approved</span><h1>Order confirmed.</h1>
      <p>Order <strong>${order.id}</strong> was placed on ${localDate.format(order.date)}.</p>
      <p>${delivery[order.method].name} to ${escapeHTML(order.city)}, United Kingdom · ${delivery[order.method].duration}</p>
      <div class="actions"><a class="button primary" href="#track/${order.id}">Track this order</a><a class="button secondary" href="#shop/all">Continue shopping</a></div>
    </div>
    <div class="panel flow"><h2>Order summary</h2><div>${orderRows(order.lines)}</div>${summary(order.total, order.shipping)}</div>
  </section>`;
}
const trackingSteps = [
  {title: 'Order confirmed', description: '3D Pay approved your order.', driver: 'Waiting for dispatch', after: 0},
  {title: 'Packed', description: 'Your items have been packed at the dispatch hub.', driver: 'Waiting for collection', after: 20},
  {title: 'In transit', description: 'Your parcel is on its way to the local depot.', driver: 'Heading to the local depot', after: 55},
  {title: 'Out for delivery', description: 'Your driver has collected the parcel from the depot.', driver: 'Three stops before yours', after: 95},
  {title: 'You’re next', description: 'Your driver is on their way to your address.', driver: 'Your stop is next', after: 130},
  {title: 'Delivered', description: 'Your parcel has arrived at its destination.', driver: 'Delivery completed', after: 165}
];

function trackingStage(order) {
  const elapsed = (Date.now() - order.date) / 1000;
  return Math.max(0, trackingSteps.findLastIndex(step => elapsed >= step.after));
}
function deliveryWindow(order) {
  const day = new Date(order.date);
  let workingDays = order.method === 'express' ? 1 : 3;
  while (workingDays > 0) {
    day.setDate(day.getDate() + 1);
    if (day.getDay() !== 0 && day.getDay() !== 6) workingDays--;
  }
  const date = new Intl.DateTimeFormat('en-GB', {weekday: 'long', day: 'numeric', month: 'long'}).format(day);
  return `${date}, ${order.method === 'express' ? '10am to noon' : '1pm to 4pm'} UK time`;
}
function trackingProgress(stage) {
  return `<div class="tracking-status" role="status"><strong>${trackingSteps[stage].title}</strong><span>${trackingSteps[stage].description}</span></div>
    <ol class="timeline">${trackingSteps.map((step, index) => `<li class="${index <= stage ? 'done' : ''}" ${index === stage ? 'aria-current="step"' : ''}><span class="step" aria-hidden="true">${index <= stage ? icon('check') : '·'}</span><div><strong>${step.title}</strong><small>${index <= stage ? step.description : 'Pending'}</small></div></li>`).join('')}</ol>`;
}
function driverUpdate(stage) {
  return `<span class="badge">${trackingSteps[stage].driver}</span>`;
}
function tracking(order, requestedId = '') {
  if (order) {
    const stage = trackingStage(order);
    return `<section class="page narrow flow">
      ${navCrumbs('Track order')}<h1>Track order</h1>
      <div class="panel flow">
        <span class="eyebrow">${icon('truck')} Layerline Delivery</span><h2>${order.id}</h2>
        <p>${delivery[order.method].name} to ${escapeHTML(order.city)} · ${delivery[order.method].duration}</p>
        <div class="delivery-window"><strong>Delivery window</strong><span>${deliveryWindow(order)}</span></div>
        <div id="tracking-progress">${trackingProgress(stage)}</div>
      </div>
      <div class="panel flow"><h2>Your driver</h2><p><strong>Jamie R.</strong><br>Layerline Delivery · Vehicle 3DN-14</p><div id="driver-update">${driverUpdate(stage)}</div></div>
      <div class="actions"><a class="button secondary" href="#track">Look up another order</a><a class="button dark" href="#confirmation/${order.id}">View order summary</a></div>
    </section>`;
  }
  return `<section class="page narrow flow">
    ${navCrumbs('Track order')}<h1>Track order</h1>
    <form id="tracking-form" class="panel flow">
      <label class="field"><span>Order number</span><input name="order" type="text" placeholder="3DN-XXXXXXXX" required maxlength="20" value="${escapeHTML(requestedId)}"></label>
      ${requestedId ? '<p role="alert">We couldn’t find that order number. Check the number from your order confirmation.</p>' : '<p class="muted">Find your order number on the order confirmation page.</p>'}
      <div><button class="button primary">Find my order</button></div>
    </form>
    ${orderHistory.length ? `<div class="panel flow"><h2>Recent orders</h2>${orderHistory.map(entry => `<p><a class="text-link" href="#track/${entry.id}">${entry.id}</a> · ${localDate.format(entry.date)}</p>`).join('')}</div>` : ''}
  </section>`;
}
function shippingPage() {
  return `<section class="page narrow flow">
    ${navCrumbs('Shipping information')}<h1>Shipping information</h1>
    <div class="panel flow"><h2>UK delivery options</h2>
      <div class="summary-lines"><div><span><strong>Standard delivery</strong><br>2–4 business days</span><strong>£4.95</strong></div>
      <div><span><strong>Express delivery</strong><br>1–2 business days</span><strong>£9.95</strong></div></div>
      <p>Standard delivery is free on UK mainland orders of £75 or more.</p>
    </div>
    <div class="panel flow"><h2>About your delivery</h2>
      <details><summary>Where is my parcel?</summary><p>Use your order number to check packing, dispatch and your driver’s progress on the <a class="text-link" href="#track">order tracking page</a>.</p></details>
      <details><summary>What are business days?</summary><p>Estimates count Monday through Friday and exclude UK bank holidays.</p></details>
    </div>
  </section>`;
}
function aboutPage() {
  return `<section class="page narrow flow">
    ${navCrumbs('About 3DNow')}<h1>About 3DNow</h1>
    <div class="panel flow"><h2>3D printing for your workbench</h2><p>Shop desktop printers, everyday filament and replacement parts in one place. Each product page lists dimensions, material or compatibility details.</p><div><a class="button primary" href="#shop/all">Browse the shop</a></div></div>
    <div class="panel flow"><h2>Checkout and delivery</h2><p>Checkout uses 3D Pay for instant approval. Choose a delivery service and follow your order from the dispatch hub to your doorstep.</p><div class="actions"><a class="button secondary" href="#shipping">Shipping information</a><a class="button secondary" href="#track">Track order</a></div></div>
  </section>`;
}
function render({initial = false} = {}) {
  clearInterval(trackingTimer);
  const [page, rawValue = ''] = location.hash.slice(1).split('/');
  let value;
  try { value = decodeURIComponent(rawValue); } catch { value = ''; }
  const product = products.find(item => item.id === value);
  const order = orderHistory.find(entry => entry.id === value);
  let title = '';
  let content;
  switch (page) {
    case 'shop': {
      const category = Object.hasOwn(categories, value) ? value : 'all';
      const results = products.filter(item => category === 'all' || item.category === category);
      title = categories[category];
      content = `<div class="page">${navCrumbs(title)}${catalog(title, `${results.length} products`, results, category)}</div>`;
      break;
    }
    case 'search': {
      title = 'Search';
      const query = value.trim().toLowerCase();
      const results = products.filter(item => [item.name, categories[item.category], item.line, item.description].join(' ').toLowerCase().includes(query));
      content = `<div class="page">${navCrumbs(title)}${catalog('Search results', value ? `${results.length} results for “${escapeHTML(value)}”` : `${results.length} products`, results, '')}</div>`;
      break;
    }
    case 'product':
      title = product?.name || 'Product unavailable';
      content = product ? productPage(product) : '<section class="page flow"><h1>Product unavailable</h1><div><a class="button primary" href="#shop/all">Back to the shop</a></div></section>';
      break;
    case 'checkout':
      title = 'Checkout';
      content = checkout();
      break;
    case 'confirmation':
      title = order ? 'Order confirmed' : 'Track order';
      content = order ? confirmation(order) : tracking(null, value);
      break;
    case 'track':
      title = 'Track order';
      content = tracking(order, value);
      if (order) {
        let stage = trackingStage(order);
        if (stage < trackingSteps.length - 1) trackingTimer = setInterval(() => {
          const next = trackingStage(order);
          if (next === stage) return;
          stage = next;
          document.querySelector('#tracking-progress').innerHTML = trackingProgress(stage);
          document.querySelector('#driver-update').innerHTML = driverUpdate(stage);
          if (stage === trackingSteps.length - 1) clearInterval(trackingTimer);
        }, 3000);
      }
      break;
    case 'projects': {
      const project = projects.find(entry => entry.id === value);
      title = project?.name || 'Shop by project';
      content = projectPage(project);
      break;
    }
    case 'kit':
      title = 'Build a starter kit';
      content = kitPage(value);
      break;
    case 'compare':
      title = 'Compare printers';
      content = comparePage(value);
      break;
    case 'wishlist':
      title = 'Wishlist';
      content = wishlistPage();
      break;
    case 'terms':
    case 'privacy':
      title = page === 'terms' ? 'Terms of service' : 'Privacy policy';
      content = policyPage(page);
      break;
    case 'shipping':
      title = 'Shipping information';
      content = shippingPage();
      break;
    case 'about':
      title = 'About 3DNow';
      content = aboutPage();
      break;
    default:
      content = home();
  }
  main.innerHTML = content;
  document.title = title ? `${title} | 3DNow` : '3DNow | 3D printers, filament and parts';
  document.querySelectorAll('.header nav a').forEach(link => {
    if (link.hash === location.hash || location.hash.startsWith(link.hash + '/')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  if (!initial) {
    window.scrollTo({top: 0, behavior: 'instant'});
    if (!basket.open) main.focus({preventScroll: true});
  }
}
document.querySelector('#basket-open').addEventListener('click', () => basket.showModal());
document.querySelector('#basket-close').addEventListener('click', () => basket.close());
basket.addEventListener('click', event => {
  if (event.target === basket && event.clientX < basket.getBoundingClientRect().left) basket.close();
});
searchToggle.addEventListener('click', () => {
  searchForm.hidden = !searchForm.hidden;
  searchToggle.setAttribute('aria-expanded', String(!searchForm.hidden));
  if (!searchForm.hidden) document.querySelector('#query').focus();
});
document.addEventListener('click', event => {
  const save = event.target.closest('[data-save]');
  if (save) {
    changeWishlist(save.dataset.save);
    return;
  }
  const close = event.target.closest('[data-close-basket]');
  if (close) basket.close();
  const trigger = event.target.closest('[data-add], [data-buy], [data-quantity], [data-remove], [data-fill-address]');
  if (!trigger) return;
  const {add, buy, quantity, delta, remove, fillAddress} = trigger.dataset;
  if (add || buy) {
    cartChange(add || buy, 1);
    if (buy) routeTo('#checkout');
    else if ('openBasket' in trigger.dataset) basket.showModal();
    else showToast('Added to your basket');
    return;
  }
  if (quantity || remove) {
    const id = quantity || remove;
    cartChange(id, remove ? -cart[id] : Number(delta));
    const selector = quantity ? `[data-quantity="${id}"][data-delta="${delta}"]` : `[data-remove="${id}"]`;
    (basket.querySelector(selector) || basket.querySelector('#basket-close')).focus();
    if (location.hash === '#checkout') {
      // Leave the shipping form intact when shopping from its basket drawer.
      const aside = document.querySelector('#checkout-form aside');
      if (aside && items().length) {
        const form = document.querySelector('#checkout-form');
        const total = subtotal(items());
        document.querySelector('#checkout-items').innerHTML = orderRows(items());
        form.querySelectorAll('[name="delivery"]').forEach(option => {
          const shipping = shippingCost(option.value, total);
          option.nextElementSibling.querySelector('strong').textContent = delivery[option.value].name + ' · ' + (shipping ? price(shipping) : 'Free');
        });
        document.querySelector('#checkout-total').innerHTML = summary(total, shippingCost(form.elements.delivery.value, total));
      } else render();
    }
  }
  if (fillAddress !== undefined) {
    const fields = document.querySelector('#checkout-form').elements;
    const address = {name: 'Alex Morgan', email: 'alex@example.com', address: '10 Example Lane', city: 'Bristol', postcode: 'BS1 1AA'};
    Object.entries(address).forEach(([field, value]) => { fields[field].value = value; });
  }
});
document.addEventListener('change', event => {
  if (event.target.name !== 'delivery') return;
  const total = subtotal(items());
  document.querySelector('#checkout-total').innerHTML = summary(total, shippingCost(event.target.value, total));
});
document.addEventListener('submit', event => {
  switch (event.target.id) {
    case 'search-form': {
      event.preventDefault();
      const query = new FormData(searchForm).get('query').trim();
      routeTo('#search/' + encodeURIComponent(query));
      searchForm.hidden = true;
      searchToggle.setAttribute('aria-expanded', 'false');
      break;
    }
    case 'kit-form': {
      event.preventDefault();
      const {printer, project} = event.target.elements;
      const kit = kitProducts(printer.value, project.value);
      if (kit.some(product => cart[product.id] >= 99)) {
        showToast('Your basket has reached the quantity limit for an item in this kit');
        break;
      }
      for (const product of kit) cart[product.id] = (cart[product.id] || 0) + 1;
      write('basket', cart);
      updateCart();
      basket.showModal();
      break;
    }
    case 'checkout-form':
      event.preventDefault();
      placeOrder(event.target);
      break;
    case 'tracking-form': {
      event.preventDefault();
      const id = new FormData(event.target).get('order').trim().toUpperCase();
      routeTo('#track/' + encodeURIComponent(id));
      break;
    }
  }
});
window.addEventListener('hashchange', () => render());
updateCart();
render({initial: true});
