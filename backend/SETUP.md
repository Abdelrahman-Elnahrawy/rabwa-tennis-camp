# Backend setup (about 10 minutes)

1. Create a new Google Sheet in an account with 2-step verification. Keep it private.
2. Share it only with named accounts (the coach). Never "anyone with the link". Editors of the sheet can also see and edit the script, so give the coach Viewer access unless he needs more.
3. In the sheet: Extensions → Apps Script. Replace the code with `Code.gs` and save.
4. Deploy → New deployment → Web app. Execute as: **Me**. Who has access: **Anyone**.
5. Authorise, then copy the URL ending in `/exec`.
6. Put it in `ENDPOINT` in `assets/app.js`. The URL is public by design; it only accepts new registrations.
7. Do NOT publish it before the privacy wording is updated (the pages currently say nothing is stored).
8. Submit a test from a phone: one row appears, the total is right. Delete the test row.

After editing `Code.gs`: Deploy → Manage deployments → edit → New version (keeps the same URL).

Deleting one person's data: set the reference in `deleteOne()` and run it. Also delete the WhatsApp chat; the sheet's version history may still hold the row.

Limits: spam protection is a honeypot plus global and per-phone caps. Apps Script cannot see IP addresses, so someone determined can still fill the sheet or block others for a minute. They then fall back to WhatsApp.
