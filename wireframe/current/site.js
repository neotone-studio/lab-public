"use strict";

const VAT_RATES = { HU: 0.27, DE: 0.19, FR: 0.20, US: null };
const VAT_NAMES = { HU: "Hungary", DE: "Germany", FR: "France", US: "United States" };

const WOODS = [
  { name: 'Ash',      img: 'ash',      price: 3150, note: 'Medium weight, open straight grain' },
  { name: 'Oak',      img: 'oak',      price: 3150, note: 'Heaviest, bold straight grain' },
  { name: 'Mahogany', img: 'mahagony', price: 3240, note: 'Medium weight, fine even grain' },
  { name: 'Cherry',   img: 'cherry',   price: 3240, note: 'Lightest, fine grain, darkens with age' },
  { name: 'Walnut',   img: 'walnut',   price: 3340, note: 'Medium weight, dark flowing grain' }
];

const ACCESSORIES = [
  { name: 'Neotone Semi-Rigid Case', desc: 'Safely transport and store your Neotone One', included: true },
  { name: 'Charger',                 desc: '12 V adapter', included: true },
  { name: 'Donut Stand',             desc: 'Low profile protection when playing on a flat surface', price: 25 },
  { name: 'Desktop Stand',           desc: 'For tabletop display and cable organization', price: 12 },
  { name: 'Intech Knot',             desc: 'Midi USB host for controlling Neotone One with external instruments', price: 80, vis: 'acc-fifth' },
  { name: 'Headphone “L” Adapter', desc: 'Low profile headphone connection', price: 2,  vis: 'acc-extra' },
  { name: 'MIDI DIN Adapter',        desc: 'Connect to classic MIDI hardware', price: 8,  vis: 'acc-extra' },
  { name: 'Wood Care Kit',           desc: 'Maintain the finish of your instrument', price: 9,  vis: 'acc-extra' },
  { name: 'Neotone Carry Bag',       desc: 'Lightweight canvas bag for everyday transport', price: 28, vis: 'acc-extra' }
];

const PRODUCT = { name: 'Neotone Mutant', short: 'Mutant', href: 'one.html' };

const KINDS = [
  ['tonefield', 'Tonefield'],
  ['artists', 'Artists'],
  ['guides', 'Guides'],
  ['workshop', 'Workshop']
];

const SECTIONS = [['mutant', PRODUCT.short, PRODUCT.href]].concat(KINDS.map(k => [k[0], k[1], 'index.html?kind=' + k[0]]));

const MARK = '<a class="mark" href="index.html"><img src="../../media/svg_wordmarks/neotone.svg" alt="Neotone"></a>';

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
    <div class="tabs">${sectionLinks()}</div>
    <button class="sel-nav" id="sel-nav" onclick="openSelectionPanel()">Selection<span class="sel-count" id="sel-count"></span></button>
  </div>`;

const FOOTER = `
  <div class="footer-inner">
    <div class="footer-utility">
      <a href="about.html">About</a>
      <a href="updates.html">Updates</a>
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
  <p>Updates from the workshop</p>
  <form class="field" onsubmit="handleSubscribe(event)">
    <input type="email" placeholder="Your email" required />
    <button type="submit" aria-label="Subscribe">&rarr;</button>
  </form>`;

const PANEL = `
  <div class="sel-overlay" id="sel-overlay" onclick="closeSelectionPanel()"></div>
  <div class="sel-panel" id="sel-panel">
    <div class="sel-header">
      <p class="caption">Selection</p>
      <button class="sel-close" onclick="closeSelectionPanel()">Close</button>
    </div>
    <div class="sel-body" id="sel-body"></div>
    <div class="sel-footer">
      <div class="sel-total" id="sel-total" style="display: none;">
        <span>Total</span><span id="sel-total-amount"></span>
      </div>
      <div id="sel-save-section" style="display: none;">
        <p class="caption">Save this selection</p>
        <form class="field" onsubmit="fieldConfirm(event, 'Emails a link to this selection.')">
          <input type="email" placeholder="Your email address" required />
          <button type="submit">Save</button>
          <span class="subscribe-confirm">Saved!</span>
        </form>
      </div>
      <button class="cta" id="sel-cta" disabled onclick="goToCheckout()">Proceed to checkout</button>
    </div>
  </div>`;

function selCountry() {
  try { return localStorage.getItem('neotone_country') || 'HU'; } catch (e) { return 'HU'; }
}
function setSelCountry(country) {
  try { localStorage.setItem('neotone_country', country); } catch (e) {}
}
function selPrice(base) {
  const rate = VAT_RATES[selCountry()];
  return 'EUR ' + (rate ? Math.round(base * (1 + rate)) : base).toLocaleString('en-US');
}
function itemPrice(item) {
  if (!item.rawBase) return item.price;
  const pct = item.discountEligible ? (item.discountPct || 0) : 0;
  return selPrice(item.rawBase - Math.round(item.rawBase * pct / 100));
}
function selSum(items) {
  let sum = 0;
  items.forEach(item => {
    const n = parseFloat(itemPrice(item).replace('EUR ', '').replace(/,/g, ''));
    if (!isNaN(n)) sum += n;
  });
  return 'EUR ' + sum.toLocaleString('en-US');
}
function selItemHtml(item) {
  return '<div class="sel-item">' +
    '<div class="sel-item-info">' +
      '<p class="sel-item-name">' + item.name + '</p>' +
      '<p class="sel-item-detail">' + item.detail + '</p>' +
      '<p class="sel-item-price">' + itemPrice(item) + '</p>' +
    '</div>' +
    '<button class="sel-remove" onclick="removeFromSelection(' + item.id + ')">Remove</button>' +
  '</div>';
}

function getSelItems() {
  try { return JSON.parse(localStorage.getItem('neotone_sel') || '[]'); } catch (e) { return []; }
}
function saveSelItems(items) {
  try { localStorage.setItem('neotone_sel', JSON.stringify(items)); } catch (e) {}
}
function woodItem(w) {
  return { name: PRODUCT.name, detail: 'Built to Order · ' + w.name, rawBase: w.price, discountEligible: true };
}
function accessoryItem(a) {
  return { name: a.name, detail: a.desc, rawBase: a.price, discountEligible: false };
}
function addToSelection(item) {
  const items = getSelItems();
  items.push(Object.assign({ id: Date.now() }, item));
  saveSelItems(items);
  renderSelection();
  openSelectionPanel();
}
function removeFromSelection(id) {
  saveSelItems(getSelItems().filter(i => i.id !== id));
  renderSelection();
}

function seedSelection() {
  try {
    if (localStorage.getItem('neotone_sel_seeded')) return;
    localStorage.setItem('neotone_sel_seeded', '1');
    if (getSelItems().length) return;
    saveSelItems([
      Object.assign({ id: 1 }, woodItem(WOODS.find(w => w.name === 'Mahogany'))),
      Object.assign({ id: 2 }, accessoryItem(ACCESSORIES.find(a => a.name === 'Intech Knot')))
    ]);
  } catch (e) {}
}

function renderSelection() {
  const items = getSelItems();
  const any = items.length > 0;
  document.getElementById('sel-body').innerHTML = any
    ? items.map(selItemHtml).join('')
    : '<p class="caption">Your selection is empty.</p>';
  document.getElementById('sel-count').textContent = any ? ' (' + items.length + ')' : '';
  document.getElementById('sel-cta').disabled = !any;
  document.getElementById('sel-total').style.display = any ? 'flex' : 'none';
  document.getElementById('sel-total-amount').textContent = selSum(items);
  document.getElementById('sel-save-section').style.display = any ? 'block' : 'none';
  document.getElementById('sel-nav').classList.toggle('visible', any);
  if (typeof onSelectionChange === 'function') onSelectionChange();
}
function goToCheckout() { window.location.href = 'checkout.html'; }
function openSelectionPanel() {
  renderSelection();
  document.getElementById('sel-overlay').classList.add('open');
  document.getElementById('sel-panel').classList.add('open');
}
function closeSelectionPanel() {
  document.getElementById('sel-overlay').classList.remove('open');
  document.getElementById('sel-panel').classList.remove('open');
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
document.body.insertAdjacentHTML('beforeend', PANEL);
const SECTION = currentSection();
document.querySelectorAll('nav .tabs a').forEach(a => a.classList.toggle('current', a.dataset.section === SECTION));
seedSelection();
renderSelection();
