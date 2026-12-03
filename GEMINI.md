# DJJ40352 – Computer Programming ILC Project Rules (PMM)

## Non-Negotiable Guardrails
1. **Zero Removal Rule:** Never delete or dilute existing DJJ40352 notes, C code examples, quizzes, HTML5 Canvas labs, Paper-Work Photo Auto-Checker widgets, glossary entries, or `fallback-content/topic1..6-notes-and-quiz.txt`.
2. **Zero Dummy Data Rule:** Never seed or leave dummy student accounts, dummy quiz records, or dummy access codes in the repository or Google Sheet.
3. **Zero Plaintext Passwords:** Never write plaintext passwords in any repository file. Store lecturer/admin credentials ONLY as precomputed SHA-256 hex hashes (`ADMIN_SHA256` in `assets/js/auth-config.js`, `ADMIN_SALT` + `ADMIN_SALTED_HASH` in `google-sheets/Code.gs`).
4. **100% English ILC Content:** All user-facing ILC web content (notes, lab fault diagnostics, Paper-Work Auto-Checker, Login Portal, Staff Dashboard, Live Slides tooltips, and `Code.gs` email templates) must be in clear English. Keep official institution names (*Politeknik Merlimau Melaka*) and Google Sheet tab `Rekod_Kemajuan_Kuiz` intact.
5. **GitHub Pages Only:** Keep the site 100% static (HTML5, CSS3, Vanilla JS). Do not add Streamlit or Vercel references for primary hosting.
6. **Pure-ASCII `Code.gs`:** `google-sheets/Code.gs` must be 100% pure ASCII and start directly with `var` on line 1 (no leading `/**` block comment).
7. **Strict Student vs. Admin/Staff Separation:** In `lecturer_dashboard.html`, keep `studentsTbody` (`role === 'student'`) strictly separate from `staffTbody` (`admin`/`staff`). KPI counts (`Registered Students`, `Active Classes`) must exclude Admin/Staff accounts and departments (`JKM` / `JKM PMM`).
8. **Real JSON Responses Only:** All Apps Script `POST` calls must use `Content-Type: text/plain; charset=utf-8` and parse `res.json()` to verify `ok` — never use silent `mode: 'no-cors'`.
9. **Cross-PC Continuity (`HANDOFF.md`):** After every major milestone or structural change, update `HANDOFF.md` with current links, status, and resume instructions so work can continue seamlessly on any PC.
10. **Mandatory QA Verification:** Run `node quality_check.js` and ensure `Total failures: 0` before reporting completion.
11. **Explicit Source Citations:** Every content page (`index.html`, `topic1.html`–`topic6.html`, `glossary.html`) must include a `card-sources` section explicitly citing the curriculum, standards (e.g. ISO/IEC 9899:2024 C23, MISRA C:2025), and hardware datasheets used.
12. **Official Course Code & Version Stamp:** Always use official course code `DJJ40352` (never legacy `DJM30212`) across files, folders, localStorage keys, and slide decks, with version stamp `PMM/DJJ40352/JMHZ/V2027-E1`.
13. **Curriculum & Practical Fidelity:** Stay 100% faithful to official slide decks (Topics 1–6) without inventing non-deck outputs or quiz facts; explicitly label board-specific microcontroller APIs as `"Board-specific, not ISO C"`; always state that only lecturer-assigned practicals are required (never imply more than three practicals are compulsory).
14. **User Conversation Language:** Communicate with the user in friendly Malay unless requested otherwise, while keeping all student-facing ILC web content 100% English per Rule 4.
