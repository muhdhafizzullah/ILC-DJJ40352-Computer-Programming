# HANDOFF GUIDE — ILC DJJ40352 (Computer Programming)
> **Tujuan Fail Ini:** Fail rujukan serah-tugas (*cross-PC continuation*) supaya anda boleh menyambung pembangunan projek **ILC DJJ40352** pada mana-mana PC (melalui OneDrive atau `git pull`) dengan konteks penuh.
> **Kemas Kini Terakhir:** 21 Disember 2026

---

## 1. Maklumat Repositori & Pautan Live
- **Kursus:** DJJ40352 – Computer Programming (Jabatan Kejuruteraan Mekanikal, Politeknik Merlimau Melaka)
- **Kod Dokumen Rasmi:** `PMM/DJJ40352/JMHZ/V2027-E1`
- **Folder Tempatan (OneDrive / Git Root):** `E:\OneDrive - Politeknik merlimau melaka\Documents\Antigravity\ILC- DJJ40352-C Programming`
- **GitHub Remote:** `https://github.com/muhdhafizzullah/ILC-DJJ40352-Computer-Programming.git`
- **GitHub Pages Live URL:** `https://muhdhafizzullah.github.io/ILC-DJJ40352-Computer-Programming/`
- **Google Apps Script Web App URL (`/exec`):**
  `https://script.google.com/macros/s/AKfycbx6p--7C3YQPqq-xWuReqtsXH2wakBqeDMakslCBOZwTh5GeHtluDKp8qEki_m0qNaD/exec`
- **MQTT Live Slides Broker & Topik Terasing:**
  - Broker: `wss://broker.emqx.io:8084/mqtt`
  - Topik: `pmm/djj40352/live/<ROOM_CODE>` (terasing daripada `pmm/djj20263/...`)

---

## 2. Peraturan Wajib (JANGAN Langgar di Mana-Mana PC)
1. **Zero Removal Rule:** Jangan buang mana-mana nota asal, contoh kod C, kuiz, makmal visual HTML5 Canvas, *Paper-Work Auto-Checker*, glosari, atau `fallback-content/topic1..6-notes-and-quiz.txt`.
2. **Zero Dummy Data Rule:** Jangan masukkan sebarang akaun pelajar palsu, rekod kuiz palsu, atau kod akses palsu dalam repo atau Google Sheet.
3. **Zero Plaintext Passwords:** Jangan tulis kata laluan teks biasa dalam mana-mana fail repo. Hanya simpan hash **SHA-256** (`ADMIN_SHA256` dalam `assets/js/auth-config.js` & `ADMIN_SALT` + `ADMIN_SALTED_HASH` dalam `google-sheets/Code.gs`).
7. **Zero Real User ID / E-mel:** Jangan tulis e-mel atau ID sebenar mana-mana pengguna (Admin, Staff, Pelajar) dalam mana-mana fail repo, termasuk dokumen `.md` ini (lihat Bahagian 4A). `quality_check.js` gagal jika token sedemikian ditambah.
4. **100% Bahasa Inggeris dalam Laman ILC:** Semua teks antaramuka, makmal, *Paper-Work Auto-Checker*, portal log masuk, dashboard staf, dan e-mel `Code.gs` mesti dalam Bahasa Inggeris (nama rasmi *Politeknik Merlimau Melaka* & nama tab Sheet `Rekod_Kemajuan_Kuiz` dikekalkan).
5. **100% Pure-ASCII `Code.gs`:** Fail `google-sheets/Code.gs` mesti bermula terus dengan `var` di baris 1 (tiada komen `/**` di baris 1) dan tiada aksara non-ASCII.
6. **Fokus GitHub Pages Sahaja:** 100% statik HTML5 + CSS3 + Vanilla JS (tanpa build framework, tanpa Vercel/Streamlit untuk hosting utama).

---

## 3. Struktur Fail Utama Projek
| Fail / Folder | Fungsi |
|---|---|
| `index.html`, `topic1.html`–`topic5.html`, `bonus-functions.html`, `glossary.html` | Halaman kandungan rasmi **5 Topik ETAC** (CLO1–3, 100% CA, 80h SLT) + **Bonus: Functions & Pointers** (`bonus-functions.html`), 100% Bahasa Inggeris, dilindungi Zero-Flash Auth Gate (`topic6.html` dialih hala automatik ke `topic5.html#t5-5`). |
| `login.html` | Portal log masuk tunggal (dropdown `Student` / `Staff` / `Admin`), daftar 3-lapisan Email TAC + cooldown 60s, reset password layan diri, dan auto-sync `?api=...`. |
| `lecturer_dashboard.html` | Dashboard khusus `admin`/`staff` sahaja (Zero-Flash Role Guard): 4 Kad KPI, sambungan Google Sheet + pautan jemputan pelajar, Pengurusan Kod Akses (`+24h` default), Jadual Pelajar & Jadual Admin/Staf terasing, **Pengurusan Pengguna Penuh khusus Admin (Tambah, Edit, Tetapkan Peranan/Role & Buang)**, Rekod Kuiz/Ulangkaji, dan salin 1-klik `Code.gs`. |
| `student_analytics.html` | Halaman khas analisis kemajuan & pencapaian kelas (`admin`/`staff` sahaja): tapis mengikut **Kelas** (cth. `DKM4C`), susunan automatik mengikut **No. Pendaftaran (Matrik)**, 4 Kad KPI Kelas, 2 Carta Pencapaian (Kemajuan Topik & Taburan Penguasaan), Matriks 1-Baris-1-Pelajar (`T1–T5`), modal garis masa individu, & **Export Class CSV**. |
| `interactive_slides.html` | Live Slides 8K PDF.js (`transform: none` pada 100%), zoom 100%–500%, responsif 4" telefon ke 48" TV (`100dvh`), Immersive Fullscreen, & MQTT Sync (`pmm/djj40352/live/...`). |
| `assets/js/auth-config.js` & `assets/js/auth.js` | Konfigurasi API, SHA-256 admin hash (tiada e-mel/kod admin), Zero-Flash Gate, status bar pengguna, `getApiUrl`/`setApiUrl`, `apiGet`, & `apiCall`. |
| `assets/js/tracker.js` | Penjejak kemajuan berturutan (*sequential section gate* — wajib selesai bahagian terdahulu), pengasingan progres ikut pelajar, simpanan progres ke tab `Progress_State` (dipulihkan selepas log masuk di mana-mana peranti), masa ulangkaji aktif, & log automatik bukti pembelajaran kendiri ke `Rekod_Kemajuan_Kuiz`. |
| `assets/js/labs-canvas.js` | 6 Makmal Visual HTML5 Canvas interaktif (Topik 1–6) dengan diagnostik ralat Bahasa Inggeris. |
| `assets/js/topic1-builders.js` | 3 Pembina Interaktif Topik 1.2 (*IPO Chart Builder*, *ANSI Flowchart Drag-and-Drop + Arrows + Parameter Builder + Live SVG*, & *Pseudocode Builder*) dengan bank 6 soalan kejuruteraan rawak & log `DJMTracker`. |
| `assets/js/functions-lab.js` | Studio Visual & Interaktif **Fungsi C** (Topik 2.1.6: *Live Call/Return* dengan carta alir ANSI `START → END`, `void` vs `return`, kegunaan merentas Topik 2–5, & kuiz latihan). |
| `assets/js/selection-lab.js` | Studio Visual & Interaktif **Selection Statements** (Topik 4.1: `if`, `if-else`, `else-if`, `switch` + suis perangkap `break;` dengan carta alir ANSI `START → END`). |
| `assets/js/loops-lab.js` | Studio Visual & Interaktif **Loops, Nested Loops & `++i` vs `i++`** (Topik 4.2: `for`, `while`, `do-while`, grid 2D Nested Loops, & perbandingan memori `++i` vs `i++`). |
| `assets/js/arrays-lab.js` | Studio Visual & Interaktif **Arrays** (Topik 4.3/4.4: Indeks & alamat RAM, Simpan/Baca + amaran *Out-of-Bounds*, `sizeof` & Loop, 2D *Row-Major RAM*, & aplikasi kejuruteraan sebenar). |
| `assets/js/learning-progression.js` | **Konsep Pengembangan Pembelajaran 4-Peringkat (*4-Stage Developmental Learning Progression*)**: 12 Kad Video Pembelajaran Terpilih (21 video YouTube oEmbed-disahkan klik-untuk-main `youtube-nocookie.com` daripada *Portfolio Courses*, *Neso Academy*, *Rui Santos / Random Nerd Tutorials*, *Bro Code*, & *Wokwi*) + **5 Studio Visual Konsep Baharu** (*Topik 1 RAM `sizeof` & Pembahagian/Keutamaan Operator*, *Topik 2 Talian Paip GCC 4-Peringkat & Penyahkod Ralat*, *Topik 3 Penimbal `stdin` & Strim Fail `FILE *`*, *Topik 5 Simulator Litar IoT NodeMCU + DHT11 + HC-SR04 + Web/MQTT/SQL + Wokwi*, & *Bonus Bingkai Stack RAM Call-by-Value vs Pass-by-Pointer*). |
| `assets/js/calc-checker.js` | *Paper-Work Practice & Photo Upload Auto-Checker* (dengan pemasa aktiviti) untuk Topik 1–5 & Bonus Reference. |
| `assets/js/task-telemetry.js` | **Meja Kerja Tugasan Hands-On (*Hands-On Task Workbench*)** pada semua **21 kad `.card-task`** merentas Topik 1–5 & Bonus: butang *Load Starter Template*, *Auto-Checker* keperluan kod & kurungan `{}` serta pratonton output terminal/Serial Monitor, pelancar 1-klik **OnlineGDB / Wokwi**, pemasa aktif, dan analisis ketulenan penaipan adil (mengecualikan templat permulaan daripada penalti tampal) terus ke `Rekod_Kemajuan_Kuiz`. |
| `my_achievements.html` | Halaman peta pingat kemajuan pelajar (*Student Progress Medal Map*, Topik 1–5 + Bonus Functions + Trofi Master), lencana khas, profil kompetensi C, dan **Sijil Pencapaian Rasmi PMM boleh cetak (`@media print`)**. |
| `assets/js/c-chatbot.js` | **AI Study Assistant Khusus C Programming (`DJJ40352`)** di bucu bawah-kanan (`right: 20px; bottom: 20px`): kawalan PII/soalan luar topik/peperiksaan, integrasi pelayan **Gemini API** (`GEMINI_API_KEY` dalam Apps Script) + sandaran KB tempatan, dan log ke tab `Chatbot_Logs`. |
| `google-sheets/Code.gs` | Backend Google Apps Script (100% pure-ASCII), auto-cipta 7 tab: `Users`, `TAC_Codes`, `Access_Codes` (dengan `session_code`), `Rekod_Kemajuan_Kuiz`, `Progress_State`, `Academic_Sessions`, dan `Chatbot_Logs`. Admin utama = baris `Users` bertanda `ADMIN` pada lajur L. |
| `Materials/01-slide/` | 7 fail `.pdf` slaid (Topik 1–5 & Bonus V2027-E2, Topik 6 V2027-E1 rujukan) (digunakan oleh `interactive_slides.html` di GitHub Pages) & 6 fail induk `.pptx` (diabaikan oleh `.gitignore`, simpanan OneDrive). |
| `Materials/02-ebook/` | Rujukan eBook tempatan (diabaikan oleh `.gitignore` — **tidak** di-push ke GitHub). |
| `.gitignore` | Menyekat `Materials/02-ebook/` dan `*.pptx` daripada ditolak ke GitHub. |
| `quality_check.js` | Skrip semakan QA automatik (`node quality_check.js` → wajib `Total failures: 0`); turut menyemak sintaks `<script>` sebaris HTML, kehadiran video/tugasan hands-on, & privasi ID/e-mel pengguna. |
| `GEMINI.md` | Peraturan projek (*project rule*) yang auto-dimuatkan oleh Antigravity dalam repositori ini. |
| `HANDOFF.md` | Panduan serah-tugas merentas PC (dikemas kini selepas setiap pencapaian utama). |

---

## 4. Status Semasa (Terkini)
- [x] Semua 6 topik, glosari, `fallback-content/*.txt`, dan `search-data.js` dibina daripada dek V2027-E1.
- [x] 100% kandungan laman ILC diseragamkan ke **Bahasa Inggeris**.
- [x] Kerangka diseragamkan 100% mengikut standard **ILC DJJ20263** (4 Kad KPI, Jadual Pelajar vs Admin/Staf terasing, `?api=...` auto-sync, live `GET ?action=verify_code`, cooldown 60s).
- [x] Apps Script Web App (`/exec`) telah dikemas kini & diuji secara langsung (`GET ?action=verify_code` lulus).
- [x] `node quality_check.js` lulus **100% (`Total failures: 0`)**.
- [x] Peraturan projek (`GEMINI.md`) dan skill global (`pmm-ilc-github-pages`) telah dicipta melalui `/learn` untuk penyeragaman automatik merentas kursus PMM ILC.
- [x] Semua halaman kandungan (`index.html`, `topic1.html`–`topic6.html`, `glossary.html`) mengandungi kad petikan sumber (`card-sources`) rasmi (JPPKK/PMM V2027-E1, ISO/IEC 9899:2024 C23, GCC, MISRA C:2025, CISA, datasheet MCU, MIDA NIMP/NSS) dan disemak automatik oleh `quality_check.js`.
- [x] Repo dibersihkan daripada semua fail redundant (Streamlit, Vercel, `auth_backend`, pendua `slides/`, `.pptx`), disusun rata di root dengan `Materials/01-slide/*.pdf`, dan dilindungi `.gitignore` (`Materials/02-ebook/` & `*.pptx` disekat daripada GitHub).
- [x] Bar kemajuan berturutan (*sequential section lock*) + rekod automatik bukti pembelajaran & ulangkaji kendiri (termasuk tempoh masa aktif) terus ke Google Sheets `Rekod_Kemajuan_Kuiz` (`assets/js/tracker.js`).
- [x] Ikon **◀ Hide / ▶ Expand** ditambah pada panel kiri *Topic Contents* di semua Topik 1–6 (`assets/css/style.css` + `assets/js/app.js`) dengan memori pilihan `localStorage`.
- [x] Pengurusan Pengguna Penuh khusus **Admin** (**Add, Edit, Assign Role/Level, Status Active/Suspended, & Remove**) ditambah pada `lecturer_dashboard.html` & `google-sheets/Code.gs`, dan deployment Apps Script `/exec` telah diuji secara langsung.
- [x] Struktur ILC diselaraskan 100% mengikut **Silibus Rasmi ETAC DJJ40352 (5 Topik + Bonus Reference)**: `index.html` memaparkan Sinopsis, CLO1–CLO3 (PLO1/C3, PLO3/P4, PLO11/A3), Pentaksiran Berterusan **100% CA / 0% FE**, dan **80.0 jam SLT**; Topik 3.0 ditambah **File I/O**, Topik 4.0 ditambah **2D Arrays**, Topik 5.0 diperluas dengan **IoT Ecosystem, NodeMCU Web Server, Database, DHT11/DHT22 & HC-SR04 Ultrasonic**, dan nota asal Functions & Pointers dikekalkan sepenuhnya di `bonus-functions.html`.
- [x] Telemetri masa tugasan & analisis ketulenan penaipan (**`assets/js/task-telemetry.js`**) ditambah pada setiap kad `.card-task` + pemasa kuiz & latihan kertas (`quiz.js`, `calc-checker.js`), merekodkan masa aktif, nisbah tampal (*paste ratio*), kekunci/suntingan, pertukaran tab, dan lencana `✅ HUMAN-TYPED` / `⚠️ MIXED PASTE` / `🚨 POSSIBLE AI / HIGH PASTE` terus ke `Rekod_Kemajuan_Kuiz` dan `lecturer_dashboard.html`.
- [x] Semakan menyeluruh kandungan ILC selesai: betulkan `\\n` Topik 1, `<assert.h>` Topik 4, panduan flag `-std=c23` / versi C17 OnlineGDB (Topik 2 & 4), buang butang OnlineGDB pada Makefile/Git (Topik 6), dan tambah kotak **🎯 Activity Instructions** pada semua 6 Makmal Visual (`assets/js/labs-canvas.js` + `assets/css/components.css`).
- [x] 3 Aktiviti Interaktif Topik 1.2 dibina & diintegrasikan dalam `topic1.html` (`assets/js/topic1-builders.js` + `assets/css/components.css`, 100% Bahasa Inggeris, Zero Removal): **1.2A IPO Chart Builder**, **1.2B Flowchart Builder (ANSI Shapes + Flowline Arrows + Parameter Builder + Live SVG, mesra desktop & telefon)**, dan **1.2C Pseudocode Builder**, lengkap dengan bank 6 soalan rawak kejuruteraan, kotak arahan, maklum balas segera, dan log automatik ke `DJMTracker`.
- [x] Nota **Topik 1–6** (`topic1.html`–`topic6.html`) diperkaya secara menyeluruh berpandukan sumber eBook kursus (*Kochan 4th Ed.*, *Dey & Ghosh*, *Modern C*) & slaid rasmi V2027-E1:
  - **Topik 1:** Istilah asas (`Program`, `Programmer`, `Programming`, `Source Code`, `Syntax vs. Semantics`, `Compiler`, `Assembler`, `Interpreter`, `Execute`), Sejarah & Tokoh C (Richards, Thompson, Ritchie, Kernighan), Mengapa C Kekal Relevan 50+ Tahun (sejak 1972), & Perbandingan Bahasa (`C vs. C++ vs. Python vs. Java vs. JavaScript`).
  - **Topik 2:** 4 peringkat binaan C (*Preprocessing → Compilation → Assembly → Linking*), `//` vs `/* */`, jadual *format specifiers/escape sequences*, & tip penimbal `scanf(" %c")`.
  - **Topik 3:** Jadual kebenaran logik, *short-circuit*, operator *ternary*, **Pre-Test (`for`/`while`) vs. Post-Test (`do-while`) Loops**, **Terminologi Element/Index/Saiz Tatasusunan**, **Jadual Perbandingan 1D / 2D / 3D / Multi-Dimensional Array + contoh kod C 3D**, & rentetan `char` bertamat `'\0'`.
  - **Topik 4:** Jadual header pustaka piawai C, *call-by-value* vs *pointer*, skop `auto`/`static`, & konsep rekursi + panduan keselamatan MISRA C.
  - **Topik 5:** 4 corak emas operator *bitwise* daftar perkakasan (`|=`, `&= ~`, `^=`, `&`).
  - **Topik 6:** Seni bina berbilang fail `.h`/`.c` & bendera GCC profesional (`-Wall -Wextra -Wpedantic`, `-g`, `-fsanitize=address,undefined`, `-O2`).
- [x] Semua 6 dek slaid baharu (`Materials/01-slide/DJJ40352_Topic1..6_UPDATED_V2027-E1.pptx` & `.pdf`) telah diganti dengan versi yang dinaik taraf (selaras dengan nota eBook ILC), disahkan oleh `quality_check.js` (`.pptx` kekal diabaikan oleh `.gitignore`), dan 6 fail `.pdf` terkini telah di-push ke GitHub untuk paparan terus **Live Slides**.
- [x] `node quality_check.js` lulus **100% (`Total failures: 0`)** dan semua perubahan telah di-push ke GitHub.
- [x] **Auto-Logout Tidak Aktif (Idle Auto-Logout):** `assets/js/auth.js` log keluar pengguna secara automatik selepas **30 minit** tanpa aktiviti (lalai), boleh dilaraskan oleh **Admin sahaja** (5–1440 minit) melalui kad **1C. Auto-Logout After Inactivity** dalam `lecturer_dashboard.html`. Kunci `localStorage`: `djj40352_last_active` & `djj40352_idle_logout_min` (aktiviti dalam mana-mana tab dikira). Halaman terbuka disemak setiap 30s; tetapan pelayan diambil melalui `GET ?action=get_settings` setiap 10 minit. `login.html?timeout=1` memaparkan notis log keluar automatik. Backend: `getIdleMin_()`, Script Property `IDLE_LOGOUT_MIN`, `POST admin_set_idle_timeout` (Admin aktif sahaja).
- [x] **Log Keluar Apabila Browser Ditutup:** `assets/js/auth.js` menyimpan penanda sesi browser (cookie `djj40352_browser_session` tanpa tarikh tamat, dikongsi semua tab yang terbuka). Menutup browser memadam cookie ini, jadi membuka semula laman memerlukan log masuk semula. Had sesi 12 jam & idle auto-logout kekal. Jika cookie disekat (contoh iframe pihak ketiga dalam Google Sites), sistem kembali kepada had 12 jam + idle auto-logout (`djj40352_session_cookie_blocked`). Nota: Chrome/Edge dengan tetapan *"Continue where you left off"* boleh memulihkan cookie sesi, jadi di PC makmal kongsi, pastikan tetapan itu dimatikan atau tekan **🚪 Logout**. Perubahan ini di bahagian klien sahaja (tiada perubahan `Code.gs`).
- [x] **Penambahan Asas C Wajib dalam Topik 1 (`topic1.html`, 15 Dis 2026):** diperkaya dengan **1.3.3 Constants (`const`, `#define` & Literal Constants)**, **1.4.1 Booleans (`bool`, `<stdbool.h>` / C23 `true`/`false`)**, **1.4.2 Type Conversion & Type Casting (Implicit Promotion, Narrowing Truncation & Explicit Cast)**, serta perluasan **1.5 Operators** (`++`/`--`, `%=`, `sizeof`, `?:`, perangkap `=` vs `==`, dan jadual *Operator Precedence* penuh), disegerakkan dengan `assets/js/search-data.js`.
- [x] **Penyeragaman Penomboran Keseluruhan Bab, Subtopik, Lencana Lab & Kuiz (15 Dis 2026):** semua nombor subtopik merentas `topic1.html` (`1.1.1`–`1.1.3`, `1.3.1`–`1.3.3`, `Activity 1–3`), `topic2.html` (`2.1.1`–`2.1.5`, `2.2`, kuiz), `topic3.html` (`3.1.1`–`3.1.3`, `3.2.1`–`3.2.2`), `topic4.html` (`4.1.1`–`4.4.4`, julat 4.1–4.2 & kuiz), `topic5.html` (`5.3.1`–`5.3.2`, `5.5.1`–`5.5.8`), `bonus-functions.html` (`B.1`–`B.3`), lencana dinamik `labs-canvas.js` & `calc-checker.js`, `learning-progression.js` (`Topic 2.1 & 2.2`), serta indeks carian `assets/js/search-data.js` telah diseragamkan tanpa mengubah ID progres pelajar (`data-section-id`).
- [x] **Forgot Password dalam Login Page (`login.html`, 8 Dis 2026):** pautan **🔑 Forgot Password?** kini dipaparkan terus pada borang log masuk untuk semua peranan (Pelajar, Staf/Pensyarah & Admin), pra-isi e-mel jika sudah ditaip, memaparkan kotak nota jelas supaya pengguna menyemak **Inbox atau folder Spam / Junk** e-mel berdaftar bagi TAC 6-digit (sah 10 minit), menyemak format TAC 6-digit & panjang kata laluan (min 6 aksara), serta pautan **← Back to Login**. Perubahan klien sahaja (backend `request_reset_tac` & `verify_reset_password` dalam `Code.gs` sudah aktif).
- [x] **Jawapan kuiz dikekalkan (`Code.gs` di-deploy sebagai New version, 7 Dis 2026):** `quiz.js` menyimpan jawapan yang dipilih dan keputusan *Check Answers* bagi setiap kuiz mengikut topik (kunci `q_<halaman>_<id>`), dan memulihkannya bila topik dibuka semula. Jawapan disimpan dalam browser dan di-sync ke tab `Progress_State`, jadi ia dipulihkan pada PC lain selepas log masuk. *Retry Quiz* mengosongkan jawapan yang disimpan (tempatan & pelayan).
- [x] **Progres disambung semula selepas log masuk (`Code.gs` di-deploy sebagai New version, 7 Dis 2026):** dahulu progres hanya disimpan dalam `localStorage` browser, jadi PC makmal lain, browser yang dibersihkan atau mod incognito menunjukkan 0%. Kini `tracker.js` menyimpan tanda selesai ke tab `Progress_State` (`POST save_progress`) dan memuat semula selepas log masuk (`get_progress`). Progres lama dipulihkan daripada log *Self-Study Progress* dalam `Rekod_Kemajuan_Kuiz` (contoh `3/6 sections` → 3 seksyen pertama ditanda).
- [x] **Privasi ID / E-mel Pengguna (`Code.gs` di-deploy sebagai New version, 7 Dis 2026):** tiada e-mel atau ID sebenar pengguna dipaparkan di mana-mana halaman, placeholder, mesej ralat, `auth-config.js` atau `Code.gs`. Butiran penuh di Bahagian 4A.
- [x] **`GET ?action=list` kini Admin/Staf sahaja (`Code.gs` ditampal & di-deploy sebagai New version, 6 Dis 2026):** laluan ini dahulu terbuka kepada umum dan mendedahkan e-mel semua pengguna & semua rekod kemajuan. Kini memerlukan `&token=` Admin/Staf yang sah (tiada halaman laman web yang menggunakannya).
- [x] **Pendaftaran Pelajar dengan TAC E-mel 6-Digit (dikemas kini):** Langkah 1 `📧 Send 6-Digit Email TAC` (`request_tac`, semak matrik, kod akses, format e-mel, pendua e-mel **dan** matrik, cooldown 60s), kemudian medan TAC + kata laluan dipaparkan; Langkah 2 `verify_register` (TAC 6 digit sekali guna, tamat 10 minit, hash SHA-256 bergaram). Subjek e-mel: `[COURSE_TITLE] 6-Digit Registration TAC: ######`.
- [x] **`Code.gs` baharu telah ditampal, kebenaran e-mel diberi, dan Web App di-deploy sebagai New version (6 Dis 2026). Idle auto-logout & pendaftaran TAC e-mel disahkan berfungsi secara langsung.** **WAJIB:** setiap kali `google-sheets/Code.gs` berubah, perubahan TIDAK aktif sehingga Web App di-deploy sebagai **New version**. Ulang langkah di bawah setiap kali `Code.gs` dikemas kini:
  1. **Beri kebenaran e-mel:** Fungsi berakhir `_` tersembunyi daripada senarai Run, jadi pilih `testMail` (atau `doGet`) → **Run** → terima *"Send email as you"* (tandakan *Select all* pada skrin kebenaran Google). Jika tiada prompt, tambah dalam `appsscript.json`: `"oauthScopes": ["https://www.googleapis.com/auth/spreadsheets", "https://www.googleapis.com/auth/script.send_mail", "https://www.googleapis.com/auth/userinfo.email"]` dan Run semula.
  2. **Deploy → Manage deployments →** pilih Web app → ikon pensel (Edit) → Version: **New version** → **Deploy** (Execute as: Me, Who has access: Anyone). Pastikan nombor versi naik; URL `/exec` kekal sama.
  3. **Apps Script → Executions:** larian dari laman web mesti menunjukkan nombor versi baharu.
- [x] **Kemas Kini 8 Dis 2026 (Analitik Kelas, Auto-HURUF BESAR & 4 Studio Visual Interaktif):**
  - Halaman khas **`student_analytics.html`** dibina (`admin`/`staff` sahaja, tapis ikut Kelas cth. `DKM4C`, susun ikut No. Pendaftaran/Matrik, 4 KPI Kelas, 2 Carta Pencapaian, Matriks 1-Baris-1-Pelajar, modal garis masa individu, & Export Class CSV).
  - **Auto-HURUF BESAR** bagi Nama Penuh, No. Matrik & Kelas pada `login.html`, `lecturer_dashboard.html`, `student_analytics.html`, dan `google-sheets/Code.gs`.
  - Gaya blok kod gelap (`assets/css/components.css`) dibetulkan, semua **118 rujukan nombor slaid `(Slide N)`** dibersihkan, kotak **`⚡ C vs. C++ Quick Spotter`** ditambah di Topik 1–5, dan **4 Studio Visual Interaktif** baharu (`functions-lab.js`, `selection-lab.js`, `loops-lab.js`, `arrays-lab.js` dengan carta alir ANSI `START`/`END`) telah siap & *live* di GitHub Pages.
- [x] **Kemas Kini 8 Dis 2026 — Pengembangan Pembelajaran 4-Peringkat, 21 Video Tutorial, 5 Studio Visual Baharu & 21 Meja Kerja Tugasan Hands-On (`learning-progression.js` + `task-telemetry.js`):**
  - Setiap topik (`index.html`, `topic1.html`–`topic5.html`, `bonus-functions.html`) kini mempunyai pelan **4-Stage Developmental Learning Progression** (*Concept & Notes → Guided Video → Visual Simulator → Hands-On Task*).
  - **12 Kad Video Pembelajaran Terpilih (21 tutorial YouTube oEmbed-disahkan)** dengan pemain privasi `youtube-nocookie.com` klik-untuk-main, senarai semak pemerhatian, & pautan terus YouTube.
  - **5 Studio Visual Konsep Interaktif Baharu:** *Topik 1 RAM `sizeof` & Pokok Keutamaan/Pembahagian*, *Topik 2 Talian Paip Binaan GCC 4-Peringkat & Penyahkod Ralat*, *Topik 3 Penimbal Papan Kekunci `stdin` & Strim Fail `FILE *`*, *Topik 5 Simulator Litar IoT NodeMCU + DHT11 + HC-SR04 + Web/MQTT/SQL + pelancar Wokwi*, dan *Bonus Bingkai Stack RAM Call-by-Value vs Pass-by-Pointer*.
  - **21 Meja Kerja Tugasan Hands-On (`task-telemetry.js`):** membaiki pepijat *race* `DOMContentLoaded` semasa muatan dinamik, membaiki petikan kuiz sebaris `topic3.html`, serta menambah *Load Starter Template*, *Auto-Checker* kod & pratonton output, pelancar **OnlineGDB / Wokwi**, dan telemetri penaipan adil. Tiada perubahan pada `google-sheets/Code.gs`.
- [x] **Kemas Kini 9 Dis 2026 — Set Dek Muktamad V2027-E2 (Silibus 5 Topik ETAC) + 12 Slaid "ILC 4-Stage Upgrade":**
  - `Materials/01-slide/` kini memuatkan dek muktamad: `DJJ40352_Topic1..5_UPDATED_V2027-E2.pdf` (90/55/43/101/83 slaid) + `DJJ40352_Bonus_Functions_V2027-E2.pdf` (70). `DJJ40352_Topic6_UPDATED_V2027-E1.pdf` dikekalkan sebagai rujukan (tiada versi E2; di luar silibus 5 topik). Dek Topik 1–5 E2 kini sepadan terus dengan `topic1.html`–`topic5.html`.
  - 12 slaid 4-peringkat ditambah ke dalam `.pptx` E2: T1 (kotak bait RAM `sizeof`, `7/2` vs `7.0/2`), T2 (fail talian paip GCC, Klinik Ralat 3-pepijat + kunci jawapan), T3 (penimbal `stdin` & `scanf(" %c")`, logger `FILE *` mod `"a"`), T4 (`continue;` tapis bacaan rosak, maksimum matriks 2D), T5 (seni bina NodeMCU + DHT11 + HC-SR04 + relay + HTTP/MQTT/SQL *Board-specific, not ISO C*, laluan data histeresis, tugasan Wokwi). Slaid T5 mengikut band 30/27 °C dan lajur `temperature_c`/`humidity_pct` dek E2.
  - `.pptx` T4/T5 diambil daripada salinan "(1)" (rujukan Dey & Ghosh dan MISRA lebih baharu); PDF dieksport semula dengan LibreOffice 24.2 (Aptos→Inter Display, Consolas→Anonymous Pro, sama seperti eksport asal). Nombor kaki halaman slaid asal dinomborkan semula.
  - `interactive_slides.html` dikemas kini (5 topik E2 + Bonus + Topik 6 rujukan), `slides_img/topic1..5` & `slides_img/bonus` dijana semula, `quality_check.js` menyemak laluan PDF baharu. Fail `.pptx` muktamad disimpan di luar repo (diabaikan `.gitignore`).
- [x] **Kemas Kini 9 Dis 2026 — Band Histeresis Diselaraskan kepada 30/27 °C (PR #11):** Simulator IoT Topik 5 (`assets/js/learning-progression.js`: kipas ON ≥ 30 °C, OFF ≤ 27 °C, label *Hysteresis: 27..30 C*), contoh firmware `topic5.html` (`30.0f`/`27.0f`) dan soalan kuiz histeresis kini sama dengan `fan_update()` dalam dek T5 E2. Gunakan 30/27 °C di semua tempat. Tiada perubahan pada `google-sheets/Code.gs`.
- [x] **Slaid 5 Topik ETAC:** Dek E2 5 topik telah dieksport ke `.pdf` dalam `Materials/01-slide/` dan laluan PDF dalam `interactive_slides.html` telah dikemas kini (9 Dis 2026).
- [x] **Kemas Kini 21 Dis 2026 — Penyelarasan 6 Ciri Tambahan daripada `ILC-DJJ20263-EET`:**
  1. **Kit Laser Pointer & Contengan Halaman khusus Staf/Admin (`assets/js/app.js` + `assets/css/components.css`):** Butang terapung `Laser / Annotate` di bucu bawah-kiri (`left: 20px; bottom: 20px`) pada semua halaman kandungan (kecuali `login.html` & `interactive_slides.html`). Dikunci ketat oleh `DJJAuth.isStaffOrAdmin()` (tiada DOM/shortcut dibina untuk pelajar). Menyokong `Cursor (Esc)`, `Laser (L)` dengan jejak komet & riak klik, `Pen (P)` & `Highlight (H)` disegerakkan dengan skrol (`requestAnimationFrame`), `Eraser (E)`, 5 warna, saiz `S/M/L`, `Undo (Ctrl+Z)`, `Hide/Show`, `Clear`, serta tersembunyi semasa `@media print`.
  2. **AI Study Assistant C Programming + Gemini Server-Side (`assets/js/c-chatbot.js` + `google-sheets/Code.gs` + `lecturer_dashboard.html`):** Butang terapung di bucu bawah-kanan (`right: 20px; bottom: 20px`) terhad kepada silibus DJJ40352 (Topik 1–5 + Bonus Functions), lengkap dengan penyaringan PII/luar topik/soalan peperiksaan, panggilan Gemini API pelayan (`GEMINI_API_KEY` dalam Apps Script Script Properties) + KB tempatan, log ke `Chatbot_Logs`, dan jadual **4B. AI Chatbot Query Logs** (+ eksport CSV) dalam `lecturer_dashboard.html`.
  3. **Kawalan Sesi Akademik & Tamat Tempoh Batch Semester (`google-sheets/Code.gs`, `lecturer_dashboard.html`, `assets/js/auth.js`, `login.html`):** Tab `Academic_Sessions`, kad **1A. Academic Session & Semester Batch Expiry** dalam `lecturer_dashboard.html` dengan butang 1-klik **⚡ Assign All Existing Students & Codes**, pilihan & lencana sesi pada Access Codes, dan sekatan automatik pelajar selepas tarikh tamat sesi (`login.html?expired=1`; akaun `staff` & `admin` dikecualikan).
  4. **Universal Fullscreen Figure Lightbox (`assets/js/app.js` + `assets/css/components.css`):** Butang `⛶ Fullscreen` automatik pada semua rajah/SVG/gambar dalam halaman topik dengan kawalan `Zoom Out`, `100%`, `Zoom In`, dan `✕ Close` (`Esc`).
  5. **Peta Pingat Kemajuan & Sijil Pencapaian Boleh Cetak (`my_achievements.html`):** Pautan `🏅 My Progress` pada bar pengguna, peta 6 modul + Trofi Master, lencana khas, profil kompetensi C, dan Sijil Pencapaian Rasmi PMM boleh cetak (`@media print`).
  6. **Auto-Logger Bacaan Aktif 30s & Analitik `Last Login` (`assets/js/tracker.js` + `student_analytics.html`):** `tracker.js` merekod bacaan aktif setiap 30 saat (hanya bila `visibilityState === 'visible'`) ke `Rekod_Kemajuan_Kuiz`, dan `student_analytics.html` memaparkan lajur `Last Login` pada matriks pelajar, modal butiran individu, dan eksport CSV.
  - **Tindakan Pensyarah (Wajib):** Tampal `google-sheets/Code.gs` terkini ke Apps Script & **Deploy → Manage deployments → Edit → New version** supaya tab `Academic_Sessions` & `Chatbot_Logs` aktif (dan tambah `GEMINI_API_KEY` dalam *Project Settings → Script Properties* jika mahu jawapan Gemini AI langsung).

---

## 4A. Peraturan Privasi: Jangan Dedahkan ID / E-mel Pengguna (Dis 2026)
- **Jangan tulis** e-mel atau ID sebenar mana-mana pengguna (Admin, Staff, Pelajar) dalam placeholder, label, mesej ralat, tooltip, contoh, komen, `auth-config.js`, atau `Code.gs`. Guna teks umum seperti *"Enter your staff code or official email"*. `quality_check.js` kini gagal jika token sedemikian muncul.
- **Kod staf (cth. kod pensyarah) diselesaikan oleh pelayan:** `findUser_` dalam `Code.gs` padankan e-mel ATAU lajur `matric`, jadi tiada pemetaan kod → e-mel dalam fail awam.
- **`auth-config.js` dan `Code.gs` tidak lagi mengandungi e-mel atau kod admin.** Hanya hash SHA-256 disimpan.
- **Admin utama** dikenal pasti oleh baris `Users` yang berperanan admin dan bertanda `ADMIN` pada lajur L (tidak boleh dipadam, diturunkan peranan atau digantung). Untuk sheet baharu yang kosong sahaja, set *Script Properties* `ADMIN_EMAIL`, `ADMIN_CODE`, `ADMIN_NAME` (Apps Script → Project Settings) untuk mencipta baris itu. `testMail` kini menghantar ke akaun pemilik skrip.
- Mesej ralat digabungkan: log masuk gagal memaparkan mesej umum (*"Incorrect ID/email or password"*), dan permintaan Reset TAC tidak lagi mendedahkan sama ada e-mel/akaun berdaftar.
- Kod dokumen rasmi `PMM/DJJ40352/.../V2027-E1` dikekalkan kerana ia cap versi dokumen (GEMINI.md peraturan 12).

---

## 4B. Pelan Fasa 2 (Simpanan Masa Hadapan — Selepas Perbincangan Team)
- **Portal Pentaksiran Berterusan 100% CA (`assessments.html`) + Semakan PDF Berasaskan Rubrik:**
  - Merangkumi penghantaran wajib pelajar bagi **Theoretical Test (20% — CLO1/C3)**, **Practical Work 1 & 2 (40% — CLO2/P4)**, **Practical Test (30% — CLO2/P4)**, dan **Presentation Report (10% — CLO3/A3)**.
  - Pelajar memuat naik **fail PDF laporan/jawapan** dalam ILC dan sistem menyemak terus berpandukan **rubrik rasmi & skema pemarkahan** (akan dilaksanakan selepas bahan pentaksiran, rubrik & skema dimuktamadkan bersama pasukan pensyarah).

---

## 5. Cara Sambung Kerja di PC Lain (2 Langkah)
### Langkah 1: Segerakkan Repositori
```powershell
git pull origin main
node quality_check.js
```

### Langkah 2: Salin-Tampal Prompt Ini ke Chat Antigravity di PC Baharu
```text
Baca fail HANDOFF.md dalam repositori ILC-DJJ40352-Computer-Programming ini dahulu untuk faham keseluruhan seni bina, pautan live, peraturan wajib (Zero Removal, Zero Dummy Data, Zero Plaintext Passwords, Zero Real User ID/E-mel, 100% English ILC, GitHub Pages only, deploy Code.gs sebagai New version selepas setiap perubahan), dan status terkini projek. Selepas itu, bantu saya dengan tugasan seterusnya: [TULIS TUGASAN ANDA DI SINI]
```