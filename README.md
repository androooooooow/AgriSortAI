# AgriSort AI — Interactive Frontend UI/UX Prototype

Post-harvest grading, shelf-life prediction, and fair-market price advisor prototype for **Palay (Rice)** and **Corn** smallholder farmers in Mangaldan, Pangasinan.

## Workspace Structure

- **`/mobile-app`** — Farmer Mobile App (React Native / Expo + TypeScript + React Navigation + Lucide Icons + Interactive SVG Charts + Full Live English/Tagalog i18n)
- **`/admin-web`** — Admin Web Console (React + Vite + TypeScript + Tailwind CSS + React Router + Lucide Icons + Recharts)

## Shared Design System (Green & Light Beige)

- **Primary Green:** `#2D5A27`
- **Secondary Sage Green:** `#5A8F49`
- **Canvas Background (Light Beige):** `#F5F2EB`
- **Surface / Cards (Soft Cream):** `#FDFBF7`
- **Borders / Dividers (Muted Oat):** `#E2DCCB`
- **Primary Text:** `#1E261E`
- **Muted Text:** `#5C665A`
- **Warning / Offline State (Harvest Amber):** `#D9822B`
- **Alert / Spoilage Risk (Terracotta Red):** `#C04A3A`

---

## Quick Start

### 1. Run Admin Web (`/admin-web`)
```bash
cd admin-web
npm install
npm run dev
```
Open the local URL shown by Vite (default `http://localhost:5173`). Demo credentials are prefilled on the Admin Login screen.

### 2. Run Mobile App (`/mobile-app`)
```bash
cd mobile-app
npm install
# Preview in Web Browser:
npm run web

# Or preview in Expo Go (Android / iOS):
npm run start
```

## Key Interactive Prototype Flows to Test

### Mobile App (`/mobile-app`)
1. **Onboarding -> Auth:** Swipe through the 3 onboarding slides (or tap **Next/Skip**), then test **Login** or **Sign Up** (supports live **EN / TL** toggle).
2. **Offline Simulator:** Tap the **Online / Offline** status pill on Home (or toggle **Simulate Offline Mode** in Profile -> Settings & Sync) to preview amber offline banners, `Pending Sync` scan badges, cached price dates, and **Offline Chatbot FAQs**.
3. **Unified Post-Harvest Scan Flow:** Open the prominent center **Scan** tab -> pick Crop (`Palay` / `Corn`) & Condition (`Freshly Harvested`, `Sun-Dried`, `Stored in Sacks`) -> optionally upload from Gallery -> tap **Capture & Analyze** -> view Grade, Ready-to-Sell Verdict, Shelf-Life countdown bar, live Value Calculator (`kg` / `sacks`), **Save to History**, and **Ask AI Chatbot about this harvest**.
4. **Market Analytics:** Switch `Palay` / `Corn` and `7D` / `30D` / `3M`, tap chart points to inspect rates, compare Grade A/B/C averages, and view local Pangasinan trading posts.
5. **Bilingual Switching:** Switch between **English** and **Tagalog** in **Profile -> Settings & Sync** to translate all screens live.

### Admin Web (`/admin-web`)
1. **Admin Login -> Overview Dashboard:** View 4 KPI cards, Scan Volume by Crop, Grade A/B/C Distribution, Regional Price Trends, and Spoilage Risk Watch.
2. **Fair-Market Price Manager:** Filter, search, add, edit, or delete dated `₱/kg` price entries via accessible native `<dialog>` modals.
3. **Grading & Shelf-Life Rules:** Adjust safe storage day baselines, target moisture, and Ready-to-Sell rules per crop and storage condition.
4. **Farmer Scan Logs & Directory:** Filter scans by Crop, Grade, Sync Status, or High Spoilage Risk, inspect full batch details, and browse registered farmers.
5. **Chatbot Knowledge & Advisories:** Add/toggle bilingual Offline FAQs and broadcast Market Advisories with a live Farmer Mobile Preview card.
