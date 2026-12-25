# Client brief forms

Forms that new clients fill in on their phone before their website is designed.

| Client | Page | Questions |
|---|---|---|
| Accounting consultancy | [`accounting`](accounting/) | [`questions.js`](accounting/questions.js) |
| Raw foods store | [`raw-foods`](raw-foods/) | [`questions.js`](raw-foods/questions.js) |

`brief.js` and `brief.css` are shared. To add a client, copy a folder, change the wording in `index.html` and edit `questions.js`. Give it a new `id`. Keep the `business` and `email` questions, which name the email and set who a reply goes to.

Each question has a `name`, an `ask` (what the client reads) and a `short` (its label in the email). Optional: `hint`, `need` (must be answered), `long` (big text box), `pick` (choices) `one` (only one choice) and `files` (attachments, with the file types to accept).

## Where answers go

Answers are emailed to the inbox set at the top of `brief.js` through [FormSubmit](https://formsubmit.co). The first time a form is sent, FormSubmit emails that inbox a link to confirm. Until it is pressed, clients see the "couldn't confirm" screen, which lets them send the same answers on WhatsApp.

To check sending, open a form with `?test` at the end of its address and press Send my answers. If it fails, the screen shows the reason.

Answers go first, in one email. Attached files follow in a second email, because FormSubmit only takes files from an ordinary form post. All files together must stay under 10 MB. If the client comes back before the files are confirmed, the page asks for them on WhatsApp.

FormSubmit's emails can land in spam, so check there. New clients will use [`google-apps-script/Code.gs`](google-apps-script/Code.gs) instead, which emails from our own Google account. The version of `brief.js` that uses it is in commit `be053d3`.

Answers are never stored in this repository. The pages ask search engines not to list them, but anyone with the link can open them.
