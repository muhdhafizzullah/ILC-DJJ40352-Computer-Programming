# DJJ40352 – Computer Programming Interactive Learning Course

**Politeknik Merlimau Melaka (PMM) • Jabatan Kejuruteraan Mekanikal**  
*Document Code: `PMM/DJJ40352/JMHZ/V2027-E1`*

---

## Overview
This repository delivers interactive, mobile-first learning notes for **DJJ40352 – Computer Programming** (Topics 1–6), built with vanilla HTML5, CSS3, and JavaScript (**no build step, zero external dependencies**).

- **Live GitHub Pages URL:** `https://muhdhafizzullah.github.io/djj40352/index.html`
- **Option A (Main):** Static interactive website (`index.html`, `topic1.html`–`topic6.html`, `glossary.html`, `assets/`). Works both as a full standalone site and embedded inside Google Sites via `Insert > Embed > By URL`.
- **Option B (Fallback):** Plain-text files in `fallback-content/topic1-notes-and-quiz.txt` through `topic6-notes-and-quiz.txt` containing Google Forms-ready MCQs and Google Sites-ready notes.

---

## Key Features
- Collapsible sub-topic sections with sticky Table of Contents and per-section **Mark as done** checkboxes.
- Optional progress tracker (`% done` per topic and overall) stored in `localStorage` inside `try/catch` (gracefully degrades to session memory if blocked in an iframe).
- Consolas code blocks (`>= 14px`) with horizontal scroll, **Copy Code** button, and a plain external link **"Open in an online C compiler"** (no C code is executed inside the site).
- **Predict the Output** self-check widgets and **Your Task** cards with collapsible **Show Hint** toggles (no invented solutions).
- 5 multiple-choice questions per topic (30 total) built strictly from deck content, with instant one-line explanations and **Retry Quiz**.
- Cross-topic search box (`/` shortcut) and searchable **Course Glossary**.
- Clearly marked **Current Note 2026**, **Application Spotlight**, **Board-specific, not ISO C** badges, and end-of-topic **Sources** lists.

---

## How to Host (Option A)

### GitHub Pages
1. Commit and push your changes to `https://github.com/muhdhafizzullah/djj40352.git`:
   ```bash
   git add index.html topic1.html topic2.html topic3.html topic4.html topic5.html topic6.html glossary.html README.md assets/ fallback-content/
   git commit -m "Update DJJ40352 interactive learning course (V2027-E1)"
   git push origin main
   ```
2. In GitHub **Settings > Pages**, confirm **Deploy from a branch** (`main` / `/ (root)`).
3. Your site updates automatically at `https://muhdhafizzullah.github.io/djj40352/index.html`.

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
