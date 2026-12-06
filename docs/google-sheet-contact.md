# Contact form → Google Sheet

The contact form posts each entry to a Google Apps Script web app, which appends a row to a Google Sheet.
There is no server to run. Until the URL is set, the form opens the visitor's mail app instead.

## 1. Create the sheet

1. Create a new Google Sheet, for example "Portfolio Contacts".
2. In row 1, add these headers: `Timestamp | Name | Email | Subject | Message | Page`

## 2. Add the script

In the sheet, open **Extensions → Apps Script**, replace the code with the following, and save:

```js
const SHEET_NAME = "Sheet1";            // tab name in your spreadsheet
const NOTIFY_EMAIL = "";                // optional: your email to get a notification per entry

function doPost(e) {
  const p = e.parameter;
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const clean = (v) => String(v || "").slice(0, 5000);
  sheet.appendRow([
    new Date(),
    clean(p.name),
    clean(p.email),
    clean(p.subject),
    clean(p.message),
    clean(p.page),
  ]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      replyTo: clean(p.email),
      subject: `Portfolio contact: ${clean(p.subject) || clean(p.name)}`,
      body: `${clean(p.message)}\n\n— ${clean(p.name)} <${clean(p.email)}>`,
    });
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
```

## 3. Deploy it

1. Click **Deploy → New deployment**, then choose the type **Web app**.
2. Set **Execute as** to *Me* and **Who has access** to *Anyone*.
3. Authorise the permissions, then copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).

> If you edit the script later, use **Deploy → Manage deployments → Edit → New version**. That keeps the same URL.

## 4. Connect it to the site

- **GitHub Pages:** go to **Settings → Secrets and variables → Actions → Variables** and add a repository variable
  `NEXT_PUBLIC_SHEET_URL` with the web-app URL. Then re-run the deploy workflow.
- **Local dev:** create `.env.local` containing `NEXT_PUBLIC_SHEET_URL=<url>`.

The URL ends up in the public JavaScript bundle. That is expected: it can only append rows.
The form also includes a hidden honeypot field to filter out simple bots.
