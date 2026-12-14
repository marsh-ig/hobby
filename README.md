# GATE 2027 AE — Mission Control

Night-owl daily schedule (7 AM wake, 8 AM & 8 PM meal anchors, 9 PM – 1:45 AM peak study), VI Semester attendance radar (all 90 Class Days + Saturday timetable overrides), and official IIT Madras GATE 2027 AE syllabus tracker.

## Files Included
- `index.html` — Main web app entry point (PWA-ready for mobile Home Screen)
- `styles.css` — Custom dark cockpit theme & glassmorphism styles
- `app.js` — Timetable engine, 59-day GATE AE sprint schedule (Day 1 = Dec 9, 2026), attendance calculator, charts, timer & Cloud Sync
- `manifest.json` & `icon.svg` — Mobile "Add to Home Screen" standalone app metadata
- `apps-script/Code.gs` — 2-way Mobile ↔ PC Cloud Sync script for Google Sheets

## Deploy to GitHub Pages (`marsh-ig/Daily-schedule-`)
1. Unzip this folder and push all files to your repo:
   ```bash
   git init
   git add .
   git commit -m "Initial deploy: GATE 2027 AE Mission Control"
   git branch -M main
   git remote add origin https://github.com/marsh-ig/Daily-schedule-.git
   git push -u origin main
   ```
2. Open **Settings → Pages** in GitHub, set **Branch** to `main` and folder to `/ (root)`, then click **Save**.
3. Wait ~60 seconds and open: `https://marsh-ig.github.io/Daily-schedule-/`

## Enable 2-Way Mobile ↔ PC Cloud Sync
1. Open your Google Sheet → **Extensions → Apps Script** → paste `apps-script/Code.gs` → Save.
2. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`) → copy the Web app URL.
3. In the app (on both PC and phone), open **Electives & Setup**, paste the URL into **Mobile ↔ PC Cloud Sync**, click **Save & Apply**, and hit **Push to Cloud** once.
