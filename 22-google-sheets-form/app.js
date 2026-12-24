// Leave empty for the demonstration. For real use, paste the Apps Script web app address here.
const SHEET_URL = '';

const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return iso(d); };
const nice = s => new Date(s + 'T12:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

/* ---------- storage: falls back to memory where the browser blocks it ---------- */
const memory = {};
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('takings-' + k)) ?? memory[k] ?? d; } catch { return memory[k] ?? d; } },
  set(k, v) { memory[k] = v; try { localStorage.setItem('takings-' + k, JSON.stringify(v)); } catch {} }
};
const sample = () => [
  [3, 'Station Road', 412.5, 1186.2, 240, 'Maya'], [3, 'Market Square', 298, 954.75, 180.5, 'Tom'],
  [2, 'Station Road', 387.25, 1240.9, 265, 'Maya'], [2, 'Market Square', 321.4, 1012.3, 155, 'Priya'],
  [1, 'Station Road', 455, 1322.65, 310.25, 'Tom'], [1, 'Market Square', 276.8, 988.1, 204, 'Priya']
].map(([d, branch, cash, card, online, name]) => ({ date: daysAgo(d), branch, cash, card, online, name }));
let sheet = store.get('sheet', null) || sample();
let queue = store.get('queue', []);
let fresh = null, sending = false;

/* ---------- sending ---------- */
const online = () => $('net').checked && navigator.onLine;
async function send(entry) {
  if (SHEET_URL) {
    const r = await fetch(SHEET_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(entry) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  }
  if (sheet.some(r => r.date === entry.date && r.branch === entry.branch)) return { status: 'duplicate', message: `${entry.branch} is already in the sheet for that day.` };
  return { status: 'saved' };
}
async function flush() {
  if (sending || !online()) return null;
  sending = true;
  let last = null;
  try {
    while (queue.length && online()) {
      const entry = queue[0];
      try { last = await send(entry); } catch { break; }      // no connection: keep it and try later
      if (last.status === 'busy') break;
      queue.shift(); store.set('queue', queue);
      if (last.status === 'saved') {
        const { pin, ...row } = entry;
        sheet.push(row); store.set('sheet', sheet); fresh = row;
      }
    }
  } finally { sending = false; draw(); }
  return last;
}

/* ---------- drawing ---------- */
function draw() {
  const total = r => r.cash + r.card + r.online, n = v => v.toFixed(2);
  $('rows').innerHTML = sheet.map((r, i) => `<tr class="${r === fresh ? 'new' : ''}"><td>${i + 2}</td><td>${nice(r.date)}</td><td>${esc(r.branch)}</td><td>${n(r.cash)}</td><td>${n(r.card)}</td><td>${n(r.online)}</td><td>${n(total(r))}</td><td>${esc(r.name)}</td></tr>`).join('');
  const add = f => n(sheet.reduce((s, r) => s + f(r), 0));
  $('foot').innerHTML = `<tr><td></td><td>Total</td><td></td><td>${add(r => r.cash)}</td><td>${add(r => r.card)}</td><td>${add(r => r.online)}</td><td>${add(total)}</td><td></td></tr>`;
  fresh = null;
  $('wait').hidden = !queue.length;
  $('wait').textContent = queue.length === 1 ? '1 entry is waiting on this phone. It goes up when the internet is back.' : `${queue.length} entries are waiting on this phone. They go up when the internet is back.`;
}

/* ---------- the form ---------- */
function amount(id) {
  const t = $(id).value.replace(/[$,\s]/g, '');
  if (t === '') return 0;
  return /^\d{1,5}(\.\d{1,2})?$/.test(t) ? +t : NaN;
}
const AMOUNTS = ['cash', 'card', 'online'];
function sum() { const t = AMOUNTS.map(amount).reduce((a, b) => a + b, 0); $('total').textContent = Number.isNaN(t) ? 'Check amounts' : money(t); return t; }
function mark(id, message, slot = id) {
  $(id).setAttribute('aria-invalid', !!message);
  $(slot + '-e').textContent = message;
  return !message;
}
function check() {
  const date = $('date').value, t = sum();
  const ok = [
    mark('date', !date ? 'Pick a date.' : date > iso(new Date()) ? 'That day has not happened yet.' : ''),
    mark('name', $('name').value.trim() ? '' : 'Add your name.'),
    mark('pin', $('pin').value.trim() === '' ? 'Add the PIN.' : !SHEET_URL && $('pin').value.trim() !== '2468' ? 'That PIN is not right.' : '')
  ];
  AMOUNTS.forEach(id => $(id).setAttribute('aria-invalid', Number.isNaN(amount(id))));
  $('money-e').textContent = Number.isNaN(t) ? 'Use numbers only, such as 412.50.' : t === 0 ? 'Add at least one amount.' : '';
  return ok.every(Boolean) && t > 0;
}
AMOUNTS.forEach(id => $(id).addEventListener('input', sum));
$('form').addEventListener('submit', async e => {
  e.preventDefault(); $('say').textContent = '';
  if (!check()) { document.querySelector('[aria-invalid=true]')?.focus(); return; }
  const entry = { date: $('date').value, branch: document.querySelector('[name=branch]:checked').value, cash: amount('cash'), card: amount('card'), online: amount('online'), name: $('name').value.trim(), pin: $('pin').value.trim() };
  const same = r => r.date === entry.date && r.branch === entry.branch;
  if (sheet.some(same) || queue.some(same)) { mark('date', `${entry.branch} already has an entry for ${nice(entry.date)}.`); $('date').focus(); return; }
  queue.push(entry); store.set('queue', queue);
  const result = await flush();
  if (result && result.status !== 'saved' && result.status !== 'busy') { $('say').textContent = 'Not saved. ' + result.message; return; }
  $('say').textContent = queue.length ? 'Kept on this phone until the internet is back.' : `Saved. ${entry.branch}, ${nice(entry.date)}.`;
  AMOUNTS.forEach(id => $(id).value = '');
  sum();
});
$('net').addEventListener('change', async () => {
  $('netT').textContent = $('net').checked ? 'Internet on' : 'Internet off';
  if (queue.length) { await flush(); if (!queue.length) $('say').textContent = 'Everything has gone up to the sheet.'; }
});
window.addEventListener('online', flush);
$('clear').addEventListener('click', () => { sheet = sample(); queue = []; store.set('sheet', sheet); store.set('queue', queue); $('say').textContent = ''; draw(); });
$('date').value = $('date').max = iso(new Date());
sum(); draw(); flush();
