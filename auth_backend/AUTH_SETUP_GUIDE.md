# Panduan Persediaan Login & Email TAC (3 Minit)
**DJJ40352 – Computer Programming (GitHub Pages + Streamlit)**

Sistem ini menggunakan **Google Apps Script + Google Sheet** di bawah akaun Google Workspace anda (`muhdhafizzullah@pmm.edu.my`) supaya **kedua-dua GitHub Pages dan Streamlit berkongsi satu pangkalan data pengguna dan penghantaran emel TAC 6-digit secara percuma**.

---

## Langkah 1: Bina Google Sheet & Pasang Apps Script
1. Log masuk Google Drive menggunakan akaun **`muhdhafizzullah@pmm.edu.my`**.
2. Cipta satu **Google Sheet** baharu (contoh nama: `DJJ40352_Auth_DB`).
3. Klik menu **Extensions → Apps Script**.
4. Padam kod lalai (`function myFunction() {}`) dan tampal (*paste*) keseluruhan kod daripada fail [`auth_backend/GoogleAppsScript_Auth.gs`](GoogleAppsScript_Auth.gs).
5. Tekan **Save** (`Ctrl + S`).

## Langkah 2: Deploy sebagai Web App
1. Di penjuru kanan atas Apps Script, klik **Deploy → New deployment**.
2. Klik ikon gear (*Select type*) → pilih **Web app**.
3. Tetapkan:
   - **Description:** `DJJ40352 Auth & Email TAC`
   - **Execute as:** `Me (muhdhafizzullah@pmm.edu.my)`
   - **Who has access:** `Anyone`
4. Klik **Deploy** → klik **Authorize access** → pilih akaun `muhdhafizzullah@pmm.edu.my` → benarkan akses Google Sheets & Send Email.
5. **Salin Web App URL** (berakhir dengan `/exec`).

## Langkah 3: Tampal URL ke Dalam Projek (1 Tempat Sahaja Setiap Platform)
1. **Untuk GitHub Pages:** Buka [`assets/js/auth-config.js`](../assets/js/auth-config.js) dan tampal URL anda pada:
   ```js
   AUTH_API_URL: 'https://script.google.com/macros/s/XXXXXXXX/exec',
   ```
2. **Untuk Streamlit:** Buka [`auth_client.py`](../auth_client.py) dan tampal URL yang sama pada `DEFAULT_AUTH_API_URL` (atau letakkan `AUTH_API_URL = "https://..."` dalam **Streamlit Cloud → Settings → Secrets**).
3. Jalankan `git add`, `git commit`, dan `git push origin main`.

---

## Akaun Administrator & Staf Lalai
- **Email:** `muhdhafizzullah@pmm.edu.my`
- **Password Lalai:** `Pmm2022@hafiz`
- **Role:** `admin,staff`
- Semua pengguna baharu yang mendaftar melalui Email TAC akan diberikan role `student` secara automatik. Anda boleh lihat, gantung (*suspend*), aktifkan, atau naikkan role pengguna terus daripada tab **Admin** atau Google Sheet `Users`.
