# Klänge und Stimme neu erzeugen

Die App spielt fertige Audiodateien ab:

- `klang/` – Instrumente und Geräusche (Quellen und Lizenzen in `klang/LIZENZ.md`)
- `stimme/` – Texte der Vorlagen mit der Thorsten-Stimme; `js/voice.js` ordnet Text → Datei zu

Eigene Texte spricht die Gerätestimme – oder eine eigene Aufnahme pro Seite.

## Einrichten (einmal)

```bash
python3 -m venv venv
./venv/bin/pip install piper-tts numpy soundfile
curl -LO https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/high/de_DE-thorsten-high.onnx
curl -LO https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/thorsten/high/de_DE-thorsten-high.onnx.json
```

## Klänge

```bash
./venv/bin/python scripts/klaenge.py . ./klang-cache
```

Lädt die Aufnahmen (VCSL, Wikimedia Commons), schneidet sie zu und legt sie als `.m4a` in `klang/`.
Andere Aufnahme gewünscht: Eintrag in `CLIPS` in `scripts/klaenge.py` ändern und neu ausführen.

## Stimme

Nötig, wenn Texte in `js/content.js` geändert werden. Vorhandene Dateien werden übersprungen,
nicht mehr benötigte gelöscht.

```bash
./venv/bin/python scripts/stimme.py . de_DE-thorsten-high.onnx 1.15
```

Meldet Piper „Error processing file … phontab“, liegt der Ordner zu tief. Dann die Sprachdaten
an einen kurzen Ort kopieren und angeben:

```bash
cp -R venv/lib/python3.*/site-packages/piper_tts/espeak-ng-data /tmp/
ESPEAK_DATA_DIR=/tmp/espeak-ng-data ./venv/bin/python scripts/stimme.py . de_DE-thorsten-high.onnx 1.15
```

Danach die Versionsnummer erhöhen (`?v=…` in `index.html`, `VERSION` in `sw.js`).

## Geräusche der Geschichten

Zusätzlich zu den Paketen `numpy` und `soundfile` wird `av` gebraucht (liest auch Ogg-Dateien, die
`soundfile` nicht öffnen kann):

```bash
./venv/bin/pip install av
./venv/bin/python scripts/geraeusche.py . klang-cache
```

Andere Aufnahme gewünscht: Eintrag in `CLIPS` in `scripts/geraeusche.py` ändern (nur gemeinfreie oder CC0-Aufnahmen),
Name auch in `GERAEUSCHE` in `js/klang.js` eintragen, danach die Versionsnummer erhöhen.

### Sprechstile

In `scripts/stimme.py` steht eine Liste `STYLES`: Für Sätze, die auf ein Muster passen, gelten eigenes Tempo,
eine eigene Tonhöhe (in Halbtönen) und eine eigene Betonungs-Variation. So sprechen z. B. die Fee höher, die
Schneekönigin und der Butt tiefer und langsamer. Neue Geschichten: Muster ergänzen, `stimme.py` ausführen,
Versionsnummer erhöhen. Zusätzlich wird `scipy` gebraucht (`pip install scipy`).
