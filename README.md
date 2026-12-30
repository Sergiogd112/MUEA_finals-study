# MUEA finals, January 2027

Unofficial study site for five subjects of the MUEA master at ESEIAAT-UPC: narrated videos (1080p), an interactive summary, a printable formula sheet and a quiz for each.
The explanations, figures and questions are original. Page references point to the course files, which are not included.

## Build

    pip install -r requirements.txt
    python build.py        # writes _site/, which can be opened straight from disk

`content/<subject>/` holds `meta.json`, `quiz.json`, `summary.md` and `videos/`. A subject without `meta.json` shows as in preparation.

KaTeX is bundled in `src/katex` under its MIT licence.

The narration of the videos is synthetic speech: Built with Fish Audio (Drama 3). The voices are invented and imitate nobody.
