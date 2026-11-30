# DJJ40352 – C Programming Interactive Learning Notes
**Politeknik Merlimau Melaka (PMM) • Jabatan Kejuruteraan Mekanikal (JKM)**  
*Document Version: PMM/DJJ40352/JMHZ/V2027-E1*

---

## 📖 Overview
This website provides an interactive, mobile-first learning-notes platform designed specifically for Diploma in Mechanical Engineering students taking **DJJ40352 C Programming**. 

Built strictly using vanilla **HTML5, CSS3, and JavaScript (zero build step, zero dependencies)**, it is designed for:
1. **Direct Standalone Web Access** (hosted on GitHub Pages, Firebase, or Vercel).
2. **Seamless Embedding inside Google Sites** via `Insert > Embed > By URL`.

Google Site Link: [DJM - Google Sites](https://sites.google.com/d/16RKOfUcO0SorPafjU2EHh4Pd-96SHZ5S/p/1OfIZLbR63KdmSDk5OGuoH-XumVrI_GSS/edit) (Managed under `muhdhafizzullah@pmm.edu.my`).

---

## 🚀 Two Delivery Options

### Option A (Main): Interactive Static Website
A complete responsive web application featuring:
- **Collapsible Subtopics & Sticky Table of Contents** with real-time "Mark as done" checkboxes.
- **Progress Tracking** with `localStorage` (runs in-memory gracefully if cookies/storage are blocked inside an iframe).
- **Consolas Code Blocks (>= 14px)** with 1-click **Copy Code** and **"Open in an online C compiler"** plain external links.
- **Predict the Output** interactive self-check widgets.
- **Your Task Cards** containing exercises from the slides with collapsible hint toggles.
- **30 Interactive Quiz Questions** (5 MCQs per topic) with instant feedback and retry capability.
- **Interactive Course Glossary** with real-time search filtering.
- **Global Search (`/`)** across all 6 topics and glossary.

### Option B (Fallback): Plain-Text Files for Google Sites & Google Forms
Located in the `fallback-content/` folder:
- `topic1-notes-and-quiz.txt`
- `topic2-notes-and-quiz.txt`
- `topic3-notes-and-quiz.txt`
- `topic4-notes-and-quiz.txt`
- `topic5-notes-and-quiz.txt`
- `topic6-notes-and-quiz.txt`

Each file contains:
1. Formatted questions and options ready to paste into **Google Forms**.
2. Formatted structured text and bullet points ready to paste directly into native **Google Sites** text boxes.

---

## 🌐 How to Host Option A (Free & Fast)

### Method 1: GitHub Pages (Recommended)
1. Initialize a Git repository in this folder (or push this folder to your GitHub account):
   \`\`\`bash
   git init
   git add .
   git commit -m "Deploy DJJ40352 interactive notes"
   git branch -M main
   git remote add origin https://github.com/<your-username>/djj40352-notes.git
   git push -u origin main
   \`\`\`
2. On GitHub, go to **Settings > Pages**.
3. Under **Build and deployment > Source**, select **Deploy from a branch** and choose `main` / `root`. Click **Save**.
4. In ~1 minute, GitHub Pages will provide your live URL:  
   `https://<your-username>.github.io/djj40352-notes/`

---

## 📌 How to Embed in Google Sites (`muhdhafizzullah@pmm.edu.my`)

1. Open your Google Site editor:  
   [DJM - Google Sites Editor](https://sites.google.com/d/16RKOfUcO0SorPafjU2EHh4Pd-96SHZ5S/p/1OfIZLbR63KdmSDk5OGuoH-XumVrI_GSS/edit)
2. In the right-hand panel, select **Insert** (Sisip).
3. Click **Embed** (Sematkan) &rarr; choose the **By URL** (Melalui URL) tab.
4. Paste your hosted URL:
   - For the whole course hub: `https://<your-hosted-domain>/index.html`
   - For a specific topic page: `https://<your-hosted-domain>/topic1.html`
5. Select **Whole page** (Halaman penuh), click **Insert**.
6. Resize the embed box on the Google Sites canvas to full width and drag the bottom handle downward to give comfortable vertical height.
7. Click **Publish** (Terbitkan) in Google Sites!

---

## 🔄 How to Update Content When a Teaching Deck Changes

1. **Locate the Topic File:**  
   Open `topic1.html` through `topic6.html` in any text editor.
2. **Edit Code or Notes:**  
   The HTML is semantically structured with clear comments:
   - Code blocks are inside `<pre class="code-pre"><code>...</code></pre>`.
   - Your Task hints are inside `<div class="task-hint-content">...</div>`.
   - Quizzes are defined at the bottom script tag in `const topicXQuiz = [...]`.
3. **Commit & Push:**  
   Push changes to your GitHub repository; GitHub Pages automatically updates in seconds!

---

## 🛡️ Instructional Rules & Design Compliance Summary
- **Color Scheme:** Navy (`#14304E`), Blue (`#1E69AA`), Gold (`#E1AB37`), Light (`#EFF6FB`), Cream (`#FFF8E6`), Code Dark (`#18222E`), Text (`#D6E2F0`), Comments (`#7FC49A`).
- **Typography:** Body min 16px, Code Consolas min 14px, WCAG AA contrast compliant.
- **Strict Content Fidelity:** Zero invented code, zero invented quiz solutions.
- **Board-Specific Label:** Marked on Arduino `attachInterrupt()`, STM32 `HAL_GPIO_EXTI_Callback()`, ESP-IDF.
- **gets() and Pointer Passing:** Taught exactly in accordance with the slide presentations.
- **Compulsory Practicals:** Explicitly stated that only the practicals set by the lecturer are required.
