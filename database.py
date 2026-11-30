import sqlite3
import os
from datetime import datetime
import pandas as pd

DB_FILE = os.path.join(os.path.dirname(__file__), "djj40352.db")

def get_connection():
    conn = sqlite3.connect(DB_FILE, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_connection()
    cursor = conn.cursor()
    
    # 1. Students Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS students (
        matric TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        student_class TEXT NOT NULL,
        registered_at TEXT NOT NULL,
        last_active TEXT NOT NULL
    )
    """)
    
    # 2. Topic Progress Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS topic_progress (
        matric TEXT NOT NULL,
        topic_id INTEGER NOT NULL,
        section_id TEXT NOT NULL,
        completed_at TEXT NOT NULL,
        PRIMARY KEY (matric, topic_id, section_id),
        FOREIGN KEY (matric) REFERENCES students(matric)
    )
    """)
    
    # 3. Quiz Records Table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS quiz_records (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        matric TEXT NOT NULL,
        topic_id INTEGER NOT NULL,
        score INTEGER NOT NULL,
        total INTEGER NOT NULL,
        percentage REAL NOT NULL,
        submitted_at TEXT NOT NULL,
        FOREIGN KEY (matric) REFERENCES students(matric)
    )
    """)
    
    conn.commit()
    conn.close()

def register_student(matric, name, student_class):
    matric = matric.strip().upper()
    name = name.strip()
    student_class = student_class.strip().upper()
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO students (matric, name, student_class, registered_at, last_active)
        VALUES (?, ?, ?, ?, ?)
        ON CONFLICT(matric) DO UPDATE SET
            name = excluded.name,
            student_class = excluded.student_class,
            last_active = excluded.last_active
    """, (matric, name, student_class, now, now))
    conn.commit()
    conn.close()
    return {"matric": matric, "name": name, "student_class": student_class}

def get_student(matric):
    matric = matric.strip().upper()
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM students WHERE matric = ?", (matric,))
    row = cursor.fetchone()
    
    if row:
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        cursor.execute("UPDATE students SET last_active = ? WHERE matric = ?", (now, matric))
        conn.commit()
        student = dict(row)
        conn.close()
        return student
    conn.close()
    return None

def toggle_section_progress(matric, topic_id, section_id, is_completed):
    matric = matric.strip().upper()
    conn = get_connection()
    cursor = conn.cursor()
    
    if is_completed:
        now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        cursor.execute("""
            INSERT OR REPLACE INTO topic_progress (matric, topic_id, section_id, completed_at)
            VALUES (?, ?, ?, ?)
        """, (matric, topic_id, section_id, now))
    else:
        cursor.execute("""
            DELETE FROM topic_progress 
            WHERE matric = ? AND topic_id = ? AND section_id = ?
        """, (matric, topic_id, section_id))
        
    conn.commit()
    conn.close()

def get_completed_sections(matric, topic_id):
    matric = matric.strip().upper()
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT section_id FROM topic_progress
        WHERE matric = ? AND topic_id = ?
    """, (matric, topic_id))
    rows = cursor.fetchall()
    conn.close()
    return set(r["section_id"] for r in rows)

def record_quiz_score(matric, topic_id, score, total):
    matric = matric.strip().upper()
    pct = round((score / total) * 100, 1)
    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO quiz_records (matric, topic_id, score, total, percentage, submitted_at)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (matric, topic_id, score, total, pct, now))
    conn.commit()
    conn.close()

def get_student_best_quizzes(matric):
    matric = matric.strip().upper()
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT topic_id, MAX(score) as best_score, total, MAX(percentage) as best_pct
        FROM quiz_records
        WHERE matric = ?
        GROUP BY topic_id
    """, (matric,))
    rows = cursor.fetchall()
    conn.close()
    return {r["topic_id"]: f"{r['best_score']}/{r['total']} ({r['best_pct']}%)" for r in rows}

def get_lecturer_gradebook_df():
    conn = get_connection()
    query = """
    SELECT 
        s.matric AS "No. Pendaftaran",
        s.name AS "Nama Pelajar",
        s.student_class AS "Kelas",
        s.last_active AS "Aktiviti Terakhir",
        COUNT(DISTINCT p.topic_id || '-' || p.section_id) AS "Jumlah Seksyen Selesai",
        MAX(CASE WHEN q.topic_id = 1 THEN q.score || '/' || q.total END) AS "Kuiz Topik 1",
        MAX(CASE WHEN q.topic_id = 2 THEN q.score || '/' || q.total END) AS "Kuiz Topik 2",
        MAX(CASE WHEN q.topic_id = 3 THEN q.score || '/' || q.total END) AS "Kuiz Topik 3",
        MAX(CASE WHEN q.topic_id = 4 THEN q.score || '/' || q.total END) AS "Kuiz Topik 4",
        MAX(CASE WHEN q.topic_id = 5 THEN q.score || '/' || q.total END) AS "Kuiz Topik 5",
        MAX(CASE WHEN q.topic_id = 6 THEN q.score || '/' || q.total END) AS "Kuiz Topik 6"
    FROM students s
    LEFT JOIN topic_progress p ON s.matric = p.matric
    LEFT JOIN quiz_records q ON s.matric = q.matric
    GROUP BY s.matric
    ORDER BY s.student_class ASC, s.name ASC
    """
    df = pd.read_sql_query(query, conn)
    conn.close()
    return df

# Initialize tables upon import
init_db()
