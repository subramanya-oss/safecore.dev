/* explainer.js: animated visuals and the tabbed explainer.
   Plain JavaScript, no dependencies. Drawing is done on <canvas>:
   it only runs while on screen and holds a still frame for reduced motion.

   Visuals:  grid, endpoint, flow, cube, stack, steps, cluster, functions, orbit, layers,
             hexcube, map, chart, log, scatter
   Markup:   <canvas data-visual="grid"> inside .anim or .explainer__stage */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var TAU = Math.PI * 2;

  /* ---- Colours come from the page tokens, so drawings follow the theme ---- */
  var palette = {};
  function readPalette() {
    var cs = getComputedStyle(root);
    function v(n, d) { return cs.getPropertyValue(n).trim() || d; }
    palette = {
      accent: v("--accent", "#34d59a"),
      brand: v("--brand", "#00e599"),
      dim: v("--border-strong", "#494b50"),
      line: v("--border", "#303236"),
      text: v("--muted", "#94979e"),
      fg: v("--fg", "#ffffff"),
      surface: v("--surface", "#131415"),
      warm: "#ff8a3d",
      violet: "#9a8cff"
    };
  }
  readPalette();
  new MutationObserver(readPalette).observe(root, { attributes: true, attributeFilter: ["class"] });

  function rgba(hex, a) {
    if (typeof hex !== "string") return "rgba(" + hex[0] + "," + hex[1] + "," + hex[2] + "," + a + ")";
    var h = hex.replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return "rgba(" + (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  /* ---- Visuals: each one is make(w, h) returning { draw(ctx, t, dt), poke() } ---- */
  var visuals = {};

  /* A field of dots; a wave of "containers" lights up from the centre */
  visuals.grid = function (w, h) {
    var pitch = 26, cols = Math.floor(w / pitch), rows = Math.floor(h / pitch);
    var ox = (w - (cols - 1) * pitch) / 2, oy = (h - (rows - 1) * pitch) / 2;
    var waves = [], heat = new Float32Array(cols * rows), last = -1e9;
    function poke(t, x, y) { waves.push({ t0: t, x: x == null ? w / 2 : x, y: y == null ? h / 2 : y }); }
    return {
      poke: poke,
      draw: function (ctx, t) {
        if (t - last > 3600) { last = t; poke(t); }
        for (var i = 0; i < heat.length; i++) heat[i] *= 0.96;
        waves = waves.filter(function (wv) { return t - wv.t0 < 2600; });
        for (var r = 0; r < rows; r++) {
          for (var c = 0; c < cols; c++) {
            var x = ox + c * pitch, y = oy + r * pitch, k = r * cols + c;
            waves.forEach(function (wv) {
              var d = Math.hypot(x - wv.x, y - wv.y), front = (t - wv.t0) * 0.28;
              if (Math.abs(d - front) < 18) heat[k] = 1;
            });
            var a = heat[k];
            ctx.fillStyle = a > 0.04 ? rgba(palette.accent, 0.18 + a * 0.82) : rgba(palette.dim, 0.55);
            ctx.beginPath();
            ctx.arc(x, y, 3.2 + a * 2.2, 0, TAU);
            ctx.fill();
            if (a > 0.5) {
              ctx.fillStyle = rgba(palette.accent, (a - 0.5) * 0.25);
              ctx.beginPath();
              ctx.arc(x, y, 11, 0, TAU);
              ctx.fill();
            }
          }
        }
      }
    };
  };

  /* Rings spread from the centre while requests fly in from the edges */
  visuals.endpoint = function (w, h) {
    var cx = w / 2, cy = h / 2, rings = [], packets = [], last = -1e9, nextPacket = 0;
    function poke(t) { rings.push(t); }
    return {
      poke: poke,
      draw: function (ctx, t) {
        if (t - last > 3000) { last = t; poke(t); }
        rings = rings.filter(function (r0) { return t - r0 < 2400; });
        ctx.lineWidth = 1;
        for (var i = 1; i <= 5; i++) {
          ctx.strokeStyle = rgba(palette.line, 0.9);
          ctx.beginPath();
          ctx.arc(cx, cy, i * Math.min(w, h) * 0.085, 0, TAU);
          ctx.stroke();
        }
        rings.forEach(function (r0) {
          var p = (t - r0) / 2400;
          ctx.strokeStyle = rgba(palette.accent, 0.9 * (1 - p));
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, 30 + p * Math.min(w, h) * 0.5, 0, TAU);
          ctx.stroke();
        });
        if (t > nextPacket) {
          nextPacket = t + 260 + Math.random() * 380;
          var ang = Math.random() * TAU, rad = Math.max(w, h) * 0.5;
          packets.push({ t0: t, x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad });
        }
        packets = packets.filter(function (p) { return t - p.t0 < 1400; });
        packets.forEach(function (p) {
          var k = (t - p.t0) / 1400, e = k * k;
          var x = p.x + (cx - p.x) * e, y = p.y + (cy - p.y) * e;
          ctx.fillStyle = rgba(palette.accent, 1 - k * 0.8);
          ctx.beginPath();
          ctx.arc(x, y, 2.6, 0, TAU);
          ctx.fill();
        });
      }
    };
  };

  /* Three boxes of cells (trainer, inference, sandboxes): a green wave runs through them */
  visuals.flow = function (w, h) {
    var boxes = [
      { name: "TRAINER", x: 0.08, y: 0.1, w: 0.36, h: 0.36, cols: 3, rows: 3, col: palette.warm },
      { name: "INFERENCE", x: 0.52, y: 0.2, w: 0.4, h: 0.3, cols: 7, rows: 2, col: palette.accent },
      { name: "SANDBOXES", x: 0.28, y: 0.58, w: 0.64, h: 0.34, cols: 11, rows: 4, col: palette.violet }
    ];
    var links = [[0, 1], [1, 2], [2, 0]], packets = [], last = -1e9, order = [0, 1, 2];
    function poke(t) { last = t; packets.push({ t0: t, i: 0 }); }
    function edge(b, side) {
      return side === 0 ? { x: (b.x + b.w) * w, y: (b.y + b.h / 2) * h } : { x: b.x * w + b.w * w / 2, y: (b.y + b.h) * h };
    }
    return {
      poke: poke,
      draw: function (ctx, t) {
        if (t - last > 5200) poke(t);
        packets = packets.filter(function (p) { return t - p.t0 < 3600; });
        var lit = [0, 0, 0];
        packets.forEach(function (p) { var k = (t - p.t0) / 3600; lit[order[Math.min(2, Math.floor(k * 3))]] = 1; });
        boxes.forEach(function (b, bi) {
          var bx = b.x * w, by = b.y * h, bw = b.w * w, bh = b.h * h;
          ctx.fillStyle = rgba(palette.surface, 0.9);
          ctx.strokeStyle = lit[bi] ? rgba(b.col, 0.8) : rgba(palette.line, 1);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 4) : ctx.rect(bx, by, bw, bh);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = palette.text;
          ctx.font = "500 10px " + getComputedStyle(root).getPropertyValue("--font-mono");
          ctx.fillText(b.name, bx + 14, by + 20);
          var gx = bx + 14, gy = by + 34, gw = bw - 28, gh = bh - 48;
          for (var r = 0; r < b.rows; r++) {
            for (var c = 0; c < b.cols; c++) {
              var x = gx + (c + 0.5) * gw / b.cols, y = gy + (r + 0.5) * gh / b.rows;
              var on = lit[bi] && ((c + r * 2 + Math.floor(t / 140)) % 4 < 2);
              ctx.fillStyle = on ? b.col : rgba(palette.dim, 0.6);
              ctx.beginPath();
              ctx.arc(x, y, Math.min(5, gw / b.cols / 3), 0, TAU);
              ctx.fill();
            }
          }
        });
        links.forEach(function (l) {
          var a = edge(boxes[l[0]], 0), b = edge(boxes[l[1]], 1);
          ctx.strokeStyle = rgba(palette.line, 1);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(a.x + 14, a.y);
          ctx.lineTo(a.x + 14, b.y + 14);
          ctx.stroke();
        });
      }
    };
  };

  /* Dotted 3D shapes that turn slowly; pointer movement speeds them up */
  /* ---- More visuals, in the order they appear on the reference page ---- */

  /* Small helpers shared by the drawings below */
  function hex(ctx, cx, cy, r, rot) { ctx.beginPath(); for (var i = 0; i < 6; i++) { var a = rot + i * TAU / 6; i ? ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h); }
  function dot(ctx, x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  function glow(ctx, x, y, r, col, a) { dot(ctx, x, y, r, rgba(col, a)); }
  function poly(ctx, pts, close) { ctx.beginPath(); pts.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); if (close) ctx.closePath(); ctx.stroke(); }
  function hexPts(cx, cy, r, rot) { var o = [], i; for (i = 0; i < 6; i++) o.push([cx + Math.cos(rot + i * TAU / 6) * r, cy + Math.sin(rot + i * TAU / 6) * r]); return o; }

  /* Functions: a code card over a field of circles that fan out in rings when run */
  visuals.functions = function (w, h) {
    var g = visuals.grid(w, h), lines = [[0, 0.62], [14, 0.38], [14, 0.5], [14, 0.3], [0, 0.55], [14, 0.46], [0, 0.34]];
    return {
      poke: g.poke,
      draw: function (ctx, t, dt) {
        g.draw(ctx, t, dt);
        var cw = Math.min(w * 0.42, 260), ch = 34 + lines.length * 16, x = (w - cw) / 2, y = (h - ch) / 2;
        ctx.fillStyle = rgba(palette.surface, 0.96);
        ctx.strokeStyle = palette.line;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x, y, cw, ch, 6) : ctx.rect(x, y, cw, ch);
        ctx.fill();
        ctx.stroke();
        lines.forEach(function (l, i) {
          var shown = Math.max(0, Math.min(1, (t / 220 - i * 0.6) / 1));
          ctx.fillStyle = i === 0 ? rgba(palette.accent, 0.8) : rgba(palette.text, 0.55);
          ctx.fillRect(x + 16 + l[0], y + 18 + i * 16, (cw - 40 - l[0]) * l[1] * shown, 4);
        });
      }
    };
  };

  /* Line art: a circle with six nodes turning around a square */
  visuals.orbit = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.36, a = t / 4000;
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(palette.text, 0.7);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
        var q = r * 0.42;
        ctx.strokeStyle = rgba(palette.dim, 1);
        ctx.strokeRect(cx - q, cy - q, q * 2, q * 2);
        for (var i = 0; i < 6; i++) {
          var an = a + i * TAU / 6, x = cx + Math.cos(an) * r, y = cy + Math.sin(an) * r;
          ctx.strokeStyle = rgba(palette.dim, 0.9);
          poly(ctx, [[x, y], [cx + Math.cos(an) * q * 1.2, cy + Math.sin(an) * q * 1.2]]);
          glow(ctx, x, y, 8 + Math.sin(t / 500 + i) * 2, "#3cc8ff", 0.15);
          dot(ctx, x, y, 3.2, "#3cc8ff");
        }
      }
    };
  };

  /* Line art: three isometric planes with a lit node on each outer corner */
  visuals.layers = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w / 2, cy = h / 2, s = Math.min(w, h) * 0.3, i;
        ctx.lineWidth = 1;
        for (i = 0; i < 3; i++) {
          var oy = cy + (i - 1) * s * 0.42 + Math.sin(t / 1400 + i) * 3, a = 1 - i * 0.28;
          var p = [[cx, oy - s * 0.5], [cx + s, oy], [cx, oy + s * 0.5], [cx - s, oy]];
          ctx.strokeStyle = rgba(palette.text, 0.8 * a);
          poly(ctx, p, true);
          if (i < 2) p.forEach(function (c, k) { if (k % 2 === 1 || i === 0) { var on = (Math.floor(t / 600) + k + i) % 4 === 0; glow(ctx, c[0], c[1], on ? 12 : 8, palette.warm, on ? 0.3 : 0.12); dot(ctx, c[0], c[1], 3.4, palette.warm); } });
        }
      }
    };
  };

  /* Line art: a hexagon of violet nodes lighting in turn around a turning cube */
  visuals.hexcube = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.38, hp = hexPts(cx, cy, r, -TAU / 12), i;
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(palette.text, 0.7);
        poly(ctx, hp, true);
        var a = t / 3000, c = Math.cos(a), sn = Math.sin(a), k = r * 0.3, v = [];
        for (i = 0; i < 8; i++) { var x = i & 1 ? 1 : -1, y = i & 2 ? 1 : -1, z = i & 4 ? 1 : -1; v.push([cx + (x * c - z * sn) * k, cy + (y * 0.9 + (x * sn + z * c) * 0.35) * k]); }
        ctx.strokeStyle = rgba(palette.dim, 1);
        [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(function (e) { poly(ctx, [v[e[0]], v[e[1]]]); });
        hp.forEach(function (p, n) {
          var on = Math.floor(t / 500) % 6 === n;
          ctx.strokeStyle = rgba(palette.dim, 0.6);
          poly(ctx, [[cx, cy], p]);
          glow(ctx, p[0], p[1], on ? 13 : 8, palette.violet, on ? 0.35 : 0.14);
          dot(ctx, p[0], p[1], 3.4, palette.violet);
        });
      }
    };
  };

  /* A world of dots (a coarse bitmap) with regions that pulse and a label on one */
  var WORLD = [
    "..........................................................................",
    "..........................................................................",
    ".....######.....##...........................########.....................",
    "...##########...####....#...............#############..######.............",
    "..############..####...###.............##################################..",
    "..###########.....###.#####.............####################################",
    "...#########........######..............###################################",
    "....#######..........####.................##################################",
    ".....######.............................######################.....####....",
    "......#####............................##########.##########......###......",
    ".......####.............................#########..######.....##############",
    ".......#####............................########....###.......###########..",
    "........#####..........................#########.............####..###.....",
    ".........#####............................#######..................#......",
    "..........#####............................######...................####..",
    "...........####............................#####..................#####...",
    "...........####............................####.....................##....",
    "............###............................###...............................",
    "............##.............................##................................",
    "............#..............................#.................................",
    "........................................................................."
  ];
  visuals.map = function (w, h) {
    var rows = WORLD.length, cols = WORLD[0].length, cell = Math.min(w / cols, h / rows), ox = (w - cols * cell) / 2, oy = (h - rows * cell) / 2;
    var land = [], r, c;
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) if (WORLD[r][c] === "#") land.push([c, r]);
    var hubs = [[10, 6, "US-West"], [14, 5, "US-East"], [44, 4, "EU-West"], [60, 7, "Asia-East"], [63, 12, "AU-East"], [19, 12, "SA-East"]];
    return {
      poke: function () {},
      draw: function (ctx, t) {
        land.forEach(function (p, i) {
          var tw = 0.35 + 0.35 * Math.sin(t / 1300 + i * 0.7);
          dot(ctx, ox + (p[0] + 0.5) * cell, oy + (p[1] + 0.5) * cell, cell * 0.28, rgba(palette.text, 0.2 + tw * 0.4));
        });
        hubs.forEach(function (hb, i) {
          var x = ox + (hb[0] + 0.5) * cell, y = oy + (hb[1] + 0.5) * cell, p = ((t + i * 700) % 3200) / 3200;
          ctx.strokeStyle = rgba(palette.accent, 0.7 * (1 - p));
          ctx.beginPath(); ctx.arc(x, y, 4 + p * 26, 0, TAU); ctx.stroke();
          dot(ctx, x, y, 3.5, palette.accent);
          if (i === 0) { ctx.fillStyle = palette.accent; ctx.font = "500 11px " + getComputedStyle(root).getPropertyValue("--font-mono"); ctx.fillText(hb[2], x + 9, y + 4); }
        });
      }
    };
  };

  /* A live line chart: the series scrolls and a pulsing dot marks the latest value */
  visuals.chart = function (w, h) {
    var n = 48, ys = [], v = 0.55, i;
    for (i = 0; i < n; i++) { v = Math.max(0.15, Math.min(0.9, v + (Math.random() - 0.5) * 0.2)); ys.push(v); }
    var next = 0;
    return {
      poke: function () {},
      draw: function (ctx, t) {
        if (t > next) { next = t + 420; v = Math.max(0.15, Math.min(0.9, v + (Math.random() - 0.5) * 0.22)); ys.push(v); ys.shift(); }
        var px = 24, top = 52, bh = h - top - 28, bw = w - px * 2;
        ctx.fillStyle = palette.text; ctx.font = "400 12px " + getComputedStyle(root).getPropertyValue("--font-mono");
        ctx.fillText("GPU utilization", px, 28);
        ctx.fillStyle = palette.fg; ctx.fillText(Math.round(ys[n - 1] * 100) + "%", w - px - 34, 28);
        ctx.strokeStyle = rgba(palette.line, 1); ctx.lineWidth = 1;
        for (i = 0; i < 4; i++) poly(ctx, [[px, top + bh * i / 3], [px + bw, top + bh * i / 3]]);
        var pts = ys.map(function (y, k) { return [px + bw * k / (n - 1), top + bh * (1 - y)]; });
        var g = ctx.createLinearGradient(0, top, 0, top + bh); g.addColorStop(0, rgba(palette.accent, 0.28)); g.addColorStop(1, rgba(palette.accent, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], top + bh); pts.forEach(function (p) { ctx.lineTo(p[0], p[1]); }); ctx.lineTo(px + bw, top + bh); ctx.fill();
        ctx.strokeStyle = palette.accent; ctx.lineWidth = 1.6; poly(ctx, pts);
        var e = pts[n - 1], pr = (t % 1200) / 1200;
        glow(ctx, e[0], e[1], 4 + pr * 10, palette.accent, 0.4 * (1 - pr)); dot(ctx, e[0], e[1], 3.2, palette.accent);
      }
    };
  };

  /* A log table: new rows slide in at the top, the older ones move down */
  visuals.log = function (w, h) {
    var names = ["sandbox.create", "image.push", "volume.delete", "deploy.start", "sandbox.terminate"], rows = [], next = 0, id = 0, k0;
    for (k0 = 0; k0 < 6; k0++) rows.push({ t0: -1e5, name: names[id++ % names.length], w: 0.4 + (k0 * 0.37 % 0.3) });
    return {
      poke: function () {},
      draw: function (ctx, t) {
        if (t > next) { next = t + 1500; rows.unshift({ t0: t, name: names[id++ % names.length], w: 0.4 + Math.random() * 0.3 }); rows = rows.slice(0, 7); }
        var px = 24, rh = 38, mono = getComputedStyle(root).getPropertyValue("--font-mono");
        ctx.fillStyle = palette.text; ctx.font = "400 11px " + mono; ctx.fillText("Audit log", px, 30);
        ctx.strokeStyle = palette.line; ctx.lineWidth = 1; poly(ctx, [[px, 44], [w - px, 44]]);
        rows.forEach(function (r, i) {
          var k = Math.min(1, (t - r.t0) / 420), e = 1 - Math.pow(1 - k, 3), y = 52 + (i - 1 + e) * rh;
          ctx.globalAlpha = (i === 0 ? e : 1) * (1 - i * 0.1);
          dot(ctx, px + 6, y + 14, 6, rgba(i % 2 ? palette.violet : palette.warm, 0.8));
          ctx.fillStyle = palette.fg; ctx.font = "500 12px " + mono; ctx.fillText(r.name, px + 22, y + 18);
          ctx.fillStyle = rgba(palette.dim, 1); ctx.fillRect(w * 0.62, y + 10, (w * 0.3) * r.w, 5);
          poly(ctx, [[px, y + rh - 4], [w - px, y + rh - 4]]);
          ctx.globalAlpha = 1;
        });
      }
    };
  };

  /* Twinkling shapes: a quiet field where a few turn bright for a moment */
  visuals.scatter = function (w, h) {
    var cols = Math.floor(w / 46), rows = Math.floor(h / 46), cells = [], i;
    for (i = 0; i < cols * rows; i++) cells.push({ kind: i % 4, lit: Math.random() < 0.12 ? 1 : 0, next: Math.random() * 3000 });
    return {
      poke: function () { cells.forEach(function (c) { c.lit = 1; }); },
      draw: function (ctx, t, dt) {
        var ox = (w - (cols - 1) * 46) / 2, oy = (h - (rows - 1) * 46) / 2;
        cells.forEach(function (c, i) {
          if (t > c.next) { c.lit = 1; c.next = t + 2000 + Math.random() * 5000; }
          c.lit = Math.max(0, c.lit - dt / 1400);
          var x = ox + (i % cols) * 46, y = oy + Math.floor(i / cols) * 46, col = c.lit > 0.02 ? rgba(palette.warm, 0.3 + c.lit * 0.7) : rgba(palette.dim, 0.7);
          ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 1.4;
          if (c.kind === 0) poly(ctx, hexPts(x, y, 7, 0), true);
          else if (c.kind === 1) poly(ctx, [[x, y - 8], [x + 8, y], [x, y + 8], [x - 8, y]], true);
          else if (c.kind === 2) ctx.strokeRect(x - 6, y - 6, 12, 12);
          else { ctx.beginPath(); ctx.arc(x, y, 6, 0, TAU); ctx.stroke(); }
          if (c.lit > 0.4) ctx.fill();
        });
      }
    };
  };

  /* ---- Honeycomb shapes by ray marching (WebGL) ----
     Modelled on how the reference draws them: four signed-distance shapes (box frame, three slabs,
     eight corner cubes, a four-step stair) are lit by a key and a fill light; the screen is cut
     into a honeycomb of cells, each cell samples the lit scene at its centre, and the brightness
     picks one of 16 tiers: a colour and a glyph (dot, small ring, ring, solid hexagon). A bloom is
     added on top. One shared off-screen context draws every shape and each canvas copies its part.
     The shapes need WebGL: without it their tiles stay empty (the reference does the same, showing a still poster). */
  var GL = (function () {
    var cv = document.createElement("canvas"), gl;
    try { gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: "high-performance" }); } catch (e) { gl = null; }
    if (!gl) return null;
    var HP = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
    var VS = "attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }";

    /* Pass A: ray march the shape once per half cell into a small texture (luminance in r, coverage in a) */
    var FS_SHAPE = HP + [
      "varying vec2 vUv;",
      "uniform float uAspect; uniform float uShape; uniform float uAz; uniform float uEl; uniform float uScale; uniform vec2 uOff; uniform float uAmbient; uniform float uOcc; uniform float uFall; uniform float uGlow;",
      "const float BEVEL = 0.08;",
      "float rbox(vec3 p, vec3 b, float r){ vec3 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, max(d.y, d.z)), 0.0) - r; }",
      "float frame(vec3 p, vec3 b, float t){ vec3 d = abs(p) - b; vec3 f = abs(d + t) - t;",
      "  return min(min(length(max(vec3(d.x, f.y, f.z), 0.0)) + min(max(d.x, max(f.y, f.z)), 0.0), length(max(vec3(f.x, d.y, f.z), 0.0)) + min(max(f.x, max(d.y, f.z)), 0.0)), length(max(vec3(f.x, f.y, d.z), 0.0)) + min(max(f.x, max(f.y, d.z)), 0.0)); }",
      "float stair(vec3 p){ p.xz = -p.xz; float r = BEVEL;",
      "  float a = rbox(p - vec3(0.0, -0.75, 0.0), vec3(1.0 - r, 0.25 - r, 1.0 - r), r);",
      "  float b = rbox(p - vec3(0.0, -0.5, 0.25), vec3(1.0 - r, 0.5 - r, 0.75 - r), r);",
      "  float c = rbox(p - vec3(0.0, -0.25, 0.5), vec3(1.0 - r, 0.75 - r, 0.5 - r), r);",
      "  float d = rbox(p - vec3(0.0, 0.0, 0.75), vec3(1.0 - r, 1.0 - r, 0.25 - r), r);",
      "  return min(min(a, b), min(c, d)); }",
      "float slabs(vec3 p){ float h = 0.1325; vec3 b = vec3(1.0 - BEVEL, max(0.001, h - BEVEL), 1.0 - BEVEL);",
      "  return min(rbox(p, b, BEVEL), rbox(vec3(p.x, abs(p.y) - (1.0 - h), p.z), b, BEVEL)); }",
      "float map(vec3 p){",
      "  if (uShape < 0.5) return frame(p, vec3(1.0 - BEVEL), max(0.001, 0.125 - BEVEL)) - BEVEL;",
      "  if (uShape < 1.5) return slabs(p);",
      "  if (uShape < 2.5) return rbox(abs(p) - vec3(0.75), vec3(max(0.001, 0.25 - BEVEL)), BEVEL);",
      "  return stair(p); }",
      "vec3 normalAt(vec3 p){ vec2 e = vec2(1.0, -1.0) * 0.0006; return normalize(e.xyy * map(p + e.xyy) + e.yyx * map(p + e.yyx) + e.yxy * map(p + e.yxy) + e.xxx * map(p + e.xxx)); }",
      "void main(){",
      "  vec2 uv = (vUv - 0.5) * vec2(uAspect, 1.0) - uOff;",
      "  vec3 dir = vec3(cos(uEl) * sin(uAz), sin(uEl), cos(uEl) * cos(uAz));",
      "  vec3 cam = dir * 6.0; vec3 fw = normalize(-cam); vec3 rt = normalize(cross(fw, vec3(0.0, 1.0, 0.0))); vec3 up = cross(rt, fw);",
      "  vec3 ro = cam + (rt * uv.x + up * uv.y) * uScale; float t = 0.0; bool hit = false;",
      "  for (int i = 0; i < 72; i++){ float d = map(ro + fw * t); if (d < 0.0015){ hit = true; break; } t += d; if (t > 20.0) break; }",
      "  if (!hit){ gl_FragColor = vec4(0.0); return; }",
      "  vec3 p = ro + fw * t; vec3 n = normalAt(p); vec3 v = -fw;",
      /* the reference's fixed world-space lights */
      "  vec3 kd = vec3(0.9561591, -0.0174524, 0.2923201); vec3 fd = vec3(0.0, -0.5299193, -0.8480481);",
      "  float k = max(dot(n, kd), 0.0), f = max(dot(n, fd), 0.0), occ = 0.0, w = 1.0;",
      "  for (int s = 1; s <= 4; s++){ float dd = float(s) * 0.09; occ += (dd - map(p + n * dd)) * w; w *= 0.7; }",
      "  occ = clamp(1.0 - occ * uOcc, 0.0, 1.0);",
      "  vec3 hv = normalize(kd + v); float spec = 0.5 * pow(max(dot(n, hv), 0.0), 20.0); float rim = pow(1.0 - max(dot(n, v), 0.0), 2.5);",
      "  vec3 base = vec3(0.0, 0.9, 0.46);",
      "  vec3 col = base * (uAmbient + k * 1.11 + f * 0.79) * occ + vec3(0.78, 1.0, 0.86) * spec * 0.95 + base * rim * 0.83 + base * uGlow * (0.2 + rim);",
      "  float rear = smoothstep(0.0, 1.25, dot(p, fw)); col *= max(0.1, 1.0 - rear * uFall);",
      "  col = col / (col + vec3(1.0));",
      "  gl_FragColor = vec4(dot(col, vec3(0.299, 0.587, 0.114)), 0.0, 0.0, 1.0); }"
    ].join("\n");

    /* Pass P: the honeycomb. Each hex cell reads the shape at its centre, picks a tier and draws a glyph */
    var FS_PATTERN = HP + [
      "varying vec2 vUv;",
      "uniform vec2 uRes; uniform float uAspect; uniform float uScaleP; uniform float uCell; uniform float uLum; uniform vec2 uOff; uniform sampler2D uShape;",
      "float rand(vec2 c, float s){ return fract(sin(dot(c, vec2(63.31, 17.77)) + s) * 9631.23); }",
      "float sdHex(vec2 p, float r){ p = abs(p); return max(dot(p, vec2(0.5, 0.8660254)), p.x) - r; }",
      "float sm(float e0, float e1, float x){ return e0 < e1 ? smoothstep(e0, e1, x) : 1.0 - smoothstep(e1, e0, x); }",
      "float seg(vec2 p, vec2 a, vec2 b, float r){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }",
      /* the 16 tier colours of the reference */
      "vec3 tierColour(float t){",
      "  if (t < 0.5) return vec3(0.0745, 0.0863, 0.0784); if (t < 1.5) return vec3(0.1451, 0.2118, 0.1529); if (t < 2.5) return vec3(0.1137, 0.1961, 0.1098); if (t < 3.5) return vec3(0.1137, 0.3098, 0.1490);",
      "  if (t < 4.5) return vec3(0.1216, 0.2078, 0.1020); if (t < 5.5) return vec3(0.1333, 0.2588, 0.1412); if (t < 6.5) return vec3(0.1412, 0.4118, 0.2000); if (t < 7.5) return vec3(0.1490, 0.4431, 0.2078);",
      "  if (t < 8.5) return vec3(0.2627, 0.6627, 0.2824); if (t < 9.5) return vec3(0.2471, 0.6549, 0.2824); if (t < 10.5) return vec3(0.5294, 0.6824, 0.3255); if (t < 11.5) return vec3(0.5725, 0.7647, 0.3333);",
      "  if (t < 12.5) return vec3(0.6353, 0.7569, 0.3647); if (t < 13.5) return vec3(0.6510, 0.7686, 0.3725); if (t < 14.5) return vec3(0.8039, 0.8745, 0.4000); return vec3(0.8157, 0.8745, 0.4039); }",
      /* glyphs: 0 junction, 1 asterisk, 2 corners, 7 split hexagon, 8 solid hexagon (unit box, y down, 0.92 of a cell) */
      "float glyph(vec2 q, float tier, float px){",
      "  float aa = px / 0.92; vec2 s = vec2(q.x, -q.y) / 0.92; int g = 0; float m = mod(tier, 16.0);",
      "  if (m < 0.5 || (m > 2.5 && m < 3.5) || (m > 8.5 && m < 9.5) || (m > 11.5 && m < 12.5)) g = 0;",
      "  else if ((m > 0.5 && m < 1.5) || (m > 3.5 && m < 4.5) || (m > 9.5 && m < 10.5) || (m > 12.5 && m < 13.5)) g = 1;",
      "  else if ((m > 1.5 && m < 2.5) || (m > 10.5 && m < 11.5)) g = 2;",
      "  else if ((m > 4.5 && m < 5.5) || (m > 6.5 && m < 7.5) || (m > 13.5 && m < 14.5)) g = 7;",
      "  else g = 8;",
      "  if (g == 0){ float d = min(seg(s, vec2(0.0, -0.38), vec2(0.0, 0.07), 0.044), min(seg(s, vec2(0.0, 0.07), vec2(-0.40, 0.30), 0.044), seg(s, vec2(0.0, 0.07), vec2(0.40, 0.30), 0.044))); return sm(aa, -aa, d); }",
      "  if (g == 1){ float d = min(seg(s, vec2(0.0, -0.43), vec2(0.0, 0.43), 0.042), min(seg(s, vec2(-0.37, -0.215), vec2(0.37, 0.215), 0.042), seg(s, vec2(-0.37, 0.215), vec2(0.37, -0.215), 0.042))); return sm(aa, -aa, d); }",
      "  if (g == 2){ float d = 1e3; for (int i = 0; i < 3; i++){ float a = -1.5708 + float(i) * 2.0944; vec2 c = vec2(cos(a), sin(a)) * 0.45; vec2 n1 = vec2(cos(a + 1.0472), sin(a + 1.0472)) * 0.45, n2 = vec2(cos(a - 1.0472), sin(a - 1.0472)) * 0.45; d = min(d, min(seg(s, c, mix(c, n1, 0.38), 0.040), seg(s, c, mix(c, n2, 0.38), 0.040))); } return sm(aa, -aa, d); }",
      "  if (g == 7){ float hx = sdHex(vec2(s.x, -s.y), 0.435); float cut = min(seg(s, vec2(0.0, 0.0), vec2(0.0, 0.40), 0.045), min(seg(s, vec2(0.0, 0.0), vec2(-0.30, -0.17), 0.045), seg(s, vec2(0.0, 0.0), vec2(0.30, -0.17), 0.045))); return sm(aa, -aa, max(hx, -cut)); }",
      "  return sm(aa, -aa, sdHex(vec2(s.x, -s.y), 0.435)); }",
      "void main(){",
      "  vec2 uv0 = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y - uOff; vec2 point = uv0 * uScaleP;",
      "  vec2 spc = vec2(1.0, 1.7320508075688772);",
      "  vec4 cen = floor(vec4(point, point - vec2(0.5, 0.8660254037844386)) / vec4(spc, spc)) + 0.5;",
      "  vec4 offs = vec4(point - cen.xy * spc, point - (cen.zw + 0.5) * spc);",
      "  bool first = dot(offs.xy, offs.xy) < dot(offs.zw, offs.zw);",
      "  vec2 gv = first ? offs.xy : offs.zw; vec2 id = first ? cen.xy : cen.zw + 0.5;",
      "  vec2 uvC = (point - gv) / uScaleP;",
      "  vec4 s = texture2D(uShape, (uvC + uOff) / vec2(uAspect, 1.0) + 0.5);",
      "  if (s.a < 0.5){ gl_FragColor = vec4(0.0); return; }",
      "  float lum = clamp(s.r * uLum, 0.0, 1.0);",
      "  float tier = clamp(floor((lum + (rand(id, 11.7) - 0.5) * 0.5 / 16.0) * 16.0), 0.0, 15.0);",
      "  float gt = tier; float sel = fract(sin(dot(id, vec2(12.9898, 78.233)) + 17.13) * 43758.5453); if (sel < 0.34){ float vr = fract(sin(dot(id, vec2(93.9898, 67.345)) + 31.41) * 23421.631); gt = min(floor(vr * 16.0), 15.0); }",
      "  vec3 boosted = tierColour(tier) * 1.6; vec3 col = boosted / max(max(boosted.r, max(boosted.g, boosted.b)), 1.0);",
      "  float g = glyph(gv, gt, 1.5 / uCell);",
      "  gl_FragColor = vec4(col * g, g); }"
    ].join("\n");

    /* Bloom: a bright pass at a quarter size, then blurs at three sizes, added back in one last pass */
    var FS_BRIGHT = HP + "varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uTexel; void main(){ vec4 s = 0.25 * (texture2D(uSrc, vUv + uTexel) + texture2D(uSrc, vUv - uTexel) + texture2D(uSrc, vUv + vec2(uTexel.x, -uTexel.y)) + texture2D(uSrc, vUv - vec2(uTexel.x, -uTexel.y))); float l = dot(s.rgb, vec3(0.2126, 0.7152, 0.0722)); float m = smoothstep(0.39, 1.13, l); gl_FragColor = vec4(s.rgb * m * 1.2, 1.0); }";
    var FS_BLUR = HP + "varying vec2 vUv; uniform sampler2D uSrc; uniform vec2 uDir; void main(){ vec4 c = texture2D(uSrc, vUv) * 0.2270270270; c += (texture2D(uSrc, vUv + uDir * 1.3846153846) + texture2D(uSrc, vUv - uDir * 1.3846153846)) * 0.3162162162; c += (texture2D(uSrc, vUv + uDir * 3.2307692308) + texture2D(uSrc, vUv - uDir * 3.2307692308)) * 0.0702702703; gl_FragColor = c; }";
    var FS_COMP = HP + "varying vec2 vUv; uniform sampler2D uScene; uniform sampler2D uB1; uniform sampler2D uB2; uniform sampler2D uB3; uniform float uBloom; void main(){ vec4 s = texture2D(uScene, vUv); vec3 b = (texture2D(uB1, vUv).rgb * 0.5 + texture2D(uB2, vUv).rgb * 0.4 + texture2D(uB3, vUv).rgb * 0.35) * uBloom * 1.9; float a = clamp(s.a + dot(b, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0); gl_FragColor = vec4(s.rgb + b, a); }";

    function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
    function prog(fs, names) {
      var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, fs); if (!v || !f) return null;
      var p = gl.createProgram(); gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, "p"); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
      var u = {}; names.forEach(function (n) { u[n] = gl.getUniformLocation(p, n); }); return { p: p, u: u };
    }
    var PA = prog(FS_SHAPE, ["uAspect", "uShape", "uAz", "uEl", "uScale", "uOff", "uAmbient", "uOcc", "uFall", "uGlow"]);
    var PP = prog(FS_PATTERN, ["uRes", "uAspect", "uScaleP", "uCell", "uLum", "uOff", "uShape"]);
    var PT = prog(FS_BRIGHT, ["uSrc", "uTexel"]);
    var PB = prog(FS_BLUR, ["uSrc", "uDir"]);
    var PC = prog(FS_COMP, ["uScene", "uB1", "uB2", "uB3", "uBloom"]);
    if (!PA || !PP || !PT || !PB || !PC) return null;
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);

    function fbo(w, h) {
      var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return { t: t, f: f, w: w, h: h };
    }
    var sets = {}, order = [];
    function setFor(W2, H2, SW, SH) {
      var key = W2 + "x" + H2 + "/" + SW + "x" + SH;
      if (sets[key]) return sets[key];
      var q = function (d) { return [Math.max(2, Math.round(W2 / d)), Math.max(2, Math.round(H2 / d))]; };
      var s = { shape: fbo(SW, SH), scene: fbo(W2, H2) }, d, k;
      [4, 8, 16].forEach(function (div, i) { k = q(div); s["a" + i] = fbo(k[0], k[1]); s["b" + i] = fbo(k[0], k[1]); });
      sets[key] = s; order.push(key);
      if (order.length > 6) { var ok = order.shift(), old = sets[ok]; Object.keys(old).forEach(function (n) { gl.deleteTexture(old[n].t); gl.deleteFramebuffer(old[n].f); }); delete sets[ok]; }
      return s;
    }
    function bind(f, tex, unit, loc) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(loc, unit); }
    function pass(target, w, h) { gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.f : null); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }

    return {
      cv: cv,
      /* Draws one shape at w x h CSS pixels (times dpr) and returns the shared canvas plus its source rectangle */
      render: function (o) {
        var dpr = o.dpr, W2 = Math.round(o.w * dpr), H2 = Math.round(o.h * dpr), cellPx = o.cell * dpr;
        var SW = Math.max(8, Math.ceil(W2 / cellPx * 2)), SH = Math.max(8, Math.ceil(H2 / cellPx * 2));
        if (cv.width < W2 || cv.height < H2) { cv.width = Math.max(cv.width, W2); cv.height = Math.max(cv.height, H2); }
        var S = setFor(W2, H2, SW, SH), asp = W2 / H2;
        gl.useProgram(PA.p);
        gl.uniform1f(PA.u.uAspect, asp); gl.uniform1f(PA.u.uShape, o.shape); gl.uniform1f(PA.u.uAz, o.az); gl.uniform1f(PA.u.uEl, o.el); gl.uniform1f(PA.u.uScale, o.scale);
        gl.uniform2f(PA.u.uOff, o.ox || 0, 0); gl.uniform1f(PA.u.uAmbient, o.ambient); gl.uniform1f(PA.u.uOcc, o.occ); gl.uniform1f(PA.u.uFall, o.fall); gl.uniform1f(PA.u.uGlow, o.glow || 0);
        pass(S.shape, SW, SH);
        gl.useProgram(PP.p);
        bind(0, S.shape.t, 0, PP.u.uShape);
        gl.uniform2f(PP.u.uRes, W2, H2); gl.uniform1f(PP.u.uAspect, asp); gl.uniform1f(PP.u.uScaleP, o.cellsPerHeight); gl.uniform1f(PP.u.uCell, cellPx); gl.uniform1f(PP.u.uLum, o.lum || 1.6); gl.uniform2f(PP.u.uOff, o.ox || 0, 0);
        pass(S.scene, W2, H2);
        /* bloom chain */
        gl.useProgram(PT.p); bind(0, S.scene.t, 0, PT.u.uSrc); gl.uniform2f(PT.u.uTexel, 0.5 / W2, 0.5 / H2); pass(S.a0, S.a0.w, S.a0.h);
        gl.useProgram(PB.p);
        [0, 1, 2].forEach(function (i) {
          var A = S["a" + i], B = S["b" + i];
          if (i > 0) { var P = S["a" + (i - 1)]; bind(0, P.t, 0, PB.u.uSrc); gl.uniform2f(PB.u.uDir, 0, 0); pass(A, A.w, A.h); }
          bind(0, A.t, 0, PB.u.uSrc); gl.uniform2f(PB.u.uDir, 1 / A.w, 0); pass(B, B.w, B.h);
          bind(0, B.t, 0, PB.u.uSrc); gl.uniform2f(PB.u.uDir, 0, 1 / A.h); pass(A, A.w, A.h);
        });
        gl.useProgram(PC.p);
        bind(0, S.scene.t, 0, PC.u.uScene); bind(0, S.a0.t, 1, PC.u.uB1); bind(0, S.a1.t, 2, PC.u.uB2); bind(0, S.a2.t, 3, PC.u.uB3);
        gl.uniform1f(PC.u.uBloom, o.bloom == null ? 0.95 : o.bloom);
        pass(null, W2, H2);
        return { cv: cv, sx: 0, sy: cv.height - H2, sw: W2, sh: H2 };
      }
    };
  })();

  /* Pointer, as in the reference: one listener on the window. The shape turns with the pointer's horizontal
     position across the tile (-1 to 1, a little past the edge allowed). While the pointer moves, the turn
     follows it with damping 4.5; once it stops or leaves, a spring (3.6) settles it back. Turn = 0.3 rad at most,
     and the shape glows by 0.25 x the turn. */
  var HOVER = (function () {
    var active = false, px = 0, subs = [];
    function edge(v) { var t = Math.abs(v) - 1; return t <= 0 ? v : Math.sign(v) * (1 + 0.1 * (1 - Math.exp(-10 * t))); }
    function off() { active = false; }
    window.addEventListener("pointermove", function (e) { if (e.pointerType === "touch") return; active = true; px = e.clientX; }, { passive: true });
    window.addEventListener("pointerout", function (e) { if (e.relatedTarget === null) off(); }, { passive: true });
    window.addEventListener("blur", off); document.documentElement.addEventListener("mouseleave", off);
    return function () {
      var n = 0, v = 0;
      return function (rect, dt) {
        dt = Math.min(dt / 1000, 0.05);
        if (active && rect) { var o = edge(((px - rect.left) / rect.width - 0.5) * 2), s = n + (o - n) * (1 - Math.exp(-4.5 * dt)); if (dt > 0) v = (s - n) / dt; n = s; }
        else { var e = v + 3.6 * n, d = Math.exp(-3.6 * dt); v = (e - 3.6 * (n + e * dt)) * d; n = (n + e * dt) * d; }
        return Math.max(-1.1, Math.min(1.1, n));
      };
    };
  })();

  /* One tile: a shape id and its look. The pointer turns it (see HOVER above).
     It costs little: the shape is marched once per half cell, bloom runs on small textures, a still
     header draws once and only again when it moves, and a moving tile is held to 40 frames a second. */
  var ISO_AZ = Math.PI / 4, ISO_EL = 0.6155;
  function glShape(id, cfg) {
    cfg = cfg || {};
    return function (w, h, cv) {
      var turn = HOVER(), n = 0, dpr = Math.min(1.5, devicePixelRatio || 1), last = "", ghostLayer = null;
      if (cv) cv.setAttribute("data-gl", ""); /* hidden until the first frame is drawn, then data-webgl-drawn is set */
      var amb = [0.5, 0.5, 0.43, 0.5][id], occ = id === 2 ? 2.8 : 2.55, fall = id === 0 || id === 2 ? 1.1 : 0;
      if (cfg.page) { amb = 0.33; occ = 2.55; fall = 0; } /* page headers use the product-hero look: no depth fade */
      var cph = cfg.page ? 113 : h / 6, cell = h / cph; /* page headers: 113 cells over the height; hero tiles: cells of 6px */
      return {
        fps: 40,
        keep: !!cfg.page,
        poke: function () {},
        draw: function (ctx, t, dt) {
          n = cfg.pointer ? turn(cv && cv.getBoundingClientRect(), dt) : 0;
          var rock = Math.sin(2 * Math.PI * t / 12000 + id) * 0.314; /* the reference sways 18 degrees over 12 seconds */
          var az = ISO_AZ + rock + n * 0.3, el = ISO_EL;
          var key = az.toFixed(3) + "|" + el.toFixed(3) + "|" + w + "x" + h;
          if (cfg.page && key === last) return; /* nothing moved: the canvas still holds the last frame */
          last = key;
          if (cfg.page) ctx.clearRect(0, 0, w, h);
          var r = GL.render({ w: w, h: h, dpr: dpr, cell: cell, cellsPerHeight: cph, shape: id, az: az, el: el, scale: cfg.scale || 3.5, ox: cfg.ox || 0, ambient: amb, occ: occ, fall: fall, glow: Math.abs(n) * 0.25, lum: 1.6, bloom: cfg.page ? 0.5 : 0.95 });
          if (cfg.ghosts && "filter" in ctx) {
            /* the dim echoes: one desaturated copy of the picture, drawn at a few offsets */
            if (!ghostLayer) { ghostLayer = document.createElement("canvas"); }
            if (ghostLayer.width !== r.sw || ghostLayer.height !== r.sh) { ghostLayer.width = r.sw; ghostLayer.height = r.sh; }
            var gx = ghostLayer.getContext("2d"); gx.clearRect(0, 0, r.sw, r.sh); gx.filter = "grayscale(1) brightness(0.9)"; gx.drawImage(r.cv, r.sx, r.sy, r.sw, r.sh, 0, 0, r.sw, r.sh); gx.filter = "none";
            cfg.ghosts.forEach(function (g, gi) { ctx.globalAlpha = g[2]; ctx.drawImage(ghostLayer, 0, 0, r.sw, r.sh, g[0] * h, g[1] * h, w, h); });
            ctx.globalAlpha = 1;
          }
          ctx.drawImage(r.cv, r.sx, r.sy, r.sw, r.sh, 0, 0, w, h);
          if (cv && !cv.hasAttribute("data-webgl-drawn")) cv.setAttribute("data-webgl-drawn", "");
        }
      };
    };
  }
  if (!GL) {
    /* No WebGL: the honeycomb shapes are not drawn; the tile is marked so a note can show */
    ["cube", "stack", "cluster", "steps", "hero", "hero-cube", "hero-stack", "hero-steps"].forEach(function (n) {
      visuals[n] = function (w, h, cv) { if (cv) cv.setAttribute("data-gl-missing", ""); return { keep: true, poke: function () {}, draw: function () {} }; };
    });
  }
  if (GL) {
    /* Frame, slabs, corner cubes, stair: the four hero shapes; "cluster" is the corner cubes seen corner-on */
    visuals.cube = glShape(0, { rock: true, pointer: true, core: 0.6, scale: 3.7 });
    visuals.stack = glShape(1, { rock: true, pointer: true, core: 0.4, scale: 3.9 });
    visuals.cluster = glShape(2, { rock: true, pointer: true, core: 0.4, scale: 3.9 });
    visuals.steps = glShape(3, { rock: true, pointer: true, core: 0.4, scale: 3.7 });
    var GH = [[-0.36, -0.08, 0.2], [0.19, -0.3, 0.2], [0.19, 0.31, 0.18], [0.05, 0.28, 0.1], [0.04, -0.33, 0.1]];
    visuals["hero-cube"] = glShape(0, { pointer: true, page: true, scale: 6.4, ghosts: GH, ox: 0.024 });
    visuals["hero-stack"] = glShape(1, { pointer: true, page: true, scale: 6.4, ghosts: GH, ox: 0.024 });
    visuals["hero-steps"] = glShape(3, { pointer: true, page: true, scale: 6.4, ghosts: GH, ox: 0.024 });
    visuals.hero = function (w, h) {
      var ids = ["cube", "stack", "cluster", "steps"], cw = w / 4, subs = ids.map(function (n) { return visuals[n](cw, h, null); });
      return {
        poke: function () { subs.forEach(function (s) { s.poke(); }); },
        draw: function (ctx, t, dt) { subs.forEach(function (s, i) { ctx.save(); ctx.translate(i * cw, 0); ctx.beginPath(); ctx.rect(0, 0, cw, h); ctx.clip(); s.draw(ctx, t, dt); ctx.restore(); }); }
      };
    };
  }

  /* ---- Drawings for the product-page sections: fan, chip, sphere and batch ---- */

  /* Faint curves pour into a bracket; three arrows leave it */
  visuals.fan = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w * 0.48, cy = h / 2, bh = h * 0.62, i;
        ctx.lineWidth = 1;
        for (i = 0; i < 9; i++) {
          var off = (i - 4) / 4, y0 = cy + off * h * 0.42;
          ctx.strokeStyle = rgba(palette.text, 0.18 + 0.12 * (1 - Math.abs(off)));
          ctx.beginPath(); ctx.moveTo(w * 0.04, y0); ctx.bezierCurveTo(w * 0.22, y0, w * 0.3, cy + off * bh * 0.4, cx - 6, cy + off * bh * 0.4); ctx.stroke();
          var k = ((t / 2400) + i * 0.13) % 1, px = w * 0.04 + (cx - 6 - w * 0.04) * k;
          dot(ctx, px, y0 + (cy + off * bh * 0.4 - y0) * k * k, 1.6, rgba([86, 216, 255], 0.9 * (1 - Math.abs(k - 0.5) * 1.4)));
        }
        ctx.strokeStyle = rgba(palette.text, 0.8);
        ctx.strokeRect(cx, cy - bh / 2, w * 0.1, bh);
        poly(ctx, [[cx + w * 0.1, cy - bh / 2], [cx + w * 0.26, cy - bh * 0.25], [cx + w * 0.26, cy + bh * 0.25], [cx + w * 0.1, cy + bh / 2]]);
        [[cx, cy - bh / 2], [cx, cy + bh / 2], [cx + w * 0.26, cy - bh * 0.25], [cx + w * 0.26, cy + bh * 0.25]].forEach(function (p) { dot(ctx, p[0], p[1], 3.4, "#56d8ff"); });
        for (i = -1; i <= 1; i++) {
          var y = cy + i * 7, len = w * 0.2, run = ((t / 1400) + i * 0.2) % 1;
          ctx.strokeStyle = rgba(palette.fg, 0.8); ctx.beginPath(); ctx.moveTo(cx + w * 0.3, y); ctx.lineTo(cx + w * 0.3 + len * run, y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(cx + w * 0.3 + len * run - 5, y - 3); ctx.lineTo(cx + w * 0.3 + len * run, y); ctx.lineTo(cx + w * 0.3 + len * run - 5, y + 3); ctx.stroke();
        }
      }
    };
  };

  /* An isometric slab with a fan on top, ghost slabs below and a glowing node on each corner */
  visuals.chip = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w / 2, cy = h * 0.46, s = Math.min(w, h) * 0.34, th = s * 0.2, i;
        function slab(oy, a) {
          ctx.strokeStyle = rgba(palette.text, 0.75 * a); ctx.lineWidth = 1;
          var top = [[cx, cy + oy - s * 0.5], [cx + s, cy + oy], [cx, cy + oy + s * 0.5], [cx - s, cy + oy]];
          poly(ctx, top, true);
          poly(ctx, [[cx - s, cy + oy], [cx - s, cy + oy + th], [cx, cy + oy + s * 0.5 + th], [cx + s, cy + oy + th], [cx + s, cy + oy]]);
          poly(ctx, [[cx, cy + oy + s * 0.5], [cx, cy + oy + s * 0.5 + th]]);
          return top;
        }
        slab(s * 0.55, 0.25); slab(s * 0.28, 0.45); var top = slab(0, 1);
        ctx.save(); ctx.translate(cx, cy); ctx.scale(1, 0.5);
        for (i = 1; i <= 3; i++) { ctx.strokeStyle = rgba(palette.text, 0.6); ctx.beginPath(); ctx.arc(0, 0, s * 0.18 * i, 0, TAU); ctx.stroke(); }
        for (i = 0; i < 7; i++) { var a = t / 1800 + i * TAU / 7; ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.18, Math.sin(a) * s * 0.18); ctx.quadraticCurveTo(Math.cos(a + 0.7) * s * 0.4, Math.sin(a + 0.7) * s * 0.4, Math.cos(a + 1.4) * s * 0.55, Math.sin(a + 1.4) * s * 0.55); ctx.stroke(); }
        ctx.restore();
        top.forEach(function (p, k) { var on = (Math.floor(t / 700) + k) % 4 === 0; glow(ctx, p[0], p[1], on ? 12 : 8, palette.warm, on ? 0.3 : 0.12); dot(ctx, p[0], p[1], 3.2, palette.warm); });
      }
    };
  };

  /* A circle with meridians that sway, an equator and a node on each pole and side */
  visuals.sphere = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.38, i;
        ctx.lineWidth = 1; ctx.strokeStyle = rgba(palette.text, 0.8);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
        for (i = 0; i < 3; i++) { var k = Math.abs(Math.cos(t / 3600 + i * 1.05)); ctx.strokeStyle = rgba(palette.text, 0.22); ctx.beginPath(); ctx.ellipse(cx, cy, Math.max(2, r * k), r, 0, 0, TAU); ctx.stroke(); }
        ctx.strokeStyle = rgba(palette.text, 0.8); poly(ctx, [[cx - r, cy], [cx + r, cy]]);
        [[cx - r, cy], [cx + r, cy], [cx, cy - r], [cx, cy + r], [cx, cy]].forEach(function (p, n) { glow(ctx, p[0], p[1], 8 + Math.sin(t / 500 + n) * 2, palette.violet, 0.15); dot(ctx, p[0], p[1], 3.2, palette.violet); });
        var a = t / 2200, px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.25; dot(ctx, px, py, 2.4, rgba([255, 255, 255], 0.8));
      }
    };
  };

  /* Batch jobs: dots travel along three lanes into a tray of chips that light up, a green streak leaves */
  visuals.batch = function (w, h) {
    return {
      poke: function () {},
      draw: function (ctx, t) {
        var lanes = 3, trayX = w * 0.28, trayW = w * 0.44, th = h * 0.15, gap = h * 0.04, y0 = h / 2 - (lanes * th + (lanes - 1) * gap) / 2, r, c;
        rrect(ctx, trayX - 12, y0 - 12, trayW + 24, lanes * th + (lanes - 1) * gap + 24, 8); ctx.fillStyle = rgba(palette.surface, 0.9); ctx.fill(); ctx.strokeStyle = palette.line; ctx.stroke();
        for (r = 0; r < lanes; r++) {
          var y = y0 + r * (th + gap) + th / 2;
          rrect(ctx, trayX, y - th / 2, trayW, th, 6); ctx.fillStyle = rgba(palette.line, 0.5); ctx.fill();
          for (c = 0; c < 6; c++) {
            var on = ((Math.floor(t / 380) + c + r * 2) % 7) < 4 - (r === 1 ? 2 : 0), cx = trayX + trayW * (c + 0.5) / 6;
            hex(ctx, cx, y, th * 0.36, Math.PI / 6); ctx.fillStyle = on ? rgba(palette.accent, 0.18) : "rgba(255,255,255,0.03)"; ctx.fill(); ctx.strokeStyle = on ? rgba(palette.accent, 0.95) : rgba(palette.dim, 0.7); ctx.stroke();
          }
          ctx.strokeStyle = rgba(palette.line, 1); poly(ctx, [[0, y], [trayX - 12, y]]); poly(ctx, [[trayX + trayW + 12, y], [w, y]]);
          for (c = 0; c < 5; c++) { var k = ((t / 3000) + c * 0.2 + r * 0.13) % 1; dot(ctx, (trayX - 12) * k, y, 1.8, rgba(palette.text, 0.35 + 0.5 * k)); }
          var run = ((t / 2600) + r * 0.31) % 1; ctx.strokeStyle = rgba(palette.accent, 0.9 * (1 - run)); ctx.lineWidth = 1.6; poly(ctx, [[trayX + trayW + 12 + (w - trayX - trayW - 12) * run * 0.6, y], [trayX + trayW + 12 + (w - trayX - trayW - 12) * Math.min(1, run * 0.6 + 0.3), y]]); ctx.lineWidth = 1;
        }
      }
    };
  };

  /* ---- A canvas runner: sizes to its box, runs while visible ---- */
  function Runner(canvas, name) {
    var ctx = canvas.getContext("2d"), vis = null, raf = 0, visible = false, t0 = performance.now(), prev = 0, lastDraw = 0, first = true;
    var self = { canvas: canvas, name: name };
    function size() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (!r.width || !r.height) return false;
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vis = (visuals[self.name] || visuals.grid)(r.width, r.height, canvas); first = true;
      return true;
    }
    function frame(now) {
      var t = now - t0, dt = t - prev;
      prev = t;
      if (vis && vis.fps && !first && now - lastDraw < 1000 / vis.fps - 2) { if (visible && !reduce) raf = requestAnimationFrame(frame); return; }
      lastDraw = now; first = false;
      if (!(vis && vis.keep)) ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (vis) vis.draw(ctx, t, dt);
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    }
    function start() {
      cancelAnimationFrame(raf);
      if (!size()) return;
      if (reduce) { vis.poke && vis.poke(0); frame(900); return; }
      raf = requestAnimationFrame(frame);
    }
    self.setVisual = function (n) { self.name = n; if (visible) start(); };
    self.poke = function () { if (vis && vis.poke) vis.poke(performance.now() - t0); if (reduce) frame(performance.now() - t0 + 900); };
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible) start(); else cancelAnimationFrame(raf);
    }, { rootMargin: "80px" }).observe(canvas);
    new ResizeObserver(function () { if (visible) start(); }).observe(canvas);
    return self;
  }

  window.__rigRunner = Runner;

  /* ---- Standalone animations: ::: animation grid ---- */
  document.querySelectorAll(".anim canvas[data-visual]").forEach(function (c) {
    var run = Runner(c, c.dataset.visual);
    c.addEventListener("pointerdown", function (e) { run.poke(e); });
    c.addEventListener("pointermove", function () { run.poke(); });
  });

  /* ---- Explainer: tabs on the left, one drawing on the right ---- */
  document.querySelectorAll("[data-explainer]").forEach(function (box) {
    var tabs = [].slice.call(box.querySelectorAll('[role="tab"]'));
    var panels = [].slice.call(box.querySelectorAll('[role="tabpanel"]'));
    var canvas = box.querySelector("canvas");
    var cmd = box.querySelector(".explainer__cmd");
    var run = Runner(canvas, tabs[0] && tabs[0].dataset.visual);
    var typing = 0;

    function type(text) {
      clearInterval(typing);
      var span = cmd.querySelector("[data-cmd]"), i = 0;
      if (reduce) { span.textContent = text; return; }
      span.textContent = "";
      typing = setInterval(function () {
        span.textContent = text.slice(0, ++i);
        if (i >= text.length) clearInterval(typing);
      }, 55);
    }
    function select(i, focus) {
      tabs.forEach(function (t, k) {
        var on = k === i;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        panels[k].hidden = !on;
      });
      if (focus) tabs[i].focus();
      run.setVisual(tabs[i].dataset.visual);
      cmd.hidden = !tabs[i].dataset.command;
      if (tabs[i].dataset.command) type(tabs[i].dataset.command);
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        var k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
        if (e.key === "Home") { e.preventDefault(); select(0, true); }
        if (e.key === "End") { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
    /* Pressing the command runs it again: it types out once more and the drawing answers with a wave */
    cmd.addEventListener("click", function () {
      var s = tabs.filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0];
      type(s.dataset.command);
      run.poke();
    });
    select(0);
  });
})();

/* Page headers: pointer position over the header tilts the shape */
(function () {
  document.querySelectorAll(".pagehero").forEach(function (sec) {
    var cv = sec.querySelector(".pagehero__art");
    if (!cv || !window.__rigRunner) return;
    window.__rigRunner(cv, cv.dataset.visual);
  });
})();

/* Product-page blocks: bind their canvases and the sideways card row */
(function () {
  if (!window.__rigRunner) return;
  document.querySelectorAll(".dg__art, .pn__art, .qt__art, .hh__art, .gal__stage canvas").forEach(function (c) { window.__rigRunner(c, c.dataset.visual); });
  document.querySelectorAll("[data-carousel]").forEach(function (box) {
    var row = box.querySelector("[data-row]"), prev = box.querySelector("[data-prev]"), next = box.querySelector("[data-next]");
    function step() { var c = row.firstElementChild; return c ? c.getBoundingClientRect().width + 20 : 320; }
    function sync() { prev.disabled = row.scrollLeft <= 2; next.disabled = row.scrollLeft + row.clientWidth >= row.scrollWidth - 2; }
    prev.addEventListener("click", function () { row.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { row.scrollBy({ left: step(), behavior: "smooth" }); });
    row.addEventListener("scroll", sync, { passive: true });
    sync();
  });
})();
