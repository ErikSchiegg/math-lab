# Math Lab

**Live:** [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/)

![Falling Numbers](fallingnumbers.gif)

Free, ad-free, offline-ready math trainers built as single-file HTML apps — inspired by the Swiss secondary-school reference (*DMK/DPK Formeln und Tafeln*). Runs entirely in the browser with no trackers, cookies, or backend.

## Key Features

- **Multilingual by design (8 languages):** Built-in German and English plus downloadable JSON packs for French, Italian, Spanish, Ukrainian, Portuguese (Brazil), and Japanese. Language selection carries across modules via URL parameter (`?lang=`) and `localStorage`.
- **Easy community translations:** Download the full English template (`lang/all-en-template.json`) together with `TRANSLATION_GUIDE.txt` (including a ready-to-use AI prompt) and install custom language files directly in the browser.
- **Playful, adaptive didactics:** Clear fundamentals with inline SVG diagrams, quick-check quizzes, a 3-stage hint system (strategy → first step → solution path), offline Web Audio sound feedback, daily challenges, streaks, and badges. Progress automatically adapts levels up and down.
- **Teacher Mode (printable worksheets):** Generate clean, black-on-white print/PDF worksheets with selectable topics, difficulty levels, task counts, optional name/date lines, and a separate answer sheet on page 2.
- **Privacy first:** All progress and settings stay strictly local in your browser (`localStorage`).

## Topics (19 Modules)

- **Primary & Foundations:** Basics (`+ − × ÷`, place value, modulo, `|x|`), Fractions
- **Lower Secondary:** Rule of Three, Percents, Areas & Volumes, Error Finder, Triangles & Pythagoras, Trigonometry
- **Advanced / High School:** Algebra, Powers & Roots, Means (`H ≤ G ≤ A ≤ Q`), Number Sets & Induction, Coordinates, Vectors & Matrices, Prime Numbers, Binomials & Quadratic Equations, Functions & Pre-Calculus, Greek Symbols, Trigonometry II
- **Learning & Memory:** Learn to Learn & Memory Tricks – picture stories, Roman loci palace, active recall, Feynman, Pomodoro, chunking & mnemonics

## Usage

Open the live link above, or clone the repo and serve it locally (required so browsers can fetch the `./lang/*.json` files):

(run the command in a terminal, it starts a local web server in the background)

```bash
python3 -m http.server 8000
```

## Sponsor the project

Help keeping the lights on for more free learning tools.

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/ErikSchiegg)
