#!/usr/bin/env python3
"""Heuristic public-repository secret scan. No network requests or third-party dependencies.

Checks textual repository source for known token formats and accidentally pasted
credentials. Manual review of photos, links and unrecognized secret formats is
still required. Not a substitute for credential rotation after exposure.
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
EXTENSIONS = {".html", ".css", ".js", ".json", ".md", ".py", ".yml", ".yaml", ".txt", ".sh"}
EXCLUDE_DIRS = {".git", "__pycache__", "node_modules", "dist", ".venv"}
PATTERNS = {
    "GitHub classic token": re.compile(r"\bgh[pousr]_[A-Za-z0-9]{30,}\b"),
    "GitHub fine-grained token": re.compile(r"\bgithub_pat_[A-Za-z0-9_]{25,}\b"),
    "OpenAI-style secret": re.compile(r"\bsk-(?:proj-)?[A-Za-z0-9_-]{24,}\b"),
    "Google API key": re.compile(r"\bAIza[A-Za-z0-9_-]{35}\b"),
    "AWS access key ID": re.compile(r"\b(?:AKIA|ASIA)[A-Z0-9]{16}\b"),
    "Slack token": re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{18,}\b"),
    "PEM private key": re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----"),
    "Bearer token": re.compile(r"\bBearer\s+[A-Za-z0-9_-]{25,}(?:\.[A-Za-z0-9_-]+){0,2}", re.I),
}
findings = []
count = 0
for path in ROOT.rglob("*"):
    if not path.is_file() or path.suffix.lower() not in EXTENSIONS or any(part in EXCLUDE_DIRS for part in path.relative_to(ROOT).parts):
        continue
    count += 1
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        continue
    for label, pattern in PATTERNS.items():
        for match in pattern.finditer(text):
            findings.append((str(path.relative_to(ROOT)), text.count("\n", 0, match.start()) + 1, label))
if findings:
    print("Potential credentials detected. Review and remove/rotate before public release:")
    for path, line, label in findings:
        print(f" - {path}:{line} — {label}")
    sys.exit(1)
print(f"Public-content credential pattern scan: PASS ({count} source files inspected).")
print("Note: manual review of images, configuration values and other secret formats is still required.")
