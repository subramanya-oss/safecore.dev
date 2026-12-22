// The animated scene for a lesson (::: lineart storyboard): someone walks a short street and acts out
// three steps. They pick up what they use, send it at the target, and the outcome appears.
// data-scene="icon:caption|icon:caption|icon:caption". Icons are in icons.ts.
import { el, pen, shape, blot, paint, limb, shoe, place, inkDefs, f, pt, PEN, PAPER, type Vec } from './lib/ink.ts';
import { gait } from './lib/gait.ts';
import { ease, clamp, spring, seeded } from './lib/motion.ts';
import { ICONS } from './icons.ts';

const W = 720, H = 300, GROUND = 244, SCALE = 1.15, STOP = 70, PAUSE = 2.4;
const GOLD = '#f2c14e', COAT = '#5b6fb0';
const AT = [160, 370, 580];

function mount(host: Element, index: number): void {
  const steps = (host.getAttribute('data-scene') || '').split('|').map((s) => {
    const i = s.indexOf(':');
    return { icon: ICONS[s.slice(0, i)] || ICONS.file, label: s.slice(i + 1) };
  });
  if (steps.length !== 3) return;

  const svg = el('svg', { viewBox: `0 0 ${W} ${H}` });
  const { filter } = inkDefs(svg, `sb${index}`);
  svg.style.color = 'var(--fg)';
  host.appendChild(svg);
  const scene = el('g', { filter }, svg);
  const rnd = seeded(index + 7);

  // street and the wall behind it
  pen(scene, 1).setAttribute('d', `M0 ${GROUND} Q360 ${GROUND - 1} ${W} ${GROUND} M0 ${GROUND + 11} Q360 ${GROUND + 12} ${W} ${GROUND + 11}`);
  pen(scene, 0.55).setAttribute('d', Array.from({ length: 18 }, (_, i) => `M${i * 42 + 14} ${GROUND} l-3 11`).join(' '));
  shape(scene, 1.1).setAttribute('d', `M70 ${GROUND} L71 62 L669 61 L670 ${GROUND}`);
  shape(scene, 1.1).setAttribute('d', 'M54 63 Q70 40 90 28 L650 27 Q672 40 688 62 Z');
  pen(scene, 0.6).setAttribute('d', Array.from({ length: 25 }, (_, i) => `M${f(100 + i * 22)} 30 Q${f(96 + i * 22.7)} 46 ${f(88 + i * 23.5)} 61`).join(' '));
  pen(scene, 0.55).setAttribute('d', Array.from({ length: 30 }, () => `M${f(rnd(85, 645))} ${f(rnd(72, 92))} h${f(rnd(6, 13))}`).join(' '));

  const stations = steps.map((s, i) => {
    const x = AT[i];
    const arch = `M${x - 46} ${GROUND} V140 Q${x} 86 ${x + 46} 140 V${GROUND}`;
    const glow = el('path', { fill: GOLD, opacity: 0, d: arch + 'Z' }, scene);
    shape(scene, 1.2).setAttribute('d', arch);
    const lit = el('path', { fill: GOLD, opacity: 0, d: arch + 'Z' }, scene);
    const holder = el('g', {}, scene);
    const art = el('path', { d: s.icon, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, holder);
    const words: string[] = [''];
    for (const w of s.label.split(' ')) {
      const n = words.length - 1;
      if (words[n] && (words[n] + ' ' + w).length > 24) words.push(w);
      else words[n] = words[n] ? words[n] + ' ' + w : w;
    }
    const caption = el('g', {}, svg);
    words.forEach((line, n) => {
      el('text', { x, y: GROUND + 30 + n * 16, 'text-anchor': 'middle', 'font-size': 14, fill: 'var(--body)', 'font-family': 'var(--font-sans)' }, caption).textContent = line;
    });
    return { x, glow, lit, holder, art, caption, amount: 0 };
  });

  // the person, back to front
  const fig = el('g', {}, scene);
  const farArm = limb(fig, 3.6);
  const legs = [limb(fig, 4.2), limb(fig, 4.2)];
  const shoes = [blot(fig), blot(fig)];
  const coat = paint(fig, COAT);
  const head = el('ellipse', { rx: 3.6, ry: 4.6, fill: PAPER, stroke: 'currentColor', 'stroke-width': PEN }, fig);
  const hood = paint(fig, COAT, PEN * 0.8);
  const nearArm = limb(fig, 3.6);

  // what they carry, and the ripples where it lands
  const carried = el('g', { opacity: 0 }, scene);
  el('circle', { r: 15, fill: PAPER, stroke: 'currentColor', 'stroke-width': 0.9 }, carried);
  el('path', { d: steps[0].icon, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', transform: 'scale(0.46) translate(-24 -24)' }, carried);
  const rings = [0, 1, 2].map(() => el('circle', { cx: AT[1], cy: 172, fill: 'none', stroke: 'var(--accent)', 'stroke-width': 1.2, opacity: 0 }, scene));

  const walk = gait({ kind: 'walk' });
  const arm = spring(70, 13);
  let x = 24, phase = 0, i = 0, at = -1, go = 1;
  const reset = () => { x = -30; phase = 0; i = 0; at = -1; go = 1; for (const s of stations) s.amount = 0; };

  const step = (dt: number) => {
    const next = stations[i];
    if (next && at < 0 && x >= next.x - STOP) at = 0;
    if (at >= 0) { at += dt; if (at > PAUSE) { at = -1; i++; } }
    go += clamp((at >= 0 ? 0 : 1) - go, -dt * 5, dt * 5);
    phase += (dt / walk.period) * go;
    x += walk.speed * SCALE * dt * go;
    if (x > W + 50) reset();

    const hand: Vec = [x + 27 * SCALE, GROUND - 58 * SCALE];
    const between = (from: Vec, to: Vec, u: number, lift: number): string =>
      `translate(${f(from[0] + (to[0] - from[0]) * u)} ${f(from[1] + (to[1] - from[1]) * u - Math.sin(u * Math.PI) * lift)})`;
    // step 1: take it. Then carry it. Step 2: send it at the target.
    const taken = i > 0 || (i === 0 && at > 0.4);
    const sent = i > 1 || (i === 1 && at > 1.3);
    carried.setAttribute('opacity', taken && !sent ? '1' : '0');
    carried.setAttribute('transform', i === 0 ? between([AT[0], 172], hand, ease(clamp((at - 0.4) / 0.9, 0, 1)), 18)
      : i === 1 && at > 0.5 ? between(hand, [AT[1], 172], clamp((at - 0.5) / 0.8, 0, 1), 26) : between(hand, hand, 0, 0));
    rings.forEach((r, k) => {
      const u = i === 1 && at >= 0 ? (at - 1.3 - k * 0.16) / 0.8 : -1;
      r.setAttribute('opacity', u > 0 && u < 1 ? f(1 - u) : '0');
      r.setAttribute('r', f(20 + Math.max(0, u) * 40));
    });

    stations.forEach((s, k) => {
      const reached = i > k || (i === k && at > (k === 0 ? 0.4 : k === 1 ? 1.3 : 0.5));
      s.amount += clamp((reached ? 1 : 0) - s.amount, -dt * 2, dt * 1.6);
      const a = ease(s.amount);
      const shake = k === 1 && i === 1 && at > 1.3 && at < 2 ? Math.sin(at * 45) * 3 * (2 - at) : 0;
      s.holder.setAttribute('transform', `translate(${f(s.x - 36 + shake)} 136) scale(1.5)`);
      s.holder.setAttribute('opacity', k === 2 ? (s.amount > 0 ? '1' : '0') : f(k === 1 ? 0.5 + a * 0.5 : 1 - a * 0.65));
      s.art.setAttribute('stroke-dashoffset', k === 2 ? f(1 - a) : '0');
      s.art.setAttribute('stroke', k === 1 && a > 0.5 ? 'var(--accent)' : 'currentColor');
      s.glow.setAttribute('opacity', '0');
      s.lit.setAttribute('opacity', k === 2 ? f(a * 0.28) : '0');
      s.caption.setAttribute('opacity', f(0.35 + a * 0.65));
    });

    place(fig, x, GROUND, 1, SCALE);
    const p = walk.pose(phase, go), b = p.bob;
    p.feet.forEach((fo, k) => { legs[k].draw([p.hip, fo.knee, fo.ankle], [0.3, 0.8]); shoe(shoes[k], fo.ankle, fo.pitch); });
    fig.insertBefore(legs[p.front].g, coat); fig.insertBefore(shoes[p.front], coat);
    const kF = p.feet[p.front].knee, fx = Math.max(kF[0] + 2.4, 46.4);
    coat.setAttribute('d', `M35 ${f(42 + b)} Q40 ${f(38.6 + b)} 46 ${f(42 + b)} L${f(fx - 0.6)} ${f(70 + b)} Q${f(fx)} ${f(80 + b * 0.5)} ${f(fx + 0.8)} 86 L31.6 87 L33.4 ${f(68 + b)}Z`);
    const hc: Vec = [42.6, 31.6 + b];
    head.setAttribute('cx', f(hc[0])); head.setAttribute('cy', f(hc[1]));
    hood.setAttribute('d', `M${f(hc[0] + 3.8)} ${f(hc[1] - 4)} Q${f(hc[0] - 1)} ${f(hc[1] - 10.5)} ${f(hc[0] - 6)} ${f(hc[1] - 3)} Q${f(hc[0] - 8)} ${f(hc[1] + 5)} ${f(hc[0] - 4)} ${f(hc[1] + 9)} L${f(hc[0] + 1)} ${f(hc[1] + 7)} Q${f(hc[0] - 4)} ${f(hc[1] - 3)} ${pt([hc[0] + 3.8, hc[1] - 4])}Z`);
    const raise = arm.step(at >= 0 && at < 1.9 ? 1 : 0, dt);
    const swing = (p.feet[0].ankle[0] - 40) / (walk.stride / 2);
    const sF: Vec = [40, 43 + b], sN: Vec = [42.6, 43.4 + b];
    const a1 = (-swing * 16 * go * Math.PI) / 180, a2 = (swing * 14 * go * Math.PI) / 180;
    const eF: Vec = [sF[0] + 17 * Math.sin(a1), sF[1] + 17 * Math.cos(a1)];
    farArm.draw([sF, eF, [eF[0] + 16 * Math.sin(a1 + 0.25), eF[1] + 16 * Math.cos(a1 + 0.25)]], [0.2, 0.5]);
    const e0: Vec = [sN[0] + 17 * Math.sin(a2), sN[1] + 17 * Math.cos(a2)];
    const h0: Vec = [e0[0] + 16 * Math.sin(a2 + 0.1), e0[1] + 16 * Math.cos(a2 + 0.1)];
    const mix = (u: Vec, v: Vec): Vec => [u[0] + (v[0] - u[0]) * raise, u[1] + (v[1] - u[1]) * raise];
    nearArm.draw([sN, mix(e0, [sN[0] + 11, sN[1] + 12]), mix(h0, [sN[0] + 25, sN[1] + 3 + b])], [0.2, 0.4]);
  };

  // Reduced motion: one still frame with all three steps shown.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let n = 0; n < 60 * 60 && !(stations[2].amount === 1 && at < 0); n++) step(1 / 60);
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

document.querySelectorAll('[data-lineart="storyboard"]').forEach(mount);
