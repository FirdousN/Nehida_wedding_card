# Interactive Muslim Wedding Invitation Website

A static, single-page Muslim wedding invitation built exclusively with **HTML5, CSS3, and Vanilla JavaScript** — styled in **deep oxblood burgundy handmade cotton cardstock, translucent frosted vellum, warm blush-cream parchment, dried baby's breath botanicals, and antique brass gold**, ready for direct deployment on **GitHub Pages** with zero build tools, zero backend, and zero paid services.

## Features

- **3-Stage Interactive Vertical Pocketfold & Vellum Opening**
  - **Stage 1 (Sealed Burgundy & Vellum Folio)**: Vertical textured deep-burgundy angled pocketfold flap, translucent frosted vellum cover veil, dried baby's breath sprigs, antique-brass monogram wax seal (`G | B`), Bismillah calligraphy, and *"Tap to Open Your Invitation"* prompt concealing details until opened.
  - **Stage 2 (Multi-Layer Unfolding Choreography)**: Antique gold wax seal lifts and glides smoothly onto the left pocketfold clasp as the right frosted vellum sheet hinges open in 3D, diagonal sheer vellum ribbons part outward, and the warm handmade blush-cream invitation card with oversized date watermark illuminates underneath.
  - **Stage 3 (Complete Editorial SPA Invitation)**: Seamless transition into the full single-page invitation — preserving the iconic burgundy pocketfold + sheer vellum + baby's breath + wax seal framing in the hero (tapping the wax seal or any Replay control folds the invitation shut so guests can experience the opening again).
- **Verified Quranic & Arabic Content**
  - Classical Arabic calligraphy (`Amiri` & `Scheherazade New`) with proper RTL rendering (`lang="ar" dir="rtl"`).
  - Verified Bismillah (`بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ`).
  - Verified **Surah Ar-Rum (30:21)** with accurate Sahih International English translation.
  - Verified Prophetic marriage blessing (*Sunan Abi Dawud 2130*) displayed automatically on the wedding day.
- **Live Wedding Countdown**
  - Displays live Days, Hours, Minutes, and Seconds in clearly labeled Preview Mode while `weddingDateISO` is unconfigured.
  - Automatically displays a wedding-day celebration banner once the countdown ends (preview anytime via `?preview=wedding-day`).
- **Interactive Details, Venue, Optional Music & Sharing**
  - Structured ceremony details, Google Maps directions link (once configured), one-click **Copy Venue Address**, and **Add to Google Calendar**.
  - Optional background music (`assets/music/wedding-ambient.m4a`) with Play/Pause and Mute/Unmute controls — never autoplays before explicit user interaction.
  - Web Share API with automatic clipboard + WhatsApp/Email fallback, touch-friendly mobile navigation, back-to-top button, and `prefers-reduced-motion` support.

## Project Structure

```text
.
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── babys-breath-sprig.svg
│   │   ├── burgundy-cotton.jpg
│   │   ├── favicon.svg
│   │   ├── floral-corner.svg
│   │   ├── islamic-pattern.svg
│   │   └── parchment-botanical.jpg
│   ├── music/
│   │   └── wedding-ambient.m4a
│   └── fonts/
│       └── README.txt
└── README.md
```

## Personalizing Your Wedding Details

All placeholder details live in `WEDDING_CONFIG` at the top of [`js/script.js`](./js/script.js):

1. **Couple & Wax Seal Monogram (`WEDDING_CONFIG.couple`)**:
   - `groomName`, `groomShort`, `groomParents`, `groomFamily`
   - `brideName`, `brideShort`, `brideParents`, `brideFamily`
   - `monogram` (navigation bar) and `waxLeft` / `waxRight` (stamped on the antique-gold wax seal)
2. **Date, Time & Ghost Watermark (`WEDDING_CONFIG.event`)**:
   - `dateDisplay`, `hijriDate`, `timeDisplay`, `scheduleNote`
   - `weddingDateISO` (e.g., `'2026-12-20T11:30:00+05:30'`) — automatically powers the live countdown, Google Calendar invite, and stacked editorial `DD / MM / YY` parchment watermark!
3. **Venue & Directions (`WEDDING_CONFIG.venue`)**:
   - `name`, `address`, `note`, and `mapsUrl`
4. **Messages & Optional Music**:
   - Customize `WEDDING_CONFIG.messages` or replace `assets/music/wedding-ambient.m4a`.

## Deploying to GitHub Pages

1. Push the project files to the `main` branch of a GitHub repository so `index.html` is at the repository root.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
4. Visit `https://<your-username>.github.io/<repo-name>/` after 1–2 minutes.
# Nehida_wedding_card
