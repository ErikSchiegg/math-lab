# Math Lab

**Interaktive, kostenlose Offline-Mathe-Trainer** im Stil der Schweizer Mittelschul-Referenz (DMK/DPK „Formeln und Tafeln“) sowie Grundschul-Grundlagen — direkt im Browser, ohne Installation, ohne Tracking.

**Live:** [https://erikschiegg.github.io/math-lab/](https://erikschiegg.github.io/math-lab/)

---

## Features

- **Single-File-HTML-Architektur:** Jeder Trainer ist eine eigenständige HTML-Datei — keine externen Abhängigkeiten, keine CDNs, kein Tracking, keine Cookies.
- **Lokaler Fortschritt & adaptives Level-System:** Der Lernstand wird per `localStorage` im Browser gespeichert. 5 Stufen mit automatischer Anpassung: **5 Richtige in Folge → Stufe auf, 3 Falsche in Folge → Stufe ab.**
- **3-stufiges Tippsystem:** Strategie → Ansatz → Lösungsweg, zusätzlich ein **Wahr/Falsch-Schnellcheck** zu typischen Stolperfallen.
- **Interaktive Visualisierungen:** z. B. Stellenwerttafel, Punktfeld, Gummibärchen-Verteiler und Prozent-Balken zum Mitschieben und Ausprobieren.
- **6 Sprachen:** Deutsch (**DE**), Englisch (**EN**), Französisch (**FR**), Italienisch (**IT**), Spanisch (**ES**) und Ukrainisch (**УКР**). DE & EN sind fest in den Trainern eingebaut; die übrigen Sprachen werden automatisch per `fetch` aus dem Ordner `./lang/` nachgeladen. Eigene Sprachpakete lassen sich als JSON **exportieren und importieren**.

## Die 9 Trainer

| Trainer | Datei | Themen | Live |
| :--- | :--- | :--- | :--- |
| Grundlagen | `grundlagen-trainer.html` | Stellenwert, Grundrechenarten, Einmaleins | [Öffnen](https://erikschiegg.github.io/math-lab/grundlagen-trainer.html) |
| Bruchrechnen | `bruch-trainer.html` | Kürzen, Erweitern, Addieren, Subtrahieren, Multiplizieren und Dividieren mit Brüchen | [Öffnen](https://erikschiegg.github.io/math-lab/bruch-trainer.html) |
| Dreisatz | `dreisatz-trainer.html` | Proportionale und antiproportionale Zuordnungen in Alltagsaufgaben | [Öffnen](https://erikschiegg.github.io/math-lab/dreisatz-trainer.html) |
| Prozentrechnung | `prozent-trainer.html` | G/W/p, Rabatt, Aufschlag, Schweizer MWST, Zins | [Öffnen](https://erikschiegg.github.io/math-lab/prozent-trainer.html) |
| Flächen & Volumen | `flaechen-volumen-trainer.html` | Perimeter, Flächen, Oberflächen, Volumina, Einheitenumrechnung | [Öffnen](https://erikschiegg.github.io/math-lab/flaechen-volumen-trainer.html) |
| Algebra | `algebra-trainer.html` | Terme umformen, Klammern auflösen, binomische Formeln, Faktorisieren, Gleichungen | [Öffnen](https://erikschiegg.github.io/math-lab/algebra-trainer.html) |
| Potenzen & Wurzeln | `potenzen-wurzeln-trainer.html` | Potenzgesetze, Vorzeichen-Fallen, Zehnerpotenzen, teilweises Wurzelziehen, rationale Exponenten | [Öffnen](https://erikschiegg.github.io/math-lab/potenzen-wurzeln-trainer.html) |
| Mittelwerte | `mittelwerte-trainer.html` | Arithmetisches, geometrisches, harmonisches und quadratisches Mittel (H ≤ G ≤ A ≤ Q) mit Textaufgaben | [Öffnen](https://erikschiegg.github.io/math-lab/mittelwerte-trainer.html) |
| Zahlenbereiche & Induktion | `zahlenbereiche-induktion-trainer.html` | Zahlenbereiche (ℕ, ℤ, ℚ, ℝ, ℂ) & vollständige Induktion (Domino-Prinzip) | [Öffnen](https://erikschiegg.github.io/math-lab/zahlenbereiche-induktion-trainer.html) |

## Ordnerstruktur & eigene Nutzung

```
math-lab/
├── index.html                              ← Startseite mit Kachel-Übersicht aller Trainer
├── grundlagen-trainer.html                 ← je Trainer eine eigenständige
├── bruch-trainer.html                         Single-File-HTML-Datei
├── dreisatz-trainer.html                      (ohne externe Abhängigkeiten)
├── prozent-trainer.html
├── flaechen-volumen-trainer.html
├── algebra-trainer.html
├── potenzen-wurzeln-trainer.html
├── mittelwerte-trainer.html
├── zahlenbereiche-induktion-trainer.html
├── Logoohnetext.png                        ← Logo-Asset ohne Schriftzug
└── lang/                                   ← externe Sprachpakete (JSON)
    ├── index-{fr,it,es,uk}.json            ← Übersetzungen der Startseite
    ├── grundlagen-{fr,it,es,uk}.json       ← je Trainer 4 Sprachen
    ├── bruch-{fr,it,es,uk}.json              (DE & EN sind fest im
    ├── dreisatz-{fr,it,es,uk}.json            jeweiligen HTML eingebaut)
    ├── prozent-{fr,it,es,uk}.json
    ├── flaechen-volumen-{fr,it,es,uk}.json
    ├── algebra-{fr,it,es,uk}.json
    ├── potenzen-wurzeln-{fr,it,es,uk}.json
    ├── mittelwerte-{fr,it,es,uk}.json
    └── zahlenbereiche-induktion-{fr,it,es,uk}.json
```

**Lokal nutzen:** Repository herunterladen oder klonen und `index.html` (oder eine beliebige `*-trainer.html`) direkt im Browser öffnen — für den Offline-Kernbetrieb wird kein Webserver benötigt. Auf einem lokalen Server oder auf GitHub Pages werden zusätzlich die externen Sprachpakete aus `lang/` automatisch per `fetch` nachgeladen (bei Aufruf via `file://` kann der Browser das aus Sicherheitsgründen blockieren — dann greifen die eingebauten DE/EN-Texte).

## Datenschutz & Lizenz

- **Datenschutz:** Alle Daten bleiben lokal im Browser (`localStorage`). Es gibt keine Cookies, keine Tracker und keinen Server-Upload — der Lernfortschritt verlässt dein Gerät nie.
- **Lizenz:** Die Trainer sind kostenlose, frei nutzbare Lernhilfen. Eine separate `LICENSE`-Datei befindet sich bisher nicht im Repository — ergänze sie bei Bedarf.