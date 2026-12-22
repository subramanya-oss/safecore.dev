// Active Scanning (T1595): a scanner tries each numbered door of a building.
import { el, pen, shape, blot, paint, limb, shoe, place, inkDefs, f, pt, PEN, PAPER, type Vec } from './lib/ink.ts';
import { gait } from './lib/gait.ts';
import { ease, clamp, spring, seeded } from './lib/motion.ts';


function mount(host: Element, index: number): void {
  const W = 960, H = 480, GROUND = 400, SCALE = 1.3, RED = '#e0604a', GOLD = '#f2c14e', GREEN = 'var(--accent)';
  const svg = el('svg', { viewBox: '110 12 830 410', role: 'img', 'aria-label': 'A person walks along a row of numbered doors, testing which ones answer' });
  const { filter } = inkDefs(svg, `la${index}`);
  svg.style.color = 'var(--fg)';
  host.appendChild(svg);
  const scene = el('g', { filter }, svg);
  const text = (p: Element, x: number, y: number, s: string, size = 14, fill = 'currentColor', anchor = 'middle') => {
    const n = el('text', { x, y, 'text-anchor': anchor, 'font-size': size, fill, 'font-family': 'var(--font-mono)' }, p); n.textContent = s; return n;
  };

  // --- street and building
  const rnd = seeded(5);
  pen(scene, 1).setAttribute('d', `M0 ${GROUND} Q480 ${GROUND - 1} 960 ${GROUND} M0 ${GROUND + 14} Q480 ${GROUND + 15} 960 ${GROUND + 14}`);
  pen(scene, 0.55).setAttribute('d', Array.from({ length: 24 }, (_, i) => `M${i * 42 + 12} ${GROUND} l-3 14`).join(' '));
  shape(scene, 1.1).setAttribute('d', `M150 ${GROUND} L151 150 L909 149 L910 ${GROUND}`);
  shape(scene, 1.1).setAttribute('d', 'M132 151 Q150 128 170 116 L890 115 Q912 128 928 150 Z');
  pen(scene, 0.6).setAttribute('d', Array.from({ length: 33 }, (_, i) => `M${182 + i * 22} 118 Q${f(178 + i * 22.6)} 134 ${f(170 + i * 23.3)} 149`).join(' '));
  pen(scene, 0.55).setAttribute('d', Array.from({ length: 46 }, () => { const x = rnd(165, 890), y = rnd(163, 194); return `M${f(x)} ${f(y)} h${f(rnd(6, 13))}`; }).join(' '));

  const DOORS = [
    { x: 240, port: 22, state: 'open' }, { x: 385, port: 80, state: 'open' }, { x: 530, port: 443, state: 'closed' },
    { x: 675, port: 3306, state: 'filtered' }, { x: 820, port: 8080, state: 'closed' },
  ] as const;
  const COLOUR = { open: GREEN, closed: RED, filtered: 'var(--muted)' };
  const REPLY = { open: 'SYN/ACK', closed: 'RST', filtered: 'no reply' };

  const doors = DOORS.map((d) => {
    const g = el('g', {}, scene);
    const glow = el('path', { fill: GOLD, opacity: 0, d: `M${d.x - 28} ${GROUND} V290 Q${d.x} 270 ${d.x + 28} 290 V${GROUND}Z` }, g);
    pen(g, 1.2).setAttribute('d', `M${d.x - 33} ${GROUND} V288 Q${d.x} 263 ${d.x + 33} 288 V${GROUND}`);
    const leaf = shape(g), knob = blot(g), bars = pen(g, 2.2);
    shape(g, 0.9).setAttribute('d', `M${d.x - 24} 244 h48 v19 h-48 Z`);
    text(g, d.x, 258, String(d.port));
    const tag = el('g', { opacity: 0 }, g);
    text(tag, d.x, 218, d.state, 17, COLOUR[d.state]);
    text(tag, d.x, 233, REPLY[d.state], 11);
    return { ...d, glow, leaf, knob, bars, tag, amount: 0, seen: false };
  });

  // --- the defender's window
  shape(scene, 1).setAttribute('d', 'M434 164 h42 v44 h-42 Z');
  const lamp = el('path', { d: 'M436 166 h38 v40 h-38 Z', fill: GOLD, opacity: 0 }, scene);
  const watcher = el('g', {}, scene);
  el('ellipse', { cx: 455, cy: 190, rx: 6, ry: 7.5, fill: PAPER, stroke: 'currentColor', 'stroke-width': 1.2 }, watcher);
  blot(watcher).setAttribute('d', 'M448 188 Q449 179 457 181 Q464 183 462 190 Q458 184 448 188Z');
  pen(watcher, 1.2).setAttribute('d', 'M443 207 Q445 197 455 198 Q466 197 468 207');
  pen(scene, 0.8).setAttribute('d', 'M455 164 v44 M434 208 h-4 h50');
  const logNote = el('g', { opacity: 0 }, scene);
  shape(logNote, 0.9).setAttribute('d', 'M486 166 h220 v34 h-220 l0 -10 l-7 -5 l7 -5 Z');
  text(logNote, 596, 180, 'log: one source, many ports', 12);
  text(logNote, 596, 194, 'alert raised', 12, RED);

  // --- notebook
  shape(scene, 1).setAttribute('d', 'M790 22 L920 20 L922 106 L792 108 Z');
  text(scene, 856, 39, 'scan notes', 12);
  const notes = DOORS.map((d, i) => text(scene, 806 + 0, 53 + i * 11.8, '', 11, COLOUR[d.state], 'start'));

  // --- the scanner, back to front
  const fig = el('g', {}, scene);
  const farArm = limb(fig, 3.6);
  const legs = [limb(fig, 4.2), limb(fig, 4.2)];
  const shoes = [blot(fig), blot(fig)];
  const coat = paint(fig, '#5b6fb0');
  const head = el('ellipse', { rx: 3.6, ry: 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': PEN }, fig);
  const hood = paint(fig, '#5b6fb0', PEN * 0.8);
  const nearArm = limb(fig, 3.6);
  const device = paint(fig, '#8a8f98', PEN * 0.6);

  const probe = el('g', { opacity: 0 }, scene);
  shape(probe, 1).setAttribute('d', 'M-9 -6 h18 v12 h-18 Z');
  pen(probe, 0.8).setAttribute('d', 'M-9 -6 L0 1 L9 -6');
  const rings = [0, 1, 2].map(() => el('circle', { fill: 'none', stroke: 'currentColor', 'stroke-width': 0.9, opacity: 0 }, scene));

  const walk = gait({ kind: 'walk' });
  const arm = spring(70, 13);
  const STOP = 66, PAUSE = 3.0;
  let x = -40, phase = 0, i = 0, at = -1, seen = 0, alarm = 0, go = 1;

  const reset = () => { x = -40; i = 0; at = -1; seen = 0; alarm = 0; go = 1; phase = 0; for (const d of doors) { d.amount = 0; d.seen = false; } };

  const step = (dt: number) => {
    const d = doors[i];
    if (d && at < 0 && x >= d.x - STOP) at = 0;
    if (at >= 0) { at += dt; if (at > PAUSE) { at = -1; i++; } }
    go += clamp((at >= 0 ? 0 : 1) - go, -dt * 5, dt * 5);
    phase += (dt / walk.period) * go;
    x += walk.speed * SCALE * dt * go;
    if (x > W + 60) reset();

    // probe out (0.3–1.0 s), then the reply (from 1.1 s)
    const hand: Vec = [x + 25 * SCALE, GROUND - 56 * SCALE];
    const fly = at >= 0 ? clamp((at - 0.35) / 0.7, 0, 1) : 0;
    const cur = doors[i];
    probe.setAttribute('opacity', cur && at > 0.35 && at < 1.15 ? '1' : '0');
    if (cur) probe.setAttribute('transform', `translate(${f(hand[0] + (cur.x - hand[0]) * fly)} ${f(hand[1] + (318 - hand[1]) * fly - Math.sin(fly * Math.PI) * 22)})`);
    rings.forEach((r, k) => {
      const u = at >= 0 ? (at - 1.15 - k * 0.16) / 0.8 : -1;
      const on = cur && cur.state !== 'filtered' && u > 0 && u < 1;
      r.setAttribute('opacity', on ? f(1 - u) : '0');
      if (cur) { r.setAttribute('cx', String(cur.x)); r.setAttribute('cy', '318'); r.setAttribute('r', f(8 + Math.max(0, u) * 34)); r.setAttribute('stroke', COLOUR[cur.state]); }
    });
    if (cur && !cur.seen && at > (cur.state === 'filtered' ? 2.1 : 1.2)) { cur.seen = true; seen++; }

    for (const [k, q] of doors.entries()) {
      q.amount += clamp((q.seen ? 1 : 0) - q.amount, -dt * 2.4, dt * 2.4);
      const a = ease(q.amount), swing = q.state === 'open' ? a : 0;
      const w = 56 * (1 - swing * 0.72), l = q.x - 28;
      q.leaf.setAttribute('d', `M${f(l)} ${GROUND} V290 Q${f(l + w / 2)} ${f(270 + swing * 8)} ${f(l + w)} ${f(290 + swing * 7)} V${f(GROUND - swing * 9)}Z`);
      q.knob.setAttribute('d', `M${f(l + w - 7)} 346 a2.4 2.4 0 1 0 0.1 0Z`);
      q.glow.setAttribute('opacity', f(swing * 0.9));
      q.bars.setAttribute('d', q.state === 'closed' && a > 0 ? `M${q.x - 24} 302 l${f(48 * a)} ${f(62 * a)}` + (a > 0.5 ? ` M${q.x + 24} 302 l${f(-48 * (a - 0.5) * 2)} ${f(62 * (a - 0.5) * 2)}` : '')
        : q.state === 'filtered' && a > 0 ? [0, 1, 2, 3, 4].map((n) => `M${q.x - 24 + n * 12} 288 v${f(108 * a)}`).join(' ') : '');
      q.bars.setAttribute('stroke', COLOUR[q.state]);
      q.tag.setAttribute('opacity', f(a));
      notes[k].textContent = q.seen ? `port ${q.port}: ${q.state}` : '';
    }
    alarm += clamp((seen >= 3 ? 1 : 0) - alarm, -dt * 2, dt * 2);
    lamp.setAttribute('opacity', f(alarm * 0.8));
    logNote.setAttribute('opacity', f(alarm));
    watcher.setAttribute('transform', `translate(0 ${f((1 - ease(clamp(seen / 3 + alarm, 0, 1))) * 14)})`);
    watcher.setAttribute('opacity', seen >= 1 ? '1' : '0');

    // figure
    place(fig, x, GROUND, 1, SCALE);
    const p = walk.pose(phase, go), b = p.bob;
    p.feet.forEach((fo, k) => { legs[k].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]); shoe(shoes[k], fo.ankle, fo.pitch); });
    fig.insertBefore(legs[p.front].g, coat); fig.insertBefore(shoes[p.front], coat);
    const kF = p.feet[p.front].knee, fx = Math.max(kF[0] + 2.4, 46.4);
    coat.setAttribute('d', `M35 ${f(42 + b)} Q40 ${f(38.6 + b)} 46 ${f(42 + b)} L${f(fx - 0.6)} ${f(70 + b)} Q${f(fx)} ${f(80 + b * 0.5)} ${f(fx + 0.8)} 86 L31.6 87 L33.4 ${f(68 + b)}Z`);
    const hc: Vec = [42.6, 31.6 + b];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    hood.setAttribute('d', `M${f(hc[0] + 3.8)} ${f(hc[1] - 4)} Q${f(hc[0] - 1)} ${f(hc[1] - 10.5)} ${f(hc[0] - 6)} ${f(hc[1] - 3)} Q${f(hc[0] - 8)} ${f(hc[1] + 5)} ${f(hc[0] - 4)} ${f(hc[1] + 9)} L${f(hc[0] + 1)} ${f(hc[1] + 7)} Q${f(hc[0] - 4)} ${f(hc[1] - 3)} ${f(hc[0] + 3.8)} ${f(hc[1] - 4)}Z`);
    const raise = arm.step(at >= 0 && at < 2.5 ? 1 : 0, dt);
    const leg = (p.feet[0].ankle[0] - 40) / (walk.stride / 2);
    const sF: Vec = [40, 43 + b], sN: Vec = [42.6, 43.4 + b];
    const a1 = (-leg * 16 * go * Math.PI) / 180, a2 = (leg * 14 * go * Math.PI) / 180;
    const eF: Vec = [sF[0] + 17 * Math.sin(a1), sF[1] + 17 * Math.cos(a1)];
    farArm.draw([sF, eF, [eF[0] + 16 * Math.sin(a1 + 0.25), eF[1] + 16 * Math.cos(a1 + 0.25)]], [0.2, 0.5]);
    const e0: Vec = [sN[0] + 17 * Math.sin(a2), sN[1] + 17 * Math.cos(a2)];
    const h0: Vec = [e0[0] + 16 * Math.sin(a2 + 0.1), e0[1] + 16 * Math.cos(a2 + 0.1)];
    const mix = (u: Vec, v: Vec): Vec => [u[0] + (v[0] - u[0]) * raise, u[1] + (v[1] - u[1]) * raise];
    const elb = mix(e0, [sN[0] + 10, sN[1] + 13]), h = mix(h0, [sN[0] + 24, sN[1] + 5 + b]);
    nearArm.draw([sN, elb, h], [0.2, 0.4]);
    device.setAttribute('d', `M${pt([h[0] - 1, h[1] - 5])} h6 v10 h-6 Z`);
  };

  // Reduced motion: one still frame with every door already answered.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let n = 0; n < 60 * 60 && !(doors.every((q) => q.amount === 1) && alarm > 0.99); n++) step(1 / 60);
    return;
  }
  step(1 / 60);
  let id = 0, prev = 0;
  const tick = (now: number) => {
    step(prev ? Math.min(0.05, (now - prev) / 1000) : 1 / 60);
    prev = now;
    id = requestAnimationFrame(tick);
  };
  // run only while the drawing is on screen
  new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(id); prev = 0;
    if (entry.isIntersecting) id = requestAnimationFrame(tick);
  }).observe(host);

}

document.querySelectorAll('[data-lineart="active-scanning"]').forEach(mount);
