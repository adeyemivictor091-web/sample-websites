/**
 * Daily takings: receives the form and adds one row to this Google Sheet.
 *
 * Set up once:
 *   1. In the Sheet, open Extensions > Apps Script and paste this file in.
 *   2. In Project Settings > Script properties, add PIN with a code for your staff.
 *   3. Deploy > New deployment > Web app. Run as "Me", access "Anyone".
 *   4. Paste the web app address into SHEET_URL in app.js.
 */
const TAB = 'Takings';
const HEAD = ['Date', 'Branch', 'Cash', 'Card', 'Online', 'Total', 'Entered by', 'Received', 'Key'];
const BRANCHES = ['Station Road', 'Market Square'];

function doPost(e) {
  let entry;
  try { entry = JSON.parse(e.postData.contents); } catch (err) { return reply('invalid', 'The entry could not be read.'); }

  const pin = PropertiesService.getScriptProperties().getProperty('PIN');
  if (!pin || String(entry.pin) !== pin) return reply('invalid', 'That PIN is not right.');

  const problem = check(entry);
  if (problem) return reply('invalid', problem);

  // One entry at a time, so two people pressing Save together cannot both get in.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return reply('busy', 'The Sheet is busy. Try again.');
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    let tab = book.getSheetByName(TAB);
    if (!tab) { tab = book.insertSheet(TAB); tab.appendRow(HEAD); }
    const key = entry.date + ' ' + entry.branch;
    const rows = tab.getLastRow() - 1;
    const keys = rows > 0 ? tab.getRange(2, HEAD.length, rows, 1).getValues().map(r => String(r[0])) : [];
    if (keys.indexOf(key) >= 0) return reply('duplicate', entry.branch + ' is already in the Sheet for that day.');
    const total = Math.round((entry.cash + entry.card + entry.online) * 100) / 100;
    tab.appendRow([entry.date, entry.branch, entry.cash, entry.card, entry.online, total, plain(entry.name), new Date(), key]);
    SpreadsheetApp.flush();
    return reply('saved', '');
  } finally {
    lock.releaseLock();
  }
}

function check(entry) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) return 'The date is missing.';
  if (BRANCHES.indexOf(entry.branch) < 0) return 'Pick a branch.';
  const amounts = [entry.cash, entry.card, entry.online];
  if (!amounts.every(n => typeof n === 'number' && isFinite(n) && n >= 0 && n < 100000)) return 'Check the amounts.';
  if (!String(entry.name || '').trim()) return 'Add your name.';
  return '';
}

/** Stops a name such as "=SUM(A1)" from running as a formula. */
function plain(text) {
  const t = String(text).trim().slice(0, 60);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

function reply(status, message) {
  return ContentService.createTextOutput(JSON.stringify({ status: status, message: message })).setMimeType(ContentService.MimeType.JSON);
}
