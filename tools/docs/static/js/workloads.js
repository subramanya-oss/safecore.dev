/* workloads.js: the sticky tab list and the four animated stages of ::: explainer.
   Plain JavaScript, no dependencies.

   A stage is a 699 x 540 design surface scaled to the width of its box. Everything is drawn
   on one canvas; the command terminal and the code card are real elements laid over it so
   they can be focused, pressed and selected.

   Kinds:  endpoint   a terminal and a ring of model pills
           sandboxes  a terminal over a grid of cells that fill in a wave
           flow       trainer, inference and sandboxes with comets between them
           functions  a code card over a grid of chips that light in a wave

   Rules (timings, geometry, counts) were measured from the reference page in a browser;
   the drawing code and the glyphs are original. The logos on the pills are placeholders
   (a letter each) and the chips and glyphs are simple shapes. */
(function () {
  "use strict";
  var TAU = Math.PI * 2, W = 699, H = 540;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Colours: the stage is dark in both themes ---- */
  var C = {
    bg: "#10120f", card: "#1a1c19", cell: "#0b0d0a", fg: "#e3e5e1", muted: "#a8aba6",
    green: [127, 238, 100], purple: [173, 117, 247], orange: [251, 116, 85], yellow: "#fdfd76", blue: "#56d8ff"
  };
  function rgba(c, a) { return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  function clamp(x) { return Math.max(0, Math.min(1, x)); }
  function smooth(x) { x = clamp(x); return x * x * (3 - 2 * x); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function ease(kind, x) { x = clamp(x); return kind === "accel" ? x * x * x : kind === "decel" ? 1 - Math.pow(1 - x, 3) : kind === "smooth" ? smooth(x) : x; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, reduce ? 0 : ms); }); }

  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  function hex(ctx, cx, cy, r, rot) { ctx.beginPath(); for (var i = 0; i < 6; i++) { var a = rot + i * TAU / 6; i ? ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); }

  /* A chip: a hexagon with a smaller one inside, in grey, with a green version drawn over it by amount */
  function chip(ctx, x, y, amount) {
    var cx = x + 12, cy = y + 12.5;
    ctx.lineWidth = 1;
    hex(ctx, cx, cy, 11.5, -Math.PI / 2);
    ctx.fillStyle = "rgba(255,255,255,0.03)"; ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.14)"; ctx.stroke();
    if (amount > 0.01) {
      ctx.globalAlpha = amount;
      hex(ctx, cx, cy, 11.5, -Math.PI / 2);
      ctx.fillStyle = rgba(C.green, 0.16); ctx.fill();
      ctx.strokeStyle = rgba([158, 251, 135], 0.9); ctx.stroke();
      hex(ctx, cx, cy, 6.2, -Math.PI / 2);
      ctx.strokeStyle = rgba([158, 251, 135], 0.55); ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  /* ---- Terminal and code card elements ---- */
  function el(cls, parent, tag) { var e = document.createElement(tag || "div"); e.className = cls; parent.appendChild(e); return e; }

  function Terminal(inner, sandbox) {
    var t = el("mx__term" + (sandbox ? " is-sandbox" : ""), inner, "div");
    t.setAttribute("role", "button"); t.tabIndex = 0;
    t.innerHTML = (sandbox ? '<span class="mx__name">Sandbox</span><span class="mx__act" data-act></span>' : '<span class="mx__name">modal</span>&nbsp;<span class="mx__act" data-act></span>') + '<span class="mx__cursor">|</span><span class="mx__hl"></span>';
    var act = t.querySelector("[data-act]"), cur = t.querySelector(".mx__cursor"), tok = 0;
    return {
      el: t,
      set: function (s) { act.textContent = s; },
      type: async function (s, speed) {
        var my = ++tok; t.classList.add("typing"); act.textContent = "";
        for (var i = 1; i <= s.length; i++) { if (my !== tok) return; act.textContent = s.slice(0, i); await wait(speed || 42); }
        if (my === tok) t.classList.remove("typing");
      },
      erase: async function (speed) {
        var my = ++tok; t.classList.add("typing");
        for (var s = act.textContent; s.length; s = s.slice(0, -1)) { if (my !== tok) return; act.textContent = s; await wait(speed || 20); }
        act.textContent = "";
      },
      press: function () { t.classList.remove("pressed"); void t.offsetWidth; t.classList.add("pressed"); var h = t.querySelector(".mx__hl"); h.classList.remove("pulse"); void h.offsetWidth; h.classList.add("pulse"); }
    };
  }

  /* ---- The four stage kinds. Each gets (inner, ctx, term) and returns { frame, click, ready } ---- */
  var kinds = {};

  /* Pills on a ring of ten slots, starting at the top and going clockwise every 36 degrees.
     Six round pills (left half) enter first; four hexagon pills (right half) join on "deploy". */
  kinds.endpoint = function (inner, ctx, cmd, stage) {
    var term = Terminal(inner, false), names = ["G", "Z", "Q", "D", "K", "O", "A", "B", "V", "R"];
    var slots = [
      { n: "gemma", g: "G" }, { n: "robotics", g: "R", hexa: true }, { n: "bio", g: "B", hexa: true }, { n: "audio", g: "A", hexa: true }, { n: "vision", g: "V", hexa: true },
      { n: "qwen", g: "Q" }, { n: "deepseek", g: "D" }, { n: "kimi", g: "K" }, { n: "openai", g: "O" }, { n: "glm", g: "Z" }
    ];
    var radius = 194, state = { rot: 0, rotFrom: 0, rotTo: 0, rotT: -1, rotDur: 1, entered: false, hexIn: false, wave: -1, ready: false, t0: 0 };
    slots.forEach(function (s, i) { s.a = -Math.PI / 2 + i * TAU / 10; s.in = 0; s.at = -1; });
    var run = 0;
    function spin(turns, dur) { state.rotFrom = 0; state.rotTo = -turns * TAU; state.rotT = 0; state.rotDur = dur; }
    async function intro() {
      var my = ++run;
      slots.forEach(function (s) { s.in = 0; s.at = -1; }); state.hexIn = false; state.ready = false; state.rotT = -1; state.rot = 0; state.wave = -1;
      term.set(""); await wait(500); if (my !== run) return;
      await term.type(cmd || "endpoint create", 42); if (my !== run) return;
      await wait(450); if (my !== run) return;
      var i0 = 0;
      slots.forEach(function (s, i) { if (!s.hexa) { s.at = (i0++) * 80; } });
      state.t0 = performance.now(); spin(1, 2150);
      await wait(1800); if (my !== run) return;
      await term.erase(24); await term.type("deploy", 42); if (my !== run) return;
      slots.forEach(function (s, i) { if (s.hexa) s.at = (i - 1) * 110; }); state.t0 = performance.now(); state.hexIn = true;
      await wait(900); state.ready = true;
    }
    function deploy() {
      if (!state.ready || state.rotT >= 0) return;
      term.press(); spin(2, 2450); state.wave = 0;
    }
    if (reduce) { slots.forEach(function (s) { s.in = 1; s.at = 0; }); term.set("deploy"); state.ready = true; state.hexIn = true; }
    else intro();
    return {
      replay: function () { if (!reduce) intro(); },
      click: deploy, term: term,
      frame: function (dt, now) {
        ctx.clearRect(0, 0, W, H);
        if (state.rotT >= 0) {
          state.rotT += dt; var p = clamp(state.rotT / state.rotDur);
          state.rot = mix(state.rotFrom, state.rotTo, smooth(p));
          if (state.wave >= 0) state.wave = p;
          if (p >= 1) { state.rotT = -1; state.rot = 0; state.wave = -1; }
        }
        var since = now - state.t0;
        slots.forEach(function (s, i) {
          var k = s.at < 0 ? 0 : clamp((since - s.at) / 850);
          if (reduce) k = 1;
          s.in = smooth(k);
          if (s.in <= 0) return;
          var a = s.a + state.rot * (s.hexa ? 1 : 1), bob = Math.sin(now / 900 + i * 1.7) * 3;
          var x = W / 2 + Math.cos(a) * radius, y = H / 2 + Math.sin(a) * radius + bob;
          var wv = state.wave >= 0 ? Math.max(0, 1 - Math.abs(((i / 10) - state.wave * 1.4 + 0.2)) * 4) : 0;
          ctx.globalAlpha = s.in;
          ctx.save(); ctx.shadowColor = "rgba(4,8,4,0.6)"; ctx.shadowBlur = 32; ctx.shadowOffsetY = 2;
          if (s.hexa) { hex(ctx, x, y, 36, Math.PI / 6); ctx.fillStyle = "rgba(255,255,255," + (0.05 + wv * 0.1) + ")"; ctx.shadowBlur = 0; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.08)"; ctx.stroke(); }
          else { ctx.beginPath(); ctx.arc(x, y, 34, 0, TAU); ctx.fillStyle = wv > 0 ? "rgb(" + Math.round(26 + wv * 12) + "," + Math.round(28 + wv * 12) + "," + Math.round(25 + wv * 12) + ")" : C.card; ctx.fill(); }
          ctx.restore(); ctx.shadowBlur = 0;
          if (!s.hexa) { ctx.beginPath(); ctx.arc(x, y, 34, 0, TAU); ctx.strokeStyle = "rgba(255,255,255," + (0.05 + wv * 0.05) + ")"; ctx.lineWidth = 1; ctx.stroke(); }
          ctx.fillStyle = C.fg; ctx.font = "600 17px " + stage.font; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(s.g, x, y + 1);
          ctx.globalAlpha = 1;
        });
      }
    };
  };

  /* A grid of 22 x 17 cells (pitch 30): a wave of purple spreads from the centre, then most cells hold
     steady and a few keep flickering. Pressing the terminal sends a bright band through the grid. */
  kinds.sandboxes = function (inner, ctx, cmd, stage) {
    var term = Terminal(inner, true), cells = [], band = -1, run = 0, ready = false, t = 0, state = "idle";
    var i, n = 374, order = [];
    for (i = 0; i < n; i++) order.push(i);
    for (i = n - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = order[i]; order[i] = order[j]; order[j] = tmp; }
    for (i = 0; i < n; i++) {
      var cx = i % 22, cy = Math.floor(i / 22), dx = cx - 10.5, dy = cy - 8, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx), f = 1 + 0.16 * Math.sin(an * 3 + 0.7) + 0.12 * Math.cos(an * 5 - 1.2);
      var x = 24.5 + cx * 30, y = 20 + cy * 30;
      cells.push({ x: x, y: y, rank: order[i], d: d / 13.2 * f, wave: Math.hypot(dx * 30, dy * 30) / Math.hypot(315, 240) * 1000, hidden: x - 2 >= 230 && x + 22 <= 469 && y - 2 >= 235 && y + 22 <= 305, light: 0, peak: 0, delay: 0, arrived: false, from: 0, to: 0, el: 0, hold: 0, trans: 0 });
    }
    function spread(instant) {
      var max = 1;
      cells.forEach(function (c) { c.peak = (Math.random() < 0.22 ? 0 : 0.6 + Math.random() * 0.4); c.delay = Math.max(0, c.d * 1500 + (Math.random() - 0.35) * 360); max = Math.max(max, c.delay); c.arrived = instant; c.light = instant ? c.peak : 0; c.from = c.light; c.to = Math.random() < 0.35 ? 0 : 0.4 + Math.random() * 0.6; c.el = 0; c.hold = 300 + Math.random() * 2800; c.trans = 600 * (0.85 + Math.random() * 0.85); });
      cells.forEach(function (c) { var q = c.delay / max; c.delay = (1 - Math.pow(1 - q, 3)) * 1500; });
      t = 0; state = "run";
    }
    async function intro() { var my = ++run; ready = false; state = "idle"; cells.forEach(function (c) { c.light = 0; c.arrived = false; }); term.set(""); await wait(500); if (my !== run) return; await term.type(cmd || ".create()", 42); if (my !== run) return; spread(false); await wait(1800); ready = true; }
    if (reduce) { term.set(cmd || ".create()"); spread(true); ready = true; } else intro();
    return {
      replay: function () { if (!reduce) intro(); },
      click: function () { if (ready && band < 0) { term.press(); band = 160; } },
      term: term,
      frame: function (dt) {
        t += dt; if (band >= 0) { band += dt; if (band > 1650) band = -1; }
        ctx.clearRect(0, 0, W, H);
        cells.forEach(function (c) {
          if (state === "run") {
            if (!c.arrived) { var e = clamp((t - c.delay) / 600); c.light = c.peak * smooth(e); if (e >= 1) { c.arrived = true; c.from = c.light; c.to = Math.random() < 0.35 ? 0 : 0.4 + Math.random() * 0.6; c.el = 0; } }
            else if (c.rank >= 32) { c.light += (c.peak - c.light) * (1 - Math.exp(-dt / 180)); }
            else { c.el += dt * 0.8; if (c.el > c.hold) { var e2 = clamp((c.el - c.hold) / c.trans); c.light = mix(c.from, c.to, smooth(e2)); if (e2 >= 1) { c.from = c.light; c.to = c.light < 0.15 ? 0.45 + Math.random() * 0.55 : Math.random() < 0.42 ? 0 : 0.35 + Math.random() * 0.65; c.el = 0; c.hold = 300 + Math.random() * 1800; c.trans = 600 * (0.85 + Math.random() * 0.85); } } }
          }
          if (c.hidden) return;
          var u = band >= 0 ? (function (x) { return x <= 0 || x >= 1 ? 0 : x < 0.2 ? smooth(x / 0.2) : 1 - smooth((x - 0.2) / 0.8); })((band - c.wave) / 650) : 0, l = mix(c.light, 1, u);
          rrect(ctx, c.x + 0.5, c.y + 0.5, 19, 19, 3.5);
          ctx.fillStyle = "rgba(255,255,255,0.03)"; ctx.fill();
          if (l > 0) { ctx.fillStyle = "rgba(162,112,235," + l * 0.34 + ")"; ctx.fill(); }
          if (u > 0) { ctx.fillStyle = "rgba(205,177,255," + u * 0.24 + ")"; ctx.fill(); }
          ctx.lineWidth = 1; ctx.strokeStyle = "rgba(" + Math.round(mix(252, 181, l)) + "," + Math.round(mix(255, 137, l)) + "," + Math.round(mix(250, 250, l)) + "," + mix(0.05, 0.72, l) + ")"; ctx.stroke();
        });
        rrect(ctx, 230, 225, 239, 90, 10); ctx.fillStyle = C.cell; ctx.fill();
      }
    };
  };

  /* Trainer, inference and sandboxes: comets run along the connectors and move load between the three
     cards. Counts follow the comets: a source gives some up when a comet leaves, a target takes it on arrival. */
  kinds.flow = function (inner, ctx, cmd, stage) {
    var routes = [
      { from: "trainer", to: "inference", lanes: [[[260, 149], [284, 149]], [[260, 181], [284, 181]]] },
      { from: "inference", to: "sandboxes", lanes: [[[566, 165], [610, 165], [610, 409], [566, 409]]] },
      { from: "sandboxes", to: "trainer", lanes: [[[200, 409], [179, 409], [144, 375], [144, 234]]] }
    ], range = { trainer: [3, 9], inference: [3, 12], sandboxes: [7, 40] }, col = { trainer: C.orange, inference: C.green, sandboxes: C.purple };
    var rank = [0, 4, 6, 1, 8, 3, 2, 5, 7], target, shown, comets, next, ri, clock, dist, activity;
    function reset() { shown = { trainer: reduce ? 3 : 9, inference: 3, sandboxes: 7 }; target = { trainer: shown.trainer, inference: 3, sandboxes: 7 }; comets = []; next = 450; ri = 0; clock = 0; dist = 0; activity = 1.5; }
    reset();
    function len(p) { var s = 0; for (var i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
    function at(p, d) { for (var i = 1; i < p.length; i++) { var a = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= a) return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * d / a, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * d / a]; d -= a; } return p[p.length - 1]; }
    function card(x, y, w, h) { ctx.save(); rrect(ctx, x, y, w, h, 10); ctx.fillStyle = C.card; ctx.shadowColor = "rgba(4,8,4,0.6)"; ctx.shadowBlur = 32; ctx.shadowOffsetY = 2; ctx.fill(); ctx.restore(); rrect(ctx, x, y, w, h, 10); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.stroke(); }
    function label(s, x, y) { ctx.font = "500 " + 10 + "px " + stage.font; ctx.letterSpacing = "0.3px"; ctx.fillStyle = C.fg; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(s, x, y); ctx.letterSpacing = "0px"; }
    function lit(v, i) { return smooth(v - i); }
    function launch() {
      var r = routes[ri], n = 2;
      for (var k = 0; k < n; k++) comets.push({ at: clock + k * 340, route: r, pts: r.lanes[k % r.lanes.length], len: len(r.lanes[0]), launched: false, arrived: false, last: k === n - 1 });
      ri = (ri + 1) % routes.length; next = Infinity;
    }
    return {
      replay: function () { reset(); },
      click: function () {}, term: null,
      frame: function (dt) {
        if (!reduce) {
          clock += dt; dist += dt * 0.34;
          if (clock >= next) launch();
          comets.forEach(function (c) {
            if (!c.launched && clock >= c.at) { c.launched = true; c.d0 = dist - (clock - c.at) * 0.34; var rg = range[c.route.from]; target[c.route.from] = Math.max(rg[0], target[c.route.from] - (rg[1] - rg[0]) / 2); }
            if (c.launched && !c.arrived && dist - c.d0 >= c.len) { c.arrived = true; var rt = range[c.route.to]; target[c.route.to] = Math.min(rt[1], target[c.route.to] + (rt[1] - rt[0]) / 2); if (c.last) next = clock + 450 + (ri === 0 ? 250 : 0) + (routes[ri].from === "sandboxes" ? 1000 : 0); }
          });
          comets = comets.filter(function (c) { return !c.arrived || dist - c.d0 < c.len + 60; });
          var k = 1 - Math.exp(-dt / (1750 / 3));
          for (var key in shown) shown[key] += (target[key] - shown[key]) * k;
        }
        ctx.clearRect(0, 0, W, H);
        ctx.lineWidth = 1; ctx.strokeStyle = "rgba(255,255,255,0.10)";
        routes.forEach(function (r) { r.lanes.forEach(function (p) { ctx.beginPath(); p.forEach(function (q, i) { i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); }); });
        comets.forEach(function (c) {
          if (!c.launched) return;
          var L = len(c.pts), head = dist - c.d0, f = clamp((head / L - 0.65) / 0.35), from = col[c.route.from], to = col[c.route.to], mixc = from.map(function (v, i) { return Math.round(mix(c.route.from === "trainer" ? to[i] : v, to[i], smooth(f))); });
          for (var s = 0; s < 28; s++) {
            var a = head - s * 2.1, b = a - 2.4; if (a < 0 || b > L) continue;
            var p1 = at(c.pts, Math.max(0, b)), p2 = at(c.pts, Math.min(L, a)), al = Math.pow(1 - s / 28, 1.7);
            ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineCap = "round"; ctx.lineWidth = 1.5; ctx.strokeStyle = rgba(mixc, al); ctx.shadowColor = rgba(mixc, 0.45); ctx.shadowBlur = 5; ctx.stroke();
          }
          ctx.shadowBlur = 0; ctx.lineCap = "butt";
        });
        card(106, 64, 154, 170); card(284, 96, 282, 138); card(200, 258, 366, 186);
        label("TRAINER", 139, 95); label("INFERENCE", 317, 127); label("SANDBOXES", 233, 289);
        var i, a;
        for (i = 0; i < 9; i++) {
          a = lit(shown.trainer, rank.indexOf(i)); var s2 = 26 / Math.SQRT2;
          ctx.save(); ctx.translate(151 + i % 3 * 32, 133 + Math.floor(i / 3) * 32); ctx.rotate(Math.PI / 4); rrect(ctx, -s2 / 2 + 0.5, -s2 / 2 + 0.5, s2 - 1, s2 - 1, 2.5);
          ctx.fillStyle = rgba(C.orange, 0.1 + 0.2 * a); ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = rgba(C.orange, 0.3 + 0.7 * a); ctx.stroke(); ctx.restore();
        }
        for (i = 0; i < 14; i++) chip(ctx, 317 + i % 7 * 32, 153 + Math.floor(i / 7) * 32, lit(shown.inference, i));
        for (i = 0; i < 44; i++) { a = lit(shown.sandboxes, i); var bx = 233 + i % 11 * 28, by = 315 + Math.floor(i / 11) * 28; rrect(ctx, bx + 0.5, by + 0.5, 19, 19, 2.5); ctx.fillStyle = "rgba(255,255,255,0.03)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,0.15)"; ctx.stroke(); if (a > 0.01) { ctx.globalAlpha = a; ctx.fillStyle = rgba(C.purple, 0.1); ctx.fill(); ctx.strokeStyle = "#ad75f7"; ctx.stroke(); ctx.globalAlpha = 1; } }
      }
    };
  };

  /* A code card on the left over a field of 20 x 15 chips. When the code has appeared, chips light
     in a wave from the card and settle; pressing the card sends a bright band out again. */
  var CODE = [["@app.function", C.green], ["(\n    gpu=", null], ['"B200:8"', C.orange], [",\n    timeout=24 * HOURS,\n    volumes={CKPT: volume},\n)\n", null], ["@modal.clustered", C.green], ["(\n    size=16, rdma=", null], ["True", C.purple], ["\n)\n", null], ["def", C.purple], [" ", null], ["train", C.blue], ["(rollouts):\n    trainer.step(rollouts)\n    ...", null]];
  kinds.functions = function (inner, ctx, cmd, stage) {
    var card = el("mx__code", inner, "div"); card.setAttribute("role", "button"); card.tabIndex = 0; card.setAttribute("aria-label", "Run the code and send a wave through the cluster");
    var pre = el("", card, "pre"), hl = el("mx__hl", card, "span"), chars = [], i;
    CODE.forEach(function (seg) { seg[0].split("").forEach(function (ch) { var s = document.createElement("span"); s.className = "mx__ch"; s.textContent = ch; pre.appendChild(s); chars.push({ el: s, col: seg[1] ? rgba(seg[1], 1) : null, nl: ch === "\n" }); }); });
    var cells = [], cx0 = 200.758, cy0 = 269.258, Y = { l: 55, t: 118, r: 347, b: 421 }, run = 0, ready = false, band = -1, t = 0, state = "idle", maxD = 0;
    for (i = 0; i < 300; i++) { var x = 24 + i % 20 * 33, y = 20 + Math.floor(i / 20) * 34, d = Math.hypot(x + 12 - cx0, y + 12 - cy0); maxD = Math.max(maxD, d); cells.push({ x: x, y: y, d: d, hidden: x - 2 >= Y.l && x + 26 <= Y.r && y - 3 >= Y.t && y + 28 <= Y.b, light: 0, peak: 0, delay: 0, arrived: false, from: 0, to: 0, el: 0, hold: 0, trans: 0, rank: 0 }); }
    cells.forEach(function (c) { c.d /= maxD; });
    function show(n) { chars.forEach(function (c, k) { var v = k < n ? 1 : 0; c.el.style.opacity = String(0.1 + 0.9 * v); c.el.style.color = v && c.col ? c.col : v ? "#eef2eb" : "#e3e5e1"; }); }
    function spread(instant) {
      var order = cells.map(function (_, k) { return k; });
      for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), tmp = order[k]; order[k] = order[j]; order[j] = tmp; }
      cells.forEach(function (c, k) { c.rank = order[k]; c.peak = Math.random() < 0.22 ? 0 : 0.6 + Math.random() * 0.4; c.delay = ease("decel", c.d) * 1500; c.arrived = instant; c.light = instant ? c.peak : 0; c.from = c.light; c.to = Math.random() < 0.35 ? 0 : 0.4 + Math.random() * 0.6; c.el = 0; c.hold = 300 + Math.random() * 2800; c.trans = 300 * (0.85 + Math.random() * 0.85); });
      t = 0; state = "run";
    }
    async function intro() {
      var my = ++run; ready = false; state = "idle"; cells.forEach(function (c) { c.light = 0; c.arrived = false; }); show(0); card.setAttribute("aria-disabled", "true");
      await wait(600); if (my !== run) return;
      var n = chars.length, step = 440 * 0.5;
      for (var k = 1; k <= n; k += 4) { if (my !== run) return; show(k); await wait(reduce ? 0 : 38); }
      show(n); await wait(450); if (my !== run) return;
      card.classList.add("pressed"); spread(false); setTimeout(function () { card.classList.remove("pressed"); }, 560);
      await wait(2000); ready = true; card.setAttribute("aria-disabled", "false");
    }
    if (reduce) { show(chars.length); spread(true); ready = true; card.setAttribute("aria-disabled", "false"); } else intro();
    return {
      replay: function () { if (!reduce) intro(); },
      click: function () { if (ready && band < 0) { card.classList.remove("pressed"); void card.offsetWidth; card.classList.add("pressed"); hl.classList.remove("pulse"); void hl.offsetWidth; hl.classList.add("pulse"); band = 160; } },
      term: { el: card },
      frame: function (dt) {
        t += dt; if (band >= 0) { band += dt; if (band > 1650) band = -1; }
        ctx.clearRect(0, 0, W, H);
        cells.forEach(function (c) {
          if (state === "run") {
            if (!c.arrived) { var e = clamp((t - c.delay) / c.trans * 2); c.light = c.peak * smooth(e); if (e >= 1) { c.arrived = true; c.from = c.light; c.to = Math.random() < 0.35 ? 0 : 0.4 + Math.random() * 0.6; c.el = 0; } }
            else if (c.rank >= 32) c.light += (c.peak - c.light) * (1 - Math.exp(-dt / 180));
            else { c.el += dt * 0.8; if (c.el > c.hold) { var e2 = clamp((c.el - c.hold) / c.trans); c.light = mix(c.from, c.to, smooth(e2)); if (e2 >= 1) { c.from = c.light; c.to = c.light < 0.15 ? 0.45 + Math.random() * 0.55 : Math.random() < 0.42 ? 0 : 0.35 + Math.random() * 0.65; c.el = 0; c.hold = 300 + Math.random() * 1800; } } }
          }
          if (c.hidden) return;
          var u = band >= 0 ? (function (x) { return x <= 0 || x >= 1 ? 0 : x < 0.2 ? smooth(x / 0.2) : 1 - smooth((x - 0.2) / 0.8); })((band - c.d * 1000) / 650) : 0;
          chip(ctx, c.x, c.y, mix(c.light, 1, u));
          if (u > 0.02) { hex(ctx, c.x + 12, c.y + 12.5, 11.5, -Math.PI / 2); ctx.fillStyle = "rgba(199,255,180," + u * 0.24 + ")"; ctx.fill(); }
        });
        ctx.fillStyle = C.cell; ctx.fillRect(Y.l, Y.t, Y.r - Y.l, Y.b - Y.t);
      }
    };
  };

  /* ---- A stage: scales the surface, runs while on screen, wires pointer and keys ---- */
  function Stage(box) {
    var inner = box.querySelector(".mx__inner"), canvas = inner.querySelector("canvas"), ctx = canvas.getContext("2d");
    var stage = { font: getComputedStyle(box).fontFamily }, impl = null, raf = 0, visible = false, last = 0, scale = 1;
    function fit() {
      scale = box.clientWidth / W; inner.style.transform = "scale(" + scale + ")"; box.style.setProperty("--stage-scale", scale);
      var dpr = Math.min(2, devicePixelRatio || 1), cw = Math.round(W * scale * dpr), chh = Math.round(H * scale * dpr);
      canvas.width = cw; canvas.height = chh; canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(cw / W, 0, 0, chh / H, 0, 0);
    }
    fit();
    ctx.font = "10px " + stage.font;
    var make = kinds[box.dataset.kind] || kinds.endpoint;
    impl = make(inner, ctx, box.dataset.command, stage);
    function tick(now) {
      var dt = Math.min(64, now - (last || now)); last = now;
      impl.frame(dt, now);
      if (visible && !reduce) raf = requestAnimationFrame(tick);
    }
    function start() { cancelAnimationFrame(raf); last = 0; impl.frame(16, performance.now()); if (!reduce) raf = requestAnimationFrame(tick); }
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else cancelAnimationFrame(raf); }, { rootMargin: "100px" }).observe(box);
    new ResizeObserver(function () { fit(); if (visible) impl.frame(0, performance.now()); }).observe(box);
    var press = impl.term && impl.term.el;
    if (press) {
      press.addEventListener("click", function () { impl.click(); });
      press.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); impl.click(); } });
    }
    if (reduce) impl.frame(16, performance.now());
  }

  /* ---- The block: tab list follows the section in view ---- */
  document.querySelectorAll("[data-mx]").forEach(function (root) {
    var tabs = [].slice.call(root.querySelectorAll("[data-mx-tab]")), secs = [].slice.call(root.querySelectorAll("[data-mx-sec]"));
    secs.forEach(function (s) { Stage(s.querySelector(".mx__stage")); });
    function mark(i) { tabs.forEach(function (t, k) { if (k === i) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); }); }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) mark(secs.indexOf(e.target)); }); }, { rootMargin: "-30% 0px -60% 0px" });
    secs.forEach(function (s) { io.observe(s); });
  });
})();
