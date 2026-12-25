# Client brief forms

Forms that new clients fill in on their phone before their website is designed.

| Client | Page | Questions |
|---|---|---|
| Accounting consultancy | [`accounting`](accounting/) | [`questions.js`](accounting/questions.js) |
| Raw foods store | [`raw-foods`](raw-foods/) | [`questions.js`](raw-foods/questions.js) |

`brief.js` and `brief.css` are shared. To add a client, copy a folder, change the wording in `index.html` and edit `questions.js`. Give it a new `id`. Keep the `business` and `email` questions, which name the email and set who a reply goes to.

Each question has a `name`, an `ask` (what the client reads) and a `short` (its label in the email). Optional: `hint`, `need` (must be answered), `long` (big text box), `pick` (choices) `one` (only one choice) and `files` (attachments, with the file types to accept).

## Where answers go

Answers and attached files are emailed to valueconsultent@gmail.com in one message by a Google Apps Script that runs in that same account. The setup steps are at the top of [`google-apps-script/Code.gs`](google-apps-script/Code.gs). Put its web app address in `SCRIPT_URL` at the top of `brief.js`.

The client sees "Thank you" only after the script reports that the email has gone out. Otherwise the page keeps the answers and offers WhatsApp or email.

To check sending, open a form with `?test` at the end of its address and press Send my answers. If it fails, the screen shows the reason.

All files together must stay under 9.5 MB.

Answers are never stored in this repository. The pages ask search engines not to list them, but anyone with the link can open them.
