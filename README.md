# Math Lab Kids

**Live:** [https://erikschiegg.github.io/math-lab-kids/](https://erikschiegg.github.io/math-lab-kids/)

<img src="Dodecahedron.svg" alt="math-lab-kids Dodecahedron" width="1200" height="1200">

Free, ad-free, offline-ready math trainers built as single-file HTML apps — inspired by the Swiss secondary-school reference (*DMK/DPK Formeln und Tafeln*). Runs entirely in the browser with no trackers, cookies, or backend.

## Licensing & Usage

- **For private individuals:** Everyone can use **math-lab-kids** completely free of charge. If you would like to, as a private individual you can voluntarily equip a class in a low-income country with math-lab-kids for **29 CHF** ("Sponsor a Class").
- **For commercially operating schools:** Only commercially operating schools are required to pay a **one-time license fee per student** — see the price table in [pricing.html](https://erikschiegg.github.io/math-lab-kids/pricing.html) (based on purchasing power, following the PPP principle).

**"Sponsor a Class" — sample letters for low-income countries** (to be passed on to NGOs, Rotary/Lions clubs, and funding committees):

- 🇩🇪 [Musterbrief Finanzierung für finanzschwache Länder (DE, PDF)](ppp_financing_letters/Musterbrief%20Finanzierung%20f%C3%BCr%20finanzschwache%20L%C3%A4nder.pdf)
- 🇬🇧 [Sample Letter: Funding for Low-Income Countries (EN, PDF)](ppp_financing_letters/Sample%20Letter%20Funding%20for%20Low-Income%20Countries.pdf)
- 🇫🇷 [Lettre type Financement pour les pays à faibles revenus (FR, PDF)](ppp_financing_letters/Lettre%20type%20Financement%20pour%20les%20pays%20%C3%A0%20faibles%20revenus.pdf)

All pages are indexed via [`sitemap.xml`](sitemap.xml); crawler rules are documented in [`robots.txt`](robots.txt).

## Key Features

- **Multilingual by design (8 languages):** Built-in German and English plus downloadable JSON packs for French, Italian, Spanish, Ukrainian, Portuguese (Brazil), and Japanese. Language selection carries across modules via URL parameter (`?lang=`) and `localStorage`.
- **Easy community translations:** Download the full English template (`lang/all-en-template.json`) together with `TRANSLATION_GUIDE.txt` (including a ready-to-use AI prompt) and install custom language files directly in the browser.
- **Playful, adaptive didactics:** Clear fundamentals with inline SVG diagrams, quick-check quizzes, a 3-stage hint system (strategy → first step → solution path), offline Web Audio sound feedback, daily challenges, streaks, and badges. Progress automatically adapts levels up and down.
- **Teacher Mode (printable worksheets):** Generate clean, black-on-white print/PDF worksheets with selectable topics, difficulty levels, task counts, optional name/date lines, and a separate answer sheet on page 2.
- **Mathe-Tetris arcade framework (`mathe-tetris.js`):** A retro-arcade math game integrated into all 19 trainer modules — falling pieces with math tasks, adaptive speed, combos, and Web-Audio sfx. Teachers can import their own task packs as `.json` files.
- **Privacy first:** All progress and settings stay strictly local in your browser (`localStorage`).

## Modules (21)

Listed in recommended learning order (as in the app sidebar):

| # | Module | File | Topics |
|---|--------|------|--------|
| 1 | Grundlagen / Basics | `grundlagen-trainer.html` | Place value, + − × ÷, times-table sprint, number line |
| 2 | Bruchrechnen / Fractions | `bruch-trainer.html` | Reduce, expand, add, subtract, multiply, divide fractions |
| 3 | Dreisatz / Rule of Three | `dreisatz-trainer.html` | Direct & inverse proportion |
| 4 | Prozent / Percents | `prozent-trainer.html` | G · W · p %, discount, VAT, compound interest, debt repayment |
| 5 | Flächen & Volumen / Areas & Volumes | `flaechen-volumen-trainer.html` | Perimeter, area, surface, volume, unit conversion |
| 6 | Dreiecke & Pythagoras / Triangles & Pythagoras | `dreiecke-pythagoras-trainer.html` | Angle sums, altitude & leg theorems, Pythagoras, 5 levels |
| 7 | Trigonometrie / Trigonometry | `trigonometrie-trainer.html` | sin/cos/tan, SOH-CAH-TOA, unit circle, triangle surveying |
| 8 | Erweiterte Trigonometrie / Trigonometry II | `trigonometrie-2-trainer.html` | Radians, exact values, law of sines & cosines, addition & double-angle theorems |
| 9 | Algebra | `algebra-trainer.html` | Terms, equations, linear equation systems |
| 10 | Potenzen & Wurzeln / Powers & Roots | `potenzen-wurzeln-trainer.html` | Power laws, rational exponents, root extraction |
| 11 | Mittelwerte / Means | `mittelwerte-trainer.html` | H ≤ G ≤ A ≤ Q, median, mode, quartiles |
| 12 | Zahlenbereiche & Induktion / Number Sets & Induction | `zahlenbereiche-induktion-trainer.html` | ℕ ℤ ℚ ℝ ℂ, proof by induction |
| 13 | Koordinaten, Vektoren & Matrizen / Coordinates, Vectors & Matrices | `koordinaten-vektoren-matrizen-trainer.html` | 2D/3D coordinates, vectors, dot product, 2×2 matrices |
| 14 | Primzahlen / Prime Numbers | `primzahlen-trainer.html` | Sieve of Eratosthenes, prime factorisation, GCD/LCM, mini-RSA |
| 15 | Fehler-Finder / Error Finder | `fehler-finder-trainer.html` | Spot & fix mistakes in fractions, percents, terms, powers |
| 16 | Binome & quadratische Gleichungen / Binomials & Quadratic Equations | `binom-quadratisch-trainer.html` | Binomial formulas, discriminant, quadratic formula |
| 17 | Griechische Symbole / Greek Symbols | `griechisch-symbole-trainer.html` | The 24 Greek letters of mathematics |
| 18 | Funktionen & Pre-Calculus / Functions & Pre-Calculus | `funktionen-trainer.html` | Function concept, vertical line test, linear/quadratic/exp/log functions, asymptotes |
| 19 | Folgen, Reihen & Komplexe Zahlen / Sequences, Series & Complex Numbers | `folgen-komplex-trainer.html` | Arithmetic & geometric sequences, convergence, complex numbers, de Moivre |
| 20 | Stochastik / Probability & Statistics | `stochastik-trainer.html` | Combinatorics, binomial theorem, Laplace probability, tree diagrams, expected value, variance |
| 21 | Lernen lernen & Gedächtnistricks / Learn to Learn & Memory Tricks | `lernen-lernen-trainer.html` | Memory palace, active recall, Feynman, Pomodoro, chunking, mnemonics |

## Mathematical Conventions (Swiss DMK/DPK)

- **Natural numbers:** ℕ = {1, 2, 3, …} — following the Swiss DMK/DPK convention, ℕ starts at 1.
- **Square root:** √x denotes the non-negative principal root.
- **Angles & notation:** all modules follow the style of the Swiss *DMK/DPK Formeln und Tafeln* (*Formulas and Tables*) reference.

## Usage

Open the live link above, or clone the repo and serve it locally (required so browsers can fetch the `./lang/*.json` files):

(run the command in a terminal, it starts a local web server in the background)

```bash
python3 -m http.server 8000
```

## Sponsor the project

Help keeping the lights on for more free learning tools.

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/ErikSchiegg)
