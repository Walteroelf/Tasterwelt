/*
  Kategorie „Weihnachten“.

  - Baum schmücken: jeder Druck hängt Schmuck an die Tanne, am Ende gehen die Lichter an
  - Adventskranz:   jeder Druck zündet eine Kerze an (immer vier Drücke)
  - Geschenk:       Schleife ab, Papier weg, Deckel auf – drinnen wartet eine Überraschung
  - Schneekugel:    jeder Druck schüttelt die Kugel, dazu eine Spieluhr („Stille Nacht“, gemeinfrei)

  Baum und Kranz bleiben am Ende stehen; der nächste Druck beginnt von vorn.
  Alles wird in der App gezeichnet und berechnet – keine Dateien, keine fremden Server.
*/

Object.assign(ILL, {
  xmas_baum: '<svg viewBox="0 0 400 300"><rect x="187" y="236" width="26" height="30" style="fill:#7a5234"/><path d="M200 40 L262 122 L232 122 L290 188 L252 188 L314 244 L86 244 L148 188 L110 188 L168 122 L138 122 Z" style="fill:#2f7d4f"/><circle cx="180" cy="140" r="11" style="fill:#d64541"/><circle cx="232" cy="196" r="11" style="fill:#f2b134"/><circle cx="160" cy="214" r="11" style="fill:#4a90d9"/><path d="M200 16 L207 34 L226 35 L211 47 L216 65 L200 55 L184 65 L189 47 L174 35 L193 34 Z" style="fill:#ffd54a"/></svg>',
  xmas_kranz: '<svg viewBox="0 0 400 300"><ellipse cx="200" cy="220" rx="140" ry="42" style="fill:none;stroke:#2f7d4f;stroke-width:36"/>' +
    [[105, 130], [165, 160], [235, 160], [295, 130]].map(([x, y]) => `<rect x="${x - 13}" y="${y}" width="26" height="70" rx="4" style="fill:#c0392b"/><ellipse cx="${x}" cy="${y - 18}" rx="9" ry="17" style="fill:#ffb52e"/>`).join("") + '</svg>',
  xmas_geschenk: '<svg viewBox="0 0 400 300"><rect x="110" y="130" width="180" height="140" style="fill:#c0392b"/><rect x="98" y="100" width="204" height="38" rx="4" style="fill:#d64541"/><rect x="184" y="100" width="32" height="170" style="fill:#f2b134"/><path d="M200 100 C150 40 110 90 200 100 C290 90 250 40 200 100 Z" style="fill:#f2b134"/></svg>',
  xmas_kugel: '<svg viewBox="0 0 400 300"><circle cx="200" cy="132" r="112" style="fill:#2c4a6e"/><path d="M200 80 L236 140 L218 140 L250 196 L150 196 L182 140 L164 140 Z" style="fill:#2f7d4f"/><path d="M96 190 Q200 160 304 190 Q270 244 200 244 Q130 244 96 190 Z" style="fill:#f4f7fb"/><circle cx="140" cy="90" r="6" style="fill:#fff"/><circle cx="262" cy="70" r="5" style="fill:#fff"/><circle cx="270" cy="136" r="4" style="fill:#fff"/><path d="M128 232 L272 232 L292 280 L108 280 Z" style="fill:#8a5a3b"/></svg>'
});

const WEIHNACHTS_VARIANTS = [
  { id: "baum", name: "Baum schmücken", note: "Kugeln und Lichter", svg: "xmas_baum" },
  { id: "kranz", name: "Adventskranz", note: "vier Kerzen", svg: "xmas_kranz" },
  { id: "geschenk", name: "Geschenk auspacken", note: "drei Drücke", svg: "xmas_geschenk" },
  { id: "kugel", name: "Schneekugel", note: "mit Spieluhr", svg: "xmas_kugel" }
];

function createXmasGame(variant) {
  let svg = null;
  let count = 0;
  let busy = false;
  let raf = null;
  const timers = [];
  let sounds = [];

  /* Klänge merken, damit beim Verlassen nichts weiterspielt (z. B. die Spieluhr) */
  function sound(name, options) {
    const handle = play(name, options);
    sounds = [...sounds.slice(-40), handle];
    return handle;
  }

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const add = (parent, tag, attrs) => parent.appendChild(svgEl(tag, attrs));
  const bell = (i, start = 0, volume = 0.6) => sound("syn-glocke-" + (i % 4 + 1), { start, volume, reverb: 0.4 });
  const jingle = () => [0, 1, 2, 3].forEach(i => bell(i, i * 0.22));

  function sparkle(element, amount, color) {
    const r = element.getBoundingClientRect();
    Fx.burst(r.left + r.width / 2, r.top + r.height / 2, settings.calm ? Math.round(amount / 3) : amount, color);
  }

  /* ---------- Baum ---------- */

  // Plätze für den Schmuck, gut über die Tanne verteilt
  const SPOTS = [[180, 138], [232, 204], [152, 216], [218, 108], [186, 196], [262, 228], [160, 174], [228, 162], [194, 92], [116, 232], [204, 232], [204, 140]];
  const BALLS = ["#d64541", "#f2b134", "#4a90d9", "#b86bd6", "#e8e8f0"];

  function setupTree() {
    count = 0;
    svg.innerHTML = `
      <rect x="187" y="236" width="26" height="34" style="fill:#7a5234"/>
      <path d="M200 40 L262 122 L232 122 L290 188 L252 188 L314 244 L86 244 L148 188 L110 188 L168 122 L138 122 Z" style="fill:#2f7d4f"/>`;
  }

  function pressTree() {
    const total = Number(settings.steps) || 5;
    if (count >= total) { setupTree(); bell(0); return; }

    const [x, y] = SPOTS[count % SPOTS.length];
    const g = add(svg, "g", { class: "xmas-pop" });
    add(g, "rect", { x: x - 3, y: y - 14, width: 6, height: 5, style: "fill:#d8c27a" });
    add(g, "circle", { cx: x, cy: y, r: 11, style: "fill:" + BALLS[count % BALLS.length] });
    add(g, "circle", { cx: x - 4, cy: y - 4, r: 3, style: "fill:#fff;opacity:.6" });
    bell(count);
    count++;
    if (count < total) return;

    busy = true;
    later(() => {
      // Lichterketten und Stern
      [[[170, 104], [200, 112], [232, 104]], [[140, 170], [172, 182], [204, 184], [236, 180], [262, 168]], [[110, 236], [142, 226], [176, 232], [236, 226], [268, 236], [292, 238]]]
        .flat().forEach(([lx, ly], i) => {
          add(svg, "circle", { cx: lx, cy: ly, r: 11, class: "xmas-light", style: `fill:#ffe9a0;opacity:.3;animation-delay:${i * 0.17}s` });
          add(svg, "circle", { cx: lx, cy: ly, r: 4, style: "fill:#fff3c4" });
        });
      const star = add(svg, "path", { class: "xmas-pop", d: "M200 14 L208 34 L229 35 L212 48 L218 68 L200 57 L182 68 L188 48 L171 35 L192 34 Z", style: "fill:#ffd54a" });
      jingle();
      sparkle(star, 60, "#ffd54a");
    }, 700);
    later(() => { busy = false; }, 2200);
  }

  /* ---------- Adventskranz ---------- */

  const CANDLES = [[105, 138], [165, 166], [235, 166], [295, 138]];

  function setupWreath() {
    count = 0;
    let html = `<radialGradient id="xmasWarm"><stop offset="0" stop-color="#ffc45a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc45a" stop-opacity="0"/></radialGradient>
      <ellipse class="xmas-room" cx="200" cy="150" rx="330" ry="220" fill="url(#xmasWarm)" style="opacity:0"/>
      <ellipse cx="200" cy="224" rx="140" ry="42" style="fill:none;stroke:#2a6b44;stroke-width:38"/>`;
    for (let i = 0; i < 70; i++) {
      const a = i / 70 * Math.PI * 2;
      const x = 200 + Math.cos(a) * (140 + (i % 3 - 1) * 11);
      const y = 224 + Math.sin(a) * (42 + (i % 3 - 1) * 8);
      html += `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" transform="rotate(${i * 47 % 180} ${x} ${y})" style="fill:${i % 2 ? "#2f7d4f" : "#3d945f"}"/>`;
      if (i % 9 === 4) html += `<circle cx="${x}" cy="${y}" r="7" style="fill:#d64541"/>`;
    }
    CANDLES.forEach(([x, y]) => {
      html += `<rect x="${x - 14}" y="${y}" width="28" height="70" rx="4" style="fill:#b8332a"/>
        <rect x="${x - 1}" y="${y - 8}" width="2" height="9" style="fill:#3a2a20"/>`;
    });
    svg.innerHTML = html;
  }

  function pressWreath() {
    if (count >= 4) { setupWreath(); sound("luft", { rate: 0.8, volume: 0.4, reverb: 0.3 }); return; }

    const [x, y] = CANDLES[count];
    const flame = add(svg, "g", { class: "xmas-pop" });
    const inner = add(flame, "g", { class: "xmas-flame", style: `animation-delay:-${count * 0.37}s` });
    add(inner, "circle", { cx: x, cy: y - 24, r: 30, style: "fill:#ffb52e;opacity:.18" });
    add(inner, "path", { d: `M${x} ${y - 46} C${x + 14} ${y - 26} ${x + 10} ${y - 8} ${x} ${y - 7} C${x - 10} ${y - 8} ${x - 14} ${y - 26} ${x} ${y - 46} Z`, style: "fill:#ffb52e" });
    add(inner, "ellipse", { cx: x, cy: y - 17, rx: 4, ry: 8, style: "fill:#fff3c4" });
    bell(count);
    count++;
    svg.querySelector(".xmas-room").style.opacity = String(count / 4);
    if (count < 4) return;

    busy = true;
    later(() => { sound("syn-schale", { volume: 0.7, reverb: 0.5 }); jingle(); }, 800);
    later(() => { busy = false; }, 2500);
  }

  /* ---------- Geschenk ---------- */

  const SURPRISES = [
    // Teddybär
    `<circle cx="168" cy="96" r="18"/><circle cx="232" cy="96" r="18"/><circle cx="200" cy="125" r="45"/><ellipse cx="200" cy="200" rx="50" ry="52"/>
     <ellipse cx="200" cy="140" rx="22" ry="17" style="fill:#e8c9a0"/><circle cx="184" cy="114" r="5" style="fill:#222"/><circle cx="216" cy="114" r="5" style="fill:#222"/><circle cx="200" cy="133" r="7" style="fill:#222"/>`,
    // Ball
    `<circle cx="200" cy="145" r="68" style="fill:#4a90d9"/><path d="M134 130 Q200 165 266 130" style="fill:none;stroke:#fff;stroke-width:14"/><circle cx="178" cy="112" r="10" style="fill:#fff;opacity:.6"/>`,
    // Auto
    `<path d="M140 150 L162 110 L240 110 L266 150 Z" style="fill:#2f9e6e"/><rect x="112" y="145" width="180" height="46" rx="14" style="fill:#2f9e6e"/><rect x="170" y="119" width="30" height="26" style="fill:#cfe6ff"/><rect x="208" y="119" width="28" height="26" style="fill:#cfe6ff"/>
     <circle cx="152" cy="192" r="22" style="fill:#333"/><circle cx="252" cy="192" r="22" style="fill:#333"/><circle cx="152" cy="192" r="8" style="fill:#ddd"/><circle cx="252" cy="192" r="8" style="fill:#ddd"/>`,
    // Kopfhörer
    `<path d="M136 160 C136 60 264 60 264 160" style="fill:none;stroke:#b86bd6;stroke-width:16"/><rect x="118" y="142" width="38" height="70" rx="17" style="fill:#b86bd6"/><rect x="244" y="142" width="38" height="70" rx="17" style="fill:#b86bd6"/>`
  ];
  let surprise = Math.floor(Math.random() * SURPRISES.length);

  function setupGift() {
    count = 0;
    surprise = (surprise + 1) % SURPRISES.length;
    svg.innerHTML = `
      <g class="xmas-toy" style="fill:#a8713f;opacity:0">${SURPRISES[surprise]}</g>
      <g class="xmas-box">
        <rect x="110" y="140" width="180" height="140" style="fill:#c9a06a"/>
        <g class="xmas-paper xmas-move">
          <rect x="110" y="140" width="180" height="140" style="fill:#c0392b"/>
          ${[[135, 165], [262, 180], [148, 238], [252, 250], [165, 200], [240, 215]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" style="fill:#fff;opacity:.55"/>`).join("")}
        </g>
      </g>
      <g class="xmas-lid xmas-move"><rect x="98" y="112" width="204" height="34" rx="4" style="fill:#d64541"/></g>
      <g class="xmas-ribbon xmas-move" style="fill:#f2b134">
        <rect x="185" y="112" width="30" height="168"/>
        <path d="M200 112 C150 52 108 102 200 112 C292 102 250 52 200 112 Z"/>
      </g>`;
  }

  function move(selector, transform, opacity) {
    const el = svg.querySelector(selector);
    el.style.transform = transform;
    el.style.opacity = opacity;
  }

  function pressGift() {
    if (count >= 3) { setupGift(); bell(0); return; }
    count++;
    busy = true;
    if (count === 1) {                       // Schleife löst sich
      sound("syn-papier", { rate: 1.5, volume: 0.45, reverb: 0.15 });
      bell(2, 0.2, 0.4);
      move(".xmas-ribbon", "translate(150px, 140px) rotate(35deg)", 0);
    } else if (count === 2) {                // Papier reißt ab
      sound("syn-papier", { volume: 0.8, reverb: 0.15 });
      move(".xmas-paper", "translate(-190px, 70px) rotate(-25deg)", 0);
    } else {                                 // Deckel springt auf
      sound("syn-plopp-2", { volume: 0.8, reverb: 0.3 });
      move(".xmas-lid", "translate(130px, -150px) rotate(40deg)", 0);
      later(() => {
        move(".xmas-box", "translateY(80px)", 0);
        move(".xmas-toy", "translateY(10px) scale(1.1)", 1);
        jingle();
        sound("applaus", { start: 0.5, volume: 0.35, duration: 2.5, reverb: 0.2 });
        sparkle(svg.querySelector(".xmas-toy"), 60, "#ffd54a");
      }, 450);
    }
    later(() => { busy = false; }, count === 3 ? 2000 : 900);
  }

  /* ---------- Schneekugel ---------- */

  const R = 108;
  let flakes = [];
  let house = null;
  let tunePlaying = false;

  // „Stille Nacht“, erste Zeilen: [Tonhöhe in Hz, Dauer in Schlägen]
  const TUNE = [[392, 1.5], [440, .5], [392, 1], [329.63, 3], [392, 1.5], [440, .5], [392, 1], [329.63, 3],
    [587.33, 2], [587.33, 1], [493.88, 3], [523.25, 2], [523.25, 1], [392, 3]];

  function playTune() {
    if (tunePlaying) return;
    tunePlaying = true;
    let at = 0.3;
    TUNE.forEach(([freq, beats]) => {
      sound("syn-glocke-1", { start: at, rate: freq * 2 / 523.25, volume: 0.45, reverb: 0.45 });
      at += beats * 0.42;
    });
    later(() => { tunePlaying = false; }, at * 1000 + 500);
  }

  // Ruheplatz im Schneehügel am Boden der Kugel
  function restingPlace() {
    const x = (Math.random() * 2 - 1) * 82;
    const floor = Math.sqrt(R * R - x * x);
    return { x: 200 + x, y: 132 + floor - 4 - Math.random() * 14 };
  }

  function setupGlobe() {
    svg.innerHTML = `
      <circle cx="200" cy="132" r="112" style="fill:#2c4a6e"/>
      <g class="xmas-house">
        <path d="M150 92 L182 146 L168 146 L196 198 L104 198 L132 146 L118 146 Z" style="fill:#2f7d4f"/>
        <rect x="200" y="152" width="70" height="48" style="fill:#b5533c"/>
        <path d="M190 156 L235 118 L280 156 Z" style="fill:#f4f7fb"/>
        <rect x="214" y="166" width="16" height="16" style="fill:#ffd76a"/>
        <rect x="242" y="172" width="16" height="28" style="fill:#5e3424"/>
      </g>
      <path d="M102 188 Q200 172 298 188 Q266 244 200 244 Q134 244 102 188 Z" style="fill:#f4f7fb"/>`;
    flakes = [];
    for (let i = 0; i < 170; i++) {
      const p = restingPlace();
      const el = add(svg, "circle", { cx: p.x, cy: p.y, r: 1.4 + Math.random() * 2.2, style: "fill:#fff" });
      flakes.push({ el, x: p.x, y: p.y, vx: 0, vy: 0, resting: true, phase: Math.random() * 7 });
    }
    svg.insertAdjacentHTML("beforeend", `
      <circle cx="200" cy="132" r="112" style="fill:none;stroke:#cfe6ff;stroke-width:3;opacity:.7"/>
      <path d="M122 92 C136 62 160 46 188 40" style="fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;opacity:.35"/>
      <path d="M128 236 L272 236 L292 284 L108 284 Z" style="fill:#8a5a3b"/>
      <rect x="120" y="234" width="160" height="10" rx="4" style="fill:#d8c27a"/>`);
    house = svg;
  }

  function snowStep() {
    const slow = settings.calm ? 0.5 : 1;
    flakes.forEach(f => {
      if (f.resting) return;
      f.phase += 0.03;
      f.vx = f.vx * 0.975 + Math.sin(f.phase) * 0.02;
      f.vy = f.vy * 0.975 + 0.017;          // sinkt langsam
      f.x += f.vx * slow;
      f.y += f.vy * slow;
      const dx = f.x - 200, dy = f.y - 132;
      const d = Math.hypot(dx, dy);
      if (d > R) {
        f.x = 200 + dx / d * R;
        f.y = 132 + dy / d * R;
        f.vx *= -0.4;
        f.vy *= 0.4;
      }
      if (f.y > 190 && f.vy > 0) {
        const floor = 132 + Math.sqrt(Math.max(0, R * R - (f.x - 200) ** 2)) - 4;
        if (f.y > floor - Math.random() * 12) f.resting = true;
      }
      f.el.setAttribute("cx", f.x);
      f.el.setAttribute("cy", f.y);
    });
    raf = requestAnimationFrame(snowStep);
  }

  function pressGlobe() {
    flakes.forEach(f => {
      f.resting = false;
      f.vx = (Math.random() - 0.5) * 7;
      f.vy = -1.5 - Math.random() * 4.5;
    });
    house.classList.remove("xmas-shake");
    house.getBoundingClientRect();
    house.classList.add("xmas-shake");
    sound("luft", { rate: 1.4, volume: 0.3, reverb: 0.4 });
    playTune();
    busy = true;
    later(() => { busy = false; }, 1200);
  }

  const setup = { baum: setupTree, kranz: setupWreath, kugel: setupGlobe, geschenk: setupGift };
  const press = { baum: pressTree, kranz: pressWreath, kugel: pressGlobe, geschenk: pressGift };

  return {
    start(stageElement) {
      const wrap = document.createElement("div");
      wrap.className = "build-wrap";
      svg = svgEl("svg", { class: "build-svg", viewBox: "0 0 400 300", preserveAspectRatio: "xMidYMid meet" });
      wrap.appendChild(svg);
      stageElement.appendChild(wrap);
      setup[variant]();
      if (variant === "kugel") raf = requestAnimationFrame(snowStep);
    },

    press() {
      if (busy) return false;
      press[variant]();
    },

    release() {},

    stop() {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      sounds.forEach(handle => handle.stop(0.3));
      sounds = [];
    }
  };
}
