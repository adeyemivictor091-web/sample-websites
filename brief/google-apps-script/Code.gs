/**
 * Website briefs: receives a finished form and emails it to INBOX, with any attached files.
 *
 * Set up once, signed in as valueconsultent@gmail.com:
 *   1. Open script.google.com, press New project, and paste this file in place of what is there.
 *   2. Press Deploy > New deployment > Web app. Run as "Me", access "Anyone". Press Deploy.
 *   3. Press Authorize access and allow it to send email as you.
 *   4. Copy the web app address and give it to Claude.
 */
const INBOX = 'valueconsultent@gmail.com';
const MAX_FILES = 20;

function doPost(e) {
  try {
    const brief = JSON.parse(e.postData.contents);
    const answers = brief.answers;
    if (!Array.isArray(answers) || !answers.length || answers.length > 80) return reply(false, 'The answers could not be read.');
    const files = (brief.files || []).slice(0, MAX_FILES).map(f =>
      Utilities.newBlob(Utilities.base64Decode(f.data), f.type || 'application/octet-stream', String(f.name).slice(0, 120)));
    const mail = {
      to: INBOX,
      subject: String(brief.subject || 'Website brief').replace(/\s+/g, ' ').slice(0, 200),
      body: answers.map(a => a[0] + ': ' + a[1]).join('\n\n'),
      htmlBody: answers.map(a => '<p><b>' + safe(a[0]) + '</b><br>' + safe(a[1]).replace(/\n/g, '<br>') + '</p>').join(''),
      attachments: files
    };
    if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(brief.replyTo || '')) mail.replyTo = brief.replyTo;
    MailApp.sendEmail(mail);
    return reply(true, '');
  } catch (err) {
    return reply(false, String(err.message || err));
  }
}

/** Opening the web app address in a browser shows this, which proves the script is live. */
function doGet() {
  return ContentService.createTextOutput('The brief form script is working.');
}

function safe(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function reply(success, message) {
  return ContentService.createTextOutput(JSON.stringify({ success: success, message: message })).setMimeType(ContentService.MimeType.JSON);
}
