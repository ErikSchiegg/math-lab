# Math Lab

Interactive, free offline math trainers inspired by the Swiss secondary-school reference (*DMK/DPK „Formeln und Tafeln“*) alongside primary-school fundamentals. Every module runs completely in your browser as a single self-contained HTML file — no dependencies, no CDNs, no cookies, and no tracking.

**Live Demo:** [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/)

---

## Features

- **Single-file architecture:** Each trainer is a standalone HTML5/CSS3/Vanilla JS file that works offline.
- **6 languages built in & auto-fetched:** German (`DE`), English (`EN`), French (`FR`), Italian (`IT`), Spanish (`ES`), and Ukrainian (`УКР`), plus JSON import/export to add custom language packs.
- **Adaptive 5-level training:** Automatically adjusts difficulty based on your performance (5 correct in a row → level up, 3 wrong in a row → level down).
- **3-stage hint system:** Progressive hints guide you from strategy/formula → approach with numbers → complete worked solution.
- **Quick-check quizzes & interactive widgets:** True/false quizzes on classic pitfalls plus visual helpers such as the place-value chart, dot array, interactive percent bar, and rectangle grid calculator.
- **Privacy first:** Progress is saved exclusively locally in your browser (`localStorage`). No data is ever transmitted.

---

## Available Trainers (10 Modules)

| Trainer | Topics | Live Link |
|---|---|---|
| **Basics** (`grundlagen-trainer.html`) | Place value, addition, subtraction, multiplication, division, dot array | [Open](https://erikschiegg.github.io/math-lab/grundlagen-trainer.html) |
| **Fractions** (`bruch-trainer.html`) | Reducing, expanding, adding, subtracting, multiplying, dividing fractions | [Open](https://erikschiegg.github.io/math-lab/bruch-trainer.html) |
| **Rule of Three** (`dreisatz-trainer.html`) | Direct & inverse proportions, everyday word problems | [Open](https://erikschiegg.github.io/math-lab/dreisatz-trainer.html) |
| **Percent** (`prozent-trainer.html`) | Base/value/rate (G, W, p %), discounts, markups, Swiss VAT (8.1 % / 2.6 %), simple interest | [Open](https://erikschiegg.github.io/math-lab/prozent-trainer.html) |
| **Areas & Volumes** (`flaechen-volumen-trainer.html`) | Plane figures, circle, solids, composite L-shapes, unit conversions (`m²`, `cm²`, `dm³ ↔ l`) | [Open](https://erikschiegg.github.io/math-lab/flaechen-volumen-trainer.html) |
| **Algebra** (`algebra-trainer.html`) | Simplifying terms, brackets, binomial formulas, factoring, equations | [Open](https://erikschiegg.github.io/math-lab/algebra-trainer.html) |
| **Powers & Roots** (`potenzen-wurzeln-trainer.html`) | Power laws, sign traps, powers of ten, partial roots, rational exponents | [Open](https://erikschiegg.github.io/math-lab/potenzen-wurzeln-trainer.html) |
| **Means** (`mittelwerte-trainer.html`) | Arithmetic, geometric, harmonic, and quadratic means (`H ≤ G ≤ A ≤ Q`) | [Open](https://erikschiegg.github.io/math-lab/mittelwerte-trainer.html) |
| **Number Sets & Induction** (`zahlenbereiche-induktion-trainer.html`) | Mathematical induction (domino principle), `ℕ, ℤ, ℚ, ℝ, ℂ` | [Open](https://erikschiegg.github.io/math-lab/zahlenbereiche-induktion-trainer.html) |
| **Error-Spotting** (`fehler-finder-trainer.html`) | Debugging worked examples across arithmetic, fractions, percent, algebra, powers & equations | [Open](https://erikschiegg.github.io/math-lab/fehler-finder-trainer.html) |

---

## Project Structure

```text
math-lab/
├── index.html                          # Overview / landing page
├── Logoohnetext.png                    # Xi logo (sidebar)
├── README.md                           # Project documentation (EN / DE)
├── *-trainer.html                      # 10 standalone trainer modules
└── lang/
    └── *-{fr,it,es,uk}.json            # Dynamically loaded language packs
```

## Usage & Local Offline Mode

1. **Online:** Visit [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/) and switch languages directly in the sidebar.
2. **Offline (single file):** Open any `*-trainer.html` directly in your browser. Built-in `DE` and `EN` work immediately; external languages (`FR`, `IT`, `ES`, `УКР`) can be installed manually via **“＋ Install language”** from the `lang/` folder or served via a local HTTP server (e.g. `python3 -m http.server`).

## Privacy & License

All progress, settings, and installed language packs remain strictly local in your browser (`localStorage`).

---
---

# Math Lab (Deutsch)

Interaktive, kostenlose Offline-Mathe-Trainer im Stil der Schweizer Mittelschul-Referenz (*DMK/DPK „Formeln und Tafeln“*) sowie Grundschul-Grundlagen. Jedes Modul läuft komplett im Browser als eigenständige Single-File-HTML-Datei — ohne Abhängigkeiten, ohne CDNs, ohne Cookies und ohne Tracking.

**Live-Demo:** [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/)

---

## Funktionen

- **Single-File-Architektur:** Jeder Trainer ist eine eigenständige HTML5/CSS3/Vanilla-JS-Datei und funktioniert komplett offline.
- **6 Sprachen integriert & automatisch nachgeladen:** Deutsch (`DE`), Englisch (`EN`), Französisch (`FR`), Italienisch (`IT`), Spanisch (`ES`) und Ukrainisch (`УКР`) — plus JSON-Import/Export für eigene Sprachpakete.
- **Adaptives 5-Stufen-Training:** Passt die Schwierigkeit automatisch an (5 Richtige in Folge → Stufe auf, 3 Falsche in Folge → Stufe ab).
- **3-stufiges Tippsystem:** Führt schrittweise von Strategie/Formel → Ansatz mit Zahlen → komplettem Lösungsweg.
- **Schnellcheck-Quiz & interaktive Widgets:** Wahr/Falsch-Fragen zu typischen Stolperfallen sowie anschauliche Helfer wie Stellenwerttafel, Punktfeld, Prozent-Balken und Rechteck-Rasterrechner.
- **Datenschutz zuerst:** Der Lernfortschritt wird ausschliesslich lokal im Browser (`localStorage`) gespeichert. Es werden keine Daten übertragen.

---

## Übersicht der 10 Trainer

| Trainer | Themen | Live-Link |
|---|---|---|
| **Grundlagen** (`grundlagen-trainer.html`) | Stellenwert, Plus, Minus, Mal, Geteilt, Punktfeld | [Öffnen](https://erikschiegg.github.io/math-lab/grundlagen-trainer.html) |
| **Bruchrechnen** (`bruch-trainer.html`) | Kürzen, Erweitern, Addieren, Subtrahieren, Multiplizieren, Dividieren | [Öffnen](https://erikschiegg.github.io/math-lab/bruch-trainer.html) |
| **Dreisatz** (`dreisatz-trainer.html`) | Proportionale & umgekehrt proportionale Zuordnungen, Alltagsaufgaben | [Öffnen](https://erikschiegg.github.io/math-lab/dreisatz-trainer.html) |
| **Prozentrechnung** (`prozent-trainer.html`) | Grundwert, Prozentwert, Prozentsatz (G, W, p %), Rabatt, Aufschlag, Schweizer MWST (8,1 % / 2,6 %), Zins | [Öffnen](https://erikschiegg.github.io/math-lab/prozent-trainer.html) |
| **Flächen & Volumen** (`flaechen-volumen-trainer.html`) | Ebene Figuren, Kreis, Körper, L-Formen, Einheiten umrechnen (`m²`, `cm²`, `dm³ ↔ l`) | [Öffnen](https://erikschiegg.github.io/math-lab/flaechen-volumen-trainer.html) |
| **Algebra** (`algebra-trainer.html`) | Terme umformen, Klammern, binomische Formeln, Faktorisieren, Gleichungen | [Öffnen](https://erikschiegg.github.io/math-lab/algebra-trainer.html) |
| **Potenzen & Wurzeln** (`potenzen-wurzeln-trainer.html`) | Potenzgesetze, Vorzeichen-Fallen, Zehnerpotenzen, teilweises Wurzelziehen, rationale Exponenten | [Öffnen](https://erikschiegg.github.io/math-lab/potenzen-wurzeln-trainer.html) |
| **Mittelwerte** (`mittelwerte-trainer.html`) | Arithmetisches, geometrisches, harmonisches und quadratisches Mittel (`H ≤ G ≤ A ≤ Q`) | [Öffnen](https://erikschiegg.github.io/math-lab/mittelwerte-trainer.html) |
| **Zahlenbereiche & Induktion** (`zahlenbereiche-induktion-trainer.html`) | Vollständige Induktion (Domino-Prinzip), `ℕ, ℤ, ℚ, ℝ, ℂ` | [Öffnen](https://erikschiegg.github.io/math-lab/zahlenbereiche-induktion-trainer.html) |
| **Fehler-Finder** (`fehler-finder-trainer.html`) | Debugging fertiger Musterrechnungen aus Grundlagen, Brüchen, Prozent, Algebra, Potenzen & Gleichungen | [Öffnen](https://erikschiegg.github.io/math-lab/fehler-finder-trainer.html) |

---

## Projektstruktur

```text
math-lab/
├── index.html                          # Übersichtsseite
├── Logoohnetext.png                    # Xi-Logo (Sidebar)
├── README.md                           # Projektdokumentation (EN / DE)
├── *-trainer.html                      # 10 eigenständige Trainer-Module
└── lang/
    └── *-{fr,it,es,uk}.json            # Dynamisch nachgeladene Sprachpakete
```

## Nutzung & Lokaler Offline-Betrieb

1. **Online:** Einfach [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/) öffnen und die Sprache direkt in der Sidebar umschalten.
2. **Offline (einzelne Datei):** Jede `*-trainer.html` kann direkt im Browser geöffnet werden. `DE` und `EN` sind eingebaut; externe Sprachen (`FR`, `IT`, `ES`, `УКР`) lassen sich über **„＋ Sprache installieren“** aus dem Ordner `lang/` laden oder über einen lokalen HTTP-Server (z. B. `python3 -m http.server`) automatisch beziehen.

## Datenschutz

Alle Fortschritte, Einstellungen und installierten Sprachpakete bleiben vollständig lokal in deinem Browser (`localStorage`).