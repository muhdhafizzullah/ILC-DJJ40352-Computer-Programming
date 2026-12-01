"""
Unified Authentication & Email TAC Client for DJJ40352 (Streamlit)
Shares the exact same Google Apps Script Web App backend as GitHub Pages.
Uses Python standard library only (zero extra pip dependencies).
"""
import json
import urllib.request
import urllib.error
import streamlit as st

# Paste your deployed Google Apps Script Web App URL (ending with /exec) here,
# OR set AUTH_API_URL in Streamlit Cloud -> Settings -> Secrets.
DEFAULT_AUTH_API_URL = "https://script.google.com/macros/s/AKfycbx6p--7C3YQPqq-xWuReqtsXH2wakBqeDMakslCBOZwTh5GeHtluDKp8qEki_m0qNaD/exec"
ADMIN_EMAIL = "muhdhafizzullah@pmm.edu.my"
ADMIN_DEFAULT_PASS = "Pmm2022@hafiz"


def get_auth_api_url() -> str:
    try:
        if "AUTH_API_URL" in st.secrets and str(st.secrets["AUTH_API_URL"]).strip():
            return str(st.secrets["AUTH_API_URL"]).strip()
    except Exception:
        pass
    return DEFAULT_AUTH_API_URL.strip()


def call_auth_api(payload: dict) -> dict:
    api_url = get_auth_api_url()
    if not api_url:
        # Local Administrator & Staff preview login before Apps Script URL is pasted
        if (
            payload.get("action") == "login"
            and str(payload.get("email", "")).strip().lower() == ADMIN_EMAIL.lower()
            and payload.get("password") == ADMIN_DEFAULT_PASS
        ):
            return {
                "ok": True,
                "token": "local_admin_preview",
                "user": {
                    "email": ADMIN_EMAIL,
                    "role": "admin,staff",
                    "name": "En. Muhammad Hafizzullah (Admin & Staf)",
                    "matric": "STAFF-PMM",
                    "student_class": "JKM",
                },
            }
        return {
            "ok": False,
            "error": (
                "Auth backend URL is not configured yet. Administrator: paste your Google Apps Script "
                "Web App URL in auth_client.py (DEFAULT_AUTH_API_URL) or Streamlit Secrets (AUTH_API_URL)."
            ),
        }

    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        api_url,
        data=data,
        headers={"Content-Type": "text/plain; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8")
            return json.loads(raw)
    except urllib.error.HTTPError as e:
        return {"ok": False, "error": f"HTTP {e.code}: Unable to reach Auth server."}
    except Exception as e:
        return {"ok": False, "error": f"Connection error: {e}"}
