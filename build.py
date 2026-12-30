"""Build the static study site into _site/.

content/<subject>/ holds meta.json, quiz.json, summary.md and videos/. Each finished subject gets three pages
(videos, summary, quiz). A subject in SUBJECTS without a meta.json is shown as "in preparation".
Every page also works when opened straight from disk: the quiz data is embedded and KaTeX is bundled.
"""
import datetime as dt
import html
import json
import re
import shutil
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent
SRC, SITE, CONTENT = ROOT / "src", ROOT / "_site", ROOT / "content"
OUT = ROOT / "_site.new"  # replaces _site when complete, so an open page never meets a half-built site

# order = exam date. "penalty": the quiz starts in exam mode settings with marks taken off for wrong answers.
SUBJECTS = {
    "va": {"short": "VA", "name": "Aircraft Systems (A320)", "code": "220306", "date": "2027-01-12", "color": "#b45309", "penalty": True},
    "spa": {"short": "SPA", "name": "Aircraft Propulsion", "code": "220308", "date": "2027-01-14", "color": "#be123c"},
    "srf": {"short": "SRF", "name": "Radio Frequency and Communications", "code": "220307", "date": "2027-01-15", "color": "#0f766e"},
    "tasn": {"short": "TASN", "name": "Navigation Systems", "code": "220309", "date": "2027-01-20", "color": "#4338ca"},
    "er": {"short": "ER", "name": "Elements Resistents", "code": "220375", "date": "2027-01-20", "color": "#7c2d6b"},
}
BEFORE = "Antes de la defensa"
EXTRA_HEADINGS = {"Closed-book numbers", BEFORE}  # summary sections that are not one of the topics
esc = html.escape


def md_to_html(text):
    """Markdown with the math taken out first, so that _ and * inside formulas survive."""
    store = []

    def keep(m, display):
        store.append(f'<span class="math" data-display="{int(display)}">{esc(m.group(1).strip())}</span>')
        return f"\ue000{len(store) - 1}\ue001"

    text = re.sub(r"\$\$(.+?)\$\$", lambda m: keep(m, True), text, flags=re.S)
    text = re.sub(r"\$([^$\n]+?)\$", lambda m: keep(m, False), text)
    if "$" in text:
        raise SystemExit("unpaired $ near: " + text[max(0, text.index("$") - 60):text.index("$") + 60])
    # a list right after a paragraph line needs a blank line before it, and nested items are indented by two or three spaces
    item, lines = re.compile(r"\s*([-*]|\d+\.) "), []
    for line in text.split("\n"):
        if item.match(line) and lines and lines[-1].strip() and not item.match(lines[-1]) and not lines[-1].startswith(" "):
            lines.append("")
        lines.append(line)
    out = markdown.markdown("\n".join(lines), extensions=["tables", "sane_lists", "fenced_code"], tab_length=2)
    out = re.sub("\ue000(\\d+)\ue001", lambda m: store[int(m.group(1))], out)
    return out.replace("<table>", '<div class="tablewrap"><table>').replace("</table>", "</table></div>")


def raw_math(text):
    """HTML source: only the formulas need work."""
    text = re.sub(r"\$\$(.+?)\$\$", lambda m: f'<span class="math" data-display="1">{esc(html.unescape(m[1].strip()))}</span>', text, flags=re.S)
    text = re.sub(r"\$([^$]+?)\$", lambda m: f'<span class="math" data-display="0">{esc(html.unescape(m[1].strip()))}</span>', text)
    if "$" in text:
        raise SystemExit("unpaired $ near: " + text[max(0, text.index("$") - 60):text.index("$") + 60])
    return text.replace(' class="tablewrap"', "").replace("<table", '<div class="tablewrap"><table').replace("</table>", "</table></div>")


def exam_time(ex):
    return ex["start"] + (f'–{ex["end"]}' if ex["end"] else "")


def clock(sec):
    return f"{int(sec) // 60}:{int(sec) % 60:02d}"


def nice_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d:%a} {d.day} {d:%b}"


def data(obj, ident):
    return f'<script type="application/json" id="{ident}">{json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")}</script>'


def page(name, title, body, subj=None, tab=None, scripts=()):
    nav = ""
    for sid, s in SUBJECTS.items():
        ready = (CONTENT / sid / "meta.json").exists()
        cls = ' class="on"' if sid == subj else ""
        nav += f'<a href="{sid}.html"{cls}>{s["short"]}</a>' if ready else f'<span title="In preparation">{s["short"]}</span>'
    tabs = ""
    if subj:
        items = (("", "Videos"), ("-summary", "Summary"), *((("-formulas", "Formulas"),) if (CONTENT / subj / "sheet.html").exists() else ()), ("-quiz", "Quiz"))
        tabs = '<nav class="tabs" aria-label="Subject">' + "".join(
            f'<a href="{subj}{suf}.html"{" class=on aria-current=page" if suf == tab else ""}>{lab}</a>' for suf, lab in items) + "</nav>"
    color = f' style="--accent:{SUBJECTS[subj]["color"]}"' if subj else ""
    js = "".join(f'<script src="{s}"></script>' for s in ("site.js", *scripts))
    (OUT / name).write_text(f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="katex/katex.min.css"><link rel="stylesheet" href="site.css">
<script>try{{const t=localStorage.getItem('finals-theme');if(t)document.documentElement.dataset.theme=t}}catch(e){{}}</script>
</head>
<body{color}>
<header class="top"><a class="home" href="index.html">MUEA finals</a><nav aria-label="Subjects">{nav}</nav>
<button id="theme" type="button" aria-label="Switch light or dark theme"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button></header>
<main>{tabs}
{body}
</main>
<footer>Unofficial study notes. Explanations and figures are original. Page numbers refer to the course files, which are not reproduced here.
For exam study only, not for aircraft operation or maintenance.<br>
Video narration: synthetic voices, <a href="https://fish.audio">Built with Fish Audio</a>.</footer>
{js}
</body></html>
""", encoding="utf-8")


def subject_pages(sid):
    s, src = SUBJECTS[sid], CONTENT / sid
    meta = json.loads((src / "meta.json").read_text(encoding="utf-8"))
    quiz = json.loads((src / "quiz.json").read_text(encoding="utf-8"))
    own = ROOT / "local/private" / sid  # own graded work, only on this computer
    more = json.loads((own / "meta.json").read_text(encoding="utf-8")) if (own / "meta.json").exists() else {"topics": [], "videos": []}
    if (own / "quiz.json").exists():
        quiz += json.loads((own / "quiz.json").read_text(encoding="utf-8"))
    topics, ex = {t["id"]: t for t in meta["topics"]}, meta["exam"]
    (OUT / "media" / sid).mkdir(parents=True)
    for v in meta["videos"] + more["videos"]:
        for key in ("file", "vtt", "poster"):
            shutil.copy2((own if v in more["videos"] else src) / v[key], OUT / "media" / sid)
            v[key] = f"media/{sid}/{Path(v[key]).name}"
        v["title"] = re.sub(r"^\d+ · ", "", v["title"])

    # summary: split at the ## headings and pair them with the topics, which are in the same order
    text = (src / "summary.md").read_text(encoding="utf-8")
    intro, *parts = re.split(r"^## ", text, flags=re.M)
    heads = [p.split("\n", 1)[0].strip() for p in parts]
    if sum(h not in EXTRA_HEADINGS for h in heads) != len(topics):
        raise SystemExit(f"{sid}: {len(heads)} summary sections do not pair with {len(topics)} topics")
    formatted = dict.fromkeys(range(len(parts)), raw_math if meta.get("rich") else md_to_html)
    if more["topics"]:  # the private guide comes first: it is what the defence is about
        first, *guide = re.split(r"^## ", (own / "summary.md").read_text(encoding="utf-8"), flags=re.M) if (own / "summary.md").exists() else [""]
        guide += [f'{t["title"]}\nLa guía de este trabajo se está escribiendo.' for t in more["topics"][len(guide):]]
        formatted = {i: md_to_html if i < len(guide) else f for i, f in enumerate([md_to_html] * len(guide) + list(formatted.values()))}
        parts, heads = guide + parts, [t["title"] for t in more["topics"]] + heads
        first = re.sub(r"^# .*\n", "", first).rstrip().removesuffix("---")
        if first.strip():  # what to do before the defence, ahead of the three assignments
            parts, heads = [BEFORE + "\n" + first] + parts, [BEFORE] + heads
            formatted = {0: md_to_html} | {i + 1: f for i, f in formatted.items()}
        meta["topics"], meta["videos"] = more["topics"] + meta["topics"], meta["videos"] + more["videos"]
        topics = {t["id"]: t for t in meta["topics"]}
    order, toc, secs, anchor = iter(meta["topics"]), "", "", {}
    for i, (head, part) in enumerate(zip(heads, parts)):
        topic = None if head in EXTRA_HEADINGS else next(order)
        ident = topic["id"] if topic else f"s{i}"
        label = re.sub(r"^\d+ · |\s*\[[^\]]*\]| [•·] (core|review|likely|T\d).*$", "", head).removeprefix("Review — ")
        label = label[0].upper() + label[1:]
        native = "".join(re.findall(r"\[([^\]]*)\]", head))
        links = ""
        if topic:
            anchor[ident] = label
            vids = [v for v in meta["videos"] if ident in v["topics"]]
            links = "".join(f'<a href="{sid}.html#{v["id"]}">▶ Video {v["id"].split("-")[1]}</a>' for v in vids)
            n = sum(q["topic"] == ident for q in quiz)
            links += f'<a href="{sid}-quiz.html#{ident}">{n} questions</a>' if n else ""
        review = topic and topic["status"] == "review"
        toc += f'<li><a href="#{ident}">{esc(label)}</a></li>'
        secs += (f'<section id="{ident}"><h2>{esc(label)}{" <span class=tag>review</span>" if review else ""}</h2>'
                 + (f'<p class="native" lang="ca">{esc(native)}</p>' if native else "")
                 + (f'<p class="links">{links}</p>' if links else "") + formatted[i](part.split("\n", 1)[1]) + "</section>")
    lead = md_to_html(re.sub(r"^# .*\n", "", intro))
    lang = f' lang="{meta["lang"]}"' if meta.get("lang") else ""
    es = meta.get("lang") == "es"
    bar = lambda: (f'<div id="studybar"><button id="hide" type="button" class="btn alt" aria-pressed="false">{"Ocultar las respuestas" if es else "Hide the answers"}</button>'
                   '<div class="meter"><i></i></div><span class="tally"></span></div>')
    info = {"subj": sid, "lang": meta.get("lang", "en"), "penalty": bool(s.get("penalty")), "rich": bool(meta.get("rich")),
            "topics": [{"id": t["id"], "title": anchor[t["id"]], "review": t["status"] == "review"} for t in meta["topics"]],
            "videos": {v["id"]: v["title"] for v in meta["videos"]}}
    figs = ()
    if (src / "figs.js").exists():
        shutil.copy2(src / "figs.js", OUT / f"figs-{sid}.js")
        figs = ("lab.js", f"figs-{sid}.js")
    page(f"{sid}-summary.html", f'{s["short"]} summary', f"""<div class="with-toc"><nav class="toc" aria-label="Contents"><ol>{toc}</ol></nav>
<article class="notes"{lang}><h1>{esc(s["name"])}</h1>{bar()}<div class="lead">{lead}</div>{secs}</article></div>
{data(info | {"questions": quiz}, "data")}""", sid, "-summary", ("katex/katex.min.js", "math.js", "quizcore.js", *figs, "study.js"))

    # formula sheet: the same boxes as the PDF, as a page
    if (src / "sheet.html").exists():
        body, pdf = (src / "sheet.html").read_text(encoding="utf-8"), ""
        if (src / "formula-sheet.pdf").exists():
            shutil.copy2(src / "formula-sheet.pdf", OUT / "media" / sid / f"{sid}-formula-sheet.pdf")
            n = len(re.findall(r'<section class="face"', body))
            pdf = f'<p><a class="btn" href="media/{sid}/{sid}-formula-sheet.pdf">{f"Para imprimir ({n} caras A4, PDF)" if es else f"Print version ({n} A4 sides, PDF)"}</a></p>'
        body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
        body = re.sub(r"\$\$(.+?)\$\$", lambda m: f'<div class="fx"><span class="math" data-display="1">{esc(html.unescape(m[1].strip()))}</span></div>', body, flags=re.S)
        body = re.sub(r"\$([^$]+?)\$", lambda m: f'<span class="math" data-display="0">{esc(html.unescape(m[1].strip()))}</span>', body)
        body = re.sub(r'<section class="face" title="([^"]*)"[^>]*>', r'<h2 class="face">\1</h2>', body).replace("</section>", "")
        body = re.sub(r'(<div class="box[^"]*" data-topic="([^"]*)"[^>]*>\s*<h2>)(.*?)</h2>',
                      lambda m: f'{m[1]}<a href="{sid}-summary.html#{m[2]}">{"Resumen" if es else "Summary"}</a>{m[3]}</h2>', body, flags=re.S)
        body = body.replace("<table", '<div class="tablewrap"><table').replace("</table>", "</table></div>")
        page(f"{sid}-formulas.html", f'{s["short"]} formulas', f"""<article class="notes wide" data-kind="formulas"{lang}><h1>{esc(s["name"])}: {"formulario" if es else "formula sheet"}</h1>{pdf}{bar()}
<div class="sheet">{body}</div></article>
{data(info | {"questions": []}, "data")}""", sid, "-formulas", ("katex/katex.min.js", "math.js", "quizcore.js", "study.js"))

    # videos, always in the order of their numbers
    num = lambda v: int(v["id"].split("-")[1])
    meta["videos"].sort(key=num)
    total = sum(v["minutes"] for v in meta["videos"])
    lst, split = "", num(more["videos"][0]) if more["videos"] else None
    if split:
        lst = '<h3 class="part">Theory</h3>'
    lst += '<ol class="videos">'
    for v in meta["videos"]:
        if num(v) == split:
            lst += f'</ol><h3 class="part">Your assignments</h3><ol class="videos" start="{split}">'
        tl = " · ".join(f'<a href="{sid}-summary.html#{t}">{esc(anchor[t])}</a>' for t in v["topics"])
        lst += (f'<li id="{v["id"]}" data-id="{v["id"]}"><button type="button" class="pick"><img src="{v["poster"]}" alt="" width="1280" height="720" loading="lazy">'
                f'<span><b>{v["id"].split("-")[1]}. {esc(v["title"])}</b><small>{v["minutes"]:.0f} min<span class="seen"></span></small></span></button>'
                f'<p class="vt">Notes: {tl}</p></li>')
    first = meta["videos"][0]
    count = f'{len(meta["videos"])}{f" of {meta['draft']}" if meta.get("draft") else ""} videos'
    rows = "".join(f'<li><b>{esc(anchor[t["id"]])}</b>{" <span class=tag>review</span>" if t["status"] == "review" else ""}<br><small>{esc(t["why"])}</small></li>'
                   for t in meta["topics"])
    page(f"{sid}.html", f'{s["short"]} · {s["name"]}', f"""<h1>{esc(s["name"])} <small>{s["code"]}</small></h1>
<dl class="facts"><div><dt>Exam</dt><dd>{nice_date(ex["date"])}, {exam_time(ex)}, {esc(ex["room"])}</dd></div>
<div><dt>Weight</dt><dd>{esc(ex["weight"])}</dd></div><div><dt>Allowed</dt><dd>{esc(meta["allowed"])}</dd></div></dl>
<div class="watch"><div class="player"><video id="video" controls preload="metadata" playsinline poster="{first["poster"]}"></video>
<div class="bar"><h2 id="vtitle"></h2><div class="speed" role="group" aria-label="Speed"></div></div><ol id="chapters" class="chapters"></ol></div>
<div><h2 class="listhead">{count}, {total:.0f} minutes</h2>{lst}</ol></div></div>
<details class="scope"><summary>What is covered, and why</summary><ul>{rows}</ul></details>
{data({"subj": sid, "lang": meta.get("lang", "en"), "videos": meta["videos"]}, "data")}""", sid, "", ("video.js",))

    # quiz
    page(f"{sid}-quiz.html", f'{s["short"]} quiz', f"""<h1>{esc(s["name"])} quiz</h1><div id="quiz"><noscript>The quiz needs JavaScript.</noscript></div>
{data(info | {"questions": quiz}, "data")}""", sid, "-quiz", (("katex/katex.min.js",) if meta.get("rich") else ()) + ("quizcore.js", "quiz.js"))
    return {"count": count, "minutes": round(total), "questions": len(quiz), "ids": [q["id"] for q in quiz],
            "vids": [v["id"] for v in meta["videos"]], "topics": [t["id"] for t in meta["topics"]], "sheet": (src / "sheet.html").exists(), "exam": ex, "poster": first["poster"]}


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SRC, OUT)
    cards, info = "", {}
    for sid, s in SUBJECTS.items():
        head = f'<p class="when"><b>{nice_date(s["date"])}</b> <span class="days" data-date="{s["date"]}"></span></p><h2>{esc(s["name"])} <small>{s["short"]} · {s["code"]}</small></h2>'
        if (CONTENT / sid / "meta.json").exists():
            r = info[sid] = subject_pages(sid)
            cards += (f'<li data-subj="{sid}" style="--accent:{s["color"]}">{head}<p>{exam_time(r["exam"]).capitalize()}, {esc(r["exam"]["room"])}. {esc(r["exam"]["weight"].rstrip("."))}.</p>'
                      f'<p class="go"><a class="btn" href="{sid}.html">{r["count"]}, {r["minutes"]} min</a><a class="btn alt" href="{sid}-summary.html">Summary</a>'
                      + (f'<a class="btn alt" href="{sid}-formulas.html">Formulas</a>' if r["sheet"] else "") +
                      f'<a class="btn alt" href="{sid}-quiz.html">{r["questions"]} questions</a></p><p class="progress" data-subj="{sid}"></p></li>')
        else:
            cards += f'<li class="soon" data-subj="{sid}" style="--accent:{s["color"]}">{head}<p>In preparation.</p></li>'
    page("index.html", "MUEA finals, January 2027", f"""<h1>Finals, January 2027</h1>
<p class="intro">Videos, an interactive summary, a formula sheet and a quiz for each subject with a January final or oral defence. Progress is kept in this browser only.</p>
<ol class="cards">{cards}</ol>
{data({k: {"ids": v["ids"], "vids": v["vids"], "topics": v["topics"]} for k, v in info.items()}, "data")}""", scripts=("home.js",))
    (OUT / ".nojekyll").write_text("")
    size = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file()) / 1e6
    old = ROOT / "_site.old"
    shutil.rmtree(old, ignore_errors=True)
    if SITE.exists():
        SITE.rename(old)
    OUT.rename(SITE)
    shutil.rmtree(old, ignore_errors=True)
    print(f"built {len(info)} subjects into {SITE}, {size:.0f} MB")


if __name__ == "__main__":
    main()
