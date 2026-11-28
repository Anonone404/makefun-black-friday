// DealHunt app: renders the deal grid, the filters, the sort and the
// per-deal detail view. All state lives in the URL hash, so a filtered
// view and a detail view are both shareable links.

import { DEALS, CATEGORIES, STORES, SIGNAL_LABEL, CHECKED_NOTE, discountPct, money, saved } from './data.js';

const grid = document.getElementById('grid');
const countEl = document.getElementById('count');
const detailEl = document.getElementById('detail');
const searchInput = document.getElementById('search');
const storeSelect = document.getElementById('store-filter');
const discountSelect = document.getElementById('discount-filter');
const signalSelect = document.getElementById('signal-filter');
const sortSelect = document.getElementById('sort-select');
const pillsEl = document.getElementById('category-pills');

const state = { q: '', category: 'All', store: 'All stores', minDiscount: 0, signal: 'all', sort: 'discount' };

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category !== 'All' && d.category !== state.category) return false;
    if (state.store !== 'All stores' && d.store !== state.store) return false;
    if (discountPct(d) < state.minDiscount) return false;
    if (state.signal !== 'all' && d.signal !== state.signal) return false;
    if (q && !(d.name + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  if (state.sort === 'discount') list.sort((a, b) => discountPct(b) - discountPct(a) || saved(b) - saved(a));
  else if (state.sort === 'saved') list.sort((a, b) => saved(b) - saved(a));
  else if (state.sort === 'price-asc') list.sort((a, b) => a.sale - b.sale);
  else if (state.sort === 'price-desc') list.sort((a, b) => b.sale - a.sale);
  return list;
}

function cardHtml(d) {
  const pct = discountPct(d);
  return `<article class="card" data-id="${d.id}" tabindex="0" role="link" aria-label="${esc(d.name)}">
    <div class="row"><span class="badge pct">-${pct}%</span><span class="signal ${d.signal}">${SIGNAL_LABEL[d.signal]}</span></div>
    <h2>${esc(d.name)}</h2>
    <div class="row"><span class="store-chip">${esc(d.store)}</span><span class="meta">${esc(d.category)}</span></div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="saved">Save ${money(saved(d))}</span></div>
    <p class="evidence">${esc(d.evidence)}</p>
    <p class="meta">Checked ${esc(CHECKED_NOTE.replace('Prices checked ', ''))} · ${esc(d.source)}</p>
    <div class="actions">
      <a class="btn primary" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <a class="btn ghost" href="#/deal/${d.id}">Why this deal?</a>
    </div>
  </article>`;
}

function renderGrid() {
  const list = filtered();
  countEl.innerHTML = list.length === DEALS.length
    ? `Showing <strong>all ${DEALS.length} deals</strong>, biggest discount first`
    : `Showing <strong>${list.length} of ${DEALS.length} deals</strong>`;
  grid.innerHTML = list.length
    ? list.map(cardHtml).join('')
    : '<div class="empty">No deals match those filters — try clearing the search or lowering the discount.</div>';
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { detailEl.hidden = true; detailEl.innerHTML = ''; return; }
  const pct = discountPct(d);
  detailEl.hidden = false;
  detailEl.innerHTML = `
    <div class="row"><span class="badge pct">-${pct}%</span><span class="signal ${d.signal}">${SIGNAL_LABEL[d.signal]}</span><span class="store-chip">${esc(d.store)}</span></div>
    <h2>${esc(d.name)}</h2>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="saved">Save ${money(saved(d))}</span></div>
    <ul class="facts">
      <li><span>Why this signal</span>${esc(d.evidence)}</li>
      <li><span>Checked</span>${esc(CHECKED_NOTE)}</li>
      <li><span>Source</span>${esc(d.source)}</li>
      <li><span>Sale ends</span>${esc(d.ends)}</li>
      <li><span>Category</span>${esc(d.category)}</li>
    </ul>
    <div class="actions">
      <a class="btn primary" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)}</a>
      <a class="btn ghost" href="#/">Back to all deals</a>
    </div>`;
  detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderStats() {
  const best = [...DEALS].sort((a, b) => discountPct(b) - discountPct(a))[0];
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const newLows = DEALS.filter((d) => d.signal === 'new-low').length;
  const totalSaved = DEALS.reduce((s, d) => s + saved(d), 0);
  document.getElementById('stats').innerHTML = `
    <div class="stat"><strong>${DEALS.length}</strong><span>deals checked today</span></div>
    <div class="stat"><strong>-${discountPct(best)}%</strong><span>biggest discount</span></div>
    <div class="stat"><strong>${newLows}</strong><span>new lows</span></div>
    <div class="stat"><strong>${money(totalSaved)}</strong><span>total savings vs usual</span></div>`;
  document.getElementById('ticker').textContent =
    `BEST DEAL: ${best.name} — ${money(best.sale)} was ${money(best.usual)} (-${discountPct(best)}%) at ${best.store} · ${stores} stores · ${CHECKED_NOTE}`;
}

function renderPills() {
  pillsEl.innerHTML = CATEGORIES.map((c) =>
    `<button class="pill${state.category === c ? ' active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
}

function renderStores() {
  storeSelect.innerHTML = STORES.map((s) => `<option${state.store === s ? ' selected' : ''}>${esc(s)}</option>`).join('');
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else { detailEl.hidden = true; detailEl.innerHTML = ''; }
}

pillsEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  state.category = b.dataset.cat;
  renderPills();
  renderGrid();
});

grid.addEventListener('click', (e) => {
  if (e.target.closest('a')) return;
  const card = e.target.closest('.card');
  if (card) location.hash = '#/deal/' + card.dataset.id;
});

grid.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const card = e.target.closest('.card');
    if (card) location.hash = '#/deal/' + card.dataset.id;
  }
});

searchInput.addEventListener('input', () => { state.q = searchInput.value; renderGrid(); });
storeSelect.addEventListener('change', () => { state.store = storeSelect.value; renderGrid(); });
discountSelect.addEventListener('change', () => { state.minDiscount = Number(discountSelect.value); renderGrid(); });
signalSelect.addEventListener('change', () => { state.signal = signalSelect.value; renderGrid(); });
sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; renderGrid(); });
window.addEventListener('hashchange', route);

renderStats();
renderPills();
renderStores();
renderGrid();
route();
