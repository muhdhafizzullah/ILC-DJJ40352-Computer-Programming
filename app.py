import streamlit as st
import os
import pandas as pd
import io
from content import COURSE_INFO, TOPICS, GLOSSARY_TERMS
import database as db

# ---------------------------------------------------------
# Page Configuration & Custom Branding
# ---------------------------------------------------------
st.set_page_config(
    page_title=f"{COURSE_INFO['code']} - {COURSE_INFO['name']} | PMM",
    page_icon="💻",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS matching PMM colors (Navy #14304E, Blue #1E69AA, Gold #E1AB37, Cream #FFF8E6)
st.markdown("""
<style>
    :root {
        --pmm-navy: #14304E;
        --pmm-blue: #1E69AA;
        --pmm-gold: #E1AB37;
        --pmm-light: #EFF6FB;
        --pmm-cream: #FFF8E6;
        --code-dark: #18222E;
    }
    
    .main-header {
        background: linear-gradient(135deg, #14304E 0%, #1E69AA 100%);
        padding: 24px;
        border-radius: 12px;
        color: white;
        margin-bottom: 24px;
        box-shadow: 0 4px 12px rgba(20, 48, 78, 0.15);
    }
    .main-header h1 {
        color: #FFFFFF !important;
        margin: 0;
        font-size: 1.8rem;
        font-weight: 700;
    }
    .main-header p {
        color: #E1AB37 !important;
        margin: 6px 0 0 0;
        font-size: 0.95rem;
        font-weight: 500;
    }

    .badge-topic {
        background-color: #E1AB37;
        color: #14304E;
        font-weight: 700;
        font-size: 0.75rem;
        padding: 4px 10px;
        border-radius: 20px;
        display: inline-block;
        margin-bottom: 8px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }

    .card-box {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 10px;
        padding: 20px;
        margin-bottom: 20px;
        box-shadow: 0 2px 6px rgba(0,0,0,0.03);
    }

    .card-spotlight {
        background: #EFF6FB;
        border-left: 5px solid #1E69AA;
        padding: 16px 20px;
        border-radius: 0 8px 8px 0;
        margin-top: 14px;
        margin-bottom: 14px;
    }

    .card-current {
        background: #FFF8E6;
        border-left: 5px solid #E1AB37;
        padding: 16px 20px;
        border-radius: 0 8px 8px 0;
        margin-top: 14px;
        margin-bottom: 14px;
    }

    .card-task {
        background: #F8FAFC;
        border: 1px dashed #1E69AA;
        border-radius: 8px;
        padding: 16px;
        margin-top: 16px;
        margin-bottom: 16px;
    }

    .card-sources {
        background: #F1F5F9;
        border-radius: 8px;
        padding: 16px 20px;
        font-size: 0.88rem;
        color: #475569;
        margin-top: 24px;
        border: 1px solid #CBD5E1;
    }

    .board-badge {
        background: #DC2626;
        color: white;
        padding: 3px 8px;
        border-radius: 4px;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.5px;
        display: inline-block;
        margin-bottom: 6px;
    }

    .footer-text {
        text-align: center;
        color: #64748B;
        font-size: 0.82rem;
        padding: 30px 0 10px 0;
        border-top: 1px solid #E2E8F0;
        margin-top: 40px;
    }
</style>
""", unsafe_allow_html=True)

# ---------------------------------------------------------
# Session State Initialization
# ---------------------------------------------------------
if "student" not in st.session_state:
    st.session_state.student = None

if "quiz_submitted" not in st.session_state:
    st.session_state.quiz_submitted = {}

# ---------------------------------------------------------
# Sidebar: Branding & Student Authentication
# ---------------------------------------------------------
with st.sidebar:
    # Logo
    logo_path = os.path.join(os.path.dirname(__file__), "pmm-logo.png")
    if os.path.exists(logo_path):
        st.image(logo_path, use_container_width=True)
    
    st.markdown(f"### {COURSE_INFO['code']} • {COURSE_INFO['name']}")
    st.caption(f"{COURSE_INFO['department']}\n{COURSE_INFO['institution']}")
    st.markdown("---")

    # Student Auth Block
    if st.session_state.student is None:
        st.markdown("#### 👤 Pendaftaran / Log Masuk Pelajar")
        auth_mode = st.radio("Pilih Mod:", ["Log Masuk (Resume)", "Daftar Baru"], horizontal=True, label_visibility="collapsed")
        
        if auth_mode == "Daftar Baru":
            with st.form("form_register"):
                new_matric = st.text_input("No. Pendaftaran (Contoh: 14DKM23F1001)").strip().upper()
                new_name = st.text_input("Nama Penuh Pelajar").strip()
                new_class = st.text_input("Kelas (Contoh: DKM3A / DKM3B)").strip().upper()
                submit_reg = st.form_submit_button("Daftar Sekarang", use_container_width=True)
                
                if submit_reg:
                    if not new_matric or not new_name or not new_class:
                        st.error("Sila lengkapkan semua maklumat.")
                    else:
                        student_obj = db.register_student(new_matric, new_name, new_class)
                        st.session_state.student = student_obj
                        st.success(f"Selamat datang, {new_name}!")
                        st.rerun()
                        
        else: # Log Masuk (Resume)
            with st.form("form_login"):
                login_matric = st.text_input("No. Pendaftaran Pelajar").strip().upper()
                submit_login = st.form_submit_button("Muat Semula Kemajuan", use_container_width=True)
                
                if submit_login:
                    if not login_matric:
                        st.error("Sila masukkan No. Pendaftaran anda.")
                    else:
                        found_student = db.get_student(login_matric)
                        if found_student:
                            st.session_state.student = found_student
                            st.success(f"Kemajuan dimuatkan untuk {found_student['name']}!")
                            st.rerun()
                        else:
                            st.warning("No. Pendaftaran tidak dijumpai. Sila pilih 'Daftar Baru'.")
                            
        st.info("💡 **Petua:** Daftar sekali sahaja menggunakan No. Pendaftaran anda. Selepas ini, masukkan nombor matrik untuk menyambung semula dari mana-mana peranti.")
        
    else:
        # Student Logged In Status
        cur_student = st.session_state.student
        st.markdown(f"#### 👤 Pelajar: {cur_student['name']}")
        st.write(f"**No. Pendaftaran:** `{cur_student['matric']}`")
        st.write(f"**Kelas:** `{cur_student['student_class']}`")
        
        # Display best quiz records summary
        best_quizzes = db.get_student_best_quizzes(cur_student['matric'])
        if best_quizzes:
            with st.expander("🏆 Rekod Kuiz Terbaik Anda"):
                for tid in sorted(best_quizzes.keys()):
                    st.write(f"Topik {tid}: **{best_quizzes[tid]}**")
                    
        if st.button("🚪 Log Keluar / Tukar Pelajar", use_container_width=True):
            st.session_state.student = None
            st.rerun()

    st.markdown("---")
    
    # Navigation Menu - Strictly Ordered from Beginner to Advanced
    nav_options = [
        "🏠 Pengenalan Kursus (Overview)",
        "📘 Topik 1.0: Konsep & Algoritma (Asas)",
        "📘 Topik 2.0: Struktur C & Saluran I/O",
        "📘 Topik 3.0: Kawalan Aliran & Tatasusunan",
        "📘 Topik 4.0: Fungsi & Reka Bentuk Modular",
        "📘 Topik 5.0: Mikropengawal & Sistem Terbenam",
        "📘 Topik 6.0: Amali Kejuruteraan, Git & Make",
        "📚 Glosari Kejuruteraan C",
        "📊 Dashboard Pensyarah"
    ]
    
    selected_nav = st.radio("Pilih Modul Pembelajaran:", nav_options, index=0)
    st.markdown("---")
    
    # External Compiler Link
    st.markdown(f"[🌐 Buka Online C Compiler]({COURSE_INFO['compiler_url']})")
    st.caption("Uji dan jalankan kod latihan secara terus dalam talian.")
    st.caption(f"Versi Dokumen: {COURSE_INFO['version']}")


# ---------------------------------------------------------
# Helper Functions
# ---------------------------------------------------------
def render_header(title, subtitle):
    st.markdown(f"""
    <div class="main-header">
        <h1>{title}</h1>
        <p>{subtitle}</p>
    </div>
    """, unsafe_allow_html=True)

def render_footer():
    st.markdown(f"""
    <div class="footer-text">
        <strong>{COURSE_INFO['institution']}</strong> • {COURSE_INFO['department']}<br>
        Modul Pembelajaran Interaktif <strong>{COURSE_INFO['code']} {COURSE_INFO['name']}</strong><br>
        Kod Versi Dokumen: <code>{COURSE_INFO['version']}</code>
    </div>
    """, unsafe_allow_html=True)


# ---------------------------------------------------------
# Page 1: Overview
# ---------------------------------------------------------
if selected_nav == "🏠 Pengenalan Kursus (Overview)":
    render_header(
        f"{COURSE_INFO['code']} - {COURSE_INFO['name']}",
        "Diploma Kejuruteraan Mekanikal • Politeknik Merlimau Melaka"
    )
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        st.markdown("""
        ### Selamat Datang ke Modul Pembelajaran Interaktif C Programming
        Modul ini direka khas untuk pelajar Diploma Kejuruteraan Mekanikal di **Politeknik Merlimau Melaka**. 
        Kandungan disusun rapi mengikut **jujukan tangga pedagogi (Asas $\\rightarrow$ Pertengahan $\\rightarrow$ Lanjutan)** bermula daripada konsep asas algoritma sehingga aplikasi sistem mikropengawal terbenam (*embedded firmware*).
        
        #### 🎯 Hasil Pembelajaran Kursus (CLO):
        1. **Menganalisis Masalah Kejuruteraan:** Membina carta IPO, carta alir (*flowchart*), dan pseudokod yang berstruktur.
        2. **Membina Kod C Standard:** Mengaplikasikan sintaks C moden (C11/C23) termasuk pembolehubah, pengendali (*operators*), kawalan aliran, dan tatasusunan (*arrays*).
        3. **Reka Bentuk Modular & Penunjuk (*Pointers*):** Membangunkan fungsi modular, manipulasi alamat memori perkakasan, dan kawalan sistem automasi industri.
        """)
        
        st.markdown("""
        #### 📋 Struktur Penilaian & Amali
        - **Pentaksiran Berterusan (PB): 50%**
          - Tugasan Teori, Ujian & Kuiz
          - Laporan Amali & Pengesahan Kod (*Hanya amali yang ditetapkan oleh pensyarah adalah wajib — tidak melebihi 3 amali wajib*)
        - **Penilaian Akhir (PA): 50%**
        """)
        
    with col2:
        st.markdown("""
        <div class="card-box">
            <h4 style="color: #14304E; margin-top:0;">🚀 Panduan Memulakan</h4>
            <ol style="font-size: 0.9rem; line-height: 1.6; padding-left: 20px;">
                <li>Daftar No. Matrik & Nama di menu sebelah kiri.</li>
                <li>Ikuti pembelajaran mengikut urutan dari <strong>Topik 1.0 hingga Topik 6.0</strong>.</li>
                <li>Tandakan kotak <strong>Tandakan Selesai</strong> bagi setiap seksyen yang dipelajari.</li>
                <li>Uji ramalan output kod menggunakan widget interaktif.</li>
                <li>Jawab <strong>Kuiz 5 Soalan</strong> di akhir setiap topik untuk merekodkan markah anda.</li>
            </ol>
        </div>
        """, unsafe_allow_html=True)
        
        if st.session_state.student:
            st.success(f"Status: Log Masuk sebagai **{st.session_state.student['name']}** ({st.session_state.student['student_class']})")
        else:
            st.warning("⚠️ Anda belum mendaftar. Sila daftar di menu sebelah kiri untuk menyimpan rekod kemajuan dan markah kuiz anda.")

    st.markdown("### 🗺️ Peta Jujukan Pembelajaran Kursus")
    topic_cols = st.columns(3)
    for idx, (t_id, t_data) in enumerate(TOPICS.items()):
        with topic_cols[idx % 3]:
            st.markdown(f"""
            <div class="card-box" style="height: 200px;">
                <span class="badge-topic">{t_data['badge']}</span>
                <h5 style="color: #14304E; margin: 4px 0 8px 0;">{t_data['title'].split(': ')[1]}</h5>
                <p style="font-size: 0.82rem; color: #64748B; line-height: 1.4;">{t_data['summary'][:120]}...</p>
            </div>
            """, unsafe_allow_html=True)


# ---------------------------------------------------------
# Page 2 to 7: Topics 1 to 6
# ---------------------------------------------------------
elif selected_nav.startswith("📘 Topik"):
    # Extract topic number from nav string (e.g. "📘 Topik 1.0: ...")
    topic_num = int(selected_nav.split("Topik ")[1].split(".0")[0])
    topic_data = TOPICS[topic_num]
    
    render_header(topic_data['title'], f"{COURSE_INFO['code']} • {COURSE_INFO['institution']}")
    st.info(f"🎯 **Objektif Pembelajaran:** {topic_data['summary']}")
    
    # Student completion status for this topic
    completed_sections = set()
    if st.session_state.student:
        completed_sections = db.get_completed_sections(st.session_state.student['matric'], topic_num)
        total_sec = len(topic_data['sections'])
        done_sec = len(completed_sections)
        prog_pct = int((done_sec / total_sec) * 100) if total_sec > 0 else 0
        st.progress(prog_pct / 100, text=f"Kemajuan Topik {topic_num}: {done_sec}/{total_sec} Seksyen Selesai ({prog_pct}%)")
    else:
        st.info("💡 **Peringatan:** Daftar atau log masuk di menu kiri supaya kemajuan dan jawapan kuiz anda direkodkan ke portal pensyarah.")

    st.markdown("---")
    
    # Render Subtopic Sections
    st.markdown("### 📖 Kandungan Nota & Latihan Interaktif")
    
    for sec_idx, sec in enumerate(topic_data['sections']):
        is_done = sec['id'] in completed_sections
        status_icon = "✅ " if is_done else "📌 "
        
        with st.expander(f"{status_icon}{sec['title']}", expanded=(sec_idx == 0)):
            # Theoretical Notes
            st.markdown(sec['content'])
            
            # Code snippet if present
            if sec.get("code"):
                st.markdown(f"**💻 Contoh Kod C: {sec.get('code_title', 'Kod Sumber')}**")
                st.code(sec["code"], language="c")
                
                if sec.get("output"):
                    with st.expander("🖥️ Paparan Output Sebenar", expanded=False):
                        st.code(sec["output"])
            
            # Predict Output interactive widget
            if sec.get("predict_prompt"):
                st.markdown("---")
                st.markdown("##### 🧠 Uji Minda: Ramal Output Kod (*Predict Output*)")
                st.caption(sec["predict_prompt"])
                
                pred_key = f"pred_in_{topic_num}_{sec['id']}"
                st.text_input("Taipkan ramalan output anda di sini:", key=pred_key, placeholder="Contoh: 10, atau Nilai X: 5")
                
                with st.expander("🔍 Klik untuk Semak Jawapan & Huraian Output"):
                    st.success(f"**Output Dijangka:**\n\n```\n{sec['predict_answer']}\n```")
            
            # Hands-on Task if present
            if sec.get("task"):
                st.markdown(f"""
                <div class="card-task">
                    <strong style="color: #1E69AA;">🛠️ Tugasan Praktikal Pelajar:</strong><br>
                    {sec['task']}
                </div>
                """, unsafe_allow_html=True)
                
                if sec.get("hint"):
                    with st.expander("💡 Petunjuk / Cadangan Penyelesaian"):
                        st.info(sec["hint"])
            
            # Section Completion Checkbox
            st.markdown("---")
            chk_key = f"chk_sec_{topic_num}_{sec['id']}"
            checked = st.checkbox(
                f"Tandakan Seksyen {sec['id']} sebagai Selesai",
                value=is_done,
                key=chk_key,
                disabled=(st.session_state.student is None)
            )
            
            # If changed, persist to database
            if st.session_state.student and checked != is_done:
                db.toggle_section_progress(st.session_state.student['matric'], topic_num, sec['id'], checked)
                st.rerun()

    # Spotlight & Current Notes Cards
    st.markdown("---")
    st.markdown("### 🔍 Nota Semasa & Sorotan Industri")
    
    col_a, col_b = st.columns(2)
    with col_a:
        for note in topic_data.get('current_notes', []):
            st.markdown(f"""
            <div class="card-current">
                <h5 style="color: #E1AB37; margin:0 0 8px 0;">⚡ {note['title']}</h5>
                <p style="font-size: 0.88rem; margin:0; line-height: 1.5; color: #334155;">{note['body']}</p>
            </div>
            """, unsafe_allow_html=True)
        
    with col_b:
        spot = topic_data.get('spotlight')
        if spot:
            badge_board = '<span class="board-badge">Board-specific, not ISO C</span><br>' if (spot.get('board_specific') or topic_num in [4, 5]) else ''
            st.markdown(f"""
            <div class="card-spotlight">
                <h5 style="color: #1E69AA; margin:0 0 8px 0;">🏭 {spot['title']}</h5>
                {badge_board}
                <p style="font-size: 0.88rem; margin:0; line-height: 1.5; color: #334155;">{spot['body']}</p>
            </div>
            """, unsafe_allow_html=True)

    # Sources
    if topic_data.get('sources'):
        sources_list_html = "".join([f"<li>{s}</li>" for s in topic_data['sources']])
        st.markdown(f"""
        <div class="card-sources">
            <strong>📚 Sumber Rujukan Slaid Rasmi:</strong>
            <ul style="margin: 6px 0 0 0; padding-left: 20px;">
                {sources_list_html}
            </ul>
        </div>
        """, unsafe_allow_html=True)

    # ---------------------------------------------------------
    # Topic Quiz (5 Questions)
    # ---------------------------------------------------------
    st.markdown("---")
    st.markdown(f"### 📝 Kuiz Pengukuhan Topik {topic_num} (5 Soalan)")
    st.caption("Uji kefahaman anda terhadap topik ini. Setiap jawapan betul bernilai 1 markah.")

    quiz_list = topic_data['quiz']
    user_answers = {}
    
    # Form for Quiz
    with st.form(f"quiz_form_{topic_num}"):
        for q_idx, q_item in enumerate(quiz_list):
            st.markdown(f"**Soalan {q_idx + 1}:** {q_item['q']}")
            user_answers[q_idx] = st.radio(
                f"Pilihan Jawapan Soalan {q_idx + 1}:",
                options=list(range(len(q_item['options']))),
                format_func=lambda opt_i, opts=q_item['options']: opts[opt_i],
                key=f"q_{topic_num}_{q_idx}",
                label_visibility="collapsed"
            )
            st.markdown("<br>", unsafe_allow_html=True)
            
        submit_quiz = st.form_submit_button("Hantar Jawapan Kuiz", use_container_width=True)

    # Handle Submission
    if submit_quiz:
        score = 0
        total = len(quiz_list)
        results_breakdown = []
        
        for q_idx, q_item in enumerate(quiz_list):
            selected = user_answers[q_idx]
            correct = q_item['answer']
            is_correct = (selected == correct)
            if is_correct:
                score += 1
            results_breakdown.append({
                "q": q_item['q'],
                "selected": q_item['options'][selected],
                "correct": q_item['options'][correct],
                "is_correct": is_correct,
                "explanation": q_item['explanation']
            })
            
        st.session_state.quiz_submitted[topic_num] = {
            "score": score,
            "total": total,
            "breakdown": results_breakdown
        }
        
        # Save to database if student is logged in
        if st.session_state.student:
            db.record_quiz_score(st.session_state.student['matric'], topic_num, score, total)

    # Display Quiz Results
    if topic_num in st.session_state.quiz_submitted:
        res = st.session_state.quiz_submitted[topic_num]
        score = res['score']
        total = res['total']
        pct = round((score / total) * 100, 1)
        
        st.markdown(f"#### 📊 Keputusan Kuiz Topik {topic_num}: {score} / {total} ({pct}%)")
        
        if score == total:
            st.balloons()
            st.success(f"Tahniah! Markah cemerlang 100%! Semua {total} soalan dijawab dengan betul.")
        elif score >= 3:
            st.info(f"Bagus! Anda melepasi markah lulus dengan {score}/{total}.")
        else:
            st.warning(f"Teruskan usaha! Anda mendapat {score}/{total}. Sila ulang kaji dan cuba semula.")
            
        if st.session_state.student:
            st.caption("✅ Markah anda telah direkodkan ke dalam pangkalan data pensyarah.")
        else:
            st.warning("⚠️ Markah tidak direkodkan kerana anda belum mendaftar.")
            
        # Display answer explanations
        with st.expander("🔍 Semak Jawapan Terperinci & Huraian", expanded=True):
            for i, item in enumerate(res['breakdown']):
                if item['is_correct']:
                    st.success(f"**Soalan {i+1}: Betul ✅**\n\nJawapan anda: {item['selected']}\n\n*Huraian:* {item['explanation']}")
                else:
                    st.error(f"**Soalan {i+1}: Kurang Tepat ❌**\n\nJawapan anda: {item['selected']}\n\n**Jawapan Sebenar:** {item['correct']}\n\n*Huraian:* {item['explanation']}")


# ---------------------------------------------------------
# Page 8: Glossary
# ---------------------------------------------------------
elif selected_nav == "📚 Glosari Kejuruteraan C":
    render_header(
        "Glosari Istilah Kejuruteraan C",
        "Rujukan Komprehensif Terminologi, Perkakasan & Konsep C Moden"
    )
    
    # Search and Filter
    col1, col2 = st.columns([2, 1])
    with col1:
        search_query = st.text_input("🔍 Cari istilah, perkataan atau definisi:", "").strip().lower()
    with col2:
        categories = ["Semua"] + sorted(list(set(t["cat"] for t in GLOSSARY_TERMS)))
        selected_cat = st.selectbox("Tapis mengikut Kategori:", categories)
        
    filtered_terms = GLOSSARY_TERMS
    if selected_cat != "Semua":
        filtered_terms = [t for t in filtered_terms if t["cat"] == selected_cat]
    if search_query:
        filtered_terms = [
            t for t in filtered_terms 
            if search_query in t["term"].lower() or search_query in t["def"].lower()
        ]
        
    st.caption(f"Menunjukkan {len(filtered_terms)} daripada {len(GLOSSARY_TERMS)} istilah.")
    st.markdown("---")
    
    # Display Glossary Cards
    gloss_cols = st.columns(2)
    for idx, term_item in enumerate(filtered_terms):
        with gloss_cols[idx % 2]:
            st.markdown(f"""
            <div class="card-box" style="margin-bottom: 16px;">
                <span class="badge-topic" style="background-color: #1E69AA; color: white;">{term_item['cat']}</span>
                <h4 style="color: #14304E; margin: 4px 0 8px 0;">{term_item['term']}</h4>
                <p style="font-size: 0.9rem; color: #334155; line-height: 1.5; margin: 0;">{term_item['def']}</p>
            </div>
            """, unsafe_allow_html=True)


# ---------------------------------------------------------
# Page 9: Lecturer Dashboard (Password-Protected)
# ---------------------------------------------------------
elif selected_nav == "📊 Dashboard Pensyarah":
    render_header(
        "Portal & Dashboard Pensyarah",
        "Pemantauan Kemajuan & Rekod Prestasi Pelajar DJJ40352"
    )
    
    PIN_PENSYARAH = "pmm2027"
    
    if "lecturer_authenticated" not in st.session_state:
        st.session_state.lecturer_authenticated = False
        
    if not st.session_state.lecturer_authenticated:
        with st.form("form_lecturer_pin"):
            st.markdown("#### 🔒 Pengesahan Akses Pensyarah")
            st.write("Sila masukkan PIN Keselamatan untuk melihat dashboard dan memuat turun rekod markah pelajar.")
            pin_input = st.text_input("PIN Pensyarah", type="password")
            submit_pin = st.form_submit_button("Buka Portal Pensyarah", use_container_width=True)
            
            if submit_pin:
                if pin_input == PIN_PENSYARAH:
                    st.session_state.lecturer_authenticated = True
                    st.success("Akses Dibenarkan!")
                    st.rerun()
                else:
                    st.error("PIN tidak sah. Sila hubungi penyelaras kursus.")
                    
            st.caption("*(PIN lalai sesi ini: `pmm2027`)*")
            
    else:
        # Authenticated Lecturer View
        st.sidebar.button("🔒 Kunci Semula Dashboard", on_click=lambda: st.session_state.update(lecturer_authenticated=False))
        
        # Fetch Gradebook DataFrame
        df_gradebook = db.get_lecturer_gradebook_df()
        
        # Summary Metrics
        total_students = len(df_gradebook)
        total_sections_done = df_gradebook["Jumlah Seksyen Selesai"].sum() if total_students > 0 else 0
        classes_list = sorted(list(df_gradebook["Kelas"].dropna().unique())) if total_students > 0 else []
        
        m_col1, m_col2, m_col3 = st.columns(3)
        with m_col1:
            st.metric("Jumlah Pelajar Berdaftar", f"{total_students} Orang")
        with m_col2:
            st.metric("Jumlah Seksyen Diselesaikan", f"{total_sections_done}")
        with m_col3:
            st.metric("Bilangan Kelas Aktif", f"{len(classes_list)} Kelas")
            
        st.markdown("---")
        
        if total_students == 0:
            st.info("ℹ️ Belum ada pelajar yang mendaftar. Kongsikan pautan aplikasi ini kepada pelajar anda untuk mula merekodkan kemajuan.")
        else:
            # Filter by Class
            f_col1, f_col2 = st.columns([1, 2])
            with f_col1:
                class_filter = st.selectbox("Tapis Mengikut Kelas:", ["Semua Kelas"] + classes_list)
                
            filtered_df = df_gradebook
            if class_filter != "Semua Kelas":
                filtered_df = df_gradebook[df_gradebook["Kelas"] == class_filter]
                
            st.markdown(f"##### Senarai Markah & Kemajuan Pelajar ({len(filtered_df)} Pelajar)")
            st.dataframe(filtered_df, use_container_width=True, hide_index=True)
            
            # Export Options
            st.markdown("#### 📥 Muat Turun Rekod Kemajuan (Excel / CSV)")
            st.caption("Eksport data penuh untuk simpanan rekod fail kursus atau analisis markah.")
            
            d_col1, d_col2 = st.columns(2)
            
            # CSV Download
            csv_data = filtered_df.to_csv(index=False).encode('utf-8')
            with d_col1:
                st.download_button(
                    label="📄 Muat Turun Format CSV",
                    data=csv_data,
                    file_name=f"DJJ40352_Gradebook_{class_filter.replace(' ', '_')}.csv",
                    mime="text/csv",
                    use_container_width=True
                )
                
            # Excel Download
            excel_buffer = io.BytesIO()
            with pd.ExcelWriter(excel_buffer, engine='openpyxl') as writer:
                filtered_df.to_excel(writer, index=False, sheet_name='Prestasi_Pelajar')
            excel_data = excel_buffer.getvalue()
            
            with d_col2:
                st.download_button(
                    label="📊 Muat Turun Format Excel (.xlsx)",
                    data=excel_data,
                    file_name=f"DJJ40352_Gradebook_{class_filter.replace(' ', '_')}.xlsx",
                    mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    use_container_width=True
                )

# ---------------------------------------------------------
# Footer
# ---------------------------------------------------------
render_footer()
