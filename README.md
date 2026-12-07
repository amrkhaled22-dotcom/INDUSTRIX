# INDUSTRIX – Graduation Project Website

A progress tracker for the U-shaped bottle filling line project (7 steps, with SolidWorks screenshots).

## Files
- `index.html` – public page (everyone can see what is done and what is left, grouped by step)
- `admin.html` – admin page (password protected; add/edit tasks, upload images)
- `common.js` – the API URL, step names and the starter task list
- `style.css` – styling
- `images/` – SolidWorks screenshots used by the starter tasks
- `Code.gs` – Google Apps Script backend (not uploaded to GitHub)

## Quick preview
Open `index.html` as it is. Until the API is connected, the site shows the starter data from `common.js`.

## 1) Backend (Google Apps Script)
1. Create a new Google Sheet, then **Extensions → Apps Script**.
2. Delete the existing code and paste the contents of `Code.gs`.
3. **Project Settings → Script Properties** → add a property:
   - Name: `ADMIN_PASSWORD`
   - Value: the password you want (a long one is better).
4. **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Approve the permissions (Sheets and Drive) and copy the URL that ends with `/exec`.

> If you edit the code later, use **Manage deployments → Edit → New version** so the change goes live.

## 2) Connect
Open `common.js` and replace `PASTE_WEB_APP_URL_HERE` with the URL.

## 3) Load the starter tasks
Open `admin.html`, log in, and click **Import starter tasks**. It adds the 7-step task list and the finished SolidWorks cards (it skips anything already there, so it is safe to click twice).

## 4) Publish on GitHub Pages
1. Create a new repository and upload `index.html`, `admin.html`, `common.js`, `style.css` and the `images/` folder. `Code.gs` and `README.md` are not needed.
2. **Settings → Pages → Deploy from a branch → main / root**.
3. The site will be at `https://USERNAME.github.io/REPO/` and the admin at `/admin.html`.

## Notes
- You can attach several images to one task. They are resized in the browser (max 1280px) and saved in an `INDUSTRIX Images` folder in your Google Drive.
- Clicking an image on the public page opens a larger view.
- The public page reads from the sheet; writing and deleting need the password.
- Never put the password in a file on GitHub. It only lives in Script Properties.

## Added later
- `fx.css` / `fx.js` – animations (hero, conveyor, reveal, 3D cards)
- `system.js` – system overview, stations, FSM, pin map and open points (from the system PDF)
- `images/d-*.jpg` – new SolidWorks part and assembly images (13 new tasks in `common.js`)
