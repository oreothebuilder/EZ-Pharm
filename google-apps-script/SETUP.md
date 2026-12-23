# Google Sheets Setup for "Request Website Setup"

Follow these steps once to store every form submission in a Google Sheet:

1. **Create a Google Sheet**
   - Go to [Google Sheets](https://sheets.new) and name the spreadsheet (e.g. `EzPharm Requests`).

2. **Add the Apps Script**
   - In the Sheet menu, click **Extensions → Apps Script**.
   - Delete any default code in `Code.gs`, paste the contents of [`Code.gs`](./Code.gs), and click **Save**.

3. **Deploy as a Web App**
   - Click **Deploy → New deployment**.
   - Click the gear icon beside *Select type* and choose **Web app**.
   - Set:
     - **Execute as:** `Me`
     - **Who has access:** `Anyone`
   - Click **Deploy**, authorize the script when prompted, and copy the **Web app URL** (it ends with `/exec`).

4. **Configure local development**
   - Copy `.env.example` to `.env` in the project root:
     ```env
     VITE_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
     ```
   - Restart `npm run dev` so Vite picks up the new environment variable.

5. **Configure GitHub Pages deployment**
   - In your GitHub repo, go to **Settings → Secrets and variables → Actions → New repository secret**.
   - Name: `VITE_GOOGLE_SHEETS_WEBHOOK_URL`
   - Value: your deployed `/exec` Web app URL.
   - `.github/workflows/deploy.yml` is already wired to pass this secret during `npm run build`.

6. **Test it**
   - Submit the form on the site. A new `Requests` tab with headers and your submitted row will appear in your Google Sheet automatically.
