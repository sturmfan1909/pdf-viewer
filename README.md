# PDF-Viewer

Schlanker PDF-Viewer zum Lesen, Markieren und Kommentieren – als installierbare Web-App für Windows, macOS und Linux.
Alles läuft lokal im Browser: PDF-Dateien werden **nicht hochgeladen**, auch nicht für die Texterkennung.

**Direkt starten:** https://sturmfan1909.github.io/pdf-viewer/

## Funktionen

### Lesen und Navigieren
- Zoom per Schaltflächen oder Strg+Mausrad, Voreinstellungen **Breite** (Seitenbreite) und **Höhe** (ganze Seite sichtbar); die Einstellung passt sich beim Ändern der Fenstergröße an
- **Miniaturansichten** in der linken Seitenleiste; ein Klick springt zur Seite, die aktuelle Seite ist hervorgehoben
- **Suche** im Dokument mit Trefferzähler (Enter: nächster, Umschalt+Enter: vorheriger Treffer)
- **Lesemodus**: Normal, Sepia oder Dunkel (invertiert) – betrifft nur die Anzeige, nicht Druck und Datei
- Text auswählen und kopieren, Auswahl rastet auf ganze Wörter ein

### Markieren und Kommentieren
- **Hervorheben, Unterstreichen, Durchstreichen** – die Markierung beginnt immer am Wortanfang und endet am Wortende (wie in Adobe Acrobat); Doppelklick markiert ein einzelnes Wort; ausgewählter Text kann nachträglich mit H, U oder S markiert werden
- Frei wählbare **Farben** samt Deckkraft; vier Lieblingsfarben je Palette (helle Markierfarben bzw. kräftige Stift- und Textfarben), per Rechtsklick mit einer eigenen Farbe belegbar
- **Kommentare** zu jeder Markierung und frei platzierbare **Notizen**
- **Stift** zum freien Zeichnen mit wählbarer Strichstärke
- **Textfelder**, um Text im PDF zu ergänzen – Schriftgröße und Farbe wählbar, verschieb- und in der Breite veränderbar
- Rechte Seitenleiste mit allen Anmerkungen: anspringen, Farbe ändern, Kommentar bearbeiten, löschen
- Rückgängig und Wiederholen für alle Änderungen
- Vorhandene Markierungen, Notizen, Zeichnungen und Textfelder (z. B. aus Acrobat) werden angezeigt und sind bearbeitbar

### Lesezeichen
- Vorhandene Lesezeichen als aufklappbarer Baum, ein Klick springt zur Stelle
- Neues Lesezeichen für die aktuelle Stelle (Strg+B); ausgewählter Text wird als Name übernommen
- Umbenennen (Doppelklick oder F2), Löschen (Entf), Ordnen und Verschachteln per Drag & Drop

### Texterkennung (OCR)
- Erkennt Text in eingescannten Seiten (Deutsch und Englisch) – für alle Seiten ohne Text oder nur die aktuelle Seite
- Erkannter Text lässt sich sofort markieren, durchsuchen und kopieren
- Beim Speichern wird eine unsichtbare Textebene über das Scanbild gelegt (wie bei Acrobat „Text erkennen“)
- Die Sprachdaten (ca. 8 MB) werden beim ersten Einsatz geladen und stehen danach offline zur Verfügung

### Dokumente und Fenster
- **Mehrere Dokumente in Tabs**, jeweils mit eigenen Anmerkungen, Lesezeichen, Suchergebnissen, Rückgängig-Verlauf und Scrollposition
- Tabs per Drag & Drop **umsortieren**, **in ein eigenes Fenster ziehen** oder **in ein anderes Fenster verschieben**; alternativ über das Rechtsklick-Menü am Tab – ungespeicherte Änderungen wandern mit
- Öffnen über den Datei-Dialog (auch mehrere Dateien), Drag & Drop oder Doppelklick im Dateimanager (nach Installation als App)
- **Zuletzt geöffnete Dateien** (bis zu 15) im Menü und auf dem Startbildschirm
- Ungespeicherte Änderungen werden im Tab angezeigt; vor dem Schließen fragt die App nach

### Speichern und Drucken
- **Speichern** direkt in die Originaldatei (Strg+S) oder **Speichern unter** – Markierungen, Kommentare, Zeichnungen, Textfelder und Lesezeichen werden als normale PDF-Elemente gespeichert und sind in Adobe Acrobat und anderen Programmen sichtbar und bearbeitbar
- **Drucken** (Strg+P) nur des PDFs samt aller aktuellen Anmerkungen, ohne die Oberfläche der App

### Oberfläche
- Dunkle Werkzeug- und Seitenleisten, heller Seitenbereich
- Werkzeugleiste mit Symbolen (Beschreibung und Tastenkürzel beim Darüberfahren), einzeilig ab ca. 1280 Pixel Fensterbreite
- Seitenleisten links und rechts ein-/ausblendbar und in der Breite veränderbar (Doppelklick auf den Rand: Standardbreite)
- Funktioniert nach dem ersten Laden auch offline

## Tastenkürzel

| Kürzel | Funktion |
|---|---|
| V / H / U / S | Auswählen / Hervorheben / Unterstreichen / Durchstreichen |
| N / P / T | Notiz / Stift / Textfeld |
| Strg+O / Strg+S / Strg+Umschalt+S | Öffnen / Speichern / Speichern unter |
| Strg+P | Drucken |
| Strg+F | Suchen |
| Strg+B | Lesezeichen anlegen |
| Strg+Z / Strg+Y | Rückgängig / Wiederholen |
| Strg + / Strg − / Strg+Mausrad | Zoom |
| Entf | Ausgewählte Anmerkung bzw. ausgewähltes Lesezeichen löschen |
| F2 | Lesezeichen umbenennen |
| Esc | Auswahl aufheben, zurück zum Auswahlwerkzeug |

## Installation als App (Chrome oder Edge)

1. https://sturmfan1909.github.io/pdf-viewer/ öffnen und in der Adressleiste auf das Installieren-Symbol klicken
   (Chrome: Menü ⋮ → „Streamen, speichern und teilen“ → „Seite als App installieren“; Edge: „Apps“ → „Diese Website als App installieren“).
2. Als Standardprogramm für PDF festlegen:
   - **Windows:** Rechtsklick auf eine PDF → „Öffnen mit“ → „Andere App auswählen“ → PDF-Viewer → „Immer“
   - **macOS:** PDF auswählen → Cmd+I → „Öffnen mit“: PDF-Viewer → „Alle ändern“
   - **Ubuntu:** Rechtsklick auf eine PDF → „Öffnen mit …“ → PDF-Viewer → „Immer verwenden“
3. Beim ersten Öffnen bzw. Speichern fragt Chrome einmal um Erlaubnis für den Dateizugriff.

Updates werden automatisch übernommen (spätestens nach dem zweiten Start der App).

## Hinweise und Grenzen

- Vorhandenen Text im PDF zu ändern ist nicht vorgesehen; Ergänzungen erfolgen über Textfelder.
- Textfelder verwenden die PDF-Standardschrift Helvetica: Umlaute, ß, €, „“ und – funktionieren, seltene Sonderzeichen werden durch „?“ ersetzt.
- Beim Speichern wird die Datei neu geschrieben – eine elektronische Signatur wird dadurch ungültig. Signierte PDFs am besten als Kopie bearbeiten.
- Gedruckt wird mit 200 dpi (über 60 Seiten: 150 dpi).
- Die Texterkennung liefert bei sauberen, maschinengeschriebenen Scans sehr gute Ergebnisse, bei schlechten Scans oder Handschrift deutlich schwächere.
- Direktes Speichern in die Originaldatei, die Liste der zuletzt geöffneten Dateien und das Öffnen per Doppelklick benötigen Chrome oder Edge. In anderen Browsern wird beim Speichern eine Kopie heruntergeladen.

## Bibliotheken

[PDF.js](https://github.com/mozilla/pdf.js) (Apache-2.0), [pdf-lib](https://github.com/Hopding/pdf-lib) (MIT), [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0) mit Sprachdaten aus [tessdata_best](https://github.com/tesseract-ocr/tessdata_best) (Apache-2.0).
