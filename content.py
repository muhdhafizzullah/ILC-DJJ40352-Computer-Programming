# Course Content Data for DJJ40352 C Programming
# Politeknik Merlimau Melaka • Jabatan Kejuruteraan Mekanikal
# Document Version: PMM/DJJ40352/JMHZ/V2027-E1
# All content, code, expected outputs, tasks, and quizzes strictly extracted from teaching decks Topics 1–6.

COURSE_INFO = {
    "code": "DJJ40352",
    "name": "C Programming",
    "institution": "Politeknik Merlimau Melaka",
    "department": "Jabatan Kejuruteraan Mekanikal (JKM)",
    "version": "PMM/DJJ40352/JMHZ/V2027-E1",
    "compiler_url": "https://www.onlinegdb.com/online_c_compiler"
}

TOPICS = {
    1: {
        "id": 1,
        "title": "Topic 1.0: Introduction to Programming Concepts",
        "badge": "Topik 1.0 (Asas)",
        "summary": "Membina asas penyelesaian masalah kejuruteraan kepada kod program C yang berfungsi. Merangkumi analisis masalah, reka bentuk algoritma, carta IPO, carta alir standard, pseudokod, pembolehubah, jenis data asas, dan keutamaan operator.",
        "sections": [
            {
                "id": "1.1",
                "title": "1.1 Programming Concepts & Terminology",
                "content": """
### 1.1 Aliran Kerja Pengaturcaraan (*The Programming Workflow*)
Sebelum menulis sebarang baris kod C, jurutera mesti melalui tiga fasa berstruktur:
1. **Analisis Masalah (*Analyse the Problem*):** Kenal pasti apa yang diketahui (**Input**), formula yang perlu dikira (**Process**), dan keputusan yang diperlukan (**Output**).
2. **Reka Bentuk Algoritma (*Design the Algorithm*):** Susun penyelesaian menggunakan Carta IPO, pseudokod, atau carta alir sebelum membuka compiler.
3. **Pengekodan & Pengesahan (*Code & Verify*):** Terjemahkan reka bentuk kepada sintaks C, kompil kod, uji dengan pelbagai set data (*test vectors*), dan baiki ralat (*debug*).

> **Konsep Kunci (Slide 8):** Komputer memproses arahan secara **harfiah (*verbatim*)**; ia tidak mengagak atau memahami apa yang 'diniatkan' oleh pengaturcara. Bahasa C ialah bahasa peringkat tinggi (*high-level*) yang memberikan keseimbangan antara kebolehbacaan manusia dan kawalan terus ke atas memori dan perkakasan.
                """,
                "code_title": "Program C Lengkap Pertama (Slide 16)",
                "code": """#include <stdio.h>
// Menyediakan pengisytiharan fungsi printf()

int main(void)
// Titik permulaan pelaksanaan program
{
    int a = 2, b = 3;
    // Isytihar dan berikan nilai awal kepada dua pembolehubah integer

    int result = a + b;
    // Jumlahkan nilai dan simpan ke dalam pembolehubah result

    printf("%d\\n", result);
    // Paparkan keputusan diikuti baris baharu

    return 0;
    // Laporkan pelaksanaan berjaya (kod 0) kepada sistem operasi
}""",
                "output": "5",
                "predict_prompt": "Activity 0 (Slide 8): Tanpa menjalankan program pada komputer, apakah paparan output kod berikut?\nprintf(\"C is fun!\\n\");",
                "predict_answer": "C is fun!\n\n(Huraian Pensyarah: printf mencetak teks di dalam tanda petik dua secara tepat, dan '\\n' mengalihkan kursor ke baris baharu.)"
            },
            {
                "id": "1.2",
                "title": "1.2 Problem Solving & Design Tools",
                "content": """
### 1.2 Alat Reka Bentuk Algoritma
Sebelum menulis kod, jurutera menggunakan 3 alat reka bentuk standard:
* **Carta IPO (Input-Process-Output):** Memisahkan data masukan, formula pengiraan, dan hasil keluaran dalam bentuk jadual yang jelas.
* **Pseudokod (*Pseudocode*):** Langkah-langkah penyelesaian logik menggunakan bahasa harian yang ringkas dan tersusun.
* **Carta Alir (*Flowchart*):** Gambar rajah grafik yang menggunakan simbol geometri piawai ANSI:
  * **Bujur / Oval (*Terminal*):** MULA (*START*) atau TAMAT (*STOP*).
  * **Segi Empat Selari / Parallelogram (*Input/Output*):** Operasi membaca input atau memaparkan output.
  * **Segi Empat Tepat / Rectangle (*Process*):** Pengiraan matematik dan penetapan nilai pembolehubah.
  * **Berlian / Diamond (*Decision*):** Pencabangan bersyarat (Benar / Palsu).
                """,
                "task": "Aktiviti 1 (Slide 31): Reka Bentuk Sebelum Mengkod.\nSensor makmal membaca suhu dalam Celsius (°C). Tuliskan langkah penukaran ke Fahrenheit (°F) menggunakan formula: F = (C * 9/5) + 32.",
                "hint": "Gunakan floating-point 9.0 / 5.0 dalam formula C untuk mengelakkan pemotongan nombor bulat (integer truncation). Uji nilai: 0 °C -> 32 °F; 100 °C -> 212 °F."
            },
            {
                "id": "1.3",
                "title": "1.3 Constants, Variables & Identifiers",
                "content": """
### 1.3 Pembolehubah, Pemalar & Peraturan Penamaan
* **Pembolehubah (*Variable*):** Lokasi memori bernama yang nilainya boleh berubah sepanjang pelaksanaan program.
* **Pemalar (*Constant*):** Nilai tetap yang diisytiharkan menggunakan kata kunci `const` (atau C23 `constexpr`) yang tidak boleh diubah nilainya selepas ditetapkan.

#### Peraturan Menamakan Pengecam C (*Identifier Rules - Slide 39*):
1. Mesti bermula dengan **huruf** (a–z, A–Z) atau **garis bawah (*underscore* `_`)**.
2. **TIDAK BOLEH** bermula dengan nombor digit (contoh: `2ndValue` adalah **TIDAK SAH**).
3. **TIDAK BOLEH** mengandungi ruang kosong (*space*) atau tanda sempang (*hyphen*) (contoh: `room-temp` adalah **TIDAK SAH**).
4. **TIDAK BOLEH** menggunakan kata kunci terpelihara C (contoh: `float`, `int`, `return`).
5. C adalah **sensitif huruf besar/kecil (*case-sensitive*)**: `RoomTemp`, `roomTemp`, dan `roomtemp` adalah tiga pengecam yang berbeza.
                """
            },
            {
                "id": "1.4",
                "title": "1.4 Data Types in C",
                "content": """
### 1.4 Jenis Data Asas C
Bahasa C memperuntukkan jumlah bait memori yang tepat berdasarkan jenis data:
* **`int` (Penentu format `%d`):** Nombor bulat tanpa perpuluhan (2 atau 4 bait). Contoh: Pembilang gelung, bilangan gigi gear, bacaan RPM.
* **`float` (Penentu format `%f`):** Nombor perpuluhan ketepatan tunggal (*single-precision*, 4 bait, 6–7 digit tepat). Contoh: Bacaan voltan penderia.
* **`double` (Penentu format `%lf`):** Nombor perpuluhan ketepatan berganda (*double-precision*, 8 bait, 15–17 digit tepat). Contoh: Pengiraan kejuruteraan berketepatan tinggi.
* **`char` (Penentu format `%c`):** Aksara ASCII tunggal (1 bait). Contoh: Huruf gred `'A'`, status pensuisan `'Y'`.
                """
            },
            {
                "id": "1.5",
                "title": "1.5 Operators & Expressions",
                "content": """
### 1.5 Pengendali (*Operators*) & Keutamaan (*Precedence*)
1. **Pengendali Aritmetik:** `+` (tambah), `-` (tolak), `*` (darab), `/` (bahagi), `%` (modulus / baki pembahagian nombor bulat).
2. **Pengendali Hubungan (*Relational*):** `==` (sama dengan), `!=` (tidak sama), `>`, `<`, `>=`, `<=`.
3. **Pengendali Logik:** `&&` (DAN / AND), `||` (ATAU / OR), `!` (BUKAN / NOT).

#### Keutamaan Pengendali (Slide 55):
Pendaraban dan pembahagian sentiasa dinilai **sebelum** penambahan dan penolakan:
* `int x = 2 + 3 * 4;` -> Menghasilkan `x = 14` (kerana `3 * 4 = 12`, kemudian `2 + 12 = 14`).
* `int y = (2 + 3) * 4;` -> Menghasilkan `y = 20` (kurungan dinilai dahulu).
                """,
                "code_title": "Contoh Pengiraan Tenaga Elektrik (Slide 53)",
                "code": """#include <stdio.h>

int main(void)
{
    double power = 1000.0;    // Kuasa dalam Watt
    double time = 2.0;         // Masa dalam jam
    double energy = power * time; // Tenaga dalam Watt-jam (Wh)

    printf("Tenaga Elektrik = %.2f Wh\\n", energy);
    return 0;
}""",
                "output": "Tenaga Elektrik = 2000.00 Wh",
                "task": "Aktiviti 2 (Slide 64): Lengkapkan atur cara penukaran suhu Celsius ke Fahrenheit menggunakan scanf() dan printf(). Uji nilai 0, 25, dan 100 °C.",
                "hint": "Pastikan anda menggunakan operator alamat (&) dalam scanf(\"%f\", &celsius)."
            }
        ],
        "current_notes": [
            {
                "title": "Garis Masa Piawaian C: Di Mana C23 Berada (Slide 76)",
                "body": "Piawaian ISO/IEC 9899:2024 (C23) memperkenalkan bool, true, false, nullptr, constexpr, dan nombor perduaan 0b secara terbina. GCC 15 (April 2025) telah menetapkan -std=gnu23 sebagai dialek lalai. Semua modul ini menggunakan piawaian standard ISO C."
            },
            {
                "title": "Keselamatan Memori & Kaji Selidik AI 2025 (Slide 77 & 79)",
                "body": "Indeks TIOBE meletakkan C di tangga #2 dunia (2026). Agensi keselamatan CISA/NSA menggesa amalan pengekodan selamat kerana C tidak memeriksa had memori secara automatik; industri menggunakan piawaian MISRA C:2025. Kaji selidik Stack Overflow 2025 mendapati 84% pembangun menggunakan alatan AI tetapi 46% tidak mempercayai ketepatan kod AI tanpa semakan manual."
            }
        ],
        "spotlight": {
            "title": "Embedded C dalam Industri Pembuatan & Semikonduktor Malaysia (Slide 78)",
            "body": "Pelan Induk Perindustrian Baharu (NIMP 2030) menyasarkan 3,000 kilang pintar menjelang 2030. Strategi Semikonduktor Kebangsaan (NSS, dilancarkan Mei 2024) membangunkan 110 syarikat reka bentuk teknologi tempatan bernilai tinggi. Bahasa C kekal sebagai bahasa pengaturcaraan teras perisian tegar (firmware) mikropengawal industri.",
            "board_specific": False
        },
        "sources": [
            "gcc.gnu.org/gcc-15/porting_to.html • C23 Standard & GCC 15",
            "TIOBE Index (Mei 2026 Global Ranking)",
            "CISA / NSA Joint Guidance: Memory Safe Languages (Jun 2025)",
            "MISRA C:2025 Guidelines (Mac 2025)",
            "MIDA National Semiconductor Strategy (NSS, Jun 2024)",
            "Stack Overflow 2025 Developer Survey (~49,000 respondents)"
        ],
        "quiz": [
            {
                "q": "Berdasarkan Slaid 2 dan Slaid 50, apakah definisi dan peranan utama algoritma dalam pengaturcaraan?",
                "options": [
                    "Satu set peraturan sintaks C yang dihafal oleh pengaturcara.",
                    "Satu jujukan langkah logik yang disusun teratur untuk menyelesaikan masalah sebelum menulis kod.",
                    "Kod mesin binari yang disimpan di dalam memori mikropengawal.",
                    "Alat diagnostik perkakasan untuk menguji litar elektronik."
                ],
                "answer": 1,
                "explanation": "Slaid 2 & 50 menyatakan algoritma ialah reka bentuk penyelesaian yang tersusun (melalui IPO, pseudokod atau carta alir) sebelum memulakan fasa pengekodan."
            },
            {
                "q": "Apakah output tepat bagi arahan: printf(\"%d\", 9 / 4); (Slaid 50 Exit Ticket)?",
                "options": ["2.25", "2", "2.0", "1"],
                "answer": 1,
                "explanation": "Dalam C, pembahagian dua integer menghasilkan pembahagian nombor bulat di mana bahagian pecahan dibuang (truncated), menghasilkan nilai 2."
            },
            {
                "q": "Antara nama pengecam (*identifier*) berikut, yang manakah TIDAK SAH dalam C mengikut Slaid 39?",
                "options": ["student_mark", "_sensor", "2ndValue", "roomTemp"],
                "answer": 2,
                "explanation": "Pengecam C tidak boleh bermula dengan digit nombor. '2ndValue' tidak sah kerana bermula dengan nombor 2."
            },
            {
                "q": "Menurut Slaid 55, apakah hasil penilaian ungkapan berikut: int x = 2 + 3 * 4;?",
                "options": ["20", "14", "24", "10"],
                "answer": 1,
                "explanation": "Mengikut keutamaan operator, operasi darab (3 * 4 = 12) dilakukan terlebih dahulu sebelum operasi tambah (2 + 12 = 14)."
            },
            {
                "q": "Apakah yang diukur oleh indeks TIOBE mengikut Nota Semasa Slaid 77?",
                "options": [
                    "Kadar kelajuan pelaksanaan kod bahasa C berbanding bahasa lain.",
                    "Kekerapan carian enjin carian global bagi mengukur keterlihatan dan populariti bahasa pengaturcaraan.",
                    "Jumlah baris kod yang ditulis dalam projek aeroangkasa.",
                    "Bilangan mikropengawal yang dijual di pasaran dunia."
                ],
                "answer": 1,
                "explanation": "Slaid 77 menyatakan: Indeks TIOBE mengira hasil enjin carian yang menunjukkan tahap populariti dan keterlihatan sesebuah bahasa pengaturcaraan."
            }
        ]
    },

    2: {
        "id": 2,
        "title": "Topic 2.0: C Fundamentals & I/O Pipeline",
        "badge": "Topik 2.0 (Asas)",
        "summary": "Membongkar struktur lengkap program C, direktif pra-pemproses #include, fungsi main(), mekanik input/output terformat (printf dan scanf), keselamatan penimbal string (pemansuhan gets() vs kewajipan fgets()), dan pengiraan mekanikal kejuruteraan.",
        "sections": [
            {
                "id": "2.1",
                "title": "2.1 Structure of a C Program",
                "content": """
### 2.1 Struktur Asas Program C
Setiap fail kod sumber C (`.c`) mengandungi blok binaan asas berikut:
1. **Arahan Pra-pemproses (*Preprocessor Directive*):** Bermula dengan `#` (contoh: `#include <stdio.h>`). Ia memuatkan fail pengepala (*header file*) sebelum kompilasi bermula dan **tidak** diakhiri dengan semikolon (`;`).
2. **Fungsi Utama `main()`:** Pintu masuk pelaksanaan program (`int main(void)`).
3. **Blok Tubuh Fungsi `{ ... }`:** Mengandungi pengisytiharan pembolehubah dan penyataan arahan yang diakhiri dengan semikolon (`;`).
4. **Penyataan Pulangan `return 0;`:** Menghantar isyarat kod status 0 kepada sistem operasi bahawa program telah tamat dengan jayanya.
5. **Komen Program:** Memberikan dokumentasi: `//` untuk komen sebaris, dan `/* ... */` untuk komen pelbagai baris.
                """,
                "code_title": "Program C Minimum Lengkap (Slide 9 & 10)",
                "code": """#include <stdio.h>

int main(void)
{
    printf("Selamat Datang ke DJJ40352\\n");
    return 0;
}""",
                "output": "Selamat Datang ke DJJ40352",
                "predict_prompt": "Activity (Slide 12): Apakah yang berlaku jika arahan #include <stdio.h> diakhiri dengan tanda semikolon (;)?",
                "predict_answer": "Ralat kompilasi atau amaran akan berlaku kerana direktif pra-pemproses tidak menggunakan tanda semikolon."
            },
            {
                "id": "2.2",
                "title": "2.2 Compilation Pipeline",
                "content": """
### 2.2 Saluran Kompilasi C (*The Compilation Pipeline - Slide 16*)
Pengkompil C (seperti GCC) menukar kod teks kepada fail binari melalui 4 peringkat:
1. **Pra-pemproses (*Preprocessor*):** Menghapuskan komen, mengembangkan fail `#include`, dan menggantikan makro `#define`. Menghasilkan fail teks `.i`.
2. **Pengkompil (*Compiler*):** Menterjemahkan kod C kepada arahan bahasa himpunan (*Assembly code*). Menghasilkan fail `.s`.
3. **Penghimpun (*Assembler*):** Menukar bahasa himpunan kepada kod objek binari mesin (*machine code*). Menghasilkan fail `.o`.
4. **Penyambung (*Linker*):** Menggabungkan fail objek dengan pustaka sistem C (seperti libc) untuk menghasilkan fail binari akhir yang boleh dieksekusi (`.exe` pada Windows atau ELF pada Linux).
                """
            },
            {
                "id": "2.3",
                "title": "2.3 Input and Output (I/O)",
                "content": """
### 2.3 Operasi Input dan Output Terformat
* **`printf()`:** Memaparkan data terformat ke skrin monitor.
* **`puts()`:** Memaparkan rentetan teks biasa diikuti baris baharu secara automatik (tidak boleh format angka).
* **`scanf()`:** Membaca input dari papan kekunci.

> **Peraturan Kritikal (Slide 72):** Untuk membaca pembolehubah primitif (`int`, `float`, `double`), anda **WAJIB** meletakkan operator alamat `&` sebelum nama pembolehubah (contoh: `scanf("%d", &rpm);`). Operator `&` memberikan alamat memori sebenar supaya `scanf` boleh menulis nilai terus ke dalam RAM.
                """,
                "code_title": "Program Pengiraan Sisihan Dimensi (Slide 59)",
                "code": """#include <stdio.h>

int main(void)
{
    double nominal = 50.00;
    double actual;

    printf("Masukkan dimensi sebenar (mm): ");
    scanf("%lf", &actual);

    double deviation = actual - nominal;
    printf("Nominal: %.2f mm | Sebenar: %.2f mm\\n", nominal, actual);
    printf("Sisihan Dimensi: %+.2f mm\\n", deviation);

    return 0;
}""",
                "output": "Masukkan dimensi sebenar (mm): 50.05\nNominal: 50.00 mm | Sebenar: 50.05 mm\nSisihan Dimensi: +0.05 mm",
                "task": "Aktiviti Pembuatan: Tuliskan kod untuk membaca nilai diameter aci nominal dan sebenar, kemudian hitung nilai sisihan (deviation) dalam unit mm.",
                "hint": "Gunakan penentu format %lf untuk double dan cetak tanda +/- menggunakan %+ .2f."
            },
            {
                "id": "2.4",
                "title": "2.4 String I/O: gets() vs fgets()",
                "content": """
### 2.4 Keselamatan Input Rentetan: gets() vs fgets() (Slide 74)
* **`gets()` (BAHAYA & TELAH DIMANSUHKAN):** Fungsi lama yang membaca teks tanpa memeriksa saiz penimbal (*buffer size*). Jika pengguna menaip teks melebihi had susunan memori, ia menimpa memori bersebelahan (*buffer overflow attack*). Piawaian **C11 telah memansuhkan `gets()` sepenuhnya** daripada perpustakaan standard ISO C.
* **`fgets()` (STANDARD MODEN SELAMAT):** Memeriksa had saiz penimbal secara ketat:
  ```c
  char nama[50];
  fgets(nama, sizeof(nama), stdin);
  ```
  `fgets()` memastikan tidak lebih daripada 49 aksara dibaca ke dalam memori, menjamin keselamatan sistem daripada limpahan memori.
                """
            },
            {
                "id": "2.5",
                "title": "2.5 Engineering Utilities: Cutting Speed",
                "content": """
### 2.5 Utiliti Kejuruteraan Mekanikal: Kelajuan Memotong (Slide 69)
Dalam proses pemesinan mesin larik (*lathe machining*), formula mengira kelajuan pemotongan ialah:
$$V_c = \\frac{\\pi \\times D \\times N}{1000}$$
Di mana:
* $V_c$ = Kelajuan memotong (*Cutting speed*) dalam meter seminit (m/min)
* $D$ = Diameter bahan kerja (*Workpiece diameter*) dalam milimeter (mm)
* $N$ = Kelajuan putaran spindel (*Spindle speed*) dalam RPM
                """,
                "code_title": "Kalkulator Kelajuan Memotong (Slide 69)",
                "code": """#include <stdio.h>
#define PI 3.141592653589793

int main(void)
{
    double diameter = 50.0;   // Diameter bahan kerja = 50 mm
    double rpm = 636.0;        // Spindel RPM = 636 rev/min

    double cutting_speed = (PI * diameter * rpm) / 1000.0;

    printf("Diameter Bahan Kerja: %.1f mm\\n", diameter);
    printf("Kelajuan Spindel: %.0f RPM\\n", rpm);
    printf("Kelajuan Memotong (Vc): %.2f m/min\\n", cutting_speed);

    return 0;
}""",
                "output": "Diameter Bahan Kerja: 50.0 mm\nKelajuan Spindel: 636 RPM\nKelajuan Memotong (Vc): 99.90 m/min"
            }
        ],
        "current_notes": [
            {
                "title": "Pemansuhan gets() dalam Piawaian C11 & C23 (Slide 74 & 77)",
                "body": "Fungsi gets() telah disingkirkan secara rasmi bermula C11 kerana kecacatan reka bentuk keselamatan memori yang kritikal. Pengkompil moden seperti GCC mengeluarkan ralat amaran 'gets is deprecated/removed'. Gunakan fgets() dengan stdin untuk sebarang input rentetan."
            }
        ],
        "spotlight": {
            "title": "Kawalan Kualiti Pembuatan Berasaskan Komputer (Slide 78)",
            "body": "Penderia tolok digital dan mikrometer laser di kilang pembuatan menghantar data dimensi bahan kerja melalui protokol komunikasi bersiri UART/RS-485. Kod C memproses perbezaan toleransi nominal dan sebenar secara masa nyata bagi memastikan piawaian ISO 9001 dipatuhi.",
            "board_specific": False
        },
        "sources": [
            "ISO/IEC 9899:2011 (C11 Standard - Removal of gets)",
            "Machinery's Handbook (31st Edition) • Speeds and Feeds for Metal Cutting",
            "GNU GCC Compiler Documentation • C Preprocessor & Warnings"
        ],
        "quiz": [
            {
                "q": "Mengapakah arahan pra-pemproses #include <stdio.h> TIDAK diakhiri dengan tanda semikolon (Slaid 11)?",
                "options": [
                    "Kerana arahan pra-pemproses diproses sebelum peringkat kompilasi dan bukan penyataan bahasa C.",
                    "Kerana fungsi printf() tidak memerlukan semikolon.",
                    "Kerana bahasa C mengabaikan semua aksara semikolon pada permulaan fail.",
                    "Kerana ia merupakan arahan gelung tanpa syarat."
                ],
                "answer": 0,
                "explanation": "Slaid 11 menyatakan bahawa direktif pra-pemproses bermula dengan simbol '#' dan dikendalikan sebelum pengkompil C memproses penyataan sintaks."
            },
            {
                "q": "Apakah perbezaan antara ralat sintaks (*syntax error*) dan ralat logik (*logical error*) (Slaid 72 Exit Ticket)?",
                "options": [
                    "Ralat sintaks berlaku semasa program berjalan; ralat logik menghalang kompilasi.",
                    "Ralat sintaks melanggar tatabahasa kod C dan menghalang kompilasi; ralat logik membolehkan program berjalan tetapi menghasilkan output yang salah.",
                    "Ralat sintaks hanya berlaku pada nombor bulat; ralat logik hanya berlaku pada rentetan.",
                    "Tiada perbezaan antara kedua-duanya."
                ],
                "answer": 1,
                "explanation": "Ralat sintaks dikesan oleh compiler kerana melanggar tatabahasa bahasa C. Ralat logik lulus kompilasi tetapi algoritma menghasilkan keputusan yang tidak tepat."
            },
            {
                "q": "Bilakah arahan printf() wajar digunakan berbanding puts() (Slaid 72)?",
                "options": [
                    "Apabila hanya ingin memaparkan sebaris teks tanpa sebarang format.",
                    "Apabila perlu memformatkan nombor perpuluhan, integer atau mencetak pembolehubah menggunakan penentu format.",
                    "Apabila program hendak dihentikan dengan serta-merta.",
                    "Apabila memori RAM telah kehabisan ruang."
                ],
                "answer": 1,
                "explanation": "puts() hanya mampu memaparkan teks rentetan biasa. printf() menyokong pemformatan data angka (%d, %f, %lf, dsb.)."
            },
            {
                "q": "Mengapakah operator alamat & digunakan bersama scanf() untuk pembolehubah angka (Slaid 72)?",
                "options": [
                    "Untuk menukar pembolehubah tersebut menjadi pemalar const.",
                    "Kerana scanf() memerlukan alamat memori fizikal pembolehubah untuk menulis data input secara langsung.",
                    "Untuk menggandakan nilai input sebanyak dua kali ganda.",
                    "Untuk melindungi pembolehubah daripada dipadam oleh sistem."
                ],
                "answer": 1,
                "explanation": "scanf() memerlukan alamat memori pembolehubah (&) supaya ia boleh meletakkan nilai yang ditaip oleh pengguna terus ke dalam lokasi RAM yang diperuntukkan."
            },
            {
                "q": "Apakah status standard fungsi gets() dalam pengaturcaraan C moden (Slaid 74 & 77)?",
                "options": [
                    "Masih digalakkan untuk semua sistem pemprosesan teks berkelajuan tinggi.",
                    "Telah dimansuhkan sepenuhnya dalam standard C11 kerana kelemahan keselamatan limpahan memori (buffer overflow) dan digantikan dengan fgets().",
                    "Dinaik taraf menjadi fungsi pemprosesan grafik dalam standard C23.",
                    "Digunakan secara eksklusif dalam sistem automasi mikropengawal ESP32."
                ],
                "answer": 1,
                "explanation": "Slaid 74 & 77 menerangkan gets() tiada pemeriksaan saiz penimbal dan telah disingkirkan daripada standard C bermula C11; fgets() mesti digunakan sebagai ganti."
            }
        ]
    },

    3: {
        "id": 3,
        "title": "Topic 3.0: Control Structures & Arrays",
        "badge": "Topik 3.0 (Pertengahan)",
        "summary": "Menguasai struktur kawalan aliran keputusan (if, if-else, switch-case, Finite State Machine), struktur pengulangan gelung (for, while, do-while), keselamatan peraturan MISRA C:2025 bagi goto, serta struktur data tatasusunan (1D Arrays) dan keselamatan had memori.",
        "sections": [
            {
                "id": "3.1",
                "title": "3.1 Selection Statements",
                "content": """
### 3.1 Struktur Pilihan & Keputusan (*Selection Statements*)
Program kejuruteraan membuat keputusan berdasarkan syarat logik:
* **`if`:** Melaksanakan blok arahan hanya apabila syarat dinilai **BENAR (*true*)**.
* **`if-else`:** Memilih antara dua laluan alternatif (Benar atau Palsu).
* **`if-else if-else`:** Menguji pelbagai tahap julat syarat (contoh: penggredan suhu zon selamat, amaran, atau bahaya).
* **`switch-case`:** Menguji satu pembolehubah integer/char terhadap senarai nilai tetap (`case`). Setiap `case` mesti diakhiri dengan `break;` untuk mengelakkan *fall-through*.

> **Corak Reka Bentuk Industri (*Finite State Machine - FSM*):** Dalam automasi kilang, `switch-case` digunakan untuk membina mesin keadaan (contoh: `STATE_IDLE`, `STATE_PUMPING`, `STATE_COOLING`, `STATE_EMERGENCY_STOP`).
                """,
                "code_title": "Corak Mesin Keadaan Terhingga FSM (Slide 87)",
                "code": """#include <stdio.h>

typedef enum {
    MODE_IDLE,
    MODE_RUNNING,
    MODE_ERROR
} SystemState;

int main(void)
{
    SystemState current_state = MODE_RUNNING;

    switch (current_state) {
        case MODE_IDLE:
            printf("Sistem Bersedia: Menunggu isyarat sensor...\\n");
            break;
        case MODE_RUNNING:
            printf("Sistem Beroperasi: Motor dan pam dihidupkan.\\n");
            break;
        case MODE_ERROR:
            printf("RALAT KRITIKAL: Mengaktifkan pemutus litar!\\n");
            break;
        default:
            printf("Keadaan tidak sah.\\n");
            break;
    }
    return 0;
}""",
                "output": "Sistem Beroperasi: Motor dan pam dihidupkan."
            },
            {
                "id": "3.2",
                "title": "3.2 Looping Statements & Controls",
                "content": """
### 3.2 Gelung Pengulangan (*Iteration Statements*)
* **`for` Loop:** Digunakan apabila bilangan lelaran **diketahui terlebih dahulu** (contoh: membaca 10 penderia):
  ```c
  for (int i = 0; i < 10; i++) { ... }
  ```
* **`while` Loop:** Menguji syarat di **permulaan** gelung; kod tidak akan dilaksanakan langsung jika syarat palsu pada awalnya.
* **`do-while` Loop:** Menguji syarat di **akhir** lelaran; menjamin kod dilaksanakan **sekurang-kurangnya sekali** (sesuai untuk menu interaktif).
* **`break`:** Melompat keluar sepenuhnya dari gelung dengan serta-merta.
* **`continue`:** Menghentikan lelaran semasa dan melompat terus ke lelaran seterusnya.
                """
            },
            {
                "id": "3.3",
                "title": "3.3 goto and MISRA C:2025 Guidelines",
                "content": """
### 3.3 Arahan goto & Piawaian Keselamatan MISRA C:2025 (Slide 88)
* Arahan `goto` membolehkan lompatan tanpa syarat ke label lain dalam fungsi yang sama.
* **Bahaya Kejuruteraan:** Penggunaan `goto` yang tidak terkawal menghasilkan *spaghetti code* yang sukar dikesan aliran logiknya, menyukarkan ujian verifikasi keselamatan.
* **Piawaian MISRA C:2025 (Peraturan 15.1):** Menegaskan bahawa `goto` hendaklah dihadkan atau dielakkan sama sekali dalam perisian automotif, avionik dan perubatan. Struktur gelung tersusun (`for`, `while`) adalah wajib digunakan.
                """
            },
            {
                "id": "3.4",
                "title": "3.4 Array Data Structures & Bounds Safety",
                "content": """
### 3.4 Tatasusunan (Array) & Keselamatan Had Memori
* **Tatasusunan (*Array*):** Blok memori bersebelahan yang menyimpan beberapa elemen daripada jenis data yang sama:
  ```c
  double readings[5]; // Menyimpan 5 bacaan suhu
  ```
* **Indeks Berasaskan Sifar (*Zero-Based Indexing*):** Jika tatasusunan bersaiz $N$, indeks yang sah ialah dari **$0$ hingga $N-1$**. Untuk `readings[5]`, indeks yang sah ialah `0, 1, 2, 3, 4`.
* **Pencegahan Ralat Had Memori (*Out-of-Bounds Error*):** Bahasa C standard tidak memeriksa sempadan tatasusunan semasa program berjalan. Menulis ke `readings[5]` (elemen ke-6) akan menimpa data pembolehubah lain dalam memori, mengakibatkan kerosakan memori atau kegagalan sistem.
                """,
                "code_title": "Pemeriksaan Sempadan Tatasusunan Selamat (Slide 89)",
                "code": """#include <stdio.h>
#define SIZE 4

int main(void)
{
    float pressures[SIZE] = {101.3, 102.5, 99.8, 100.4};

    for (int i = 0; i < SIZE; i++) {
        printf("Sensor %d: %.1f kPa\\n", i + 1, pressures[i]);
    }
    return 0;
}""",
                "output": "Sensor 1: 101.3 kPa\nSensor 2: 102.5 kPa\nSensor 3: 99.8 kPa\nSensor 4: 100.4 kPa"
            }
        ],
        "current_notes": [
            {
                "title": "Piawaian Keselamatan Memori MISRA C:2025 (Slide 88)",
                "body": "Piawaian keselamatan perisian automotif MISRA C:2025 mewajibkan semua gelung dan tatasusunan mematuhi had yang telah ditentukan. Pelanggaran had tatasusunan (out-of-bounds access) merupakan punca utama lebih 70% kerentanan keselamatan siber perkakasan terbenam."
            }
        ],
        "spotlight": {
            "title": "Sistem Kawalan Logik Boleh Diprogram (PLC) Industri (Slide 87)",
            "body": "Dalam pengaturcaraan sistem automasi industri, mesin keadaan terhingga (FSM) yang dibina menggunakan switch-case digunakan untuk menguruskan turutan langkah lengan robotik dan pemula motor elektrik secara selamat dan berjadual.",
            "board_specific": False
        },
        "sources": [
            "MISRA C:2025 Guidelines for the use of the C language in critical systems",
            "NIST Special Publication 800-218: Secure Software Development Framework"
        ],
        "quiz": [
            {
                "q": "Syarat C yang manakah memeriksa sama ada pembolehubah 'x' berada antara 5 dan 12 inklusif dengan betul (Slaid 84 Exit Ticket)?",
                "options": [
                    "5 <= x <= 12",
                    "x >= 5 && x <= 12",
                    "x >= 5 || x <= 12",
                    "x == 5 && 12"
                ],
                "answer": 1,
                "explanation": "Dalam C, ungkapan matematik '5 <= x <= 12' tidak berfungsi secara berantai; ia mesti dipisahkan menggunakan operator logik AND (&&) iaitu 'x >= 5 && x <= 12'."
            },
            {
                "q": "Apakah perbezaan fungsi utama antara gelung while dan gelung do-while (Slaid 84)?",
                "options": [
                    "Gelung while hanya berfungsi untuk nombor positif.",
                    "Gelung do-while sentiasa melaksanakan blok kodnya sekurang-kurangnya sekali kerana syaratnya diuji di akhir lelaran.",
                    "Gelung do-while berjalan dua kali lebih pantas daripada while.",
                    "Gelung while tidak memerlukan pembilang lelaran."
                ],
                "answer": 1,
                "explanation": "do-while menguji syarat logik di penghujung gelung, memastikan blok tubuhnya dijalankan sekurang-kurangnya satu kali sebelum syarat dinilai."
            },
            {
                "q": "Apakah perbezaan kelakuan antara arahan break dan continue di dalam gelung (Slaid 84)?",
                "options": [
                    "break melompat keluar sepenuhnya dari gelung; continue melangkau baki kod semasa dan beralih ke lelaran seterusnya.",
                    "break mematikan komputer; continue memulakan semula program dari awal.",
                    "continue menamatkan gelung; break menambah nilai pembilang.",
                    "Kedua-duanya mempunyai fungsi yang sama persis."
                ],
                "answer": 0,
                "explanation": "break menamatkan pelaksanaan gelung dengan serta-merta; continue melangkau baki baris dalam lelaran semasa dan terus ke pusingan lelaran berikutnya."
            },
            {
                "q": "Apakah julat indeks yang sah bagi tatasusunan yang diisytiharkan sebagai: int readings[7]; (Slaid 84)?",
                "options": [
                    "1 hingga 7",
                    "0 hingga 6",
                    "0 hingga 7",
                    "-1 hingga 6"
                ],
                "answer": 1,
                "explanation": "Tatasusunan dalam C menggunakan indeks berasaskan 0. Tatasusunan bersaiz 7 mempunyai indeks dari 0 hingga 6 (7 elemen)."
            },
            {
                "q": "Mengapakah piawaian keselamatan seperti MISRA C:2025 melarang penggunaan arahan goto (Slaid 88)?",
                "options": [
                    "Kerana arahan goto tidak disokong oleh pengkompil GCC.",
                    "Kerana lompatan tidak berstruktur menyukarkan pembuktian aliran logik, analisis statik dan pengujian keselamatan sistem.",
                    "Kerana goto memadamkan kandungan memori mikropengawal secara rawak.",
                    "Kerana goto menggunakan kuasa elektrik bateri yang terlalu tinggi."
                ],
                "answer": 1,
                "explanation": "Slaid 88 menyatakan lompatan sebarangan (spaghetti logic) menyukarkan verifikasi keselamatan; struktur terkawal (for, while) menjamin kestabilan perisian."
            }
        ]
    },

    4: {
        "id": 4,
        "title": "Topic 4.0: Functions & Modular Design",
        "badge": "Topik 4.0 (Pertengahan)",
        "summary": "Mempelajari pengaturcaraan modular C, pengisytiharan prototaip fungsi, perbezaan parameter formal vs argumen sebenar, mekanik Call by Value vs Call by Reference (penunjuk/pointer), serta pengesahan unit automatik menggunakan assert().",
        "sections": [
            {
                "id": "4.1",
                "title": "4.1 Modular Programming with Functions",
                "content": """
### 4.1 Pengaturcaraan Modular
**Fungsi (*Function*)** ialah blok kod yang serba lengkap yang direka untuk melaksanakan satu sub-tugasan kejuruteraan yang khusus.
* **Kebolehgunaan Semula (*Reusability*):** Tulis algoritma formula sekali sahaja dan panggil berulang kali dari mana-mana bahagian atur cara.
* **Penyelenggaraan (*Maintainability*):** Memecahkan sistem kompleks kepada fungsi kecil memudahkan pencarian punca ralat (*debugging*).
* **Pengujian Kendiri (*Testability*):** Setiap fungsi boleh diuji secara berasingan (*unit testing*) dengan vektor ujian sebelum digabungkan.
                """
            },
            {
                "id": "4.2",
                "title": "4.2 Function Prototype, Call & Definition",
                "content": """
### 4.2 Tiga Komponen Pengurusan Fungsi C
1. **Prototaip Fungsi (*Function Prototype*):** Diletakkan **sebelum** `main()`. Memberitahu pengkompil tentang nama fungsi, jenis data pulangan (*return type*), dan senarai parameter supaya pengkompil boleh menyemak ketepatan sintaks sebelum fungsi itu dipanggil.
2. **Panggilan Fungsi (*Function Call*):** Arahan di dalam `main()` atau fungsi lain yang memulakan pelaksanaan fungsi tersebut dan menghantar argumen.
3. **Definisi Fungsi (*Function Definition*):** Blok kod sebenar yang mengandungi kenyataan arahan dan pemulangan keputusan (*return value*).
                """,
                "code_title": "Mekanik Prototaip & Panggilan Fungsi (Slide 22)",
                "code": """#include <stdio.h>

// 1. Prototaip Fungsi
double kira_luas_silinder(double jejari, double tinggi);

int main(void)
{
    // 2. Panggilan Fungsi
    double luas = kira_luas_silinder(7.0, 10.0);
    printf("Luas Silinder: %.2f cm2\\n", luas);
    return 0;
}

// 3. Definisi Fungsi
double kira_luas_silinder(double jejari, double tinggi)
{
    const double PI = 3.14159265;
    return 2.0 * PI * jejari * (jejari + tinggi);
}""",
                "output": "Luas Silinder: 747.70 cm2"
            },
            {
                "id": "4.3",
                "title": "4.3 Parameters versus Arguments",
                "content": """
### 4.3 Parameter Formal vs Argumen Sebenar (Slide 63)
* **Parameter Formal (*Formal Parameters*):** Pembolehubah tempatan yang diisytiharkan dalam kepala fungsi (*function header*) untuk **menerima data**.
* **Argumen Sebenar (*Actual Arguments*):** Nilai atau pembolehubah sebenar yang **dihantar masuk** semasa arahan panggilan fungsi dilaksanakan.
                """
            },
            {
                "id": "4.4",
                "title": "4.4 Call by Value vs Call by Reference (Pass by Pointer)",
                "content": """
### 4.4 Mekanik Penghantaran Data: Nilai vs Rujukan (Slide 63 & 67)
* **Panggilan Mengikut Nilai (*Call by Value*):** Nilai argumen disalin ke dalam pembolehubah parameter tempatan. Sebarang perubahan nilai di dalam fungsi **TIDAK** mempengaruhi nilai pembolehubah pemanggil di `main()`.
* **Panggilan Mengikut Rujukan (*Call by Reference / Pass by Pointer*):** Menghantar **alamat memori (`&`)** pembolehubah ke parameter **penunjuk (*pointer `*`*)**. Ini membolehkan fungsi mengubah nilai pembolehubah pemanggil secara terus dalam memori RAM!
                """,
                "code_title": "Pengubahsuaian Nilai Melalui Penunjuk (Slide 67)",
                "code": """#include <stdio.h>

// Parameter ptr ialah penunjuk yang memegang alamat memori integer
void reset_sensor(int *ptr)
{
    *ptr = 0; // Menyah-rujuk (dereference) dan menulis 0 terus ke RAM asal
}

int main(void)
{
    int sensor_error_count = 14;
    printf("Sebelum reset: %d\\n", sensor_error_count);

    // Hantar alamat memori menggunakan operator &
    reset_sensor(&sensor_error_count);

    printf("Selepas reset: %d\\n", sensor_error_count);
    return 0;
}""",
                "output": "Sebelum reset: 14\nSelepas reset: 0"
            }
        ],
        "current_notes": [
            {
                "title": "Ujian Unit Automatik Menggunakan assert() (Slide 68)",
                "body": "Piawaian ISO C menyediakan makro assert() dalam <assert.h>. Jurutera meletakkan assert(kira_luas(7, 10) > 740) dalam kod ujian untuk membuktikan fungsi sentiasa memberikan keputusan yang tepat mengikut spesifikasi sebelum diserahkan kepada pelanggan."
            }
        ],
        "spotlight": {
            "title": "Panggilan Balik Perkakasan (Hardware Callbacks)",
            "body": "Dalam pengaturcaraan mikropengawal masa nyata (seperti Arduino attachInterrupt atau STM32 HAL_GPIO_EXTI_Callback), penunjuk fungsi (function pointers) dihantar kepada modul perkakasan supaya rutin kecemasan dilaksanakan secara automatik apabila penderia mengesan bahaya.",
            "board_specific": True
        },
        "sources": [
            "ISO/IEC 9899 standard library <assert.h>",
            "ARM Cortex-M Embedded C Software Development Guide"
        ],
        "quiz": [
            {
                "q": "Apakah faedah kejuruteraan utama menggunakan fungsi modular dalam C (Slaid 63 Exit Ticket)?",
                "options": [
                    "Ia membolehkan pengkompil berjalan dua kali lebih pantas.",
                    "Ia membolehkan logik yang telah diuji diguna semula, mengelakkan pertindihan kod, dan mengasingkan punca ralat.",
                    "Ia menghapuskan keperluan mengisytiharkan jenis data pembolehubah.",
                    "Ia memintas had kapasiti bateri sistem."
                ],
                "answer": 1,
                "explanation": "Fungsi menyediakan reka bentuk modular, kebolehgunaan semula kod, dan penyelenggaraan yang cekap dengan mengasingkan setiap sub-tugasan."
            },
            {
                "q": "Apakah perbezaan utama antara parameter dan argumen (Slaid 63)?",
                "options": [
                    "Parameter diisytiharkan pada kepala fungsi; argumen ialah nilai sebenar yang dihantar semasa panggilan fungsi.",
                    "Parameter sentiasa integer; argumen sentiasa nombor perpuluhan.",
                    "Argumen diletakkan sebelum main(); parameter berada di dalam main().",
                    "Tiada perbezaan; kedua-duanya istilah yang sama."
                ],
                "answer": 0,
                "explanation": "Parameter formal menerima data dalam definisi fungsi; argumen sebenar ialah nilai atau pembolehubah yang disalurkan semasa pemanggilan fungsi."
            },
            {
                "q": "Dalam penghantaran Call by Value, apakah yang berlaku kepada pembolehubah asal pemanggil jika fungsi mengubah nilai parameternya (Slaid 63)?",
                "options": [
                    "Pembolehubah asal pemanggil akan berubah secara automatik.",
                    "Program akan mengalami ralat segmentation fault.",
                    "Pembolehubah asal pemanggil kekal tidak berubah kerana fungsi beroperasi pada salinan tempatan.",
                    "Pembolehubah tersebut bertukar menjadi penunjuk global."
                ],
                "answer": 2,
                "explanation": "Call by value menyalin nilai data argumen. Pengubahsuaian di dalam fungsi hanya memberi kesan kepada pembolehubah tempatan fungsi itu sahaja."
            },
            {
                "q": "Bagaimanakah fungsi C boleh mengubah nilai pembolehubah di dalam skop pemanggil (Slaid 63 & Slaid 67)?",
                "options": [
                    "Dengan menggunakan Call by Reference: menghantar alamat memori (&) dan menggunakan parameter penunjuk (*) untuk menyah-rujuk dan menulis data.",
                    "Dengan memanggil fungsi puts() sebelum nilai dipulangkan.",
                    "Dengan menetapkan atribut nodiscard pada fungsi.",
                    "Dengan mengisytiharkan semua pembolehubah sebagai double."
                ],
                "answer": 0,
                "explanation": "Menghantar alamat memori (&) membolehkan parameter penunjuk (*) mengakses dan mengubah suai nilai asal di dalam RAM pemanggil secara langsung."
            },
            {
                "q": "Antara berikut, yang manakah fungsi standard ISO C dan BUKAN API khusus perkakasan papan (Slaid 67 & 68)?",
                "options": [
                    "attachInterrupt()",
                    "HAL_GPIO_EXTI_Callback()",
                    "assert() daripada <assert.h>",
                    "esp_event_loop_create()"
                ],
                "answer": 2,
                "explanation": "assert() ialah makro standard perpustakaan ISO C (<assert.h>). attachInterrupt() dan fungsi panggilan balik HAL merupakan API khusus perkakasan papan."
            }
        ]
    },

    5: {
        "id": 5,
        "title": "Topic 5.0: Microcontroller Architecture & Peripherals",
        "badge": "Topik 5.0 (Lanjutan)",
        "summary": "Mempelajari integrasi perkakasan mikropengawal (MCU vs MPU), pengurusan memori (Flash, SRAM, EEPROM), periferal perkakasan (GPIO, ADC, PWM, Timers, Interrupts), struktur firmware terbenam, penskalaan formula ADC, dan peranan kata kunci volatile.",
        "sections": [
            {
                "id": "5.1",
                "title": "5.1 Microcontroller Architecture (MCU vs MPU)",
                "content": """
### 5.1 Seni Bina Mikropengawal (MCU vs MPU - Slide 49)
* **Mikropengawal (*Microcontroller - MCU*):** Satu cip litar bersepadu (*single silicon chip*) yang mengintegrasikan teras CPU, memori (Flash dan RAM), serta periferal I/O. Direka untuk tugas kawalan perkakasan khusus, penggunaan kuasa rendah, dan tindak balas masa nyata (*deterministic*).
* **Pemproses Mikro (*Microprocessor - MPU*):** Mengandungi hanya teras CPU; memerlukan cip memori RAM dan storan luaran. Direka untuk pengkomputeran berprestasi tinggi dan menjalankan sistem operasi seperti Linux (contoh: cip komputer riba atau Raspberry Pi).
* **Jenis Memori MCU:**
  * **Flash Memory (Non-volatile):** Menyimpan kod perisian tegar (*firmware*) yang telah dikompilasi secara kekal walaupun bekalan kuasa diputuskan.
  * **SRAM (Volatile):** Menyimpan pembolehubah operasi semasa, timbunan fungsi (*stack*), dan data dinamik; data hilang apabila bekalan kuasa terputus.
  * **EEPROM (Non-volatile):** Menyimpan tetapan penentukuran penderia (*calibration values*) yang boleh ditulis dan dipadam semula secara elektrik.
                """
            },
            {
                "id": "5.2",
                "title": "5.2 Peripherals & Electrical Interfacing",
                "content": """
### 5.2 Periferal Perkakasan & Antaramuka Elektrik
* **GPIO (General Purpose Input/Output):** Pin digital yang boleh dikonfigurasi sebagai Masukan (membaca logik `HIGH`/`LOW`) atau Keluaran (memacu logik `HIGH`/`LOW`).
  > **AMARAN ELEKTRIKAL MUTLAK (Slide 49 & 50):** Pin MCU hanya mampu membekalkan arus kecil (kira-kira **20 mA** sahaja). **JANGAN SEKALI-KALI** memacu beban arus tinggi (seperti motor DC, geganti solenoid, atau pemanas) terus dari pin MCU! Gunakan litar antaramuka pensuisan seperti transistor MOSFET atau litar pemacu geganti.
* **ADC (Analog-to-Digital Converter):** Menukar voltan analog berterusan (contoh: 0.0 V hingga 3.3 V / 5.0 V dari sensor suhu) kepada nombor digital diskret integer (resolusi 10-bit: nilai 0–1023; resolusi 12-bit: nilai 0–4095).
* **PWM (Pulse-Width Modulation):** Menghasilkan isyarat gelombang segiempat digital dengan kitaran tugas (*duty cycle*) yang boleh diubah untuk mensimulasikan voltan analog (contoh: kawalan kelajuan motor DC atau keamatan kecerahan lampu LED).
* **Pemasa (*Timers*) & Sampukan (*Interrupts / ISR*):** Pemasa perkakasan mengira masa secara bebas tanpa membebankan CPU. Rutin Khidmat Sampukan (*Interrupt Service Routine - ISR*) bertindak balas serta-merta apabila peristiwa perkakasan berlaku.
                """
            },
            {
                "id": "5.3",
                "title": "5.3 Embedded C Firmware Structure & volatile",
                "content": """
### 5.3 Struktur Perisian Tegar (*Firmware*) & Kata Kunci volatile
Perisian tegar mikropengawal tidak pernah tamat (`return`); ia beroperasi secara berterusan:
```c
int main(void) {
    // 1. Persediaan Perkakasan (Konfigurasi GPIO, ADC, PWM)
    setup_hardware();

    // 2. Gelung Infinite Super-Loop
    while (1) {
        read_sensors();
        process_control_logic();
        update_actuators();
    }
}
```

#### Peranan Kata Kunci `volatile` (Slide 52):
Kata kunci `volatile` memberitahu pengkompil bahawa nilai sesuatu pembolehubah boleh berubah pada bila-bila masa di luar aliran kod biasa (contohnya diubah oleh isyarat perkakasan di dalam ISR). Ia **menghalang pengkompil daripada memadam atau mengoptimumkan bacaan pembolehubah tersebut** ke dalam daftar CPU.
                """,
                "code_title": "Pengendali Bendera Sampukan Selamat (Slide 52)",
                "code": """#include <stdio.h>
#include <stdint.h>

// volatile wajib untuk pembolehubah yang dikongsi dengan rutin ISR
volatile uint8_t event_flag = 0;

void simulated_hardware_isr(void)
{
    event_flag = 1; // Dicetuskan oleh sensor kecemasan perkakasan
}

int main(void)
{
    printf("Sistem aktif. Menunggu isyarat perkakasan...\\n");

    // Simulasi isyarat sampukan luaran
    simulated_hardware_isr();

    if (event_flag == 1) {
        printf("AMARAN: Sampukan perkakasan dikesan! Melaksanakan tindakan segera.\\n");
        event_flag = 0; // Set semula bendera
    }
    return 0;
}""",
                "output": "Sistem aktif. Menunggu isyarat perkakasan...\nAMARAN: Sampukan perkakasan dikesan! Melaksanakan tindakan segera."
            },
            {
                "id": "5.4",
                "title": "5.4 Fixed-Width Types & ADC Scaling",
                "content": """
### 5.4 Jenis Data Lebar Tetap `<stdint.h>` & Penskalaan ADC (Slide 53)
Dalam pengaturcaraan mikropengawal, jurutera menggunakan jenis data integer dengan bilangan bit yang tepat dari pustaka `<stdint.h>`:
* `uint8_t`: Integer tanpa tanda 8-bit (1 bait, julat: 0 hingga 255).
* `uint16_t`: Integer tanpa tanda 16-bit (2 bait, julat: 0 hingga 65,535).
* `uint32_t`: Integer tanpa tanda 32-bit (4 bait, julat: 0 hingga 4,294,967,295).

#### Formula Penskalaan Voltan ADC (Resolusi 12-bit):
Voltan sebenar dalam milivolt ($mV$) dihitung mengikut perkadaran nilai digital ($0 - 4095$) dan voltan rujukan ($V_{ref} = 3300\\ mV$):
$$V_{mV} = \\frac{\\text{Nilai ADC} \\times 3300}{4095}$$
                """,
                "code_title": "Penskalaan Sensor Suhu Analog ADC (Slide 53)",
                "code": """#include <stdio.h>
#include <stdint.h>

int main(void)
{
    uint16_t adc_raw = 2048; // Nilai bacaan 12-bit (separuh skala)
    uint32_t v_ref_mv = 3300; // Voltan rujukan 3.3V = 3300 mV

    // Pengiraan voltan dalam unit mV
    uint32_t voltage_mv = ((uint32_t)adc_raw * v_ref_mv) / 4095;

    // Contoh: Sensor TMP36 menghasilkan 10 mV bagi setiap darjah Celsius
    float temperature_c = (float)voltage_mv / 100.0f;

    printf("Nilai Mentah ADC (12-bit): %u\\n", adc_raw);
    printf("Voltan Dikesan: %u mV\\n", voltage_mv);
    printf("Suhu Ditukar: %.1f deg C\\n", temperature_c);

    return 0;
}""",
                "output": "Nilai Mentah ADC (12-bit): 2048\nVoltan Dikesan: 1651 mV\nSuhu Ditukar: 16.5 deg C"
            }
        ],
        "current_notes": [
            {
                "title": "Papan Pembangunan Moden 2026 (Slide 51 & 54)",
                "body": "Ekosistem perkakasan kini beralih kepada pemprosesan berkeupayaan tinggi: Arduino UNO R4 menggunakan mikropengawal Renesas RA4M1 (ARM Cortex-M4 32-bit), manakala Arduino UNO Q (dilancarkan Oktober 2025) menggabungkan pemproses Qualcomm MPU (Debian Linux) dan mikropengawal STM32U585. Dalam arena IoT industri, ESP32 telah menggantikan sepenuhnya cip lama ESP8266 (kini berstatus Not Recommended for New Designs)."
            }
        ],
        "spotlight": {
            "title": "Pengasingan Elektrik & Litar Pemacu Transistor",
            "body": "Dalam aplikasi industri kawalan pam hidraulik atau pemanas relau, mikropengawal disambungkan kepada litar optocoupler dan transistor MOSFET. Pengasingan optik ini melindungi pin CPU daripada lonjakan voltan aruhan balik elektromagnetik (back-EMF).",
            "board_specific": True
        },
        "sources": [
            "Arduino UNO R4 & UNO Q Hardware Reference Manuals (2025/2026)",
            "STMicroelectronics STM32 Architecture Guidelines",
            "Espressif Systems ESP-IDF Technical Documentation"
        ],
        "quiz": [
            {
                "q": "Apakah tiga sumber perkakasan teras yang diintegrasikan di atas satu cip mikropengawal (Slaid 49)?",
                "options": [
                    "Papan kekunci, monitor luaran dan kad grafik berasingan.",
                    "Teras CPU, memori atas-cip (Flash & RAM), dan periferal I/O.",
                    "Sistem penyejuk cecair, cakera keras mekanikal dan bekalan kuasa voltan tinggi.",
                    "Modul pemacu enjin petrol, tayar dan brek hidraulik."
                ],
                "answer": 1,
                "explanation": "Slaid 49 mendefinisikan mikropengawal sebagai cip silikon tunggal yang mengintegrasikan CPU, memori dalaman (Flash/RAM), dan periferal antaramuka I/O."
            },
            {
                "q": "Mengapakah pin GPIO mikropengawal TIDAK BOLEH memandu motor DC secara langsung (Slaid 49)?",
                "options": [
                    "Kerana motor DC hanya boleh diprogramkan dalam bahasa Python.",
                    "Kerana pin MCU hanya mampu membekalkan arus terhad (~20 mA) dan lebihan arus beban akan membakar litar dalaman cip.",
                    "Kerana motor DC tidak memerlukan tenaga elektrik.",
                    "Kerana kod C tidak mampu menghantar isyarat putaran."
                ],
                "answer": 1,
                "explanation": "Arus operasi motor melebihi had arus maksimum pin mikropengawal (~20 mA) dan boleh merosakkan litar dalaman cip; transistor pemandu atau geganti diperlukan."
            },
            {
                "q": "Apakah peranan utama gelung infinite (while(1)) dalam perisian tegar mikropengawal (Slaid 49 & 50)?",
                "options": [
                    "Untuk menyebabkan program mengalami kegagalan crash.",
                    "Untuk memastikan mikropengawal beroperasi secara berterusan membaca sensor dan mengawal output tanpa henti.",
                    "Untuk memadamkan fail kod sumber yang lama.",
                    "Untuk meningkatkan kelajuan jam pemproses dua kali ganda."
                ],
                "answer": 1,
                "explanation": "Sistem terbenam beroperasi berterusan tanpa sistem pengoperasian hos; gelung super while(1) memastikan sistem kekal aktif memantau perkakasan sepanjang masa."
            },
            {
                "q": "Apakah maksud kata kunci 'volatile' apabila mengisytiharkan pembolehubah bendera dalam perisian tegar terbenam (Slaid 52)?",
                "options": [
                    "Ia menukar nilai pembolehubah menjadi teks rentetan.",
                    "Ia mengarahkan pengkompil supaya tidak mengoptimumkan atau memadam bacaan pembolehubah kerana nilainya boleh berubah pada bila-bila masa melalui perkakasan/ISR.",
                    "Ia menyulitkan data pembolehubah dengan kata laluan sulit.",
                    "Ia mengunci pembolehubah supaya tidak boleh ditulis semula."
                ],
                "answer": 1,
                "explanation": "volatile memberitahu compiler bahawa nilai pembolehubah boleh diubah secara asinkronus oleh perkakasan luar/ISR, menghalangnya daripada menyimpan nilai dalam daftar statik."
            },
            {
                "q": "Menurut Slaid 51, bagaimanakah papan Arduino UNO Q (Oktober 2025) berbeza daripada papan mikropengawal tunggal konvensional?",
                "options": [
                    "Ia menggunakan kabel penyambung telefon berputar mekanikal.",
                    "Ia menampilkan dwi-pemproses: cip MPU Qualcomm menjalankan sistem operasi Debian Linux bersama mikropengawal STM32 untuk kawalan I/O masa nyata.",
                    "Ia tidak mempunyai sebarang pin sambungan perkakasan.",
                    "Ia hanya boleh diprogramkan menggunakan kad tebuk kertas purba."
                ],
                "answer": 1,
                "explanation": "Slaid 51 menekankan UNO Q mengintegrasikan MPU Qualcomm berprestasi tinggi bersama mikropengawal STM32 untuk pemprosesan masa nyata perkakasan."
            }
        ]
    },

    6: {
        "id": 6,
        "title": "Topic 6.0: Practical Engineering, Git & Make",
        "badge": "Topik 6.0 (Lanjutan)",
        "summary": "Memantapkan kemahiran praktikal kejuruteraan perisian profesional: toolchain pengkompil, bendera amaran ketat (-Wall -Wextra), automasi pembinaan kod menggunakan make (Makefile), kawalan versi menggunakan Git, serta reka bentuk sistem kawalan suhu automatik berhisteresis dan garis panduan pentaksiran amali.",
        "sections": [
            {
                "id": "6.1",
                "title": "6.1 Development Toolchains & Verification Evidence",
                "content": """
### 6.1 Rangka Kerja Pembangunan Profesional & Bukti Verifikasi
Dalam amalan kejuruteraan piawai, penyerahan kod C memerlukan **Empat Tiang Bukti Verifikasi (*Four Pillars of Verification Evidence - Slide 47*)**:
1. **Kod Sumber Bersih (*Clean Source Code*):** Mengikut gaya kod tersusun, komen yang bermakna, dan penamaan pengecam deskriptif.
2. **Kompilasi Bebas Amaran (*Warning-Free Compilation*):** Dikompilasi menggunakan bendera amaran ketat pengkompil:
   ```bash
   gcc -Wall -Wextra -pedantic -std=c11 program.c -o program
   ```
   Bendera `-Wall` dan `-Wextra` mengaktifkan amaran pengkompil untuk mengesan potensi pepijat (*bug*) sebelum perisian dilancarkan ke industri.
3. **Ujian Kes Didokumentasikan (*Documented Test Cases*):** Meliputi kes nominal (normal), kes sempadan (*edge cases*), dan input tidak sah (*out-of-range*).
4. **Output Pelaksanaan Sebenar (*Execution Proof*):** Tangkapan skrin log pelaksanaan program membuktikan output sepadan dengan pengiraan manual.
                """
            },
            {
                "id": "6.2",
                "title": "6.2 Automate Your Build with make (Slide 48)",
                "content": """
### 6.2 Automasi Pembinaan Kod dengan make
* **Fail `Makefile`:** Skrip automasi yang menetapkan peraturan kompilasi, kebergantungan fail (*dependencies*), dan bendera pengkompil.
* **Pembinaan Pintar (*Smart Rebuilding*):** Perintah `make` membandingkan cap masa (*timestamps*) antara fail sumber `.c` dan fail objek `.o`. Ia **hanya mengkompil semula fail yang telah diubah suai**, menjimatkan masa pembangunan projek besar secara signifikan.
                """,
                "code_title": "Contoh Struktur Fail Makefile (Slide 48)",
                "code": """# Pembolehubah Pengkompil & Bendera Amaran Ketat
CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -O2
TARGET = main

# Sasaran Utama
all: $(TARGET)

$(TARGET): main.o sensor.o
\t$(CC) $(CFLAGS) -o $(TARGET) main.o sensor.o

main.o: main.c
\t$(CC) $(CFLAGS) -c main.c

sensor.o: sensor.c
\t$(CC) $(CFLAGS) -c sensor.c

# Pembersihan Fail Binari
clean:
\trm -f *.o $(TARGET)""",
                "output": "$ make\ngcc -Wall -Wextra -std=c11 -O2 -c main.c\ngcc -Wall -Wextra -std=c11 -O2 -c sensor.c\ngcc -Wall -Wextra -std=c11 -O2 -o main main.o sensor.o\n[Build Selesai dengan Jayanya]"
            },
            {
                "id": "6.3",
                "title": "6.3 Source Control with Git: First Steps (Slide 49)",
                "content": """
### 6.3 Kawalan Versi Kod Sumber dengan Git
Sistem kawalan versi Git menjejaki sejarah perubahan kod kejuruteraan:
1. `git init`: Memulakan repositori Git baharu di dalam folder projek.
2. `git add .`: Menandakan fail yang telah disunting ke kawasan persediaan (*staging area*).
3. `git commit -m "Mesej jelas"`: Menyimpan rekod kekal perubahan kod bersama mesej penerangan.
4. `git status`: Memeriksa status fail yang belum dijejaki atau diubah suai.
5. `git log --oneline`: Melihat sejarah perubahan kod secara ringkas.

> **Amalan Terbaik (.gitignore):** Sentiasa masukkan fail objek binari (`*.o`, `*.exe`) dan pangkalan data ke dalam fail `.gitignore` supaya repositori kekal ringan dan bersih.
                """
            },
            {
                "id": "6.4",
                "title": "6.4 Applied Engineering Project Workflow",
                "content": """
### 6.4 Aliran Kerja Projek Kejuruteraan Terapan & Kawalan Histeresis
Dalam mereka bentuk projek kejuruteraan automasi (seperti sistem penyejukan kipas automatik):
* **Langkah 1: Spesifikasi Masalah & Gambar Rajah Blok:** Rancang sambungan antara sensor, unit pemproses MCU, dan pemacu beban.
* **Langkah 2: Pemeriksaan Had Elektrikal & Sambungan Bumi (GND):** Pastikan titik rujukan bumi (*ground*) dikongsi bersama antara sumber bekalan 5V dan litar pemacu luaran 12V/24V.
* **Langkah 3: Logik Kawalan Histeresis (*Hysteresis Threshold Control* - Slide 50):**
  Menggunakan dua setpoint berasingan bagi mengelakkan gegaran suis (*relay chatter*):
  * Hidupkan kipas apabila suhu **melebihi 80 °C**.
  * Matikan kipas hanya apabila suhu **turun di bawah 75 °C**.
  Julat 75°C hingga 80°C ialah *dead-band* yang menghalang gegaran suis akibat hingar penderia (*sensor noise*).

> **PERATURAN PENTAKSIRAN KURSUS DJJ40352 (Slide 51):** Hanya amali yang ditetapkan oleh pensyarah anda sahaja yang wajib disempurnakan. **Jangan sesekali menganggap bahawa lebih daripada tiga amali adalah wajib.**
                """,
                "code_title": "Logik Kawalan Histeresis Sistem Penyejukan (Slide 50)",
                "code": """#include <stdio.h>
#include <stdbool.h>

#define TEMP_ON_THRESHOLD  80.0f
#define TEMP_OFF_THRESHOLD 75.0f

int main(void)
{
    float test_temperatures[] = {74.0, 78.0, 81.5, 79.0, 76.0, 74.5};
    bool fan_state = false;

    printf("=== SIMULASI KAWALAN HISTERESIS KIPAS ===\\n");
    for (int i = 0; i < 6; i++) {
        float current_temp = test_temperatures[i];

        if (current_temp >= TEMP_ON_THRESHOLD) {
            fan_state = true;
        } else if (current_temp <= TEMP_OFF_THRESHOLD) {
            fan_state = false;
        }

        printf("Suhu: %.1f deg C -> Status Kipas: %s\\n", 
               current_temp, fan_state ? "HIDUP (ON) [Meniup Udara]" : "PADAM (OFF)");
    }
    return 0;
}""",
                "output": "=== SIMULASI KAWALAN HISTERESIS KIPAS ===\nSuhu: 74.0 deg C -> Status Kipas: PADAM (OFF)\nSuhu: 78.0 deg C -> Status Kipas: PADAM (OFF)\nSuhu: 81.5 deg C -> Status Kipas: HIDUP (ON) [Meniup Udara]\nSuhu: 79.0 deg C -> Status Kipas: HIDUP (ON) [Meniup Udara]\nSuhu: 76.0 deg C -> Status Kipas: HIDUP (ON) [Meniup Udara]\nSuhu: 74.5 deg C -> Status Kipas: PADAM (OFF)"
            }
        ],
        "current_notes": [
            {
                "title": "Perisian Tegar Industri Sebenar: Di Mana C Beroperasi (Slide 51)",
                "body": "Pengawal mesin ukir CNC milling GRBL ditulis dalam bahasa C standard untuk cip ATmega328p. Pemproses AI pinggir industri STM32N6 (Neural-ART NPU) menggunakan C untuk pemantauan gegaran motor industri secara masa nyata. Kawalan versi Git dan pembinaan automatik make memastikan integriti perisian industri ini kekal boleh dipercayai."
            }
        ],
        "spotlight": {
            "title": "Kawalan Histeresis Mencegah Gegaran Geganti (Relay Chatter)",
            "body": "Dalam sistem dandang dan penyejuk beku industri, turun naik hingar elektrik pada wayar sensor boleh menyebabkan suis geganti hidup dan mati beratus kali seminit jika hanya satu nilai ambang digunakan. Kawalan histeresis dwitahap menyelesaikan masalah ini sepenuhnya dan memanjangkan jangka hayat mekanikal suis.",
            "board_specific": False
        },
        "sources": [
            "GNU Make Manual & GCC Optimization Guide (2025)",
            "Pro Git (Scott Chacon & Ben Straub - 2nd Edition)",
            "Industrial Automation Temperature Control Systems Guidelines"
        ],
        "quiz": [
            {
                "q": "Apakah empat tiang bukti yang diperlukan untuk membuktikan atur cara C telah diverifikasi dengan sempurna (Slaid 47 Exit Ticket)?",
                "options": [
                    "Warna teks, saiz fon, fail PDF, dan cetakan berwarna.",
                    "Kod sumber bersih, kompilasi bebas amaran/ralat, set kes ujian didokumentasikan, dan log bukti output pelaksanaan yang sepadan.",
                    "Hanya fail binari yang dihantar melalui emel.",
                    "Pengesahan cap jari pengguna."
                ],
                "answer": 1,
                "explanation": "Slaid 47 menyenaraikan 4 bukti verifikasi: kod sumber bersih, kompilasi bebas ralat, kes ujian nominal/sempadan, dan output pelaksanaan yang terbukti."
            },
            {
                "q": "Mengapakah projek pembangunan mikropengawal gunaan mesti dimulakan dengan penetapan keperluan dan gambar rajah blok (Slaid 47)?",
                "options": [
                    "Supaya pengkompil boleh memilih papan litar secara automatik.",
                    "Untuk merancang antaramuka elektrik, keperluan voltan dan logik aliran data secara jelas bagi mengelakkan litar pintas dan kesilapan pengekodan.",
                    "Kerana lukisan rajah blok wajib dihantar kepada pihak berkuasa tempatan.",
                    "Untuk membolehkan mikropengawal berfungsi tanpa sambungan bekalan elektrik."
                ],
                "answer": 1,
                "explanation": "Perancangan awal melalui gambar rajah blok mengelakkan salah sambungan elektrikal, mengasingkan bekalan kuasa, dan memastikan aliran data penderia difahami dengan jelas."
            },
            {
                "q": "Apakah langkah keselamatan elektrik kritikal yang mesti disemak sebelum menyambungkan beban luaran kepada pin mikropengawal (Slaid 47 & Slaid 50)?",
                "options": [
                    "Memastikan beban disapu cat penebat kalis haba.",
                    "Memastikan arus beban tidak melebihi had pin (~20 mA) serta menggunakan litar pemacu perantaraan (transistor/geganti) dan menyambungkan titik rujukan bumi (GND) bersama.",
                    "Menggunakan kabel gentian optik audio.",
                    "Menetapkan semua nilai pembolehubah kepada 0."
                ],
                "answer": 1,
                "explanation": "Pin MCU tidak mampu membekalkan arus tinggi secara langsung; semakan keserasian voltan, litar pemacu, dan perkongsian bumi (GND) adalah wajib."
            },
            {
                "q": "Bagaimanakah teknik histeresis memberi manfaat kepada kawalan ambang dalam sistem kipas penyejuk automatik (Slaid 50)?",
                "options": [
                    "Ia memaksa kipas berputar pada kelajuan dua kali ganda.",
                    "Ia menghalang gegaran buka/tutup suis (relay chatter) yang disebabkan oleh hingar sensor dengan menggunakan nilai ambang hidup dan mati yang berasingan.",
                    "Ia membolehkan kipas berputar tanpa sebarang penggunaan kuasa elektrik.",
                    "Ia menukar denyutan digital menjadi gelombang radio FM."
                ],
                "answer": 1,
                "explanation": "Slaid 50 menjelaskan nilai ambang dwi-tahap (contoh: HIDUP pada 80°C, MATI pada 75°C) mewujudkan zon penampan (dead-band) yang menyingkirkan gegaran suis geganti."
            },
            {
                "q": "Mengenai keperluan amali kursus DJJ40352, berapakah bilangan amali yang WAJIB disempurnakan (Slaid 51)?",
                "options": [
                    "Semua enam amali yang disenaraikan dalam buku panduan amali.",
                    "Hanya amali yang ditetapkan oleh pensyarah anda sahaja yang wajib (jangan sesekali menganggap melebihi tiga amali adalah wajib).",
                    "Tepat sepuluh projek makmal secara berkumpulan.",
                    "Tiada; kerja amali adalah pilihan semata-mata."
                ],
                "answer": 1,
                "explanation": "Slaid 51 dan peraturan kursus menegaskan: 'Hanya amali yang ditetapkan oleh pensyarah anda sahaja yang wajib. Jangan sesekali menganggap melebihi tiga amali adalah wajib.'"
            }
        ]
    }
}

GLOSSARY_TERMS = [
    {"term": "ADC (Analog-to-Digital Converter)", "cat": "Hardware", "def": "Periferal mikropengawal yang menukar voltan analog berterusan kepada nilai integer diskret digital (contoh: resolusi 10-bit menghasilkan 0–1023; 12-bit menghasilkan 0–4095)."},
    {"term": "Algoritma (*Algorithm*)", "cat": "Concept", "def": "Jujukan langkah-langkah logik tersusun yang direka khusus untuk menyelesaikan masalah kejuruteraan sebelum diterjemahkan kepada kod sumber."},
    {"term": "Argumen (*Argument*)", "cat": "Functions", "def": "Nilai atau pembolehubah sebenar yang disalurkan masuk ke dalam fungsi semasa arahan pemanggilan fungsi dilaksanakan."},
    {"term": "Tatasusunan (*Array*)", "cat": "Data Structure", "def": "Blok memori bersebelahan yang menyimpan beberapa elemen daripada jenis data yang sama secara berturutan, diakses menggunakan indeks dari 0 hingga N-1."},
    {"term": "Had Tatasusunan (*Array Bounds*)", "cat": "Safety", "def": "Sempadan indeks yang sah (0 hingga saiz-1). Bahasa C tidak memeriksa had secara automatik; membaca atau menulis di luar had tatasusunan menyebabkan kerosakan memori yang kritikal."},
    {"term": "assert()", "cat": "Testing", "def": "Makro standard dalam <assert.h> yang menguji kesahihan syarat logik dan menamatkan program dengan mesej ralat jika syarat tersebut dinilai sebagai palsu."},
    {"term": "API Khusus Papan (*Board-Specific API*)", "cat": "Hardware", "def": "Fungsi kawalan perkakasan yang disediakan oleh pustaka pengeluar papan (seperti Arduino attachInterrupt, STM32 HAL_GPIO, ESP-IDF) dan bukan sebahagian daripada standard ISO C."},
    {"term": "Call by Value", "cat": "Functions", "def": "Mekanisme penghantaran data di mana fungsi menerima salinan nilai tempatan; pengubahsuaian di dalam fungsi tidak memberi sebarang kesan kepada pembolehubah asal pemanggil."},
    {"term": "Call by Reference (Pass by Pointer)", "cat": "Functions", "def": "Mekanisme penghantaran alamat memori (&) ke parameter penunjuk (*), membolehkan fungsi mengubah nilai pembolehubah asal pemanggil secara langsung dalam RAM."},
    {"term": "Pengkompil (*Compiler*)", "cat": "Build Pipeline", "def": "Perisian (contohnya GCC atau Clang) yang menterjemahkan kod sumber teks C (.c) kepada arahan kod mesin binari yang boleh dilaksanakan oleh CPU."},
    {"term": "Pemalar (*Constant*)", "cat": "Fundamentals", "def": "Pengecam bernama yang diisytiharkan dengan kata kunci 'const' (atau C23 'constexpr') yang nilainya tidak boleh diubah sepanjang atur cara berjalan."},
    {"term": "Memori Flash (*Flash Memory*)", "cat": "Hardware", "def": "Memori bukan meruap (non-volatile) dalam cip mikropengawal yang menyimpan kod perisian tegar (firmware) secara kekal merentasi pemotongan bekalan kuasa."},
    {"term": "Carta Alir (*Flowchart*)", "cat": "Design Tool", "def": "Rajah grafik yang mewakili aliran langkah algoritma menggunakan simbol geometri standard piawai ANSI (Terminal, Proses, Keputusan, Input/Output)."},
    {"term": "Prototaip Fungsi (*Function Prototype*)", "cat": "Functions", "def": "Pengisytiharan fungsi sebelum main() yang memaklumkan nama fungsi, jenis pulangan, dan senarai jenis parameter kepada pengkompil untuk tujuan pengesahan sintaks."},
    {"term": "gets()", "cat": "I/O", "def": "Fungsi input rentetan lama tanpa had penimbal yang telah dimansuhkan sepenuhnya bermula standard C11 kerana kecacatan limpahan memori (buffer overflow); digantikan oleh fgets()."},
    {"term": "GPIO (General Purpose I/O)", "cat": "Hardware", "def": "Pin fizikal mikropengawal yang boleh dikonfigurasi melalui perisian sebagai input digital (membaca isyarat sensor) atau output digital (mengawal penggerak)."},
    {"term": "Histeresis (*Hysteresis*)", "cat": "Control", "def": "Teknik kawalan ambang dwi-tahap (contoh: HIDUP pada 80°C, MATI pada 75°C) untuk menyingkirkan gegaran suis geganti (relay chatter) akibat hingar elektrik sensor."},
    {"term": "Pengecam (*Identifier*)", "cat": "Fundamentals", "def": "Nama yang dicipta oleh pengaturcara untuk pembolehubah, pemalar dan fungsi yang mematuhi tatabahasa C (tidak boleh mula dengan nombor, tiada ruang kosong, sensitif huruf besar/kecil)."},
    {"term": "Carta IPO (*IPO Chart*)", "cat": "Design Tool", "def": "Jadual analisis masalah berstruktur yang membahagikan sesuatu tugasan kepada Masukan (Input), Proses Pengiraan (Process), dan Keputusan Keluaran (Output)."},
    {"term": "ISR (Interrupt Service Routine)", "cat": "Hardware", "def": "Fungsi pengendalian khas yang dilaksanakan secara automatik oleh perkakasan CPU apabila sampukan pemasa atau pin luaran dicetuskan."},
    {"term": "Makefile (make)", "cat": "Build Tool", "def": "Skrip automasi kompilasi yang menguruskan bendera pengkompil dan kebergantungan fail objek untuk membina perisian berskala besar dengan cekap."},
    {"term": "Mikropengawal (*MCU*)", "cat": "Hardware", "def": "Cip litar bersepadu tunggal yang menggabungkan CPU, memori (Flash dan RAM), dan periferal I/O untuk aplikasi kawalan sistem terbenam."},
    {"term": "MISRA C", "cat": "Safety", "def": "Garis panduan standard pembangunan perisian bahasa C untuk sistem keselamatan kritikal berkebolehpercayaan tinggi (contoh: automotif, aeroangkasa, perubatan)."},
    {"term": "Penunjuk (*Pointer*)", "cat": "Fundamentals", "def": "Pembolehubah yang menyimpan alamat memori fizikal bagi pembolehubah lain, dimanipulasi menggunakan operator alamat (&) dan penyah-rujuk (*)."},
    {"term": "PWM (Pulse-Width Modulation)", "cat": "Hardware", "def": "Teknik memodulasikan nisbah kitaran tugas gelombang segiempat digital bagi mensimulasikan voltan analog untuk kawalan kelajuan motor dan kecerahan lampu."},
    {"term": "RAM (SRAM)", "cat": "Hardware", "def": "Memori meruap (volatile) berkelajuan tinggi yang digunakan untuk menyimpan pembolehubah operasi semasa dan timbunan fungsi sepanjang pelaksanaan atur cara."},
    {"term": "scanf()", "cat": "I/O", "def": "Fungsi input terformat standard yang membaca data papan kekunci dan memerlukan operator alamat (&) bagi pembolehubah nombor primitif."},
    {"term": "volatile", "cat": "Keywords", "def": "Pengubah jenis data C yang memberitahu pengkompil bahawa nilai pembolehubah boleh berubah pada bila-bila masa di luar aliran biasa, menghalangnya daripada dioptimumkan secara salah."}
]
