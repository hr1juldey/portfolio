// Storyboard 2D: one clock, many scenes. Each scene registers a seek function of progress p in [0, 1].
// The driver maps scroll position inside a scene's section to p and calls every seeker on scroll.
// Test hooks: window.__story2d.seek(id, p), window.__story2d.seekAll(p), window.__story2d.errors.

export type Seek = (p: number) => void;
type Registry = { seekers: Record<string, Seek>; errors: string[]; seek: (id: string, p: number) => void; seekAll: (p: number) => void };
const w = window as unknown as { __story2d?: Registry };
const registry: Registry = w.__story2d ?? { seekers: {}, errors: [], seek: () => {}, seekAll: () => {} };
w.__story2d = registry;

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** 0 before a, 1 after b, linear between. */
export const ramp = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeInOut = (x: number) => { const t = clamp01(x); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
/** Smoothstep pulse: rises over [a, a + d], falls over [b - d, b]. */
export const pulse = (p: number, a: number, b: number, d = 0.08) => Math.min(ramp(p, a, a + d), 1 - ramp(p, b - d, b));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);

export function register(id: string, seek: Seek) {
  registry.seekers[id] = seek;
  registry.seek(id, reduced ? 1 : 0);
}

export function must<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`missing ${selector}`);
  return el;
}

export const NS = 'http://www.w3.org/2000/svg';
export function el(name: string, attrs: Record<string, string | number> = {}, parent?: Element) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (parent) parent.appendChild(node);
  return node;
}

/** Deterministic random, so every visitor and every test sees the same picture. */
export function rng(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

registry.seek = (id, p) => {
  const fn = registry.seekers[id];
  if (!fn) return;
  try { fn(p); } catch (error) { registry.errors.push(`${id}: ${String(error)}`); }
};
registry.seekAll = (p) => { for (const id of Object.keys(registry.seekers)) registry.seek(id, p); };

// The road: one ink line runs from the doorway to the last scene (CSS). The driver gives every scene a node on
// the road and a branch from the road into its picture, drawn as the scene plays.
const ROAD_X = 24; // px from the frame's left edge
const BRANCH_Y = 350; // viewBox units; the pictures keep their left margin free there
const decorated = new WeakSet<HTMLElement>();

function decorate(section: HTMLElement, n: number) {
  if (decorated.has(section)) return;
  decorated.add(section);
  const sticky = section.querySelector<HTMLElement>('.scene-sticky');
  const svg = section.querySelector<SVGElement>('svg.scene-svg');
  if (svg) el('path', { class: 'road-branch', fill: 'none', stroke: 'var(--cobalt)', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
  const old = section.querySelector('.scene-number');
  const node = document.createElement('a');
  node.className = 'node';
  node.href = `#${section.dataset.scene ?? ''}`;
  node.textContent = String(n);
  node.setAttribute('aria-label', `Scene ${n} of 9`);
  if (old) old.replaceWith(node);
  else if (sticky) sticky.appendChild(node);
}

function drive() {
  const vh = window.innerHeight;
  const sections = document.querySelectorAll<HTMLElement>('.scene[data-scene]');
  sections.forEach((section, i) => {
    decorate(section, i + 1);
    const rect = section.getBoundingClientRect();
    const travel = rect.height - vh;
    if (travel <= 0) return;
    const p = clamp01(-rect.top / travel);
    if (rect.bottom < -vh || rect.top > vh * 2) return;
    registry.seek(section.dataset.scene ?? '', reduced ? 1 : p);
    const sticky = section.querySelector<HTMLElement>('.scene-sticky');
    const svg = section.querySelector<SVGElement>('svg.scene-svg');
    const branch = svg?.querySelector<SVGPathElement>('.road-branch');
    if (!sticky || !svg || !branch || !svg.clientWidth) return;
    const pr = sticky.getBoundingClientRect();
    const sr = svg.getBoundingClientRect();
    const scale = Math.min(sr.width / 1200, sr.height / 700);
    const offX = (sr.width - 1200 * scale) / 2;
    const offY = (sr.height - 700 * scale) / 2;
    const fromRoad = (sr.left + offX - (pr.left + ROAD_X)) / scale; // viewBox units from the road to the picture's left edge
    const b = reduced ? 1 : ramp(p, 0.3, 0.45);
    const end = parseFloat(section.dataset.branch ?? '60'); // how far the branch reaches into the picture
    const length = fromRoad + end;
    branch.setAttribute('d', `M ${-fromRoad} ${BRANCH_Y} L ${end} ${BRANCH_Y}`);
    branch.style.strokeDasharray = `${length}`;
    branch.style.strokeDashoffset = `${length * (1 - b)}`;
    sticky.style.setProperty('--node-y', `${sr.top + offY + BRANCH_Y * scale - pr.top}px`);
    section.classList.toggle('lit', b > 0);
  });
}

let pending = 0;
function schedule() {
  if (pending) return;
  pending = requestAnimationFrame(() => { pending = 0; drive(); });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { schedule(); setTimeout(drive, 200); });
else { schedule(); setTimeout(drive, 200); }
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
