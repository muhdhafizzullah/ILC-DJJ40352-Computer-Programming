# DJJ40352 – Computer Programming Interactive Learning Course (ILC)

**Politeknik Merlimau Melaka (PMM) • Jabatan Kejuruteraan Mekanikal (JKM)**  
*Programme: Diploma in Mechanical Engineering (ETAC) • Document Code: `PMM/DJJ40352/JMHZ/V2027-E1`*

---

## Overview
This repository delivers an interactive, mobile-first **Interactive Learning Course (ILC)** for **DJJ40352 – Computer Programming**, aligned 100% with the **Official 5-Topic ETAC Syllabus** (plus a **Bonus Reference: Functions & Pointers** module), built with vanilla HTML5, CSS3, and JavaScript (**no build step, zero external framework dependencies**).

- **Live GitHub Pages URL:** `https://muhdhafizzullah.github.io/ILC-DJJ40352-Computer-Programming/`
- **Course Assessment & SLT:** **100% Continuous Assessment (CA) / 0% Final Examination** (*Theoretical Test 20%*, *Practical Work 40%*, *Practical Test 30%*, *Presentation 10%*) • **Total SLT: 80.0 hours** (*42h Guided Learning & Assessment + 38h Independent Learning*).
- **Mapped Outcomes:** **CLO1** (C3, PLO1), **CLO2** (P4, PLO3), **CLO3** (A3, PLO11).
- **Option A (Main):** Static interactive website (`index.html`, `topic1.html`–`topic5.html`, `bonus-functions.html`, `glossary.html`, `interactive_slides.html`, `login.html`, `lecturer_dashboard.html`, `assets/`). Works both standalone on GitHub Pages and embedded inside Google Sites (`Insert > Embed > By URL`).
- **Option B (Fallback):** Plain-text files in `fallback-content/topic1-notes-and-quiz.txt` through `topic6-notes-and-quiz.txt` containing Google Forms-ready MCQs and Google Sites-ready notes.

---

## Official 5-Topic Syllabus Structure (+ Bonus Reference)
| Page | Official Syllabus Topic | CLO & SLT | Key Highlights |
|---|---|---|---|
| `topic1.html` | **Topic 1.0:** Introduction to Programming Concepts | CLO1–2 • 8h | Paradigms, IPO, Flowcharts, Pseudocode, 3 Interactive Builders (`topic1-builders.js`), Data Types, Operators & Expressions |
| `topic2.html` | **Topic 2.0:** C Fundamentals | CLO1–2 • 5h | C Program Structure (6 zones), Standard Headers & 6 C Tokens, Scope & Exit Codes, Comments, 4-Stage Build Pipeline, 4 Error Categories & GCC Flags (deck: 59 slides) |
| `topic3.html` | **Topic 3.0:** Data Input and Output | CLO1–2 • 5h | Console I/O (`printf`, `puts`, `scanf`, safe `fgets`), Format Specifiers, and **C File I/O** (`fopen`, `fprintf`, `fscanf`, `fclose`) |
| `topic4.html` | **Topic 4.0:** Control Statements & Arrays | CLO1–2 • 8h | Selection (`if`/`switch`), Loops (`for`/`while`/`do-while`), 1D Arrays, and **2D Multi-Dimensional Arrays** with bounds safety |
| `topic5.html` | **Topic 5.0:** IoT in Industries & Arduino | CLO1–3 • 17.5h | Manual-NC-CNC-IoT-AI Evolution, Drone & Humanoid C Control, MCU vs. Microcomputer (`Infographic 5.1`), Standard C vs. Arduino Anatomy (`Infographic 5.2`), 6-Board Pinout Explorer, **Lab vs. Industrial PLC & 4–20 mA Comparator**, NodeMCU Web Server/SQL, DHT & HC-SR04 (deck: 86 slides) |
| `bonus-functions.html` | **Bonus Reference:** Functions & Pointers | Extra Mastery | Predefined vs. User-Defined Functions, Prototypes, Call by Value vs. Pass by Pointer, Callbacks & `assert()` |

---

## Key Features
- **4-Stage Developmental Learning Progression (`assets/js/learning-progression.js`):** Every topic guides students from **1. Textbook-Grounded Concept & Notes** $\rightarrow$ **2. Curated Bite-Sized Video Lessons** (14 privacy-enhanced `youtube-nocookie.com` click-to-play cards covering 26 oEmbed-verified tutorials from *Portfolio Courses*, *Neso Academy*, *Random Nerd Tutorials / Rui Santos*, *Bro Code*, *ALL ABOUT ELECTRONICS*, *Instrumentation & Control*, & *Wokwi*, with observation checklists & direct YouTube fallback links) $\rightarrow$ **3. Interactive Visual Simulators & Precision SVG Infographics** $\rightarrow$ **4. Hands-On Task Workbench**.
- **Collapsible Sidebar (`◀ Hide / ▶ Expand`) & Guided Sequential Progress (`assets/js/tracker.js`):** Enforces section-by-section completion, isolates progress per student, saves it to Google Sheets (`Progress_State`) so it resumes after login on any device, tracks active revision time (auto-logging every 30s while active), and automatically logs self-directed learning evidence to Google Sheets (`Rekod_Kemajuan_Kuiz`).
- **24 Scaffolded Hands-On Task Workbenches, Auto-Checker & Behavioral Authorship Telemetry (`assets/js/task-telemetry.js`, `quiz.js`, `calc-checker.js`):** Every `.card-task` across Topics 1–5 & Bonus Reference includes a 4-step coding workbench with **Load Starter Template**, instant **Requirement & Brace Auto-Checker**, **Simulated Console / Serial Monitor Output Preview**, 1-click **Copy & Run in OnlineGDB / Wokwi**, active elapsed timer, and fair starter-aware typing/paste telemetry (`✅ HUMAN-TYPED` / `⚠️ MIXED PASTE` / `🚨 POSSIBLE AI / HIGH PASTE`) logged directly to the Staff Dashboard.
- **Topic 1.2 Interactive Problem-Solving Studio (`assets/js/topic1-builders.js`):** IPO Chart Builder, Drag-and-Drop ANSI Flowchart Builder (with Flowline Arrows, Parameter Editor & Live SVG), and Pseudocode Builder.
- **10 Interactive Concept & Visual Simulators + Fullscreen SVG Infographics Across All Topics:**
  - *Topic 1:* RAM Data Types (`sizeof`) & Integer vs. Float Division / Precedence Tree (`learning-progression.js`)
  - *Topic 2:* Properly Nested C Program Anatomy (`Figure 2.1`), C Functions Live Call/Return Studio (`functions-lab.js`) + 4-Stage GCC Build Pipeline & Compiler Error Decoder (`learning-progression.js`)
  - *Topic 3:* Console `stdin` Buffer (`scanf` vs `scanf(" %c")`) & Virtual Disk `FILE *` Stream Simulator (`learning-progression.js`)
  - *Topic 4:* Selection Statements (`selection-lab.js`), Loops & `++i`/`i++` (`loops-lab.js`), **Pre-Test vs. Post-Test Live Counter & Animated ANSI Flowchart Tracer** (`#t4-prepost-lab`, 1–100 Stop Limit, `Stop` button, Turbo speed, live flow arrows & `TRUE`/`FALSE` badges), and 1D/2D Arrays Studio (`arrays-lab.js`) with ANSI `START`/`END` flowcharts
  - *Topic 5:* Mechanical Control Evolution (`Figure 5.0`), Drone & Humanoid Robot C Control (`Figure 5.0B`) with **2 Separate Runnable C Programs & Interactive Remote Simulators** (**Lab 5A: Drone Pitch Stabilizer & RC Transmitter** `#t5-drone-sim` and **Lab 5B: Full-Body 5-Joint Humanoid Robot & Teach Pendant** `#t5-humanoid-sim` with synchronized Front/Side camera views), MCU vs. Microcomputer (`Infographic 5.1`), Standard C vs. Arduino `setup()`/`loop()` Anatomy (`Infographic 5.2`), 6-Board Pinout Explorer & 5 Guided Tinkercad/Wokwi Mini-Labs (`boards-pinout.js`), **Industrial Microcontroller Focus + Supplementary PLC/4–20 mA Comparator & 3-Card Industrial Controller Visual Gallery** (`#t5-3-industrial`, `assets/img/boards/industrial-*.jpg`), and Interactive NodeMCU + DHT11 + HC-SR04 + 30/27 °C Hysteresis Relay + HTTP/MQTT/SQL Virtual IoT Workbench
  - *Bonus:* Interactive Stack RAM Frame Visualizer (Call by Value vs. Pass by Pointer `&x` & `*p`, `learning-progression.js`), plus **`⚡ C vs. C++ Quick Spotter`** notes across Topics 1–5.
- **6 Interactive HTML5 Canvas Visual Labs (`assets/js/labs-canvas.js`)** with **Activity Instructions** and fault diagnostics, plus **Paper-Work Photo Auto-Checker** (`assets/js/calc-checker.js`), **Universal Fullscreen Figure Lightbox**, **Staff-Only Laser Pointer & Page Annotation Kit**, **Guarded C Programming AI Study Assistant (`assets/js/c-chatbot.js`)**, and **Printable Student Progress Medal Map & Certificate (`my_achievements.html`)**.
- **Live Slides 8K PDF.js Viewer (`interactive_slides.html`):** Loads the final **V2027-E2** decks (`DJJ40352_Topic1..5_UPDATED_V2027-E2.pdf` matching `topic1.html`–`topic5.html`, plus `DJJ40352_Bonus_Functions_V2027-E2.pdf`; `DJJ40352_Topic6_UPDATED_V2027-E1.pdf` kept as reference only). Vector PDFs load from `Materials/01-slide/` with `transform: none` at 100%, 4" phone to 48" TV (`100dvh`), and role-gated MQTT TLS sync (`pmm/djj40352/live/...`).
- **Unified Auth Portal (`login.html`), Staff/Admin Dashboard (`lecturer_dashboard.html`) & Student Analytics (`student_analytics.html`):** 3-layer Email TAC student registration with **auto-UPPERCASE** Name/Matric/Class (and live class-code normalization), **1-click recovery buttons** on login/duplicate-registration errors (`Go to Login`, `Reset Password`, `Go to Register`), Academic Session batch expiry, **Admin-only Topic Lock & Sequential Access Control** (`TOPIC_LOCK_CONFIG`, 2-min sync, per-topic `auto`/`unlocked`/`locked` overrides), **standardized `Asia/Kuala_Lumpur` timestamps** across all tables & CSV exports, 4 KPI cards, separated Student vs. Admin/Staff tables, timed Access Codes, **Admin-only User Management CRUD**, dedicated **Class-Filtered Student Progress Matrix sorted by Matric No.** (`student_analytics.html`), and 1-click Pure-ASCII `google-sheets/Code.gs` copy.
- **Idle Auto-Logout & Mobile Session Stability (`assets/js/auth.js`):** Users are signed out automatically after 30 minutes of inactivity (default, admin-adjustable 5-1440 min via `IDLE_LOGOUT_MIN`), and the browser-session marker uses both `document.cookie` and `sessionStorage` so mobile in-app browsers (WhatsApp/Telegram/Safari) stay signed in reliably. Access Code expiry/disabling gates new registrations only, never existing student logins.
- **Log Out on Browser Close:** The login session is tied to a browser-session cookie shared by all open tabs, so closing the browser requires a fresh login. If cookies are blocked (e.g. a third-party Google Sites iframe), the 12-hour session limit and idle auto-logout still apply.
- **Quiz Answers Persist (`assets/js/quiz.js`):** Selected answers and *Check Answers* results are saved per topic (keys `q_<page>_<id>`), kept in the browser and synced to `Progress_State`, so they reappear when a topic is reopened on any device. *Retry Quiz* clears the saved answers.
- **Progress Recovery:** Progress recorded before server-side storage is rebuilt from the *Self-Study Progress* rows in `Rekod_Kemajuan_Kuiz` (e.g. `3/6 sections`).
- **Privacy of User IDs & Emails:** No real user ID or email appears in any page, placeholder, error message, `assets/js/auth-config.js` or `google-sheets/Code.gs`. The primary admin is the admin-role `Users` row marked `ADMIN` in column L (for a brand-new empty sheet, set Script Properties `ADMIN_EMAIL`, `ADMIN_CODE`, `ADMIN_NAME`). Login errors are generic and Reset TAC requests do not reveal whether an account exists. `quality_check.js` fails if real IDs/emails are added.
- **Restricted `GET ?action=list`:** Requires a valid Admin/Staff `token`; it no longer returns user emails or progress records publicly.
- **6-Digit Email TAC Registration:** Students request a single-use 6-digit TAC by email (`request_tac`, valid 10 minutes), then set their password and verify (`verify_register`). Passwords are stored only as salted SHA-256 hashes. After updating `Code.gs`, run `testMail` once in Apps Script to grant the email permission, then deploy a **New version** of the Web App.
- **Automated QA Gate:** Run `node quality_check.js` (must report `Total failures: 0`), verifying all pages, inline script syntax, zero em-dash characters (`—` / `&mdash;`), privacy tokens, and `.gitignore` hygiene (excluding `Materials/02-ebook/` and `*.pptx`).

---

## Architecture (Three-Tier)
The system follows the [three-tier / multitier model](https://en.wikipedia.org/wiki/Multitier_architecture). Each layer only calls the layer directly below it.

| Tier | Layer | Where | Responsibility |
|---|---|---|---|
| **Presentation** (browser, GitHub Pages) | Pages & UI | `*.html`, `assets/js/*.js` | Display, input, local progress. Never calls the server directly. |
| | API client | `assets/js/api-client.js` (`window.DJJApi`) | The only file that sends requests to the Web App. |
| **Logic** (Google Apps Script) | Layer 1: API | `Code.gs`: `GET_ROUTES`, `POST_ROUTES` | Routing, permission check (`public` / `user` / `staff` / `admin`), JSON output. |
| | Layer 2: Services | `Code.gs`: `svc...` functions | Business rules: login, TAC, sessions, access codes, progress, chatbot guardrails. |
| **Data** (Google Sheet) | Layer 3: Data access | `Code.gs`: `TABLES`, `db...` functions | The only code that reads or writes the sheet, Script Properties, email and Gemini. |

- **Adding a server action:** add one line to `POST_ROUTES` with its `access` level, then write its `svc...` function. Use `dbAll_`, `dbInsert_`, `dbUpdate_` and `dbDelete_` for data.
- **Permissions are decided on the server.** The token only identifies the caller; role and status are read from the `Users` sheet on every request. Hiding a button in the browser is for convenience only.
- `node quality_check.js` (section 4C) fails if a layer is bypassed.
- **Exception:** Live Slides and Live Page Sync send cursor, laser and annotations between browsers through a public MQTT broker, without the logic tier. Never send marks or personal data through it.

## How to Host & Embed
### GitHub Pages
1. Run QA and push to `https://github.com/muhdhafizzullah/ILC-DJJ40352-Computer-Programming.git`:
   ```powershell
   node quality_check.js
   git add -A
   git commit -m "Update DJJ40352 ILC"
   git push origin main
   ```
2. In GitHub **Settings > Pages**, confirm **Deploy from a branch** (`main` / `/ (root)`).

### Apps Script Backend (`google-sheets/Code.gs`)
Any change to `Code.gs` only goes live after you paste it into the Apps Script editor and deploy it: **Deploy > Manage deployments > Edit > Version: New version > Deploy** (the `/exec` URL stays the same). Run `testMail` once if Google asks for the email permission.

### Google Sites Embed
1. In Google Sites, click **Insert > Embed > By URL**.
2. Paste `https://muhdhafizzullah.github.io/ILC-DJJ40352-Computer-Programming/index.html` (or any individual topic `topic1.html`–`topic5.html`).
3. Choose **Whole page**, resize, and click **Publish**.
