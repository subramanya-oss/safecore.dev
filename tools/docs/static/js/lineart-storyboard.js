/* storyboard: a hand-drawn three-step picture for a lesson.
 * data-scene="icon:label|icon:label|icon:label". The first step includes the person doing it.
 * Ink follows the theme; it draws itself when it scrolls into view. */
(function () {
  var I = {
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
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }
  function draw(parent, d, delay, width) {
    var p = el("path", { d: d, pathLength: 1, "class": "sb-ink", "stroke-width": width || 1.8 }, parent);
    p.style.animationDelay = delay + "s";
    return p;
  }
  function words(parent, x, y, text) {
    var lines = [""];
    text.split(" ").forEach(function (w) {
      var i = lines.length - 1;
      if (lines[i] && (lines[i] + " " + w).length > 22) lines.push(w);
      else lines[i] = lines[i] ? lines[i] + " " + w : w;
    });
    lines.forEach(function (l, i) {
      el("text", { x: x, y: y + i * 17, "text-anchor": "middle", "class": "sb-label" }, parent).textContent = l;
    });
  }
  document.querySelectorAll('[data-lineart="storyboard"]').forEach(function (host, n) {
    var steps = host.getAttribute("data-scene").split("|").map(function (s) {
      var i = s.indexOf(":");
      return [s.slice(0, i), s.slice(i + 1)];
    });
    var svg = el("svg", { viewBox: "0 0 720 220" }, host);
    var f = el("filter", { id: "sb" + n, x: "-5%", y: "-5%", width: "110%", height: "110%" }, el("defs", {}, svg));
    el("feTurbulence", { type: "fractalNoise", baseFrequency: ".05", numOctaves: 2, seed: n + 3, result: "n" }, f);
    el("feDisplacementMap", { "in": "SourceGraphic", in2: "n", scale: 3 }, f);
    var g = el("g", { filter: "url(#sb" + n + ")" }, svg);
    draw(g, "M20 160Q200 156 360 160T700 158", 0, 1.2);
    steps.forEach(function (s, i) {
      var cx = 120 + i * 240, t = i * 0.7;
      var at = el("g", { transform: "translate(" + (i ? cx - 40 : cx - 12) + " 68) scale(1.7)" }, g);
      draw(at, I[s[0]] || I.file, t + 0.2, 1.15);
      if (!i) {
        /* the person doing it: faceless head, coat, legs */
        var x = cx - 55;
        draw(g, "M" + (x - 9) + " 68a9 11 0 1018 0a9 11 0 10-18 0", t);
        draw(g, "M" + (x - 10) + " 84q10-7 20 0l6 42h-32zM" + (x - 6) + " 126l-4 33h-7M" + (x + 6) + " 126l6 33h8M" + (x + 9) + " 90q14 12 27 6", t + 0.1);
      }
      if (i < steps.length - 1) {
        var a = cx + 62;
        draw(g, "M" + a + " 110q30-10 60-1M" + (a + 50) + " 100l12 9-13 7", t + 0.5);
        var dot = el("circle", { r: 3.5, "class": "sb-dot" }, g);
        dot.style.offsetPath = "path('M" + a + " 110q30-10 60-1')";
        dot.style.animationDelay = (i * 1.1) + "s";
      }
      words(svg, cx - (i ? 0 : 16), 186, s[1]);
    });
    new IntersectionObserver(function (e, o) {
      if (e[0].isIntersecting) { host.classList.add("is-on"); o.disconnect(); }
    }, { threshold: 0.3 }).observe(host);
  });
})();
