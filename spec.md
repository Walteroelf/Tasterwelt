# Spec: Tasterwelt

**Ziel:** Mit jedem Tasterdruck passiert etwas (Ursache und Wirkung), auf dem iPad, auch offline.
**Für wen:** Kinder, Jugendliche und Erwachsene mit Taster; bedient und eingerichtet von der Lehrkraft.

## Darf nie passieren
- Daten gehen an einen fremden Server, auch nicht durch eine Import-Datei.
- Beobachtungen oder Sammlungen gehen ohne Nachfrage verloren.
- Der Taster bleibt nach einer Unterbrechung gesperrt.

## Reparaturen aus dem App-Check (Version 25) – fertig, wenn
1. Wird das Vorlesen unterbrochen (App im Hintergrund), zählt der nächste Druck wieder.
2. Eine gesicherte Beobachtungs-Datei lässt sich einlesen, zweimal einlesen erzeugt nichts doppelt.
3. Eine Fehlerseite des Servers ersetzt nie die gespeicherte App.
4. Nur Drücke, die etwas bewirken, stehen in der Beobachtung.
5. Nach dem Verlassen der Schneekugel spielt keine Melodie weiter.
6. Ein Druck während des Vorlesens startet die Sperrzeit nicht neu.
7. „Abbrechen“ im Editor fragt nach, wenn etwas geändert wurde – sonst nicht.
8. Jede Aufnahme darf 30 Sekunden dauern, auch die zweite.
9. Eine Import-Datei mit Internetadresse wird abgelehnt, ohne die Adresse aufzurufen.
10. Beim Aufdecken zählt kein Druck, solange noch vorgelesen wird, auch bei langen Texten. Nach einer Unterbrechung geht es weiter.

Tests: `tests/index.html` über einen lokalen Webserver im Browser öffnen (testet in einem eigenen Rahmen; nur lokal ausführen, legt kurz ein „Testkind“ an).
