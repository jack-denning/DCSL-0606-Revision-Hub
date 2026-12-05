# 0606 Revision Hub

Learning booklets with automatic answer checking for Cambridge IGCSE Additional Mathematics (0606).

Open `index.html` (the hub) to see every topic and your progress. Each booklet opens in `booklet.html?t=<id>`.

## Folders

| Path | What it holds |
| --- | --- |
| `index.html` | The hub: topic list, progress bars, "pick up where you left off" |
| `booklet.html` | The page every booklet uses |
| `topics.js` | The list of topics; fill in `file` and `pdf` to switch a topic on |
| `shared/` | Answer checking (`engine.js`), page behaviour (`ui.js`), styles, KaTeX maths fonts |
| `booklets/` | One file per booklet: questions, answers, hints, worked examples |
| `pdfs/` | The printable learning booklets |

## Adding a booklet

1. Upload its file to `booklets/` and its PDF to `pdfs/`.
2. In `topics.js`, fill in `file` and `pdf` on that topic's line.
3. Change `SITE_VERSION` in `topics.js` to today's date, so browsers fetch the new files.

Don't reorder or remove questions in a booklet students are already using: saved answers are matched to questions by position.

## Progress

Answers and progress are saved in each student's browser (`localStorage` keys starting `0606-`). Nothing is sent anywhere.
