#!/usr/bin/env node
// Generates the illustrated scenes in public/scenes/*.svg.
// Deterministic (seeded), dependency-free, and the only source of imagery in the project:
// no photos, no hotlinks, nothing to license. Run with:  npm run scenes

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const W = 1600;
const H = 900;
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'scenes');

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Ridge line by midpoint displacement; returns y offsets (-1..1) for `n` evenly spaced x positions. */
function ridge(seed, rough, detail = 7) {
  const rand = rng(seed);
  const size = 2 ** detail;
  const pts = new Array(size + 1).fill(0);
  pts[0] = rand() * 2 - 1;
  pts[size] = rand() * 2 - 1;
  let amp = 1;
  for (let step = size; step > 1; step /= 2) {
    const half = step / 2;
    for (let i = half; i < size; i += step) {
      pts[i] = (pts[i - half] + pts[i + half]) / 2 + (rand() * 2 - 1) * amp;
    }
    amp *= rough;
  }
  const max = Math.max(...pts.map(Math.abs)) || 1;
  return pts.map((p) => p / max);
}

const f = (n) => Math.round(n * 10) / 10;

function ridgePath({ seed, rough = 0.55, y, amp, peaks = 1 }) {
  const pts = ridge(seed, rough);
  const n = pts.length - 1;
  let d = `M0 ${H}`;
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * W;
    const yy = H * y - pts[i] * H * amp * peaks;
    d += `L${f(x)} ${f(yy)}`;
  }
  return `${d}L${W} ${H}Z`;
}

function pines(seed, baseY, count, minH, maxH, color) {
  const rand = rng(seed);
  let d = '';
  for (let i = 0; i < count; i++) {
    const x = rand() * W;
    const h = minH + rand() * (maxH - minH);
    const w = h * (0.28 + rand() * 0.08);
    const y = baseY + (rand() - 0.5) * 24;
    const tiers = 4;
    let p = `M${f(x)} ${f(y - h)}`;
    for (let t = 1; t <= tiers; t++) {
      const ty = y - h + (h * t) / tiers;
      const tw = (w * t) / tiers;
      p += `L${f(x + tw)} ${f(ty)}L${f(x + tw * 0.45)} ${f(ty)}`;
    }
    p += `L${f(x + w * 0.1)} ${f(y + 6)}L${f(x - w * 0.1)} ${f(y + 6)}`;
    for (let t = tiers; t >= 1; t--) {
      const ty = y - h + (h * t) / tiers;
      const tw = (w * t) / tiers;
      p += `L${f(x - tw * 0.45)} ${f(ty)}L${f(x - tw)} ${f(ty)}`;
    }
    d += `${p}Z`;
  }
  return `<path d="${d}" fill="${color}"/>`;
}

function stars(seed, count, maxY) {
  const rand = rng(seed);
  let s = '';
  for (let i = 0; i < count; i++) {
    const r = 0.6 + rand() * 1.4;
    s += `<circle cx="${f(rand() * W)}" cy="${f(rand() * H * maxY)}" r="${f(r)}" opacity="${f(0.35 + rand() * 0.65)}"/>`;
  }
  return `<g fill="#fff">${s}</g>`;
}

const scenes = {
  'dawn-ridge': {
    sky: ['#241a3f', '#6b3a6b', '#e07a6b', '#ffcf99'],
    sun: { x: 0.64, y: 0.44, r: 62, color: '#fff3d6', glow: '#ffb27a' },
    stars: { seed: 3, count: 70, maxY: 0.32 },
    ridges: [
      { y: 0.5, amp: 0.1, seed: 11, color: '#c0668a', fog: '#f7a982' },
      { y: 0.6, amp: 0.13, seed: 12, color: '#8e4f84', fog: '#e58e86' },
      { y: 0.7, amp: 0.14, seed: 13, color: '#5d3a76', fog: '#b86f86' },
      { y: 0.82, amp: 0.12, seed: 14, color: '#2f2350', fog: null },
    ],
  },
  'high-meadow': {
    sky: ['#2b6f8f', '#5fa7b4', '#bfe0cf', '#f4f1c4'],
    sun: { x: 0.2, y: 0.28, r: 54, color: '#fffbe0', glow: '#fff3a8' },
    ridges: [
      { y: 0.52, amp: 0.09, seed: 21, color: '#8fb8a3', fog: '#d8ecd0' },
      { y: 0.62, amp: 0.1, seed: 22, color: '#5e9a7e', fog: '#b6d9b8' },
      { y: 0.74, amp: 0.09, seed: 23, color: '#3d7a62', fog: '#8fbf9a' },
      { y: 0.86, amp: 0.06, seed: 24, color: '#1f4d44', fog: null },
    ],
    pines: { seed: 5, baseY: 0.88, count: 26, min: 70, max: 150, color: '#123a35' },
  },
  'fog-saddle': {
    sky: ['#56606d', '#8a94a0', '#c3c9cf', '#e4e6e5'],
    ridges: [
      { y: 0.45, amp: 0.12, seed: 31, color: '#9aa4ae', fog: '#dfe2e3' },
      { y: 0.57, amp: 0.13, seed: 32, color: '#7d8996', fog: '#cdd2d5' },
      { y: 0.7, amp: 0.13, seed: 33, color: '#5f6c7b', fog: '#b9c0c5' },
      { y: 0.84, amp: 0.1, seed: 34, color: '#3d4856', fog: null },
    ],
    heavyMist: true,
  },
  glacier: {
    sky: ['#0d3a5f', '#2f77a8', '#8cc5e0', '#e6f4f7'],
    sun: { x: 0.78, y: 0.22, r: 40, color: '#ffffff', glow: '#c9ecff' },
    ridges: [
      { y: 0.48, amp: 0.14, seed: 41, color: '#b8d8ea', fog: '#eaf6fa', peaks: 1.2 },
      { y: 0.6, amp: 0.13, seed: 42, color: '#8cbcd8', fog: '#cfe8f2' },
      { y: 0.74, amp: 0.1, seed: 43, color: '#5b97bb', fog: '#a6cfe3' },
      { y: 0.88, amp: 0.06, seed: 44, color: '#1f4f78', fog: null },
    ],
  },
  'dusk-trail': {
    sky: ['#101437', '#3a2f6b', '#b2557c', '#ffa56b'],
    sun: { x: 0.35, y: 0.62, r: 46, color: '#ffe3b0', glow: '#ff9a62' },
    stars: { seed: 9, count: 90, maxY: 0.4 },
    ridges: [
      { y: 0.6, amp: 0.08, seed: 51, color: '#7b3f78', fog: '#d9728b' },
      { y: 0.7, amp: 0.1, seed: 52, color: '#4b2d68', fog: '#9a527f' },
      { y: 0.82, amp: 0.08, seed: 53, color: '#261a4a', fog: null },
    ],
    pines: { seed: 8, baseY: 0.9, count: 34, min: 90, max: 220, color: '#0c0a22' },
  },
  'ocean-sunset': {
    sky: ['#142a52', '#6a4a8a', '#f08a6a', '#ffd9a0'],
    sun: { x: 0.5, y: 0.56, r: 74, color: '#fff1cc', glow: '#ffae6b' },
    sea: { y: 0.6, top: '#f6a574', bottom: '#102445', seed: 7 },
    ridges: [],
    islands: { y: 0.6, seed: 61, color: '#5a3f78' },
  },
  'forest-light': {
    sky: ['#1f4f4a', '#4f8f74', '#b4d9a2', '#f6f0b8'],
    sun: { x: 0.72, y: 0.18, r: 50, color: '#fffbe0', glow: '#fff2a0' },
    rays: true,
    ridges: [
      { y: 0.5, amp: 0.08, seed: 71, color: '#6fa585', fog: '#cfe7b8' },
      { y: 0.64, amp: 0.09, seed: 72, color: '#3f7f63', fog: '#a5cf9c' },
    ],
    pines: [
      { seed: 12, baseY: 0.74, count: 30, min: 110, max: 230, color: '#27594a' },
      { seed: 13, baseY: 0.84, count: 24, min: 160, max: 320, color: '#163f35' },
      { seed: 14, baseY: 0.95, count: 16, min: 260, max: 460, color: '#0b2824' },
    ],
  },
  'night-ridge': {
    sky: ['#04060f', '#0b1233', '#1b2a5a', '#3a4f86'],
    moon: { x: 0.74, y: 0.24, r: 38 },
    stars: { seed: 4, count: 220, maxY: 0.6 },
    ridges: [
      { y: 0.6, amp: 0.1, seed: 81, color: '#26376c', fog: '#4b5f98' },
      { y: 0.72, amp: 0.11, seed: 82, color: '#17224b', fog: '#2d3d74' },
      { y: 0.85, amp: 0.09, seed: 83, color: '#0a1030', fog: null },
    ],
  },
};

function render(name, s) {
  const defs = [];
  const body = [];
  defs.push(
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${s.sky
      .map((c, i) => `<stop offset="${f((i / (s.sky.length - 1)) * 100)}%" stop-color="${c}"/>`)
      .join('')}</linearGradient>`,
  );
  body.push(`<rect width="${W}" height="${H}" fill="url(#sky)"/>`);

  if (s.stars) body.push(stars(s.stars.seed, s.stars.count, s.stars.maxY));

  if (s.sun) {
    const cx = s.sun.x * W;
    const cy = s.sun.y * H;
    defs.push(
      `<radialGradient id="glow" cx="${f(cx)}" cy="${f(cy)}" r="${f(s.sun.r * 7)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${s.sun.glow}" stop-opacity=".85"/><stop offset=".35" stop-color="${s.sun.glow}" stop-opacity=".28"/><stop offset="1" stop-color="${s.sun.glow}" stop-opacity="0"/></radialGradient>`,
    );
    body.push(`<rect width="${W}" height="${H}" fill="url(#glow)"/>`);
    body.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${s.sun.r}" fill="${s.sun.color}"/>`);
  }
  if (s.moon) {
    const cx = s.moon.x * W;
    const cy = s.moon.y * H;
    defs.push(
      `<radialGradient id="moonglow" cx="${f(cx)}" cy="${f(cy)}" r="${s.moon.r * 6}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#cfe0ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe0ff" stop-opacity="0"/></radialGradient>`,
    );
    body.push(`<rect width="${W}" height="${H}" fill="url(#moonglow)"/>`);
    body.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${s.moon.r}" fill="#eef3ff"/>`);
    body.push(`<circle cx="${f(cx - 12)}" cy="${f(cy - 8)}" r="${f(s.moon.r * 0.18)}" fill="#cfd8ee" opacity=".6"/>`);
    body.push(`<circle cx="${f(cx + 14)}" cy="${f(cy + 12)}" r="${f(s.moon.r * 0.12)}" fill="#cfd8ee" opacity=".6"/>`);
  }

  if (s.rays) {
    defs.push(
      `<linearGradient id="ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8c8" stop-opacity=".5"/><stop offset="1" stop-color="#fff8c8" stop-opacity="0"/></linearGradient>`,
    );
    const sx = s.sun.x * W;
    for (let i = 0; i < 6; i++) {
      const off = (i - 2.5) * 130;
      body.push(
        `<polygon points="${f(sx - 14)},0 ${f(sx + 14)},0 ${f(sx + off * 2.2 + 70)},${H} ${f(sx + off * 2.2 - 70)},${H}" fill="url(#ray)" opacity="${f(0.35 - i * 0.03)}"/>`,
      );
    }
  }

  if (s.sea) {
    const top = s.sea.y * H;
    defs.push(
      `<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.sea.top}"/><stop offset="1" stop-color="${s.sea.bottom}"/></linearGradient>`,
    );
    body.push(`<rect y="${f(top)}" width="${W}" height="${f(H - top)}" fill="url(#sea)"/>`);
    const rand = rng(s.sea.seed);
    let lines = '';
    for (let i = 0; i < 46; i++) {
      const t = i / 45;
      const y = top + 8 + t * t * (H - top - 20);
      const half = (60 + t * 240) * (0.5 + rand() * 0.8);
      const cx = W * 0.5 + (rand() - 0.5) * 60 * (1 + t * 2);
      lines += `<rect x="${f(cx - half)}" y="${f(y)}" width="${f(half * 2)}" height="${f(2 + t * 5)}" rx="3" opacity="${f(0.55 - t * 0.35)}"/>`;
    }
    body.push(`<g fill="#fff0cf">${lines}</g>`);
  }

  if (s.islands) {
    // A low, distant coastline that sits on the horizon instead of filling the frame.
    const pts = ridge(s.islands.seed, 0.5);
    const base = s.islands.y * H;
    let d = `M0 ${f(base)}`;
    pts.forEach((p, i) => {
      const x = (i / (pts.length - 1)) * W;
      const bump = Math.max(0, p - 0.25) * 34 * (0.4 + 0.6 * Math.sin((i / pts.length) * Math.PI));
      d += `L${f(x)} ${f(base - bump)}`;
    });
    body.push(`<path d="${d}L${W} ${f(base)}Z" fill="${s.islands.color}"/>`);
  }

  s.ridges.forEach((r, i) => {
    body.push(`<path d="${ridgePath({ ...r, rough: r.flat ? 0.35 : 0.55 })}" fill="${r.color}"/>`);
    if (r.fog) {
      const id = `fog${i}`;
      const top = r.y * H - r.amp * H * 0.6;
      defs.push(
        `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${r.fog}" stop-opacity="0"/><stop offset="1" stop-color="${r.fog}" stop-opacity="${s.heavyMist ? 0.85 : 0.55}"/></linearGradient>`,
      );
      body.push(`<rect y="${f(top)}" width="${W}" height="${f(H - top)}" fill="url(#${id})"/>`);
    }
  });

  const pineSets = s.pines ? (Array.isArray(s.pines) ? s.pines : [s.pines]) : [];
  for (const p of pineSets) body.push(pines(p.seed, p.baseY * H, p.count, p.min, p.max, p.color));

  defs.push(
    `<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>`,
  );
  body.push(`<rect width="${W}" height="${H}" fill="url(#vig)"/>`);

  // Fine film grain keeps the large gradients from banding.
  defs.push(
    `<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .55 0"/></filter>`,
  );
  body.push(`<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".12"/>`);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${name.replace('-', ' ')} illustration"><defs>${defs.join('')}</defs>${body.join('')}</svg>\n`;
}

mkdirSync(out, { recursive: true });
for (const [name, scene] of Object.entries(scenes)) {
  const svg = render(name, scene);
  writeFileSync(join(out, `${name}.svg`), svg);
  console.log(`${name}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
}
