"""Copy the public files of each finished subject from the private work folder into content/.

Usage: python3 sync.py [path to MUEA-finals]. Only the files named in meta.json plus meta.json, quiz.json, summary.md
(and sheet.html, formula-sheet.pdf and figs.js when they exist) are copied. A subject without meta.json, or one the validator rejects, is skipped.
"""
import json, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1] if len(sys.argv) > 1 else HERE.parent / "MUEA-finals")

for subj in ("va", "spa", "srf", "tasn", "er"):
    src, dst = WORK / "content" / subj, HERE / "content" / subj
    if not (src / "meta.json").exists():
        print(f"{subj}: not finished, skipped")
        continue
    check = subprocess.run([sys.executable, str(WORK / "tools/validate.py"), subj], capture_output=True, text=True)
    if check.returncode:
        print(f"{subj}: validator failed, skipped\n{check.stdout}{check.stderr}")
        continue
    meta = json.loads((src / "meta.json").read_text())
    files = ["meta.json", "quiz.json", "summary.md"] + [v[k] for v in meta["videos"] for k in ("file", "vtt", "poster")]
    sheet, pdf, figs = (src / f for f in ("sheet.html", "formula-sheet.pdf", "figs.js"))
    if pdf.exists() and pdf.stat().st_mtime >= sheet.stat().st_mtime:  # tools/sheet.py writes the PDF only when all its checks pass
        files += [sheet.name, pdf.name]
    if figs.exists() and subprocess.run(["node", "--check", str(figs)], capture_output=True).returncode == 0:
        files.append(figs.name)
    (dst / "videos").mkdir(parents=True, exist_ok=True)
    for f in files:
        shutil.copy2(src / f, dst / f)
    for f in (dst / "videos").iterdir():  # earlier versions of a video under another name
        if f"videos/{f.name}" not in files:
            f.unlink()
    print(f"{subj}: {len(files)} files")
    # private/ (own graded work) goes to local/, which git ignores: build.py adds it on this computer only
    if (src / "private/meta.json").exists():
        shutil.copytree(src / "private", HERE / "local/private" / subj, dirs_exist_ok=True, ignore=lambda d, names: [n for n in names if n not in
                        ("meta.json", "quiz.json", "summary.md", "videos") and not n.endswith((".mp4", ".vtt", ".jpg"))])
