"use strict";

const WOODS = [
  { name: 'Ash',      img: 'ash',      price: 3790, note: 'Ash is pale cream to light tan, with long, straight grain you can feel under your fingertips. It is one of the heavier woods and mellows to a soft gold.' },
  { name: 'Oak',      img: 'oak',      price: 3790, stock: true, note: 'Oak is light to medium brown, with bold grain and a natural texture. It is dense and heavy and deepens to a warm amber.' },
  { name: 'Mahogany', img: 'mahagony', price: 3890, note: 'Mahogany is reddish brown, with a ribbon stripe that shifts as light moves across it. It is mid-weight and darkens slowly with age.' },
  { name: 'Cherry',   img: 'cherry',   price: 3890, stock: true, note: 'Cherry is a light pinkish brown, with fine, even grain and a satin surface. It is light in the hands and darkens within months to a deep reddish gold.' },
  { name: 'Black Walnut', img: 'walnut', price: 3990, stock: true, note: 'Black Walnut is chocolate brown, with mostly straight grain and a silky surface. It is lighter than oak and ash and warms in color over the years.' },
  { name: 'Solar Walnut', img: 'solar-walnut', ext: 'jpg', uncropped: true, price: 3990, note: 'Solar Walnut keeps pale sapwood beside dark heartwood, in bands of cream and chocolate. It has the weight and feel of Black Walnut, and its contrast softens with age.' }
];

const ACCESSORIES = [
  { name: 'Neotone Semi-Rigid Case', desc: 'Safely transport and store your Neotone', included: true },
  { name: 'Charger',                 desc: '12 V adapter', included: true },
  { name: 'Donut Stand',             desc: 'Low profile protection when playing on a flat surface', price: 25 },
  { name: 'Desktop Stand',           desc: 'For tabletop display and cable organization', price: 12 },
  { name: 'Intech Knot',             desc: 'Midi USB host for controlling the Neotone with external instruments', price: 80 },
  { name: 'Headphone “L” Adapter', desc: 'Low profile headphone connection', price: 2 },
  { name: 'MIDI DIN Adapter',        desc: 'Connect to classic MIDI hardware', price: 8 },
  { name: 'Wood Care Kit',           desc: 'Maintain the finish of your instrument', price: 9 },
  { name: 'Neotone Carry Bag',       desc: 'Lightweight canvas bag for everyday transport', price: 28 }
];

const PRODUCT = { name: 'Neotone Mutant', short: 'Mutant', href: 'mutant.html' };
const PRICE_NOTE = '(includes VAT and shipping)';

const MERCH = [
  { name: '[Art object]',  desc: '[Artist]', price: '[Price]', href: '#', home: true },
  { name: 'Neotone Shirt', price: '[Price]', home: true },
  { name: 'Neotone Cup',   price: '[Price]' },
  { name: 'Neotone Hat',   price: '[Price]' },
  { name: 'Sticker Pack',  price: '[Price]' }
];
const BSTOCK = [{ name: '[B-stock instrument]', desc: '[Condition]', price: '[Price]', href: PRODUCT.href }];
const DOWNLOADS = [{ name: '[3D-printable file]', desc: '[Description]', price: 'Free', action: 'Get' }];

const KINDS = [
  ['tonefield', 'Tonefield'],
  ['artists', 'Artists'],
  ['guides', 'Guides'],
  ['workshop', 'Workshop']
];

const SECTIONS = [['mutant', PRODUCT.short, PRODUCT.href]].concat(KINDS.map(k => [k[0], k[1], 'library.html?kind=' + k[0]]));

const STAGES = {
  mvp: {
    name: 'MVP',
    home: PRODUCT.href,
    menu: false,
    pages: [PRODUCT.href, 'shop.html', 'checkout.html', 'about.html', 'scales-menu.html'],
    shop: ['instruments', 'accessories'],
    manual: 'https://manual.digitalhandpan.com'
  },
  full: { name: 'Full', home: 'index.html', menu: true }
};
const STAGE_KEY = 'neotone_stage';
const PAGE = location.pathname.split('/').pop() || 'index.html';

function storedStage() {
  try { return localStorage.getItem(STAGE_KEY); } catch (e) { return null; }
}
const STAGE = STAGES[storedStage()] || STAGES.full;

function stageHas(list, id) {
  return !list || list.indexOf(id) >= 0;
}
function inStage(page) {
  return stageHas(STAGE.pages, page);
}
function setStage(id) {
  try { localStorage.setItem(STAGE_KEY, id); } catch (e) {}
  location.reload();
}
if (!inStage(PAGE)) location.replace(STAGE.home);

const MARK = '<a class="mark" href="' + STAGE.home + '"><img src="../../media/svg_wordmarks/neotone.svg" alt="Neotone"></a>';

function hrefAttrs(href) {
  return 'href="' + href + '"' + (href === '#' ? ' onclick="pieceLink(event)"' : '');
}

function currentSection() {
  const d = document.body.dataset;
  if (d.item) return ITEMS.find(i => i.id === d.item).kind;
  return d.section || new URLSearchParams(location.search).get('kind');
}

function sectionLinks() {
  return SECTIONS.map(s => '<a ' + hrefAttrs(s[2]) + ' data-section="' + s[0] + '">' + s[1] + '</a>').join('');
}

const NAV = `
  <div class="nav-inner">
    ${MARK}
    ${STAGE.menu ? '<div class="tabs">' + sectionLinks() + '</div>' : ''}
    <div class="side">
      <a href="shop.html" data-section="shop">Shop</a>
      <button class="cart-nav" id="cart-nav" onclick="openCartPanel()">Cart<span class="cart-count" id="cart-count"></span></button>
    </div>
  </div>`;

const FOOTER = `
  <div class="footer-inner">
    <div class="footer-utility">
      <a href="about.html">About</a>
      ${inStage('updates.html') ? '<a href="updates.html">Updates</a>' : ''}
      ${STAGE.manual ? '<a href="' + STAGE.manual + '" target="_blank" rel="noopener">Manual &nearr;</a>' : ''}
      <a onclick="utilityLink('Contact')">Contact</a>
      <a onclick="utilityLink('Legal')">Legal</a>
    </div>
    <div class="footer-sign">
      ${MARK}
      <p class="footer-social">
        <a onclick="socialLink('Instagram')">Instagram</a> &middot;
        <a onclick="socialLink('YouTube')">YouTube</a> &middot;
        <a onclick="socialLink('Facebook')">Facebook</a>
      </p>
    </div>
  </div>`;

const CODA = `
  <p>Receive updates from the workshop</p>
  <form class="field" onsubmit="handleSubscribe(event)">
    <input type="email" placeholder="Your email" required />
    <button type="submit" aria-label="Subscribe">&rarr;</button>
  </form>`;

const PANEL = `
  <div class="cart-overlay" id="cart-overlay" onclick="closeCartPanel()"></div>
  <div class="cart-panel" id="cart-panel">
    <div class="cart-header">
      <p class="caption">Cart</p>
      <button class="cart-close" onclick="closeCartPanel()">Close</button>
    </div>
    <div class="cart-body" id="cart-body"></div>
    <div class="cart-footer">
      <div class="cart-total" id="cart-total" style="display: none;">
        <span>Total <span class="price-note"></span></span><span id="cart-total-amount"></span>
      </div>
      <div id="cart-save-section" style="display: none;">
        <p class="caption">Save this cart</p>
        <form class="field" onsubmit="fieldConfirm(event, 'Emails a link to this cart.')">
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Save</button>
          <span class="subscribe-confirm">Saved!</span>
        </form>
      </div>
      <button class="cta" id="cart-cta" disabled onclick="goToCheckout()">Proceed to checkout</button>
    </div>
  </div>`;

const STAGE_TAB = '<div class="stage-tab">' + Object.keys(STAGES).map(id =>
  '<button' + (STAGES[id] === STAGE ? ' class="current"' : '') + ' onclick="setStage(\'' + id + '\')">' + STAGES[id].name + '</button>').join('') + '</div>';

function formatPrice(base) {
  return 'EUR ' + base.toLocaleString('en-US');
}
function itemPrice(item) {
  if (!item.rawBase) return item.price;
  const pct = item.discountEligible ? (item.discountPct || 0) : 0;
  return formatPrice(item.rawBase - Math.round(item.rawBase * pct / 100));
}
function cartSum(items) {
  let sum = 0;
  items.forEach(item => {
    const n = parseFloat(itemPrice(item).replace('EUR ', '').replace(/,/g, ''));
    if (!isNaN(n)) sum += n;
  });
  return 'EUR ' + sum.toLocaleString('en-US');
}
function cartItemHtml(item) {
  return '<div class="cart-item">' +
    '<div class="cart-item-info">' +
      '<p class="cart-item-name">' + item.name + '</p>' +
      '<p class="cart-item-detail">' + item.detail + '</p>' +
      '<p class="cart-item-price">' + itemPrice(item) + '</p>' +
    '</div>' +
    '<button class="cart-remove" onclick="removeFromCart(' + item.id + ')">Remove</button>' +
  '</div>';
}

const CART_KEY = 'neotone_cart';

function getCartItems() {
  try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { return []; }
}
function saveCartItems(items) {
  try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {}
}
function woodStatus(w) {
  return w.stock ? ['In stock', 'ships right away'] : ['Built to order', 'about sixty days'];
}
function woodSlug(w) {
  return w.name.toLowerCase().replace(/ /g, '-');
}
function woodPhoto(w, n, alt) {
  const img = '<img class="wood-photo" src="../../media/finish/neotone-' + w.img + '-0' + n + '.' + (w.ext || 'png') + '" alt="' + alt + '" />';
  return w.uncropped ? '<div class="uncropped">' + img + '</div>' : img;
}
function woodItem(w) {
  return { name: PRODUCT.name, detail: woodStatus(w)[0] + ' · ' + w.name, rawBase: w.price, discountEligible: true };
}
function accessoryItem(a) {
  return { name: a.name, detail: a.desc, rawBase: a.price, discountEligible: false };
}
function addToCart(item) {
  const items = getCartItems();
  items.push(Object.assign({ id: Date.now() }, item));
  saveCartItems(items);
  renderCart();
  openCartPanel();
}
function removeFromCart(id) {
  saveCartItems(getCartItems().filter(i => i.id !== id));
  renderCart();
}

function seedCart() {
  try {
    if (localStorage.getItem(CART_KEY + '_seeded')) return;
    localStorage.setItem(CART_KEY + '_seeded', '1');
    if (getCartItems().length) return;
    saveCartItems([
      Object.assign({ id: 1 }, woodItem(WOODS.find(w => w.name === 'Mahogany'))),
      Object.assign({ id: 2 }, accessoryItem(ACCESSORIES.find(a => a.name === 'Intech Knot')))
    ]);
  } catch (e) {}
}

function renderCart() {
  const items = getCartItems();
  const any = items.length > 0;
  document.getElementById('cart-body').innerHTML = any
    ? items.map(cartItemHtml).join('')
    : '<p class="caption">Your cart is empty.</p>';
  document.getElementById('cart-count').textContent = any ? ' (' + items.length + ')' : '';
  document.getElementById('cart-cta').disabled = !any;
  document.getElementById('cart-total').style.display = any ? 'flex' : 'none';
  document.getElementById('cart-total-amount').textContent = cartSum(items);
  document.getElementById('cart-save-section').style.display = any ? 'block' : 'none';
  document.getElementById('cart-nav').classList.toggle('visible', any);
  if (typeof onCartChange === 'function') onCartChange();
}
function goToCheckout() { window.location.href = 'checkout.html'; }
function openCartPanel() {
  renderCart();
  document.getElementById('cart-overlay').classList.add('open');
  document.getElementById('cart-panel').classList.add('open');
}
function closeCartPanel() {
  document.getElementById('cart-overlay').classList.remove('open');
  document.getElementById('cart-panel').classList.remove('open');
}
function fieldConfirm(e, message) {
  e.preventDefault();
  alert(message);
  e.target.querySelector('button').style.display = 'none';
  e.target.querySelector('.subscribe-confirm').style.display = 'inline';
}

function pieceLink(e) { e.preventDefault(); alert("Not staged yet."); }
function socialLink(name) { alert("Neotone on " + name + "."); }
function utilityLink(name) { alert(name + ". Not staged yet."); }
function handleSubscribe(e) { e.preventDefault(); alert("Mailing list sign-up."); }

document.querySelector('nav').innerHTML = NAV;
document.querySelector('footer').innerHTML = FOOTER;
document.querySelectorAll('.coda').forEach(el => { el.innerHTML = CODA; });
document.body.insertAdjacentHTML('beforeend', PANEL + STAGE_TAB);
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-needs]').forEach(el => { if (!inStage(el.dataset.needs)) el.remove(); });
  document.querySelectorAll('main p a[href]').forEach(a => {
    const page = a.getAttribute('href').split(/[?#]/)[0];
    if (/^[\w-]+\.html$/.test(page) && !inStage(page)) a.replaceWith(a.textContent);
  });
});
document.querySelectorAll('.price-note').forEach(el => { el.textContent = PRICE_NOTE; });
const SECTION = currentSection();
document.querySelectorAll('nav a[data-section]').forEach(a => a.classList.toggle('current', a.dataset.section === SECTION));
seedCart();
renderCart();
