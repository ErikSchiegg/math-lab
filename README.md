# Math Lab

Interaktive, kostenlose Offline-Mathe-Trainer im Stil der Schweizer Mittelschul-Referenz (DMK/DPK „Formeln und Tafeln“) — direkt im Browser, ohne Tracking, ohne Installation.

Interactive, free offline math trainers inspired by the Swiss secondary-school reference (DMK/DPK “Formulas and Tables”) — right in your browser, no tracking, no installation.

**Live:** [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/)

---

## Deutsch

### Enthaltene Trainer

| Modul | Datei | Themen |
| :--- | :--- | :--- |
| Bruchrechnen | `bruch-trainer.html` | Kürzen, Erweitern, Addieren, Subtrahieren, Multiplizieren und Dividieren mit Brüchen |
| Dreisatz | `dreisatz-trainer.html` | Proportionale und umgekehrt proportionale Zuordnungen in Alltagsaufgaben |
| Algebra | `algebra-trainer.html` | Terme umformen, Klammern auflösen, binomische Formeln, Faktorisieren, Gleichungen |
| Potenzen & Wurzeln | `potenzen-wurzeln-trainer.html` | Potenzgesetze, Vorzeichen-Fallen, Zehnerpotenzen, teilweises Wurzelziehen, rationale Exponenten, Nenner rational machen |
| Mittelwerte | `mittelwerte-trainer.html` | Arithmetisches, geometrisches, harmonisches und quadratisches Mittel ($H \le G \le A \le Q$) mit Textaufgaben |
| Zahlenbereiche & Induktion | `zahlenbereiche-induktion-trainer.html` | Vollständige Induktion (Domino-Prinzip), algebraische Eigenschaften von $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$ sowie Ausblick auf $\mathbb{C}$ |

### Funktionen
- **Single-File-HTML:** Jeder Trainer besteht aus einer einzelnen HTML-Datei ohne externe Abhängigkeiten oder CDNs.
- **Grundlagen & Schnellcheck:** Anschauliche Theorie nach DMK/DPK mit Beispielen und interaktivem Quiz zu typischen Stolperfallen.
- **Adaptives Training:** 5 ansteigende Schwierigkeitsstufen mit automatischer Anpassung (5 Richtige in Folge → Stufe auf, 3 Falsche in Folge → Stufe ab).
- **3-stufiges Tippsystem:** Von der Grundidee über den Ansatz bis zum kompletten Lösungsweg.
- **Mehrsprachig:** Deutsch und Englisch eingebaut, eigene Sprachpakete lassen sich per JSON importieren und als Vorlage exportieren.
- **Datenschutz:** Keine Cookies, keine Tracker, kein Server-Upload. Der Lernfortschritt bleibt ausschliesslich lokal im Browser (`localStorage`).

### Lokal nutzen
Repository herunterladen oder klonen und `index.html` (oder eine beliebige `*-trainer.html`) direkt im Browser öffnen — es wird kein Webserver benötigt.

---

## English

### Included Trainers

| Module | File | Topics |
| :--- | :--- | :--- |
| Fractions | `bruch-trainer.html` | Reducing, expanding, adding, subtracting, multiplying, and dividing fractions |
| Rule of Three | `dreisatz-trainer.html` | Direct and inverse proportions in everyday word problems |
| Algebra | `algebra-trainer.html` | Simplifying expressions, expanding brackets, binomial formulas, factoring, equations |
| Powers & Roots | `potenzen-wurzeln-trainer.html` | Power laws, sign traps, powers of ten, partial root extraction, rational exponents, rationalizing denominators |
| Means | `mittelwerte-trainer.html` | Arithmetic, geometric, harmonic, and quadratic means ($H \le G \le A \le Q$) with word problems |
| Number Sets & Induction | `zahlenbereiche-induktion-trainer.html` | Mathematical induction (domino principle), algebraic properties of $\mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{R}$, and an outlook on $\mathbb{C}$ |

### Features
- **Single-file HTML:** Each trainer is a standalone HTML file with zero external dependencies or CDNs.
- **Basics & Quick Check:** Clear theory based on DMK/DPK with examples and an interactive quiz on common traps.
- **Adaptive Training:** 5 progressive difficulty levels with automatic adjustment (5 correct in a row → level up, 3 wrong in a row → level down).
- **3-Stage Hint System:** From the core principle over the setup to the complete solution path.
- **Multilingual:** Built-in German and English, plus custom JSON language pack import and template export.
- **Privacy:** No cookies, no trackers, no server uploads. Progress is stored exclusively locally in your browser (`localStorage`).

### Local Use
Download or clone the repository and open `index.html` (or any `*-trainer.html`) directly in your browser — no web server required.