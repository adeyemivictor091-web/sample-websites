// Shared by every client brief. Each client's page sets window.BRIEF (see README.md in this folder).
// Answers go to the inbox below through FormSubmit, which must be confirmed once from that inbox.
const INBOX = 'valueconsultent@gmail.com';
const SEND_URL = 'https://formsubmit.co/ajax/' + INBOX;
const WHATSAPP = '2349012997214';

const { id: ID, client: CLIENT, steps: STEPS } = window.BRIEF;
const $ = id => document.getElementById(id);
const form = $('form');
const idOf = q => 'q-' + q.name;       // keeps question names apart from the page's own ids
const KEY = 'brief-' + ID;

/* ---------- drawing the questions ---------- */
function el(tag, props = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in node ? node[k] = v : node.setAttribute(k, v);
  node.append(...kids);
  return node;
}
function heading(q) {
  const kids = [q.ask];
  if (q.need) kids.push(' ', el('span', { className: 'req' }, '(needed)'));
  if (q.hint) kids.push(el('span', { className: 'hint' }, q.hint));
  return kids;
}
function draw(q) {
  const err = el('p', { className: 'err', id: idOf(q) + '-e' });
  if (q.pick) {
    const chips = q.pick.map(text => el('label', {}, el('input', { type: q.one ? 'radio' : 'checkbox', name: q.name, value: text }), text));
    return el('fieldset', { className: 'q' }, el('legend', {}, ...heading(q)), el('div', { className: 'chips' }, ...chips), err);
  }
  const field = el(q.long ? 'textarea' : 'input', { id: idOf(q), name: q.name });
  if (!q.long) field.type = q.type || 'text';
  if (q.auto) field.autocomplete = q.auto;
  field.setAttribute('aria-describedby', idOf(q) + '-e');
  return el('div', { className: 'q' }, el('label', { htmlFor: idOf(q) }, ...heading(q)), field, err);
}
const pages = STEPS.map(step => {
  const page = el('section', { hidden: true }, el('h2', { tabIndex: -1 }, step.title));
  if (step.note) page.append(el('p', { className: 'note' }, step.note));
  page.append(...step.questions.map(draw));
  $('steps').append(page);
  return page;
});

/* ---------- answers, kept on the client's phone until they are sent ---------- */
const answer = q => new FormData(form).getAll(q.name).map(v => v.trim()).filter(Boolean).join(q.pick ? ', ' : ' ');
function save() {
  const data = {};
  STEPS.forEach(s => s.questions.forEach(q => { data[q.name] = new FormData(form).getAll(q.name); }));
  try { localStorage.setItem(KEY, JSON.stringify({ at, data })); $('saved').hidden = false; } catch { /* private browsing: nothing is kept */ }
}
function restore() {
  let kept;
  try { kept = JSON.parse(localStorage.getItem(KEY)); } catch { return 0; }
  if (!kept || !kept.data) return 0;
  STEPS.forEach(s => s.questions.forEach(q => {
    const values = kept.data[q.name] || [];
    if (q.pick) form.querySelectorAll(`[name="${q.name}"]`).forEach(box => { box.checked = values.includes(box.value); });
    else $(idOf(q)).value = values[0] || '';
  }));
  return Math.min(Math.max(0, kept.at | 0), STEPS.length - 1);
}

/* ---------- moving between steps ---------- */
let at = 0;
function show(n, move = true) {
  at = n;
  pages.forEach((p, i) => { p.hidden = i !== n; });
  const last = n === STEPS.length - 1;
  $('where').textContent = `Step ${n + 1} of ${STEPS.length}: ${STEPS[n].title}`;
  $('fill').style.width = `${(n + 1) / STEPS.length * 100}%`;
  $('back').hidden = n === 0;
  $('terms').hidden = !last;
  $('next').textContent = last ? 'Send my answers' : 'Next';
  if (move) { const h = pages[n].querySelector('h2'); h.focus({ preventScroll: true }); h.scrollIntoView(); }
}
function problem(q) {
  const value = answer(q);
  if (q.need && !value) return q.pick ? 'Please choose at least one.' : 'Please fill this in.';
  if (q.type === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) return 'Please check this email address.';
  return '';
}
function mark(q, text) {
  $(idOf(q) + '-e').textContent = text;
  if (!q.pick) $(idOf(q)).setAttribute('aria-invalid', !!text);
}
function check(n) {
  const wrong = STEPS[n].questions.filter(q => { const text = problem(q); mark(q, text); return text; });
  if (wrong.length) form.querySelector(`[name="${wrong[0].name}"]`).focus();
  return !wrong.length;
}

/* ---------- sending ---------- */
const SKIPPED = 'Not answered';
const asText = () => `Website brief: ${CLIENT}\n\n` + STEPS.map(s => s.title.toUpperCase() + '\n' + s.questions.map(q => `${q.short}: ${answer(q) || SKIPPED}`).join('\n')).join('\n\n');
async function send() {
  const business = answer({ name: 'business' });
  const mail = { _subject: `Website brief: ${business} (${CLIENT})`, _template: 'box', _replyto: answer({ name: 'email' }) };
  STEPS.forEach(s => s.questions.forEach(q => { mail[q.short] = answer(q) || SKIPPED; }));
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
  try {
    const r = await fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(mail), signal: stop.signal });
    const said = await r.json();
    return r.ok && String(said.success) === 'true';
  } catch { return false; } finally { clearTimeout(timer); }
}
function finish(sent) {
  form.hidden = $('bar').hidden = true;
  const box = $(sent ? 'done' : 'failed');
  box.hidden = false;
  if (sent) { try { localStorage.removeItem(KEY); } catch { /* nothing was kept */ } }
  else {
    const text = asText(), link = encodeURIComponent(text);
    $('copyText').value = text;
    // Very long links are cut off by some phones, so long briefs are pasted instead.
    $('viaWhatsapp').href = `https://wa.me/${WHATSAPP}?text=` + (link.length < 6000 ? link : encodeURIComponent(`Website brief: ${CLIENT}. My answers are pasted below.`));
    $('long').hidden = link.length < 6000;
  }
  box.querySelector('h2').focus({ preventScroll: true });
  scrollTo(0, 0);
}
form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!check(at)) return;
  if (at < STEPS.length - 1) { show(at + 1); save(); return; }
  // Someone may have reopened a half-finished form, so look at every step again.
  const bad = STEPS.findIndex(s => s.questions.some(problem));
  if (bad >= 0) { show(bad); check(bad); return; }
  if ($('website2').value) return;         // only automated spam fills the hidden box
  $('next').disabled = $('back').disabled = true;
  $('next').textContent = 'Sending…';
  const sent = await send();
  $('next').disabled = $('back').disabled = false;
  finish(sent);
});
$('back').addEventListener('click', () => { show(at - 1); save(); });
form.addEventListener('input', e => {
  save();
  const q = STEPS[at].questions.find(x => x.name === e.target.name);
  if (q && $(idOf(q) + '-e').textContent) mark(q, problem(q));
});
$('again').addEventListener('click', () => { $('failed').hidden = true; form.hidden = $('bar').hidden = false; show(STEPS.length - 1); });
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('copyText').value); } catch { $('copyText').select(); document.execCommand('copy'); }
  $('copy').textContent = 'Copied';
});
show(restore(), false);
