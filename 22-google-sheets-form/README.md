# Daily takings form

A phone-friendly form for a made-up bakery. Each entry becomes one row in a Google Sheet.

The page in this folder is a demonstration. `SHEET_URL` in `app.js` is empty, so entries stay in your browser and appear in a picture of the sheet beside the form.

To use it for real, follow the four steps at the top of `google-apps-script/Code.gs`. The script checks a staff PIN and every amount, and refuses a second entry for the same branch and day.

The script has been tested with a stand-in for Google Sheets, not yet in a live Google account.
