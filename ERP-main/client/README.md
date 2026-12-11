# Oscar Institute of Science and Management — Public Home Page & ERP Entry

A static, client-presentable React + Vite landing page (`/` route) for **Oscar Institute of Science and Management** (operated under **Oscar Charitable Trust**), Kovilpatti, Tamil Nadu.

> **Scope note:** Static UI only (`/`, Header, Footer). No authentication backend, no dashboards, no `/server` or `/schema` changes.

---

## Quick Start

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

### Scripts
- `npm run dev` — start Vite dev server
- `npm run build` — build production assets to `dist/`
- `npm run lint` — run ESLint (`eslint .`)

---

## Configuration & Content Guides

### 1. Campus Walkthrough Video (`src/config/brand.js`)
- Video details live under `SHARED_DATA.video`:
  - `id`: `"soH_rqoVvFw"`
  - `title`: `"Oscar Institute of Science and Management - Campus Walkthrough Preview"`
  - `watchUrl`: `"https://youtu.be/soH_rqoVvFw"`
- To replace the video later, update `id`, `title`, and `watchUrl` in **`src/config/brand.js`**. Both the facade thumbnail (`i.ytimg.com/vi/<id>/...`) and modal `youtube-nocookie.com` embed update automatically.

### 2. Google Map & Location (`src/config/brand.js` & `index.html`)
- Kovilpatti coordinates (`9.1831148, 77.8491247`), address, Google rating (`4.4` / `62` reviews, checked `2026-12`), `shareUrl`, `directionsUrl`, and `embedSrc` live in **`src/config/brand.js`**.
- By default the page renders `maps.embedSrc` with a labelled pin centered at zoom 18. To render the full Google business-card overlay inside the embed frame, copy the official `src` attribute from **Google Maps -> Share -> Embed a map** and paste it into `maps.officialEmbedSrc` in **`src/config/brand.js`**.
- Keep the `EducationalOrganization` JSON-LD script in **`index.html`** aligned when address, phone, or branch details change.

### 3. Swapping Photography (`src/data/images.js`)
- All 17 local photographs (< 210 KB each, including original Oscar Kovilpatti campus & lab photos) live in **`public/images/`** and are mapped 1-to-1 in **`src/data/images.js`** (zero duplicates across sections). Replace any file using the same filename or update its path in `images.js`.

### 4. Multilingual Support (`EN | தமிழ்`)
- Dictionaries live in **`src/i18n/en.js`** and **`src/i18n/ta.js`**, managed by **`src/i18n/LanguageContext.jsx`** (saved in `localStorage` as `erp_lang`, rendered with `Noto Sans Tamil`).

---

## Unconfirmed / Client-to-Confirm Content Checklist

The following data files hold neutral or sample layout entries that still need client confirmation before production launch:

- **`src/config/brand.js` (`campuses`) & `src/data/branches.js`** — Currently only Kovilpatti Main Campus (`enabled: true`) is active (displaying `"1 Campus"` in stats; note the ERP prototype assumes 4 branches). Confirm additional branch addresses, phones, opening hours, and enable their entries.
- **`src/data/leadership.js`** — Generic `"Message from the Management"` statement and crest tile (`personalName` and `personalTitle` empty). Replace with the real chairman photo and approved message.
- **`src/data/testimonials.js`** — Anonymised graduate feedback (`BSc Catering graduate`, etc.). Use exact stories and photos (such as Aravind P and Ramalakshmi) only after written consent.
- **`src/data/programmes.js`** — `eligibility` is empty (`""`) until management confirms exact entry requirements per course.
- **`src/data/recruiters.js`** — Neutral industry category tiles (`Star Hotels`, `Multi-speciality Hospitals`, `Diagnostic Labs`, `Airlines & Cruise`, `Resorts`) until named employer approvals are signed off.
- **`src/data/news.js`** — Sample campus bulletin and schedule dates computed relative to `BASE_DATE`; replace with live notices and approved dates.
