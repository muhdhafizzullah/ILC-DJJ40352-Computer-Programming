# DJJ40352 – Computer Programming Interactive Learning Course

**Politeknik Merlimau Melaka (PMM) • Jabatan Kejuruteraan Mekanikal**  
*Document Code: `PMM/DJJ40352/JMHZ/V2027-E1`*

---

## Overview
This repository delivers interactive, mobile-first learning notes for **DJJ40352 – Computer Programming** (Topics 1–6), built with vanilla HTML5, CSS3, and JavaScript (**no build step, zero external dependencies**).

- **Live GitHub Pages URL:** `https://muhdhafizzullah.github.io/ILC-DJJ40352-Computer-Programming/`
- **Option A (Main):** Static interactive website (`index.html`, `topic1.html`–`topic6.html`, `glossary.html`, `interactive_slides.html`, `login.html`, `lecturer_dashboard.html`, `assets/`). Works both as a full standalone site on GitHub Pages and embedded inside Google Sites via `Insert > Embed > By URL`.
- **Option B (Fallback):** Plain-text files in `fallback-content/topic1-notes-and-quiz.txt` through `topic6-notes-and-quiz.txt` containing Google Forms-ready MCQs and Google Sites-ready notes.

---

## Key Features
- Collapsible sub-topic sections with hideable/sticky Table of Contents and sequential **Mark as done** progress tracker (`assets/js/tracker.js`) synced to Google Sheets (`Rekod_Kemajuan_Kuiz`).
- Comprehensive eBook-aligned & official-deck notes for Topics 1–6 (including core programming terminology, C history & pioneers, modern language comparison, 4-stage C build pipeline, Pre-Test vs. Post-Test loops, 1D/2D/3D/N-D arrays, bitwise embedded C, and multi-file projects).
- **Topic 1.2 Interactive Problem-Solving Studio** (`assets/js/topic1-builders.js`): IPO Chart Builder, Drag-and-Drop ANSI Flowchart Builder (with Flowline Arrows, Parameter Editor & Live SVG Preview), and Pseudocode Builder with randomized engineering problems and `DJMTracker` logging.
- **6 Interactive HTML5 Canvas Visual Labs** (`assets/js/labs-canvas.js`) with **Activity Instructions** and real-time fault diagnostics, plus **Paper-Work Photo Auto-Checker** (`assets/js/calc-checker.js`).
- **Live Slides 8K PDF.js Viewer** (`interactive_slides.html`) with MQTT real-time classroom sync (`pmm/djj40352/live/...`), plus unified **Login Portal** (`login.html`) and **Staff/Admin Dashboard** (`lecturer_dashboard.html`).
- Consolas code blocks (`>= 14px`) with horizontal scroll, **Copy Code** button, and external **"Open in an online C compiler"** links.
- **Predict the Output** self-check widgets, **Your Task** cards with **Show Hint** toggles, 5 MCQs per topic (30 total), cross-topic search (`/`), searchable **Course Glossary**, and official **Sources** citations.
- Automated QA gate: run `node quality_check.js` (must report `Total failures: 0`).

---

## How to Host (Option A)

### GitHub Pages
1. Commit and push your changes to `https://github.com/muhdhafizzullah/ILC-DJJ40352-Computer-Programming.git`:
   ```bash
   node quality_check.js
   git add .
   git commit -m "Update DJJ40352 interactive learning course (V2027-E1)"
   git push origin main
   ```
2. In GitHub **Settings > Pages**, confirm **Deploy from a branch** (`main` / `/ (root)`).
3. Your site updates automatically at `https://muhdhafizzullah.github.io/ILC-DJJ40352-Computer-Programming/`.

### Firebase Hosting (Alternative)
1. Install the Firebase CLI (`npm install -g firebase-tools`) and run `firebase login`.
2. Run `firebase init hosting` in this folder, set the public directory to `.` (do not configure as a single-page app).
3. Deploy with `firebase deploy --only hosting`.

---

## How to Embed in Google Sites
1. Open your Google Site in the editor.
2. In the right panel, click **Insert > Embed > By URL**.
3. Paste either:
   - Full course hub: `https://muhdhafizzullah.github.io/djj40352/index.html`
   - An individual topic: `https://muhdhafizzullah.github.io/djj40352/topic1.html` (through `topic6.html`)
4. Choose **Whole page**, click **Insert**, drag the embed frame to full width with comfortable height, and click **Publish**.

### Using Option B (Fallback)
- Open `fallback-content/topicX-notes-and-quiz.txt`.
- Copy **Part 1** questions into a **Google Form** quiz.
- Copy **Part 2** structured notes directly into native **Google Sites** text boxes.

---

## How to Update Content When a Teaching Deck Changes
1. Open the relevant `topicX.html` file in any text editor.
2. Locate the target sub-topic section (`<section class="topic-section" id="...">`):
   - Code blocks are inside `<pre class="code-pre"><code>...</code></pre>` (keep code and compiler flags verbatim from the deck).
   - Expected outputs are inside `<div class="predict-reveal-box"><pre>...</pre></div>`.
   - Quizzes are defined in `const topicXQuiz = [...]` near the bottom of the file.
   - Sources are inside `<section id="topicX-sources">`.
3. Update the matching `fallback-content/topicX-notes-and-quiz.txt` and `assets/js/search-data.js` if headings changed.
4. Commit and push to GitHub to publish the update.
