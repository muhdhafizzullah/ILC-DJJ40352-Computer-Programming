# Panduan Menjalankan & Memasang Aplikasi Streamlit DJJ40352 C Programming
**Politeknik Merlimau Melaka** • Jabatan Kejuruteraan Mekanikal

Aplikasi Streamlit ini menyediakan sistem pembelajaran interaktif lengkap dengan:
- **Pendaftaran & Log Masuk Pelajar:** Pelajar masukkan No. Matrik untuk sambung semula (*resume*) kemajuan dari telefon, tablet, atau komputer.
- **Penjejakan Kemajuan Topik:** Setiap seksyen boleh ditanda selesai dan disimpan ke pangkalan data SQLite.
- **Kuiz Interaktif 5 Soalan:** Semakan automatik dengan huraian jawapan dan rekod markah tertinggi.
- **Portal & Dashboard Pensyarah:** Dilindungi PIN (`pmm2027`), metrik pendaftaran, penapis mengikut kelas (DKM3A, DKM3B, dll.), serta butang muat turun rekod dalam format **Excel (.xlsx)** dan **CSV**.

---

## Kaedah 1: Hos Secara Percuma di Streamlit Cloud (Sangat Disyorkan)
Pelajar boleh buka aplikasi ini terus di telefon atau komputer mereka tanpa perlu install apa-apa perisian.

1. **Upload Fail ke GitHub:**
   - Buka repositori GitHub anda (pastikan repositori ditetapkan kepada **Public**).
   - Muat naik fail berikut dari folder `DJJ40352-Web-Ready`:
     - `app.py`
     - `content.py`
     - `database.py`
     - `requirements.txt`
     - `pmm-logo.png`
     - `.streamlit/config.toml`

2. **Daftar & Hubungkan di Streamlit Cloud:**
   - Pergi ke [share.streamlit.io](https://share.streamlit.io) dan log masuk menggunakan akaun GitHub anda.
   - Klik butang **"New app"**.
   - Pilih:
     - **Repository:** Repositori GitHub anda (cth: `username/djj40352-cprogramming`)
     - **Branch:** `main`
     - **Main file path:** `app.py`
   - Klik **"Deploy!"**.

3. **Selesai!**
   - Dalam masa 1-2 minit, aplikasi anda akan siap dengan pautan rasmi seperti:
     `https://djj40352-cprogramming.streamlit.app`
   - Anda boleh kongsikan pautan ini terus kepada pelajar atau jadikan *Full page embed* di Google Sites.

---

## Kaedah 2: Uji Secara Lokal di Komputer (Jika Ada Python)
Jika anda ingin mencuba aplikasi ini di komputer sendiri:

1. Buka PowerShell atau Command Prompt dalam folder projek.
2. Pasang pakej yang diperlukan:
   ```bash
   pip install -r requirements.txt
   ```
3. Jalankan aplikasi Streamlit:
   ```bash
   streamlit run app.py
   ```
4. Pelayar web (*browser*) akan dibuka secara automatik di `http://localhost:8501`.

---

## Akses Dashboard Pensyarah
- Pada menu navigasi sebelah kiri, pilih **📊 Dashboard Pensyarah**.
- Masukkan PIN keselamatan lalai:
  ```text
  pmm2027
  ```
- Anda boleh melihat senarai nama pelajar, no. matrik, kelas, jumlah seksyen selesai, dan markah kuiz Topik 1 hingga 6.
- Klik **Muat Turun Format Excel (.xlsx)** untuk fail gred kursus.
