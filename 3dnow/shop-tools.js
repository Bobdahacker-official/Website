const projects = [
  {
    id: 'desk',
    name: 'Desk organisers',
    image: 'project-desk',
    alt: 'A 3D-printed cable holder fitted beneath a desk',
    credit: 'Sailorspoon on Printables',
    creditUrl: 'https://www.printables.com/model/1557153-parametric-desk-cable-holder-freecad-file-included',
    license: 'CC BY-SA 4.0 · cropped',
    description: 'Tidy up cables and small tools with clips, mounts and trays that fit your desk.',
    materials: ['pla', 'pla-white'],
    extra: 'sheet',
    tip: 'Start with PLA for trays and organisers. Print a short test piece before making a full-width tray.'
  },
  {
    id: 'props',
    name: 'Cosplay & display',
    image: 'project-props',
    alt: 'Orange 3D-printed dragon sculpture',
    credit: 'Prusa Research',
    creditUrl: 'https://www.prusa3d.com/product/prusament-petg-prusa-orange-1kg/',
    description: 'Print display pieces, costume details and props you can sand and paint.',
    materials: ['pla-white', 'pla'],
    extra: 'nozzle',
    tip: 'Split large props at seams you can hide when you join and paint the pieces.'
  },
  {
    id: 'repairs',
    name: 'Replacement parts',
    image: 'project-repairs',
    alt: 'Orange 3D-printed clamp and screw components',
    credit: 'Prusa Research',
    creditUrl: 'https://www.prusa3d.com/product/prusament-petg-prusa-orange-1kg/',
    description: 'Make a replacement knob, bracket or clamp for your workshop.',
    materials: ['petg', 'petg-black'],
    extra: 'nozzle',
    tip: 'Measure the original part and print a small fit test before committing to the whole piece.'
  }
];

const printerSpecs = {
  'core-one': {enclosure: 'Enclosed', assembly: 'Kit', sheet: 'MK4S / CORE One', materials: 'PLA, PETG, ASA and more'},
  mk4s: {enclosure: 'Open frame', assembly: 'Assembled', sheet: 'MK4S / CORE One', materials: 'PLA, PETG, TPU and more'},
  xl: {enclosure: 'Open frame', assembly: 'Assembled', materials: 'PLA, PETG, TPU and more'},
  'core-l': {enclosure: 'Enclosed', assembly: 'Assembled', materials: 'PLA, PETG, ASA and more'},
  'mk4s-kit': {enclosure: 'Open frame', assembly: 'Kit', sheet: 'MK4S / CORE One', materials: 'PLA, PETG, TPU and more'}
};

function projectCards() {
  return `<div class="project-grid">${projects.map(project => `<article class="project-card">
    <a href="#projects/${project.id}" class="project-photo" aria-label="Shop ${project.name.toLowerCase()}">
      <img src="assets/${project.image}.webp" alt="${project.alt}" loading="lazy" width="640" height="480">
    </a>
    <div><h3><a href="#projects/${project.id}">${project.name}</a></h3><p>${project.description}</p></div>
  </article>`).join('')}</div>`;
}

function projectPage(project) {
  if (!project) return `<section class="page flow">
    ${navCrumbs('Shop by project')}<h1>Shop by project</h1>
    ${projectCards()}
  </section>`;
  const recommendations = products.filter(product => project.materials.includes(product.id) || product.id === project.extra);
  return `<section class="page flow">
    ${navCrumbs(project.name, '<a href="#projects">Shop by project</a><span>/</span>')}
    <div class="project-feature">
      <div class="flow"><h1>${project.name}</h1><p>${project.description}</p><p class="muted">${project.tip}</p>
      <div><a class="button primary" href="#kit/${project.id}">Build a kit for this project</a></div>
      <p class="meta">Photo by <a class="text-link" href="${project.creditUrl}">${project.credit}</a>${project.license ? ` · <a class="text-link" href="https://creativecommons.org/licenses/by-sa/4.0/">${project.license}</a>` : ''}</p></div>
      <img src="assets/${project.image}.webp" alt="${project.alt}" width="640" height="480">
    </div>
    ${catalog('Shopping list', 'Filament and tools for this project.', recommendations, null)}
  </section>`;
}

function hardwareFor(project, printer) {
  if (project.extra === 'sheet' && printerSpecs[printer.id].sheet) return 'sheet';
  return 'nozzle';
}

function kitProducts(printerId, projectId) {
  const printer = products.find(product => product.id === printerId && product.category === 'printers');
  const project = projects.find(entry => entry.id === projectId);
  if (!printer || !project) return [];
  return [printer, ...[project.materials[0], hardwareFor(project, printer)].map(id => products.find(product => product.id === id)).filter(Boolean)];
}

function kitResults(printerId, projectId) {
  const lines = kitProducts(printerId, projectId);
  return `<div>${orderRows(lines.map(product => ({...product, qty: 1})))}</div>
    <div class="summary-lines"><div class="summary-total"><span>Kit total</span><strong>${price(lines.reduce((sum, product) => sum + product.price, 0))}</strong></div></div>
    <button class="button primary wide" type="submit">${icon('bag')} Add full kit to basket</button>`;
}

function kitPage(projectId) {
  const project = projects.find(entry => entry.id === projectId) || projects[0];
  const printers = products.filter(product => product.category === 'printers');
  return `<section class="page flow">
    ${navCrumbs('Build a starter kit')}<h1>Build a starter kit</h1>
    <p class="muted">Choose a printer and a project to get compatible filament and hardware.</p>
    <form id="kit-form" class="checkout-grid">
      <div class="panel flow"><h2>Set up your kit</h2>
        <label class="field"><span>Printer</span><select name="printer">${printers.map(product => `<option value="${product.id}">${product.name}</option>`).join('')}</select></label>
        <label class="field"><span>Project</span><select name="project">${projects.map(entry => `<option value="${entry.id}" ${entry.id === project.id ? 'selected' : ''}>${entry.name}</option>`).join('')}</select></label>
        <p class="muted" id="kit-tip">${project.tip}</p>
      </div>
      <section class="panel flow"><h2>Your starter kit</h2><div id="kit-results" class="flow">${kitResults(printers[0].id, project.id)}</div></section>
    </form>
  </section>`;
}

function comparisonTable(ids) {
  const selected = ids.map(id => products.find(product => product.id === id)).filter(Boolean);
  const rows = {
    'Price': printer => price(printer.price),
    'Build volume': printer => printer.specs['Build volume'],
    'Enclosure': printer => printerSpecs[printer.id].enclosure,
    'Assembly': printer => printerSpecs[printer.id].assembly,
    'Materials': printer => printerSpecs[printer.id].materials
  };
  return `<table class="compare-table">
    <caption class="sr-only">Selected printer specifications</caption>
    <thead><tr><th scope="col">Specification</th>${selected.map(printer => `<th scope="col">${photo(printer)}<a class="text-link" href="#product/${printer.id}">${printer.name}</a></th>`).join('')}</tr></thead>
    <tbody>${Object.entries(rows).map(([name, value]) => `<tr><th scope="row">${name}</th>${selected.map(printer => `<td>${value(printer)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

function comparePage(printerId) {
  const printers = products.filter(product => product.category === 'printers');
  const selected = [printerId, ...printers.map(printer => printer.id)].filter((id, index, ids) => Object.hasOwn(printerSpecs, id) && ids.indexOf(id) === index).slice(0, 3);
  return `<section class="page flow">
    ${navCrumbs('Compare printers')}<h1>Compare printers</h1>
    <p class="muted">Choose up to three models to compare build space, setup and materials.</p>
    <div class="panel"><div class="compare-selects" id="compare-selects">${selected.map((id, index) => `<label class="field"><span>Printer ${index + 1}</span><select aria-label="Printer ${index + 1}">
      ${index > 0 ? '<option value="">None</option>' : ''}
      ${printers.map(printer => `<option value="${printer.id}" ${printer.id === id ? 'selected' : ''} ${id !== printer.id && selected.includes(printer.id) ? 'disabled' : ''}>${printer.name}</option>`).join('')}
    </select></label>`).join('')}</div></div>
    <div class="panel compare-scroll" id="compare-results" tabindex="0" role="region" aria-label="Printer comparison table">${comparisonTable(selected)}</div>
  </section>`;
}

function wishlistButton(product) {
  return `<button type="button" class="save-product" data-save="${product.id}" aria-label="Save ${product.name} to wishlist" aria-pressed="${wishlist.includes(product.id)}">${icon('heart')}</button>`;
}

function wishlistPage() {
  const saved = products.filter(product => wishlist.includes(product.id));
  return `<section class="page flow">
    ${navCrumbs('Wishlist')}<h1>Wishlist</h1>
    ${saved.length ? `<p class="muted">${saved.length} saved ${saved.length === 1 ? 'product' : 'products'}</p><div class="product-grid">${saved.map(card).join('')}</div>` : '<div class="panel flow"><h2>Your wishlist is empty</h2><p>Tap the heart on a product to save it here.</p><div><a class="button primary" href="#shop/all">Browse products</a></div></div>'}
  </section>`;
}

function changeWishlist(id) {
  const saved = wishlist.includes(id);
  wishlist = saved ? wishlist.filter(productId => productId !== id) : [...wishlist, id];
  write('wishlist', wishlist);
  if (location.hash === '#wishlist') {
    const nextId = wishlist[0];
    render({initial: true});
    (main.querySelector(`[data-save="${nextId}"]`) || main.querySelector('.button'))?.focus();
  } else {
    main.querySelectorAll(`[data-save="${id}"]`).forEach(button => button.setAttribute('aria-pressed', String(!saved)));
  }
  showToast(saved ? 'Removed from your wishlist' : 'Saved to your wishlist');
}

const contact = `<div class="panel flow"><h2>Contact</h2>
  <p>Primary contact <a class="text-link" href="https://github.com/Bobdahacker-official">Bobdahacker-official on GitHub</a>.</p>
  <p>Backup email <a class="text-link" href="mailto:abgreplicationerr5@gmail.com">abgreplicationerr5@gmail.com</a>.</p>
</div>`;

function policyPage(page) {
  const terms = page === 'terms';
  const title = terms ? 'Terms of service' : 'Privacy policy';
  const content = terms ? `
    <section class="panel flow"><h2>Using 3DNow</h2><p>You can browse the catalogue, build a kit, compare printers, save products, and use checkout and tracking. Prices are displayed in pounds sterling. Check product specifications and compatibility before using a printer or accessory.</p></section>
    <section class="panel flow"><h2>Checkout and order tracking</h2><p>3D Pay approves checkout in your browser and creates a local order reference. Checkout does not charge you or send a fulfilment request. Delivery options, tracking milestones, and driver updates are part of the browser-based order experience.</p><p>A confirmation records your order in this browser. It does not create a purchase contract or a shipment.</p></section>
    <section class="panel flow"><h2>Product materials</h2><p>Product names, images, and specifications identify the corresponding products. Product photography is credited to its source on the product pages.</p></section>`
    : `
    <section class="panel flow"><h2>Information entered at checkout</h2><p>The checkout form processes your name, email, and shipping details in your browser. The saved order includes the destination town or city, delivery selection, items, totals, date, and order reference. Your name, email, street address, and postcode are not stored by 3DNow. 3D Pay has no card fields.</p></section>
    <section class="panel flow"><h2>Browser storage</h2><p>3DNow stores your basket, wishlist, and up to 20 recent orders in this browser. These records let you continue shopping and look up earlier orders on the same browser. Clear this site’s data in your browser settings to remove them.</p></section>
    <section class="panel flow"><h2>Hosting and fonts</h2><p>GitHub Pages hosts 3DNow and Google Fonts serves its typefaces. Their servers receive ordinary web request information when your browser requests pages or fonts. 3DNow does not include analytics, advertising trackers, or a customer account system.</p><p>If you contact us, the information you choose to share can be used to respond to your request.</p></section>`;
  return `<section class="page narrow flow">${navCrumbs(title)}<h1>${title}</h1><p class="muted">Updated 1 December 2026</p>${content}${contact}</section>`;
}

document.addEventListener('change', event => {
  const kit = event.target.closest('#kit-form');
  if (kit) {
    const {printer, project} = kit.elements;
    document.querySelector('#kit-results').innerHTML = kitResults(printer.value, project.value);
    document.querySelector('#kit-tip').textContent = projects.find(entry => entry.id === project.value).tip;
  }
  const comparison = event.target.closest('#compare-selects');
  if (comparison) {
    const selects = [...comparison.querySelectorAll('select')];
    const ids = selects.map(select => select.value);
    selects.forEach((select, index) => {
      for (const option of select.options) option.disabled = Boolean(option.value && ids.some((id, other) => index !== other && id === option.value));
    });
    document.querySelector('#compare-results').innerHTML = comparisonTable(ids);
  }
});
