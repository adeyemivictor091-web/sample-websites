// Shared by every client brief. Each client's page sets window.BRIEF (see README.md in this folder).
// Answers go to the inbox below through FormSubmit, which must be confirmed once from that inbox.
const INBOX = 'valueconsultent@gmail.com';
const SEND_URL = 'https://formsubmit.co/ajax/' + INBOX;
const FILES_URL = 'https://formsubmit.co/' + INBOX;    // FormSubmit takes files only from an ordinary form post
const MAX_MB = 9.5;                                    // FormSubmit refuses more than 10 MB in one form
const WHATSAPP = '2349012997214';

const { id: ID, client: CLIENT, steps: STEPS } = window.BRIEF;
const QUESTIONS = STEPS.flatMap(s => s.questions);
const $ = id => document.getElementById(id);
const form = $('form');
const idOf = q => 'q-' + q.name;       // keeps question names apart from the page's own ids
const KEY = 'brief-' + ID;
const FILES_KEY = KEY + '-files';        // set while files are on their way
const chosen = {};                       // files picked so far, by question name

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
  if (q.files) {
    chosen[q.name] = [];
    const input = el('input', { type: 'file', id: idOf(q), multiple: true, accept: q.files });
    input.setAttribute('aria-describedby', idOf(q) + '-e');
    input.addEventListener('change', () => { chosen[q.name].push(...input.files); input.value = ''; list(q); });
    return el('div', { className: 'q' }, el('label', { htmlFor: idOf(q) }, ...heading(q)), el('label', { className: 'pickfile' }, 'Choose files', input), el('ul', { className: 'picked', id: idOf(q) + '-list' }), err);
  }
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
const size = file => file.size < 1e5 ? Math.max(1, Math.round(file.size / 1e3)) + ' KB' : (file.size / 1e6).toFixed(1) + ' MB';
function list(q) {
  $(idOf(q) + '-list').replaceChildren(...chosen[q.name].map((file, i) => {
    const remove = el('button', { type: 'button' }, 'Remove');
    remove.setAttribute('aria-label', 'Remove ' + file.name);
    remove.addEventListener('click', () => { chosen[q.name].splice(i, 1); list(q); });
    return el('li', {}, el('span', {}, `${file.name} (${size(file)})`), remove);
  }));
  // The limit covers all files together, so every file question shows the same answer.
  QUESTIONS.filter(x => x.files).forEach(x => mark(x, x === q || $(idOf(x) + '-e').textContent ? problem(x) : ''));
}
const pages = STEPS.map(step => {
  const page = el('section', { hidden: true }, el('h2', { tabIndex: -1 }, step.title));
  if (step.note) page.append(el('p', { className: 'note' }, step.note));
  page.append(...step.questions.map(draw));
  $('steps').append(page);
  return page;
});

/* ---------- answers, kept on the client's phone until they are sent ---------- */
const allFiles = () => Object.values(chosen).flat();
const answer = q => q.files ? chosen[q.name].map(f => f.name).join(', ') : new FormData(form).getAll(q.name).map(v => v.trim()).filter(Boolean).join(q.pick ? ', ' : ' ');
function save() {
  const data = {};
  QUESTIONS.filter(q => !q.files).forEach(q => { data[q.name] = new FormData(form).getAll(q.name); });
  try { localStorage.setItem(KEY, JSON.stringify({ at, data })); $('saved').hidden = false; } catch { /* private browsing: nothing is kept */ }
}
function restore() {
  let kept;
  try { kept = JSON.parse(localStorage.getItem(KEY)); } catch { return 0; }
  if (!kept || !kept.data) return 0;
  QUESTIONS.filter(q => !q.files).forEach(q => {
    const values = kept.data[q.name] || [];
    if (q.pick) form.querySelectorAll(`[name="${q.name}"]`).forEach(box => { box.checked = values.includes(box.value); });
    else $(idOf(q)).value = values[0] || '';
  });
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
  if (q.files) {
    const mb = allFiles().reduce((sum, f) => sum + f.size, 0) / 1e6;
    return chosen[q.name].length && mb > MAX_MB ? `Your files add up to ${mb.toFixed(1)} MB, and the limit is ${MAX_MB} MB. Please remove some and send them on WhatsApp instead.` : '';
  }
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
  if (wrong.length) (wrong[0].pick ? form.querySelector(`[name="${wrong[0].name}"]`) : $(idOf(wrong[0]))).focus();
  return !wrong.length;
}

/* ---------- sending ---------- */
const SKIPPED = 'Not answered';
const asText = () => `Website brief: ${CLIENT}\n\n` + STEPS.map(s => s.title.toUpperCase() + '\n' + s.questions.map(q => `${q.short}: ${answer(q) || SKIPPED}`).join('\n')).join('\n\n');
let reason = '';                           // why the last try failed, shown so it can be fixed
async function send() {
  const business = answer({ name: 'business' });
  const mail = { _subject: `Website brief: ${business} (${CLIENT})`, _template: 'box', _replyto: answer({ name: 'email' }) };
  QUESTIONS.forEach(q => { mail[q.short] = answer(q) || SKIPPED; });
  if (allFiles().length) mail['Files'] = 'The attached files come in a second email.';
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 30000);
  try {
    const r = await fetch(SEND_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(mail), signal: stop.signal });
    const said = await r.json();
    if (r.ok && String(said.success) === 'true') return true;
    reason = said.message || `FormSubmit answered with error ${r.status}.`;
  } catch (e) { reason = e.name === 'AbortError' ? 'FormSubmit took too long to answer.' : 'This device could not reach FormSubmit.'; } finally { clearTimeout(timer); }
  return false;
}
function sendFiles() {
  const business = answer({ name: 'business' }), email = answer({ name: 'email' });
  const post = el('form', { method: 'POST', action: FILES_URL, enctype: 'multipart/form-data', hidden: true });
  const say = { _subject: `Files for website brief: ${business} (${CLIENT})`, _template: 'box', _captcha: 'false', _replyto: email, _next: location.origin + location.pathname + '?sent', 'Business name': business, Email: email };
  for (const [name, value] of Object.entries(say)) post.append(el('input', { type: 'hidden', name, value }));
  QUESTIONS.filter(q => q.files).forEach(q => chosen[q.name].forEach((file, i) => {
    const input = el('input', { type: 'file', name: `${q.name}-${i + 1}` }), one = new DataTransfer();
    one.items.add(file);
    input.files = one.files;
    post.append(input);
  }));
  try { sessionStorage.setItem(FILES_KEY, '1'); } catch { /* then a failed upload cannot be noticed */ }
  document.body.append(post);
  post.submit();                           // leaves this page; FormSubmit returns to ?sent
}
function end(id) {
  form.hidden = $('bar').hidden = true;
  $(id).hidden = false;
  $(id).querySelector('h2').focus({ preventScroll: true });
  scrollTo(0, 0);
}
function finish(sent) {
  if (sent) { try { localStorage.removeItem(KEY); } catch { /* nothing was kept */ } end('done'); return; }
  const text = asText(), link = encodeURIComponent(text);
  $('copyText').value = text;
  // Very long links are cut off by some phones, so long briefs are pasted instead.
  $('viaWhatsapp').href = `https://wa.me/${WHATSAPP}?text=` + (link.length < 6000 ? link : encodeURIComponent(`Website brief: ${CLIENT}. My answers are pasted below.`));
  $('long').hidden = link.length < 6000;
  $('viaEmail').href = `mailto:${INBOX}?subject=${encodeURIComponent('Website brief: ' + answer({ name: 'business' }))}&body=` + (link.length < 6000 ? link : encodeURIComponent('My answers are pasted below.'));
  $('reason').textContent = 'Reason: ' + reason;
  $('attach').hidden = !allFiles().length;
  end('failed');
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
  if (sent && allFiles().length) {
    try { localStorage.removeItem(KEY); } catch { /* nothing was kept */ }
    $('next').textContent = 'Sending your files…';
    try { sendFiles(); } catch { end('files'); }
    return;
  }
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

/* ---------- opening the page ---------- */
function arrive() {
  let waiting = false;
  try { waiting = !!sessionStorage.getItem(FILES_KEY); sessionStorage.removeItem(FILES_KEY); } catch { /* nothing was kept */ }
  if (new URLSearchParams(location.search).has('sent')) { history.replaceState(null, '', location.pathname); end('done'); return true; }
  if (waiting) { end('files'); return true; }   // came back before FormSubmit confirmed the files
  return false;
}
// Adding ?test to the address fills in the form, so the owner can check sending with one press.
function fillTest() {
  QUESTIONS.filter(q => q.need).forEach(q => {
    if (q.pick) form.querySelector(`[name="${q.name}"]`).checked = true;
    else $(idOf(q)).value = q.type === 'email' ? INBOX : 'TEST, please ignore';
  });
  show(STEPS.length - 1, false);
}
if (!arrive()) new URLSearchParams(location.search).has('test') ? fillTest() : show(restore(), false);
window.addEventListener('pageshow', e => { if (e.persisted) arrive(); });
