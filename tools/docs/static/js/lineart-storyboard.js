/* Built from lineart/storyboard.ts. Drawing library: line-art-animation (MIT, see lineart/LICENSE). */
(() => {
  // lineart/lib/ink.ts
  var NS = "http://www.w3.org/2000/svg";
  var INK = "currentColor";
  var PAPER = "#fdfdfc";
  var INK_DAY = "#1c1c1c";
  var PEN = 1.35;
  function el(tag, attrs = {}, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, String(attrs[k]));
    if (attrs.fill === PAPER) n.classList.add("pp");
    if (parent) parent.appendChild(n);
    return n;
  }
  var f = (n) => n.toFixed(2);
  var pt = (p) => `${f(p[0])} ${f(p[1])}`;
  var pen = (parent, w = PEN) => el("path", { fill: "none", stroke: INK, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, parent);
  var shape = (parent, w = PEN) => el("path", { fill: PAPER, stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
  var blot = (parent) => el("path", { fill: INK }, parent);
  var paint = (parent, colour, w = PEN) => el("path", { fill: colour, stroke: INK, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
  function limb(parent, width, w = PEN) {
    const g = el("g", {}, parent);
    const fill = el("path", { fill: PAPER }, g);
    const a = pen(g, w), b = pen(g, w);
    const half = (width - w) / 2;
    return {
      g,
      draw(joints, endGap = [0.4, 0.9]) {
        const s = joints[0], e = joints[joints.length - 1];
        let c = [(s[0] + e[0]) / 2, (s[1] + e[1]) / 2];
        if (joints.length === 3) {
          const m = joints[1];
          c = [m[0] + 0.55 * (m[0] - c[0]), m[1] + 0.55 * (m[1] - c[1])];
        }
        const P = [];
        for (let i = 0; i <= 16; i++) {
          const t = i / 16, u = 1 - t;
          P.push([u * u * s[0] + 2 * u * t * c[0] + t * t * e[0], u * u * s[1] + 2 * u * t * c[1] + t * t * e[1]]);
        }
        const side = (sgn) => P.map((p, i) => {
          const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)];
          const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
          return [p[0] - dy / l * half * sgn, p[1] + dx / l * half * sgn];
        });
        const L = side(1), R = side(-1);
        fill.setAttribute("d", "M" + L.map(pt).join("L") + "L" + R.slice().reverse().map(pt).join("L") + "Z");
        const cut = (arr, gap) => arr.slice(0, arr.length - Math.round(gap * 2));
        a.setAttribute("d", "M" + cut(L, endGap[0]).map(pt).join("L"));
        b.setAttribute("d", "M" + cut(R, endGap[1]).map(pt).join("L"));
      }
    };
  }
  function shoe(node, ankle, toe = 0) {
    const r = toe * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
    const S = (x, y) => [ankle[0] + x * c - y * s, ankle[1] + x * s + y * c];
    node.setAttribute("d", `M${pt(S(-1.6, -0.6))} L${pt(S(4.6, -0.2))} Q${pt(S(6.6, 0.4))} ${pt(S(5.6, 1.6))} L${pt(S(-1.4, 1.5))} Q${pt(S(-2.2, 0.5))} ${pt(S(-1.6, -0.6))}Z`);
  }
  var place = (g, x, y, dir = 1, s = 0.5) => g.setAttribute("transform", `translate(${f(x)} ${f(y)}) scale(${f(dir * s)} ${f(s)}) translate(-40 -120)`);
  function inkDefs(svg, id = "ink") {
    if (!svg.style.color) svg.style.color = INK_DAY;
    const defs = el("defs", {}, svg);
    const flt = el("filter", { id: `${id}-edge`, x: "-2%", y: "-2%", width: "104%", height: "104%" }, defs);
    el("feTurbulence", { type: "fractalNoise", baseFrequency: "0.6", numOctaves: 1, seed: 7, result: "n" }, flt);
    el("feDisplacementMap", { in: "SourceGraphic", in2: "n", scale: 0.45, xChannelSelector: "R", yChannelSelector: "G", result: "d" }, flt);
    el("feGaussianBlur", { in: "d", stdDeviation: 0.12 }, flt);
    const stripes = el("pattern", { id: `${id}-stripes`, width: 4, height: 2.2, patternUnits: "userSpaceOnUse", patternTransform: "rotate(-12)" }, defs);
    el("rect", { width: 4, height: 2.2, fill: PAPER }, stripes);
    el("rect", { width: 4, height: 1, fill: INK }, stripes);
    return { defs, filter: `url(#${id}-edge)`, stripes: `url(#${id}-stripes)` };
  }

  // lineart/lib/gait.ts
  var clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  var smooth = (e0, e1, x) => {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  var minJerk = (s) => s * s * s * (10 - 15 * s + 6 * s * s);
  function knee(hip, ankle, l1, l2) {
    const dx = ankle[0] - hip[0], dy = ankle[1] - hip[1];
    const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
    const th = Math.atan2(dy, dx);
    const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    const c1 = [hip[0] + l1 * Math.cos(th - al), hip[1] + l1 * Math.sin(th - al)];
    const c2 = [hip[0] + l1 * Math.cos(th + al), hip[1] + l1 * Math.sin(th + al)];
    return c1[0] > c2[0] ? c1 : c2;
  }
  var GAIT_PRESETS = {
    // natural adult walk, ~2 steps/s
    walk: { period: 1, duty: 0.62, stride: 24, lift: 3.4, heelOff: 15, heelKick: 0, thigh: 23, shin: 23, ankleY: 118.4, ground: 120, toe: 4.2 },
    // kimono, tight skirt, geta: shorter stride, very low lift
    shuffle: { period: 0.9, duty: 0.64, stride: 18, lift: 2.4, heelOff: 12, heelKick: 0, thigh: 23, shin: 23, ankleY: 116, ground: 120, toe: 4.2 },
    // child's or adult's run: short ground contact, flight phase, heel kick
    run: { period: 0.5, duty: 0.36, stride: 16, lift: 12, heelOff: 10, heelKick: 3.5, thigh: 13, shin: 13, ankleY: 118, ground: 120, toe: 3 }
  };
  function gait(opts = {}) {
    const kind = opts.kind ?? "walk";
    const o = { ...GAIT_PRESETS[kind], ...opts, kind };
    const { period, duty, stride: S, lift, heelOff, heelKick, thigh, shin, ankleY, ground, toe } = o;
    const reach = (thigh + shin) * 0.983;
    const restHip = ankleY - reach;
    const speed = S / (duty * period);
    const foot = (u) => {
      u = (u % 1 + 1) % 1;
      if (u < duty) {
        const x2 = 40 + S / 2 - S * u / duty;
        const peel = smooth(duty - 0.14, duty, u);
        const th = heelOff * peel * Math.PI / 180;
        const px = x2 + toe, py = ground, ox = -toe, oy = ankleY - ground;
        return { ankle: [px + ox * Math.cos(th) - oy * Math.sin(th), py + ox * Math.sin(th) + oy * Math.cos(th)], pitch: heelOff * peel, stance: true };
      }
      const s = (u - duty) / (1 - duty);
      const x = 40 - S / 2 + S * minJerk(s) - heelKick * Math.sin(Math.PI * Math.min(1, s * 1.6));
      const y = ankleY - lift * Math.pow(Math.sin(Math.PI * Math.pow(s, heelKick ? 0.7 : 1)), 1.2);
      return { ankle: [x, y], pitch: heelOff * Math.pow(1 - smooth(0, 0.55, s), 1.4), stance: false };
    };
    return {
      ...o,
      speed,
      pose(phase, go = 1) {
        const raw = [foot(phase), foot(phase + 0.5)];
        if (go < 1) raw.forEach((fo, i) => {
          const rest = 40 + (i ? -2 : 2);
          fo.ankle = [rest + (fo.ankle[0] - rest) * go, ankleY + (fo.ankle[1] - ankleY) * go];
          fo.pitch *= go;
          fo.stance = true;
        });
        let hipY = restHip;
        const half = (phase % 0.5 + 0.5) % 0.5;
        if (heelKick && go >= 1) {
          hipY = half < duty ? restHip + 1.4 * Math.sin(Math.PI * half / duty) : restHip - 2.6 * Math.sin(Math.PI * (half - duty) / (0.5 - duty));
        } else {
          for (const fo of raw) if (fo.stance) {
            const dx = fo.ankle[0] - 40;
            hipY = Math.max(hipY, fo.ankle[1] - Math.sqrt(Math.max(1, reach * reach - dx * dx)));
          }
        }
        const hip = [40, hipY];
        const feet = raw.map((fo) => ({ ...fo, knee: knee(hip, fo.ankle, thigh, shin) }));
        const front = feet[0].ankle[0] >= feet[1].ankle[0] ? 0 : 1;
        return { hip, feet, front, bob: hipY - restHip };
      }
    };
  }

  // lineart/lib/motion.ts
  var clamp2 = (x, a, b) => Math.max(a, Math.min(b, x));
  var smooth2 = (e0, e1, x) => {
    const t = clamp2((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  var ease = (t) => smooth2(0, 1, t);
  function seeded(seed = 11) {
    let s = seed;
    return (a = 0, b = 1) => {
      s = s * 16807 % 2147483647;
      return a + (s - 1) / 2147483646 * (b - a);
    };
  }
  function spring(stiffness = 40, damping = 6, x = 0) {
    return {
      x,
      v: 0,
      step(target, dt) {
        this.v += (stiffness * (target - this.x) - damping * this.v) * dt;
        this.x += this.v * dt;
        return this.x;
      },
      kick(v) {
        this.v += v;
      }
    };
  }

  // lineart/icons.ts
  var ICONS = {
    key: "M8 24a7 7 0 1014 0a7 7 0 10-14 0M22 24h20M36 24v7M42 24v9",
    lock: "M12 22h24v19H12zM17 22v-6c0-9 14-9 14 0v6M24 29v5",
    door: "M13 43V7q11-3 22 0v36M9 43h30M29 26h1",
    mail: "M7 13h34v23H7zM7 14l17 13 17-13",
    server: "M11 8h26v10H11zM11 19h26v10H11zM11 30h26v10H11zM16 13h1M16 24h1M16 35h1M26 13h6M26 24h6M26 35h6",
    laptop: "M11 11h26v20H11zM5 37h38l-4-6H9z",
    phone: "M15 6h18v36H15zM15 11h18M15 35h18M23 39h2",
    folder: "M6 13h13l4 5h19v21H6z",
    file: "M13 6h15l8 8v28H13zM28 6v8h8M18 22h12M18 28h12M18 34h8",
    db: "M10 12c0-8 28-8 28 0s-28 8-28 0v24c0 8 28 8 28 0V12M10 24c0 8 28 8 28 0",
    cloud: "M13 36c-10 0-9-14 1-13 0-13 19-15 21-2 11-2 11 15 1 15z",
    globe: "M7 24a17 17 0 1034 0a17 17 0 10-34 0M7 24h34M24 7q-18 17 0 34q18-17 0-34",
    search: "M9 20a12 12 0 1024 0a12 12 0 10-24 0M30 29l12 13",
    bug: "M17 20q7-7 14 0v12q-7 11-14 0zM24 20v18M19 17l-4-6M29 17l4-6M17 24H8M31 24h9M17 31l-8 6M31 31l8 6",
    gear: "M17 24a7 7 0 1014 0a7 7 0 10-14 0M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6",
    clock: "M7 24a17 17 0 1034 0a17 17 0 10-34 0M24 13v11l9 6",
    shield: "M24 5l16 6v13q-2 13-16 19q-14-6-16-19V11z",
    mask: "M7 16q17-8 34 0q0 20-10 20q-4 0-7-6q-3 6-7 6q-10 0-10-20zM14 21q4-3 7 1M27 22q3-4 7-1",
    box: "M8 16l16-8 16 8v18l-16 8-16-8zM8 16l16 8 16-8M24 24v18",
    usb: "M17 20h14v22H17zM20 20V8h8v12M22 12h1M26 12h1",
    wifi: "M7 19q17-16 34 0M13 26q11-11 22 0M19 33q5-5 10 0M24 39h.5",
    money: "M5 13h38v23H5zM18 24a6 6 0 1012 0a6 6 0 10-12 0M10 24h2M36 24h2",
    bell: "M11 35q5-4 5-14c0-12 16-12 16 0q0 10 5 14zM20 39q4 5 8 0M24 12V7",
    eye: "M4 24q20-24 40 0q-20 24-40 0M18 24a6 6 0 1012 0a6 6 0 10-12 0",
    chat: "M6 10h36v24H22l-10 8v-8H6zM13 19h22M13 26h15",
    list: "M11 7h26v35H11zM16 16h1M16 24h1M16 32h1M22 16h10M22 24h10M22 32h10",
    terminal: "M5 9h38v30H5zM12 18l7 6-7 6M23 31h12",
    people: "M9 17a6 6 0 1012 0a6 6 0 10-12 0M4 40q1-15 11-15t11 15M28 15a5 5 0 1010 0a5 5 0 10-10 0M29 23q13-4 15 14",
    robot: "M10 16h28v23H10zM24 16V8M22 7h4M17 25h3M28 25h3M18 33h12M10 24H5M38 24h5",
    trash: "M11 14h26M19 14V8h10v6M14 14l2 28h16l2-28M21 21v15M27 21v15",
    flame: "M24 5q3 11 11 17c8 8 3 21-11 21S7 32 14 21q2 5 6 6q-3-11 4-22z",
    tag: "M6 8h18l18 18-16 16L8 24zM15 17h1",
    link: "M20 28l8-8M17 22l-7 7a7 7 0 0010 10l7-7M31 26l7-7a7 7 0 00-10-10l-7 7",
    pipe: "M4 18h40M4 30h40M10 18v12M38 18v12M18 24h12M26 20l5 4-5 4",
    chip: "M13 13h22v22H13zM18 13V6M24 13V6M30 13V6M18 42v-7M24 42v-7M30 42v-7M13 18H6M13 24H6M13 30H6M42 18h-7M42 24h-7M42 30h-7",
    power: "M24 6v18M15 12a17 17 0 1018 0",
    wrench: "M30 8a10 10 0 00-10 14L7 35l6 6 13-13a10 10 0 0014-12l-7 7-7-7 7-7z"
  };

  // lineart/storyboard.ts
  var W = 720;
  var H = 300;
  var GROUND = 244;
  var SCALE = 1.15;
  var STOP = 70;
  var PAUSE = 2.4;
  var GOLD = "#f2c14e";
  var COAT = "#5b6fb0";
  var AT = [160, 370, 580];
  function mount(host, index) {
    const steps = (host.getAttribute("data-scene") || "").split("|").map((s) => {
      const i2 = s.indexOf(":");
      return { icon: ICONS[s.slice(0, i2)] || ICONS.file, label: s.slice(i2 + 1) };
    });
    if (steps.length !== 3) return;
    const svg = el("svg", { viewBox: `0 0 ${W} ${H}` });
    const { filter } = inkDefs(svg, `sb${index}`);
    svg.style.color = "var(--fg)";
    host.appendChild(svg);
    const scene = el("g", { filter }, svg);
    const rnd = seeded(index + 7);
    pen(scene, 1).setAttribute("d", `M0 ${GROUND} Q360 ${GROUND - 1} ${W} ${GROUND} M0 ${GROUND + 11} Q360 ${GROUND + 12} ${W} ${GROUND + 11}`);
    pen(scene, 0.55).setAttribute("d", Array.from({ length: 18 }, (_, i2) => `M${i2 * 42 + 14} ${GROUND} l-3 11`).join(" "));
    shape(scene, 1.1).setAttribute("d", `M70 ${GROUND} L71 62 L669 61 L670 ${GROUND}`);
    shape(scene, 1.1).setAttribute("d", "M54 63 Q70 40 90 28 L650 27 Q672 40 688 62 Z");
    pen(scene, 0.6).setAttribute("d", Array.from({ length: 25 }, (_, i2) => `M${f(100 + i2 * 22)} 30 Q${f(96 + i2 * 22.7)} 46 ${f(88 + i2 * 23.5)} 61`).join(" "));
    pen(scene, 0.55).setAttribute("d", Array.from({ length: 30 }, () => `M${f(rnd(85, 645))} ${f(rnd(72, 92))} h${f(rnd(6, 13))}`).join(" "));
    const stations = steps.map((s, i2) => {
      const x2 = AT[i2];
      const arch = `M${x2 - 46} ${GROUND} V140 Q${x2} 86 ${x2 + 46} 140 V${GROUND}`;
      const glow = el("path", { fill: GOLD, opacity: 0, d: arch + "Z" }, scene);
      shape(scene, 1.2).setAttribute("d", arch);
      const lit = el("path", { fill: GOLD, opacity: 0, d: arch + "Z" }, scene);
      const holder = el("g", {}, scene);
      const art = el("path", { d: s.icon, fill: "none", stroke: "currentColor", "stroke-width": 1.3, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": "1 1" }, holder);
      const words = [""];
      for (const w of s.label.split(" ")) {
        const n = words.length - 1;
        if (words[n] && (words[n] + " " + w).length > 24) words.push(w);
        else words[n] = words[n] ? words[n] + " " + w : w;
      }
      const caption = el("g", {}, svg);
      words.forEach((line, n) => {
        el("text", { x: x2, y: GROUND + 30 + n * 16, "text-anchor": "middle", "font-size": 14, fill: "var(--body)", "font-family": "var(--font-sans)" }, caption).textContent = line;
      });
      return { x: x2, glow, lit, holder, art, caption, amount: 0 };
    });
    const fig = el("g", {}, scene);
    const farArm = limb(fig, 3.6);
    const legs = [limb(fig, 4.2), limb(fig, 4.2)];
    const shoes = [blot(fig), blot(fig)];
    const coat = paint(fig, COAT);
    const head = el("ellipse", { rx: 3.6, ry: 4.6, fill: PAPER, stroke: "currentColor", "stroke-width": PEN }, fig);
    const hood = paint(fig, COAT, PEN * 0.8);
    const nearArm = limb(fig, 3.6);
    const carried = el("g", { opacity: 0 }, scene);
    el("circle", { r: 15, fill: PAPER, stroke: "currentColor", "stroke-width": 0.9 }, carried);
    el("path", { d: steps[0].icon, fill: "none", stroke: "var(--accent)", "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round", transform: "scale(0.46) translate(-24 -24)" }, carried);
    const rings = [0, 1, 2].map(() => el("circle", { cx: AT[1], cy: 172, fill: "none", stroke: "var(--accent)", "stroke-width": 1.2, opacity: 0 }, scene));
    const walk = gait({ kind: "walk" });
    const arm = spring(70, 13);
    let x = 24, phase = 0, i = 0, at = -1, go = 1;
    const reset = () => {
      x = -30;
      phase = 0;
      i = 0;
      at = -1;
      go = 1;
      for (const s of stations) s.amount = 0;
    };
    const step = (dt) => {
      const next = stations[i];
      if (next && at < 0 && x >= next.x - STOP) at = 0;
      if (at >= 0) {
        at += dt;
        if (at > PAUSE) {
          at = -1;
          i++;
        }
      }
      go += clamp2((at >= 0 ? 0 : 1) - go, -dt * 5, dt * 5);
      phase += dt / walk.period * go;
      x += walk.speed * SCALE * dt * go;
      if (x > W + 50) reset();
      const hand = [x + 27 * SCALE, GROUND - 58 * SCALE];
      const between = (from, to, u, lift) => `translate(${f(from[0] + (to[0] - from[0]) * u)} ${f(from[1] + (to[1] - from[1]) * u - Math.sin(u * Math.PI) * lift)})`;
      const taken = i > 0 || i === 0 && at > 0.4;
      const sent = i > 1 || i === 1 && at > 1.3;
      carried.setAttribute("opacity", taken && !sent ? "1" : "0");
      carried.setAttribute("transform", i === 0 ? between([AT[0], 172], hand, ease(clamp2((at - 0.4) / 0.9, 0, 1)), 18) : i === 1 && at > 0.5 ? between(hand, [AT[1], 172], clamp2((at - 0.5) / 0.8, 0, 1), 26) : between(hand, hand, 0, 0));
      rings.forEach((r, k) => {
        const u = i === 1 && at >= 0 ? (at - 1.3 - k * 0.16) / 0.8 : -1;
        r.setAttribute("opacity", u > 0 && u < 1 ? f(1 - u) : "0");
        r.setAttribute("r", f(20 + Math.max(0, u) * 40));
      });
      stations.forEach((s, k) => {
        const reached = i > k || i === k && at > (k === 0 ? 0.4 : k === 1 ? 1.3 : 0.5);
        s.amount += clamp2((reached ? 1 : 0) - s.amount, -dt * 2, dt * 1.6);
        const a = ease(s.amount);
        const shake = k === 1 && i === 1 && at > 1.3 && at < 2 ? Math.sin(at * 45) * 3 * (2 - at) : 0;
        s.holder.setAttribute("transform", `translate(${f(s.x - 36 + shake)} 136) scale(1.5)`);
        s.holder.setAttribute("opacity", k === 2 ? s.amount > 0 ? "1" : "0" : f(k === 1 ? 0.5 + a * 0.5 : 1 - a * 0.65));
        s.art.setAttribute("stroke-dashoffset", k === 2 ? f(1 - a) : "0");
        s.art.setAttribute("stroke", k === 1 && a > 0.5 ? "var(--accent)" : "currentColor");
        s.glow.setAttribute("opacity", "0");
        s.lit.setAttribute("opacity", k === 2 ? f(a * 0.28) : "0");
        s.caption.setAttribute("opacity", f(0.35 + a * 0.65));
      });
      place(fig, x, GROUND, 1, SCALE);
      const p = walk.pose(phase, go), b = p.bob;
      p.feet.forEach((fo, k) => {
        legs[k].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]);
        shoe(shoes[k], fo.ankle, fo.pitch);
      });
      fig.insertBefore(legs[p.front].g, coat);
      fig.insertBefore(shoes[p.front], coat);
      const kF = p.feet[p.front].knee, fx = Math.max(kF[0] + 2.4, 46.4);
      coat.setAttribute("d", `M35 ${f(42 + b)} Q40 ${f(38.6 + b)} 46 ${f(42 + b)} L${f(fx - 0.6)} ${f(70 + b)} Q${f(fx)} ${f(80 + b * 0.5)} ${f(fx + 0.8)} 86 L31.6 87 L33.4 ${f(68 + b)}Z`);
      const hc = [42.6, 31.6 + b];
      head.setAttribute("cx", f(hc[0]));
      head.setAttribute("cy", f(hc[1]));
      hood.setAttribute("d", `M${f(hc[0] + 3.8)} ${f(hc[1] - 4)} Q${f(hc[0] - 1)} ${f(hc[1] - 10.5)} ${f(hc[0] - 6)} ${f(hc[1] - 3)} Q${f(hc[0] - 8)} ${f(hc[1] + 5)} ${f(hc[0] - 4)} ${f(hc[1] + 9)} L${f(hc[0] + 1)} ${f(hc[1] + 7)} Q${f(hc[0] - 4)} ${f(hc[1] - 3)} ${pt([hc[0] + 3.8, hc[1] - 4])}Z`);
      const raise = arm.step(at >= 0 && at < 1.9 ? 1 : 0, dt);
      const swing = (p.feet[0].ankle[0] - 40) / (walk.stride / 2);
      const sF = [40, 43 + b], sN = [42.6, 43.4 + b];
      const a1 = -swing * 16 * go * Math.PI / 180, a2 = swing * 14 * go * Math.PI / 180;
      const eF = [sF[0] + 17 * Math.sin(a1), sF[1] + 17 * Math.cos(a1)];
      farArm.draw([sF, eF, [eF[0] + 16 * Math.sin(a1 + 0.25), eF[1] + 16 * Math.cos(a1 + 0.25)]], [0.2, 0.5]);
      const e0 = [sN[0] + 17 * Math.sin(a2), sN[1] + 17 * Math.cos(a2)];
      const h0 = [e0[0] + 16 * Math.sin(a2 + 0.1), e0[1] + 16 * Math.cos(a2 + 0.1)];
      const mix = (u, v) => [u[0] + (v[0] - u[0]) * raise, u[1] + (v[1] - u[1]) * raise];
      nearArm.draw([sN, mix(e0, [sN[0] + 11, sN[1] + 12]), mix(h0, [sN[0] + 25, sN[1] + 3 + b])], [0.2, 0.4]);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let n = 0; n < 60 * 60 && !(stations[2].amount === 1 && at < 0); n++) step(1 / 60);
      return;
    }
    step(1 / 60);
    let id = 0, prev = 0;
    const tick = (now) => {
      step(prev ? Math.min(0.05, (now - prev) / 1e3) : 1 / 60);
      prev = now;
      id = requestAnimationFrame(tick);
    };
    new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      prev = 0;
      if (entry.isIntersecting) id = requestAnimationFrame(tick);
    }).observe(host);
  }
  document.querySelectorAll('[data-lineart="storyboard"]').forEach(mount);
})();
