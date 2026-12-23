/* Tests im Browser, ohne Zusatzprogramme. Jeder Test steht für einen Satz aus spec.md. */
const wait = ms => new Promise(r => setTimeout(r, ms));
const frame = document.getElementById("app");
let app;                                     // Fenster der App
const run = code => app.eval(code);          // auch let/const der App erreichbar
function same(ist, soll, was) { if (JSON.stringify(ist) !== JSON.stringify(soll)) throw new Error(was + ": " + JSON.stringify(ist) + " statt " + JSON.stringify(soll)); }

async function loadApp() {
  await new Promise(r => { frame.onload = r; frame.src = "../index.html?test=" + Math.random(); });
  app = frame.contentWindow;
  await wait(500);
  // Test-Fenster gilt immer als sichtbar, keine echten Dialoge
  run(`Object.defineProperty(document, "hidden", { configurable: true, get: () => Boolean(window.__hidden) });
       window.__fragen = 0; window.__antwort = true; window.__meldung = "";
       window.confirm = () => { window.__fragen++; return window.__antwort; }; window.alert = m => { window.__meldung = m; };
       Object.assign(settings, DEFAULT_SETTINGS, { kidId: "" }); window.saveSettings = () => {};`);
}
const story = () => run(`startGame(createStoryGame(BUILTIN_COLLECTIONS.find(c => c.id === "licht")), { title: "T", kind: "G" })`);
const page = () => run(`document.querySelectorAll(".story-progress .done").length`);
const hide = async () => { run(`window.__hidden = true; document.dispatchEvent(new Event("visibilitychange"))`); await wait(100); run(`window.__hidden = false; document.dispatchEvent(new Event("visibilitychange"))`); };

const tests = {
  "1a Unterbrochene Thorsten-Stimme gibt den Taster frei": async () => {
    // Stimme, die nie von selbst endet
    run(`window.Audio = class { play() { return Promise.resolve(); } pause() {} }`);
    story(); run("gamePress()"); await wait(700); run("gamePress()"); same(page(), 1, "während des Vorlesens");
    await hide(); await wait(600); run("gamePress()"); same(page(), 2, "nach der Unterbrechung");
  },
  "1b Unterbrochene Gerätestimme gibt den Taster frei": async () => {
    run(`settings.naturalVoice = false; Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { cancel() {}, speak() {}, getVoices: () => [] } });`);
    story(); run("gamePress()"); await wait(700); await hide(); await wait(600); run("gamePress()"); same(page(), 2, "Seite");
  },
  "1c Hintergrund bei ausgeschalteten Klängen stoppt trotzdem die Stimme": async () => {
    run(`window.Audio = class { play() { return Promise.resolve(); } pause() { window.__pausiert = true; } }; settings.sounds = false;`);
    story(); run("gamePress()"); await wait(700); await hide(); same(run("Boolean(window.__pausiert)"), true, "Stimme gestoppt");
  },
  "2a Sicherung einlesen, ohne Doppelte": async () => {
    const datei = `JSON.stringify({ app: "tasterwelt-beobachtung", version: 1, kid: "Testkind-A", logs: [
      { id: "test-1", kidId: "alt", at: 5, title: "Ballon", kind: "Aufbauen", presses: 3, seconds: 9, tags: ["blick", 7], rating: "gut", note: "<b>x</b>" }, { id: "test-2", at: 6, title: "Domino", presses: 1, seconds: 2 }] })`;
    try {
      await run(`importHistory(${datei})`); await run(`importHistory(${datei})`);
      const kids = await run(`getKids().then(k => k.filter(x => x.name === "Testkind-A").map(x => x.id))`); same(kids.length, 1, "Kinder");
      const logs = await run(`getLogs("${kids[0]}")`); same(logs.length, 2, "Einträge");
      same([logs[1].title, logs[1].presses, logs[1].note, logs[1].tags], ["Ballon", 3, "<b>x</b>", ["blick"]], "Inhalt");
      await run(`openHistory({ id: "${kids[0]}", name: "Testkind-A" })`); same(run(`histModal.querySelectorAll("b").length`), 0, "Notiz bleibt Text");
    } finally { await run(`getKids().then(k => Promise.all(k.filter(x => x.name === "Testkind-A").map(x => deleteKid(x.id))))`); }
  },
  "2b Falsche Datei wird abgelehnt": async () => {
    for (const text of ["kaputt", "null", '{"app":"tasterwelt","pages":[]}', '{"app":"tasterwelt-beobachtung","kid":"","logs":[]}']) {
      let abgelehnt = false; try { await run(`importHistory(${JSON.stringify(text)})`); } catch (e) { abgelehnt = !/is not defined/.test(e.message); }
      same(abgelehnt, true, text);
    }
  },
  "3 Fehlerseite ersetzt nie die gespeicherte App": async () => {
    const code = await (await fetch("../sw.js", { cache: "no-store" })).text();
    async function navigate(url, status) {
      const on = {}; const puts = []; let answer;
      const cache = { put: (k, v) => { puts.push(k); return Promise.resolve(); }, match: () => Promise.resolve("APP") };
      const self = { addEventListener: (n, f) => { on[n] = f; }, location: { origin: "https://a.b", href: "https://a.b/T/sw.js" }, registration: { scope: "https://a.b/T/" } };
      new Function("self", "caches", "fetch", "importScripts", "INSTRUMENTS", "EFFECT_CLIPS", "BILDER", "VOICE_CLIPS", code)(
        self, { open: async () => cache, match: async () => "APP" }, async () => ({ ok: status < 400, status, clone: () => "KOPIE" }), () => {}, {}, [], [], {});
      on.fetch({ request: { method: "GET", mode: "navigate", url }, respondWith: p => { answer = p; } });
      const r = await answer; await wait(10); return [r === "APP" ? "APP" : r.status, puts.length];
    }
    same(await navigate("https://a.b/T/", 503), ["APP", 0], "Störung");
    same(await navigate("https://a.b/T/", 200), [200, 1], "normal");
    same(await navigate("https://a.b/T/README.md", 200), [200, 0], "andere Seite");
  },
  "4 Nur wirksame Drücke zählen": async () => {
    run(`window.sayPage = () => new Promise(() => {})`); story(); for (let i = 0; i < 5; i++) run("gamePress()"); same(run("activeMeta.presses"), 1, "Geschichte");
    run(`settings.steps = "1"; startGame(createBuildGame("ballon"), { title: "B", kind: "A" })`); for (let i = 0; i < 4; i++) run("gamePress()"); same(run("activeMeta.presses"), 1, "Ballon");
    run(`startGame(createEffectGame("feuerwerk"), { title: "F", kind: "E" })`); for (let i = 0; i < 3; i++) run("gamePress()"); same(run("activeMeta.presses"), 3, "Feuerwerk");
  },
  "5 Spieluhr endet beim Verlassen": async () => {
    run(`window.__offen = 0; window.play = () => { window.__offen++; let an = true; const aus = () => { if (an) window.__offen--; an = false; }; return { stop: aus, kill: aus }; };
         startGame(createXmasGame("kugel")); gamePress();`);
    same(run("window.__offen") > 10, true, "Melodie spielt"); run("stopGame()"); same(run("window.__offen"), 0, "offene Töne");
  },
  "6 Druck beim Vorlesen startet die Sperrzeit nicht neu": async () => {
    run(`settings.lockMs = 800; window.sayPage = () => new Promise(r => setTimeout(r, 1300)); lastFire = -Infinity`); story();
    run("fireSwitch()"); await wait(1000); run("fireSwitch()"); same(page(), 1, "liest noch"); await wait(600); run("fireSwitch()"); same(page(), 2, "nach dem Vorlesen");
    run("fireSwitch()"); same(run("pressDot.className"), "press-dot ignored", "Doppeldruck bleibt gesperrt");
  },
  "7 Abbrechen fragt nur bei Änderungen": async () => {
    const cancel = () => run(`document.getElementById("cancelEditButton").click()`); const zu = () => run(`editorScreen.classList.contains("hidden")`);
    run("openEditor(null)"); cancel(); same([run("__fragen"), zu()], [0, true], "leer");
    run(`openEditor(BUILTIN_COLLECTIONS.find(c => c.id === "mara"))`); await wait(700); cancel(); same([run("__fragen"), zu()], [0, true], "unveränderte Vorlage");
    run(`openEditor(null); document.getElementById("addPageButton").click(); __antwort = false`); cancel(); same([run("__fragen"), zu()], [1, false], "geändert, Nein");
    run("__antwort = true"); cancel(); same([run("__fragen"), zu()], [2, true], "geändert, Ja");
    run(`openEditor(null); collectionNameInput.value = "Neu"`); cancel(); same(run("__fragen"), 3, "Name geändert");
  },
  "8 Zweite Aufnahme hat wieder volle Zeit": async () => {
    run(`window.__timer = new Map(); const st = window.setTimeout, ct = window.clearTimeout; let nr = 0;
         window.setTimeout = (f, ms) => { if (ms !== 30000) return st(f, ms); const id = "t" + (++nr); __timer.set(id, f); return id; };
         window.clearTimeout = id => { if (!__timer.delete(id)) ct(id); };
         Object.defineProperty(navigator, "mediaDevices", { configurable: true, value: { getUserMedia: async () => ({ getTracks: () => [] }) } });
         window.MediaRecorder = class { static isTypeSupported() { return true; } constructor() { this.state = "inactive"; } start() { this.state = "recording"; } stop() { this.state = "inactive"; st(() => { this.ondataavailable({ data: new Blob(["x"]) }); this.onstop(); }, 0); } };
         openEditor(null); document.getElementById("addPageButton").click();`);
    await run("startRecording(draft.pages[0])"); run("stopRecording()"); await wait(50); same(run("Boolean(draft.pages[0].audio)"), true, "erste Aufnahme da");
    await run("startRecording(draft.pages[0])"); same(run("__timer.size"), 1, "laufende Zeitgrenzen");
    run("[...__timer.values()][0]()"); await wait(50); same(run("recordingPage"), null, "Zeitgrenze stoppt");
  },
  "9 Import ruft keine fremde Adresse auf": async () => {
    run(`window.__urls = []; const of = window.fetch; window.fetch = (u, ...a) => { if (!String(u).startsWith("data:")) { __urls.push(String(u)); return Promise.reject(new Error("gesperrt")); } return of(u, ...a); };`);
    for (const wert of ["https://fremd.example/a.jpg", "//fremd.example/a", " https://fremd.example", { a: 1 }]) {
      let fehler = false; try { await run(`dataUrlToBlob(${JSON.stringify(wert)})`); } catch (e) { fehler = true; } same(fehler, true, "abgelehnt");
    }
    same(run("__urls"), [], "Aufrufe"); same(await run(`dataUrlToBlob("data:text/plain;base64,QUI=").then(b => b.text())`), "AB", "normale Datei");
    same(await run("dataUrlToBlob(null)"), null, "leer");
  },
  "10a Aufdecken bleibt gesperrt, solange vorgelesen wird": async () => {
    run(`window.sayPage = () => new Promise(r => { window.__fertig = r; }); settings.tiles = "1"; startGame(createRevealGame(BUILTIN_COLLECTIONS[0]), { title: "A", kind: "A" }); gamePress();`);
    const frei = () => run(`Boolean(stage.querySelector(".reveal-tile.gone"))`);
    await wait(5600); run("gamePress()"); same([frei(), run("activeMeta.presses")], [true, 1], "nach 5,6 Sekunden");
    run("__fertig()"); await wait(20); run("gamePress()"); same(frei(), false, "nach dem Vorlesen kommt das nächste Bild");
  },
  "10b Unterbrochenes Vorlesen gibt das Aufdecken frei": async () => {
    run(`window.Audio = class { play() { return Promise.resolve(); } pause() {} }; settings.tiles = "1"; startGame(createRevealGame(BUILTIN_COLLECTIONS[0])); gamePress();`);
    await wait(1500); await hide(); run("gamePress()"); same(run(`Boolean(stage.querySelector(".reveal-tile.gone"))`), false, "nächstes Bild");
  }
};

(async () => {
  const ergebnis = {}; let rot = 0;
  for (const [name, test] of Object.entries(tests)) {
    let text = "grün";
    try { await loadApp(); await test(); } catch (error) { text = "ROT – " + error.message; rot++; }
    try { run("stopGame()"); } catch (error) { /* egal */ }
    ergebnis[name] = text;
    const li = document.createElement("li"); li.className = text === "grün" ? "ok" : "rot"; li.textContent = name + ": " + text; document.getElementById("liste").appendChild(li);
  }
  window.ergebnis = ergebnis;
  const n = Object.keys(tests).length;
  document.title = document.getElementById("summe").textContent = n + " Tests, " + (n - rot) + " grün, " + rot + " rot";
})();
