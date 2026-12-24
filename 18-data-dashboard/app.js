const $ = id => document.getElementById(id);
const FIRST = 2008, LAST = 2021;
const UNKNOWN = DATA.countries.indexOf('Unknown');
const GROUPS = { 0: 'Kids', 2: 'Teen and family', 1: 'Mature', 3: 'Unrated' };
const num = n => n.toLocaleString('en-US');
const pct = x => Math.round(x * 100) + '%';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const RANKS = {
  titles: { title: 'Largest categories', note: 'Number of titles.', show: num },
  recent: { title: 'Newest categories', note: '', show: pct },
  reach: { title: 'Categories from the most countries', note: 'Number of countries the titles come from.', show: num },
  score: { title: 'Highest overall score', note: 'Out of 100. Combines size, countries and newest.', show: v => v.toFixed(1) }
};
const COLS = [['name', 'Category'], ['titles', 'Titles'], ['share', 'Share of titles'], ['movies', 'Movies'], ['reach', 'Countries'], ['recent', 'Newest'], ['score', 'Score']];
const state = { rank: 'titles', cat: null, sort: 'titles', dir: -1 };
let rows = [], picked = [], to = LAST, from = FIRST;

/* ---------- filter menus ---------- */
DATA.countries.forEach((c, i) => $('fCountry').add(new Option(i === UNKNOWN ? 'Not listed' : c, i)));
for (let y = FIRST; y <= LAST; y++) {
  $('fFrom').add(new Option(y, y, y === FIRST, y === FIRST));
  $('fTo').add(new Option(y, y, y === LAST, y === LAST));
}

/* ---------- sums ---------- */
function scale(list, key) {
  const v = list.map(r => r[key]), lo = Math.min(...v), hi = Math.max(...v);
  return x => hi > lo ? (x - lo) / (hi - lo) : 0;
}
function calculate() {
  const type = $('fType').value, group = $('fGroup').value, country = $('fCountry').value, min = +$('fMin').value;
  from = +$('fFrom').value; to = +$('fTo').value;
  picked = DATA.titles.filter(t => (type === '' || t[0] == type) && (group === '' || t[2] == group) &&
    (country === '' || t[3] == country) && t[1] >= from && t[1] <= to);
  const by = {};
  picked.forEach(t => {
    for (let i = 4; i < t.length; i++) {
      const c = by[t[i]] ??= { id: t[i], name: DATA.cats[t[i]], titles: 0, mv: 0, rec: 0, places: new Set, groups: [0, 0, 0, 0] };
      c.titles++; c.groups[t[2]]++;
      if (t[0] === 0) c.mv++;
      if (t[1] >= to - 2) c.rec++;
      if (t[3] !== UNKNOWN) c.places.add(t[3]);
    }
  });
  rows = Object.values(by).filter(c => c.titles >= min);
  rows.forEach(c => { c.share = c.titles / picked.length; c.movies = c.mv / c.titles; c.recent = c.rec / c.titles; c.reach = c.places.size; });
  const a = scale(rows, 'titles'), b = scale(rows, 'reach'), d = scale(rows, 'recent');
  rows.forEach(c => c.score = 100 * (.5 * a(c.titles) + .25 * b(c.reach) + .25 * d(c.recent)));
  if (state.cat !== null && !rows.some(c => c.id === state.cat)) state.cat = null;
}

/* ---------- drawing ---------- */
const empty = '<li class="empty">No category is this big with these filters. Try a smaller category size.</li>';
function drawNumbers() {
  const places = new Set(picked.map(t => t[3]).filter(c => c !== UNKNOWN)).size;
  const top = [...rows].sort((a, b) => b.titles - a.titles)[0];
  const items = [['titles', num(picked.length)], ['are movies', picked.length ? pct(picked.filter(t => t[0] === 0).length / picked.length) : '0%'],
    [places === 1 ? 'country' : 'countries', num(places)], ['is the largest category', top ? esc(top.name) : 'None']];
  $('kpis').innerHTML = items.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
}
function drawRank() {
  const r = RANKS[state.rank], list = [...rows].sort((a, b) => b[state.rank] - a[state.rank] || b.titles - a.titles).slice(0, 12);
  const max = state.rank === 'recent' ? 1 : Math.max(...list.map(c => c[state.rank]), 0);
  const since = Math.max(from, to - 2);
  $('rankT').textContent = r.title;
  $('rankS').textContent = (state.rank === 'recent' ? `Share of titles added ${since === to ? 'in ' + to : 'from ' + since + ' to ' + to}.` : r.note) + ' Press one to see its years.';
  $('rank').innerHTML = list.map(c => `<li><button aria-pressed="${c.id === state.cat}" data-c="${c.id}"><span>${esc(c.name)}</span><span class="t"><i style="width:${max ? c[state.rank] / max * 100 : 0}%"></i><span>${r.show(c[state.rank])}</span></span></button></li>`).join('') || empty;
}
function drawYears() {
  const list = state.cat === null ? picked : picked.filter(t => t.indexOf(state.cat, 4) > 0);
  const n = {};
  list.forEach(t => n[t[1]] = (n[t[1]] || 0) + 1);
  const max = Math.max(...Object.values(n), 1);
  $('yearT').textContent = (state.cat === null ? 'Titles' : DATA.cats[state.cat]) + ' added each year';
  $('yearS').textContent = `${num(list.length)} ${list.length === 1 ? 'title' : 'titles'}.` + (to === LAST ? ' The striped bar stops at 25 September 2021.' : '');
  $('clear').hidden = state.cat === null;
  let html = '';
  for (let y = from; y <= to; y++) {
    const v = n[y] || 0;
    html += `<div class="${y === LAST ? 'part ' : ''}${v === max || y === LAST || to - from < 8 ? 'lab' : ''}" data-tip="${y}${y === LAST ? ', to 25 September' : ''}: ${num(v)} ${v === 1 ? 'title' : 'titles'}"><b>${num(v)}</b><i style="height:calc((100% - 58px) * ${(v / max).toFixed(4)})"></i><span>${to - from > 7 ? '’' + String(y).slice(2) : y}</span></div>`;
  }
  $('years').innerHTML = html;
}
function drawMix() {
  $('mix').innerHTML = [...rows].sort((a, b) => b.titles - a.titles).slice(0, 8).map(c => `<li><span>${esc(c.name)}</span><div>${[0, 2, 1, 3].filter(g => c.groups[g]).map(g => {
    const s = c.groups[g] / c.titles;
    return `<i class="k${g}" style="flex:${c.groups[g]} 1 0;${s < .09 ? 'padding:0' : ''}" data-tip="${esc(c.name)}, ${GROUPS[g].toLowerCase()}: ${num(c.groups[g])} of ${num(c.titles)} (${s < .01 ? 'under 1%' : pct(s)})">${s < .09 ? '' : pct(s)}</i>`;
  }).join('')}</div></li>`).join('') || empty;
}
const sorted = () => [...rows].sort((a, b) => state.dir * (state.sort === 'name' ? a.name.localeCompare(b.name) : a[state.sort] - b[state.sort]));
function drawTable() {
  $('th').innerHTML = COLS.map(([k, t]) => `<th scope="col"${k === state.sort ? ` aria-sort="${state.dir > 0 ? 'ascending' : 'descending'}"` : ''}><button data-k="${k}">${t}${k === state.sort ? (state.dir > 0 ? ' ↑' : ' ↓') : ''}</button></th>`).join('');
  $('tb').innerHTML = sorted().map(c => `<tr><td>${esc(c.name)}</td><td>${num(c.titles)}</td><td>${(c.share * 100).toFixed(1)}%</td><td>${pct(c.movies)}</td><td>${c.reach}</td><td>${pct(c.recent)}</td><td>${c.score.toFixed(1)}</td></tr>`).join('') || '<tr><td colspan="7">No category is this big with these filters.</td></tr>';
}
function draw() { calculate(); drawNumbers(); drawRank(); drawYears(); drawMix(); drawTable(); }

/* ---------- controls ---------- */
$('filters').addEventListener('change', e => {
  if (+$('fFrom').value > +$('fTo').value) $(e.target.id === 'fFrom' ? 'fTo' : 'fFrom').value = e.target.value;
  draw();
});
$('filters').addEventListener('submit', e => e.preventDefault());
$('filters').addEventListener('reset', () => setTimeout(() => { state.cat = null; draw(); }));
document.querySelector('.tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  state.rank = b.dataset.r;
  document.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  drawRank();
});
$('rank').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = +b.dataset.c;
  state.cat = state.cat === id ? null : id;
  drawRank(); drawYears();
  $('rank').querySelector(`[data-c="${id}"]`)?.focus({ preventScroll: true });
});
$('clear').addEventListener('click', () => { state.cat = null; drawRank(); drawYears(); });
$('th').addEventListener('click', e => {
  const k = e.target.closest('button')?.dataset.k; if (!k) return;
  state.dir = state.sort === k ? -state.dir : k === 'name' ? 1 : -1;
  state.sort = k; drawTable();
  $('th').querySelector(`[data-k="${k}"]`).focus({ preventScroll: true });
});
$('dl').addEventListener('click', () => {
  const lines = [['Category', 'Titles', 'Share of titles %', 'Movies %', 'Countries', 'Newest %', 'Score']]
    .concat(sorted().map(c => [`"${c.name}"`, c.titles, (c.share * 100).toFixed(1), (c.movies * 100).toFixed(1), c.reach, (c.recent * 100).toFixed(1), c.score.toFixed(1)]));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([lines.map(l => l.join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = 'netflix-categories.csv'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});

/* ---------- tooltip ---------- */
document.addEventListener('pointermove', e => {
  const t = e.target.closest?.('[data-tip]'), tip = $('tip');
  tip.hidden = !t; if (!t) return;
  tip.textContent = t.dataset.tip;
  const w = tip.offsetWidth;
  tip.style.left = Math.max(8, Math.min(e.clientX + 14, innerWidth - w - 8)) + 'px';
  tip.style.top = Math.max(8, e.clientY - tip.offsetHeight - 12) + 'px';
});
draw();
