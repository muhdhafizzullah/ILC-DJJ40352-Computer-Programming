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
    # Institution Logo
    logo_path = os.path.join(os.path.dirname(__file__), "pmm-logo.png")
    if os.path.exists(logo_path):
        st.image(logo_path, use_container_width=True)
    
    st.markdown(f"### {COURSE_INFO['code']} • {COURSE_INFO['name']}")
    st.caption(f"{COURSE_INFO['department']}\n{COURSE_INFO['institution']}")
    st.markdown("---")

    # Student Auth Block
    if st.session_state.student is None:
        st.markdown("#### 👤 Student Registration & Login")
        auth_mode = st.radio("Select Mode:", ["Login (Resume)", "Register New Student"], horizontal=True, label_visibility="collapsed")
        
        if auth_mode == "Register New Student":
            with st.form("form_register"):
                new_matric = st.text_input("Registration No. (e.g. 14DKM23F1001)").strip().upper()
                new_name = st.text_input("Full Name").strip()
                new_class = st.text_input("Class (e.g. DKM3A / DKM3B)").strip().upper()
                submit_reg = st.form_submit_button("Register Now", use_container_width=True)
                
                if submit_reg:
                    if not new_matric or not new_name or not new_class:
                        st.error("Please complete all registration fields.")
                    else:
                        student_obj = db.register_student(new_matric, new_name, new_class)
                        st.session_state.student = student_obj
                        st.success(f"Welcome, {new_name}!")
                        st.rerun()
                        
        else: # Login (Resume)
            with st.form("form_login"):
                login_matric = st.text_input("Registration No.").strip().upper()
                submit_login = st.form_submit_button("Resume Progress", use_container_width=True)
                
                if submit_login:
                    if not login_matric:
                        st.error("Please enter your Registration Number.")
                    else:
                        found_student = db.get_student(login_matric)
                        if found_student:
                            st.session_state.student = found_student
                            st.success(f"Progress loaded for {found_student['name']}!")
                            st.rerun()
                        else:
                            st.warning("Registration Number not found. Please choose 'Register New Student'.")
                            
        st.info("💡 **Tip:** Register once with your Registration Number. Afterward, simply enter your number to resume progress from any phone, tablet, or laptop.")
        
    else:
        # Student Logged In Status
        cur_student = st.session_state.student
        st.markdown(f"#### 👤 Student: {cur_student['name']}")
        st.write(f"**Registration No.:** `{cur_student['matric']}`")
        st.write(f"**Class:** `{cur_student['student_class']}`")
        
        # Display best quiz records summary
        best_quizzes = db.get_student_best_quizzes(cur_student['matric'])
        if best_quizzes:
            with st.expander("🏆 Your Best Quiz Scores"):
                for tid in sorted(best_quizzes.keys()):
                    st.write(f"Topic {tid}: **{best_quizzes[tid]}**")
                    
        if st.button("🚪 Logout / Switch Student", use_container_width=True):
            st.session_state.student = None
            st.rerun()

    st.markdown("---")
    
    # Navigation Menu - Strictly Ordered from Beginner to Advanced
    nav_options = [
        "🏠 Course Overview",
        "🖥️ Classroom Slides (Laser & Pen)",
        "📘 Topic 1.0: Programming Concepts & Algorithms",
        "📘 Topic 2.0: C Fundamentals & I/O Pipeline",
        "📘 Topic 3.0: Control Structures & Arrays",
        "📘 Topic 4.0: Functions & Modular Design",
        "📘 Topic 5.0: Microcontroller Architecture & Peripherals",
        "📘 Topic 6.0: Practical Engineering, Git & Make",
        "📚 C Engineering Glossary",
        "📊 Lecturer Portal & Gradebook"
    ]
    
    selected_nav = st.radio("Select Learning Module:", nav_options, index=0)
    st.markdown("---")
    
    # External Compiler Link
    st.markdown(f"[🌐 Open Online C Compiler]({COURSE_INFO['compiler_url']})")
    st.caption("Use the cloud compiler to write, compile, and execute lab code.")
    st.caption(f"Document Version: {COURSE_INFO['version']}")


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
    
    # Persistent student status banner & quick logout bar on main screen
    if st.session_state.student is not None:
        s = st.session_state.student
        c1, c2 = st.columns([4, 1])
        with c1:
            st.info(f"👤 Logged in as: **{s['name']}** ({s['matric']} • Class {s['student_class']})")
        with c2:
            if st.button("🚪 Logout", key=f"btn_logout_top_{title[:10]}", use_container_width=True, help="Logout current student session"):
                st.session_state.student = None
                st.rerun()

def render_footer():
    st.markdown(f"""
    <div class="footer-text">
        <strong>{COURSE_INFO['institution']}</strong> • {COURSE_INFO['department']}<br>
        Interactive Learning Platform <strong>{COURSE_INFO['code']} {COURSE_INFO['name']}</strong><br>
        Document Version Code: <code>{COURSE_INFO['version']}</code>
    </div>
    """, unsafe_allow_html=True)


# ---------------------------------------------------------
# Page 1: Overview
# ---------------------------------------------------------
if selected_nav == "🏠 Course Overview":
    render_header(
        f"{COURSE_INFO['code']} - {COURSE_INFO['name']}",
        "Diploma in Mechanical Engineering • Politeknik Merlimau Melaka"
    )
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        st.markdown("""
        ### Welcome to the DJJ40352 C Programming Interactive Platform
        This platform is specifically designed for Diploma in Mechanical Engineering students at **Politeknik Merlimau Melaka**. 
        The curriculum is structured following an engineering **pedagogical ladder (Fundamentals $\\rightarrow$ Intermediate $\\rightarrow$ Advanced)** spanning computational algorithm design to embedded microcontroller firmware.
        
        #### 🎯 Course Learning Outcomes (CLO):
        1. **Analyse Engineering Problems:** Construct structured IPO charts, ANSI standard flowcharts, and clear pseudocode algorithms.
        2. **Develop Standard C Code:** Apply modern C syntax (C11/C23) including variables, operators, selection statements, iteration loops, and array memory buffers.
        3. **Modular Design & Pointers:** Implement modular functions, hardware address manipulation via pointers, and industrial automation firmware.
        """)
        
        st.markdown("""
        #### 📋 Assessment Structure & Practicals
        - **Continuous Assessment (CA): 50%**
          - Theory Assignments, Tests & Topic Quizzes
          - Lab Practical Verification (*Only the practicals set by your lecturer are required — never imply more than three compulsory practicals*)
        - **Final Examination (FE): 50%**
        """)
        
    with col2:
        st.markdown("""
        <div class="card-box">
            <h4 style="color: #14304E; margin-top:0;">🚀 Quick Start Guide</h4>
            <ol style="font-size: 0.9rem; line-height: 1.6; padding-left: 20px;">
                <li>Register your Name and Registration No. in the sidebar.</li>
                <li>Study each module sequentially from <strong>Topic 1.0 to Topic 6.0</strong>.</li>
                <li>Check the <strong>Mark as Completed</strong> box for each completed section.</li>
                <li>Test your code output predictions using the interactive widgets.</li>
                <li>Submit the <strong>5-Question Quiz</strong> at the end of each topic to log your score.</li>
            </ol>
        </div>
        """, unsafe_allow_html=True)
        
        if st.session_state.student:
            st.success(f"Status: Logged in as **{st.session_state.student['name']}** ({st.session_state.student['student_class']})")
        else:
            st.warning("⚠️ You are not logged in. Register in the sidebar to permanently track your progress and quiz marks.")

    st.markdown("### 🗺️ Curriculum Progression Roadmap")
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
# Page: Classroom Slides with Laser & Pen
# ---------------------------------------------------------
elif selected_nav == "🖥️ Classroom Slides (Laser & Pen)":
    render_header(
        "Interactive Classroom Slides & Live Sync",
        "Real-Time Slide Projection, Laser Pointer, Pen Annotation & Page Focus (Synced with GitHub Pages)"
    )

    st.markdown("""
    💡 **Live Classroom Sync & Zoom Guide (4" Phone → 48" Smart TV):**
    - **Lecturer (Broadcast):** Flip slides, use **🔴 Laser** or **✏️ Pen**, or click **📌 Push Note** — all connected students on **Streamlit** and **GitHub Pages** see your exact slide, laser pointer, and drawings in real time.
    - **Zoom & Pan Anywhere:** Use **Mouse Wheel**, **2-Finger Pinch**, **Double-Click / Double-Tap**, or **➕ / ➖** (up to **500%**), then drag to pan around any code block or diagram. On phones, swipe left/right to flip slides.
    - **Full Screen on Phones (4"–6.5"):** Tap **⛶** inside the viewer for immersive full-screen mode, or open the standalone full-screen link below.
    """)

    c_role, c_room, c_pin = st.columns([2, 1.5, 1.5])
    with c_role:
        live_mode = st.radio(
            "Classroom Mode:",
            ["👀 Student (Follow Live)", "🎓 Lecturer (Broadcast Live)", "📖 Offline Self-Study"],
            horizontal=True
        )
    with c_room:
        room_code = st.text_input("Room Code:", value="DJJ40352").strip().upper() or "DJJ40352"
    with c_pin:
        lecturer_unlocked = st.session_state.get("lecturer_authenticated", False)
        if live_mode == "🎓 Lecturer (Broadcast Live)" and not lecturer_unlocked:
            pin_try = st.text_input("Lecturer PIN:", type="password", placeholder="Enter PIN")
            if pin_try == "Pmm2022@hafiz":
                lecturer_unlocked = True
                st.session_state.lecturer_authenticated = True
        else:
            st.caption("Room sync works across both Streamlit & GitHub Pages.")

    auto_cfg_js = "window.AUTO_LIVE_CONFIG = {};"
    if live_mode == "🎓 Lecturer (Broadcast Live)":
        if lecturer_unlocked:
            join_url = f"https://muhdhafizzullah.github.io/djj40352/interactive_slides.html?room={room_code}"
            st.success(f"📡 **Live Broadcast Ready (Room `{room_code}`)** — Share this 1-click link with students: {join_url}")
            auto_cfg_js = f'window.AUTO_LIVE_CONFIG = {{ role: "lecturer", room: "{room_code}" }};'
        else:
            st.warning("🔒 Enter the Lecturer PIN above (or unlock Lecturer Portal) to start broadcasting.")
    elif live_mode == "👀 Student (Follow Live)":
        join_url = f"https://muhdhafizzullah.github.io/djj40352/interactive_slides.html?room={room_code}"
        st.info(f"👀 **Student Follow Mode (Room `{room_code}`):** Auto-connecting to lecturer. Using a small phone or 48\" TV? [⛶ Open Full-Screen Viewer]({join_url})")
        auto_cfg_js = f'window.AUTO_LIVE_CONFIG = {{ role: "student", room: "{room_code}" }};'
    else:
        st.caption("📱 Using a 4\" phone or 48\" TV? [⛶ Open Standalone Full-Screen Slide Viewer](https://muhdhafizzullah.github.io/djj40352/interactive_slides.html)")

    viewer_path = os.path.join(os.path.dirname(__file__), "interactive_slides.html")
    if os.path.exists(viewer_path):
        with open(viewer_path, "r", encoding="utf-8") as vf:
            viewer_html = vf.read()
        inject_script = (
            '<script>'
            'window.SLIDES_BASE_URL = "https://muhdhafizzullah.github.io/djj40352/";'
            f'{auto_cfg_js}'
            '</script>'
        )
        viewer_html = viewer_html.replace("</head>", inject_script + "\n</head>", 1)
        st.components.v1.html(viewer_html, height=760, scrolling=False)
    else:
        st.error("interactive_slides.html viewer not found.")


# ---------------------------------------------------------
# Page 2 to 7: Topics 1 to 6
# ---------------------------------------------------------
elif selected_nav.startswith("📘 Topic"):
    # Extract topic number from nav string (e.g. "📘 Topic 1.0: ...")
    topic_num = int(selected_nav.split("Topic ")[1].split(".0")[0])
    topic_data = TOPICS[topic_num]
    
    render_header(topic_data['title'], f"{COURSE_INFO['code']} • {COURSE_INFO['institution']}")
    st.info(f"🎯 **Learning Objective:** {topic_data['summary']}")
    
    # ---------------------------------------------------------
    # Visual Architecture & Concept Infographic
    # ---------------------------------------------------------
    diagram_files = {
        1: ("topic1_workflow.svg", "The Engineering Algorithm & Programming Workflow"),
        2: ("topic2_compilation_pipeline.svg", "The C Compilation Pipeline & RAM Memory Address Mechanics"),
        3: ("topic3_control_and_arrays.svg", "Finite State Machines (FSM) & Array Bounds Safety"),
        4: ("topic4_pointers_call_by_reference.svg", "Call by Value vs. Call by Reference (Pointer Passing)"),
        5: ("topic5_mcu_architecture_interfacing.svg", "Microcontroller Architecture & Safe Electrical Driver Interfacing"),
        6: ("topic6_hysteresis_control.svg", "Dual-Threshold Hysteresis Curve & Build Toolchains")
    }
    
    diagram_info = diagram_files.get(topic_num)
    if diagram_info:
        diagram_filename, diagram_title = diagram_info
        diagram_path = os.path.join(os.path.dirname(__file__), "assets", "img", "diagrams", diagram_filename)
        if os.path.exists(diagram_path):
            with open(diagram_path, "r", encoding="utf-8") as f:
                svg_code = f.read()
            with st.expander(f"🖼️ Visual Concept & Architecture Infographic: {diagram_title}", expanded=True):
                st.markdown(f'<div style="background: white; padding: 14px; border-radius: 10px; border: 1px solid #CBD5E1; box-shadow: 0 4px 12px rgba(20,48,78,0.06); text-align: center; margin-bottom: 8px;">{svg_code}</div>', unsafe_allow_html=True)
                st.caption("💡 **Visual Learning Aid:** Review this architecture diagram to visualize the underlying hardware & memory flow before studying the code below.")
    
    # Student completion status for this topic
    completed_sections = set()
    if st.session_state.student:
        completed_sections = db.get_completed_sections(st.session_state.student['matric'], topic_num)
        total_sec = len(topic_data['sections'])
        done_sec = len(completed_sections)
        prog_pct = int((done_sec / total_sec) * 100) if total_sec > 0 else 0
        st.progress(prog_pct / 100, text=f"Topic {topic_num} Progress: {done_sec}/{total_sec} Sections Completed ({prog_pct}%)")
    else:
        st.info("💡 **Note:** Register or log in via the sidebar to record your section progress and quiz scores into the lecturer gradebook.")

    st.markdown("---")
    
    # Render Subtopic Sections
    st.markdown("### 📖 Topic Notes & Hands-on Activities")
    
    for sec_idx, sec in enumerate(topic_data['sections']):
        is_done = sec['id'] in completed_sections
        status_icon = "✅ " if is_done else "📌 "
        
        with st.expander(f"{status_icon}{sec['title']}", expanded=(sec_idx == 0)):
            # Theoretical Notes
            st.markdown(sec['content'])
            
            # Code snippet if present
            if sec.get("code"):
                st.markdown(f"**💻 C Source Code Example: {sec.get('code_title', 'Code Snippet')}**")
                st.code(sec["code"], language="c")
                
                if sec.get("output"):
                    with st.expander("🖥️ Actual Program Output", expanded=False):
                        st.code(sec["output"])
            
            # Predict Output interactive widget
            if sec.get("predict_prompt"):
                st.markdown("---")
                st.markdown("##### 🧠 Mind Check: Predict the Output")
                st.caption(sec["predict_prompt"])
                
                pred_key = f"pred_in_{topic_num}_{sec['id']}"
                st.text_input("Type your predicted output here:", key=pred_key, placeholder="e.g., 10, or Value: 5")
                
                with st.expander("🔍 Click to Check Expected Output & Explanation"):
                    st.success(f"**Expected Output:**\n\n```\n{sec['predict_answer']}\n```")
            
            # Hands-on Task if present
            if sec.get("task"):
                st.markdown(f"""
                <div class="card-task">
                    <strong style="color: #1E69AA;">🛠️ Hands-on Student Task:</strong><br>
                    {sec['task']}
                </div>
                """, unsafe_allow_html=True)
                
                t_col1, t_col2 = st.columns([1, 1])
                with t_col1:
                    if sec.get("hint"):
                        with st.expander("💡 Hint / Solution Guide"):
                            st.info(sec["hint"])
                with t_col2:
                    with st.expander("⚡ Live Code & Run In-Page (Cloud Compiler)", expanded=False):
                        st.caption("Write your C code, provide inputs, and click Run below:")
                        st.components.v1.html(
                            """
                            <iframe src="https://onecompiler.com/embed/c?listenToEvents=true&hideNew=true&hideTitle=true" 
                                    width="100%" 
                                    height="450px" 
                                    frameborder="0" 
                                    style="border-radius:6px; border:1px solid #334155;"></iframe>
                            """,
                            height=470,
                            scrolling=False
                        )
            
            # Section Completion Checkbox
            st.markdown("---")
            chk_key = f"chk_sec_{topic_num}_{sec['id']}"
            checked = st.checkbox(
                f"Mark Section {sec['id']} as Completed",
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
    st.markdown("### 🔍 Current Notes & Industrial Spotlight")
    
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
            <strong>📚 Official Slide References:</strong>
            <ul style="margin: 6px 0 0 0; padding-left: 20px;">
                {sources_list_html}
            </ul>
        </div>
        """, unsafe_allow_html=True)

    # ---------------------------------------------------------
    # Topic Quiz (5 Questions)
    # ---------------------------------------------------------
    st.markdown("---")
    st.markdown(f"### 📝 Topic {topic_num} Knowledge Check Quiz (5 Questions)")
    st.caption("Test your understanding. Each correct question is awarded 1 mark.")

    quiz_list = topic_data['quiz']
    user_answers = {}
    
    # Form for Quiz
    with st.form(f"quiz_form_{topic_num}"):
        for q_idx, q_item in enumerate(quiz_list):
            st.markdown(f"**Question {q_idx + 1}:** {q_item['q']}")
            user_answers[q_idx] = st.radio(
                f"Answer Options for Question {q_idx + 1}:",
                options=list(range(len(q_item['options']))),
                format_func=lambda opt_i, opts=q_item['options']: opts[opt_i],
                key=f"q_{topic_num}_{q_idx}",
                label_visibility="collapsed"
            )
            st.markdown("<br>", unsafe_allow_html=True)
            
        submit_quiz = st.form_submit_button("Submit Quiz Answers", use_container_width=True)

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
        
        st.markdown(f"#### 📊 Topic {topic_num} Quiz Results: {score} / {total} ({pct}%)")
        
        if score == total:
            st.balloons()
            st.success(f"Congratulations! Perfect 100% score! All {total} questions answered correctly.")
        elif score >= 3:
            st.info(f"Good job! You passed with {score}/{total}.")
        else:
            st.warning(f"Keep practicing! You scored {score}/{total}. Review the notes and try again.")
            
        if st.session_state.student:
            st.caption("✅ Your score has been officially recorded in the lecturer gradebook.")
        else:
            st.warning("⚠️ Score not recorded because you are not logged in.")
            
        # Display answer explanations
        with st.expander("🔍 Review Detailed Answers & Explanations", expanded=True):
            for i, item in enumerate(res['breakdown']):
                if item['is_correct']:
                    st.success(f"**Question {i+1}: Correct ✅**\n\nYour answer: {item['selected']}\n\n*Explanation:* {item['explanation']}")
                else:
                    st.error(f"**Question {i+1}: Incorrect ❌**\n\nYour answer: {item['selected']}\n\n**Correct Answer:** {item['correct']}\n\n*Explanation:* {item['explanation']}")


# ---------------------------------------------------------
# Page 8: Glossary
# ---------------------------------------------------------
elif selected_nav == "📚 C Engineering Glossary":
    render_header(
        "C Engineering Terminology Glossary",
        "Comprehensive Reference for Modern C, Hardware & Embedded Concepts"
    )
    
    # Search and Filter
    col1, col2 = st.columns([2, 1])
    with col1:
        search_query = st.text_input("🔍 Search terms, definitions, or keywords:", "").strip().lower()
    with col2:
        categories = ["All"] + sorted(list(set(t["cat"] for t in GLOSSARY_TERMS)))
        selected_cat = st.selectbox("Filter by Category:", categories)
        
    filtered_terms = GLOSSARY_TERMS
    if selected_cat != "All":
        filtered_terms = [t for t in filtered_terms if t["cat"] == selected_cat]
    if search_query:
        filtered_terms = [
            t for t in filtered_terms 
            if search_query in t["term"].lower() or search_query in t["def"].lower()
        ]
        
    st.caption(f"Showing {len(filtered_terms)} of {len(GLOSSARY_TERMS)} engineering terms.")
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
elif selected_nav == "📊 Lecturer Portal & Gradebook":
    render_header(
        "Lecturer Portal & Gradebook",
        "Student Progress Monitoring & Performance Analytics for DJJ40352"
    )
    
    PASSWORD_LECTURER = "Pmm2022@hafiz"
    
    if "lecturer_authenticated" not in st.session_state:
        st.session_state.lecturer_authenticated = False
        
    if not st.session_state.lecturer_authenticated:
        with st.form("form_lecturer_pin"):
            st.markdown("#### 🔒 Lecturer Access Authentication")
            st.write("Please enter your Lecturer Password to view the gradebook and download student performance records.")
            pin_input = st.text_input("Lecturer Password", type="password", placeholder="Enter lecturer password")
            submit_pin = st.form_submit_button("Unlock Lecturer Portal", use_container_width=True)
            
            if submit_pin:
                if pin_input == PASSWORD_LECTURER:
                    st.session_state.lecturer_authenticated = True
                    st.success("Access Granted!")
                    st.rerun()
                else:
                    st.error("Invalid password. Please check your credentials or contact the administrator.")
            
    else:
        # Authenticated Lecturer View
        col_hdr, col_btn = st.columns([3, 1])
        with col_hdr:
            st.markdown("### 🎓 Lecturer Management Console")
        with col_btn:
            if st.button("🔒 Logout Lecturer", key="btn_lecturer_logout_top", use_container_width=True):
                st.session_state.lecturer_authenticated = False
                st.rerun()

        st.sidebar.button("🔒 Logout Lecturer", key="btn_lecturer_logout_side", on_click=lambda: st.session_state.update(lecturer_authenticated=False))
        
        # Fetch Gradebook DataFrame
        df_gradebook = db.get_lecturer_gradebook_df()
        
        # Summary Metrics
        total_students = len(df_gradebook)
        total_sections_done = df_gradebook["Sections Completed"].sum() if total_students > 0 else 0
        classes_list = sorted(list(df_gradebook["Class"].dropna().unique())) if total_students > 0 else []
        
        m_col1, m_col2, m_col3 = st.columns(3)
        with m_col1:
            st.metric("Total Registered Students", f"{total_students}")
        with m_col2:
            st.metric("Total Sections Completed", f"{total_sections_done}")
        with m_col3:
            st.metric("Active Classes", f"{len(classes_list)}")
            
        st.markdown("---")
        
        if total_students == 0:
            st.info("ℹ️ No students have registered yet. Share the application link with your students to begin tracking progress.")
        else:
            # Filter by Class
            f_col1, f_col2 = st.columns([1, 2])
            with f_col1:
                class_filter = st.selectbox("Filter by Class:", ["All Classes"] + classes_list)
                
            filtered_df = df_gradebook
            if class_filter != "All Classes":
                filtered_df = df_gradebook[df_gradebook["Class"] == class_filter]
                
            st.markdown(f"##### Student Marks & Progress Table ({len(filtered_df)} Students)")
            st.dataframe(filtered_df, use_container_width=True, hide_index=True)
            
            # Export Options
            st.markdown("#### 📥 Download Gradebook (Excel / CSV)")
            st.caption("Export full assessment records for course file audits or grading compilation.")
            
            d_col1, d_col2 = st.columns(2)
            
            # CSV Download
            csv_data = filtered_df.to_csv(index=False).encode('utf-8')
            with d_col1:
                st.download_button(
                    label="📄 Download CSV Format",
                    data=csv_data,
                    file_name=f"DJJ40352_Gradebook_{class_filter.replace(' ', '_')}.csv",
                    mime="text/csv",
                    use_container_width=True
                )
                
            # Excel Download
            excel_buffer = io.BytesIO()
            with pd.ExcelWriter(excel_buffer, engine='openpyxl') as writer:
                filtered_df.to_excel(writer, index=False, sheet_name='Student_Performance')
            excel_data = excel_buffer.getvalue()
            
            with d_col2:
                st.download_button(
                    label="📊 Download Excel Format (.xlsx)",
                    data=excel_data,
                    file_name=f"DJJ40352_Gradebook_{class_filter.replace(' ', '_')}.xlsx",
                    mime="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    use_container_width=True
                )

# ---------------------------------------------------------
# Footer
# ---------------------------------------------------------
render_footer()
