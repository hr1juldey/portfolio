// Scenes built by the first pass: the knee, the drawing, the slide, the code page.
import { register, ramp, easeOut, easeInOut, pulse, lerp, clamp01, must, el, rng } from './s2d';

const INK = 'var(--ink)', MUTED = 'var(--muted)', RULE = 'var(--rule)', COBALT = 'var(--cobalt)', PASS = 'var(--pass)', FAIL = 'var(--fail)';
const PAPER = 'var(--paper)', PAPER2 = 'var(--paper-2)';
const MONO = 'var(--mono)', SANS = 'var(--sans)';

function text(parent: Element, x: number, y: number, str: string, attrs: Record<string, string | number> = {}) {
  const t = el('text', { x, y, fill: INK, 'font-family': SANS, 'font-size': 20, ...attrs }, parent);
  t.textContent = str;
  return t;
}

// ---------- Scene 1: a leg walking; one load, measured at the knee, every stride ----------
{
  const root = document.querySelector('[data-scene="knee"]');
  if (root) {
    const svg = must<SVGSVGElement>(root, 'svg');
    const g = el('g', {}, svg);
    el('line', { x1: 120, y1: 620, x2: 1080, y2: 620, stroke: RULE, 'stroke-width': 3 }, g);
    const body = el('g', {}, g);
    const dashed = el('circle', { cx: 0, cy: 0, r: 38, fill: 'none', stroke: MUTED, 'stroke-width': 2, 'stroke-dasharray': '6 8' }, body);
    const thigh = el('line', { stroke: INK, 'stroke-width': 26, 'stroke-linecap': 'round' }, body);
    const shank = el('line', { stroke: INK, 'stroke-width': 20, 'stroke-linecap': 'round' }, body);
    const foot = el('line', { stroke: INK, 'stroke-width': 12, 'stroke-linecap': 'round' }, body);
    const hip = el('circle', { r: 12, fill: PAPER, stroke: INK, 'stroke-width': 4 }, body);
    const knee = el('circle', { r: 11, fill: COBALT }, body);
    const arrow = el('g', { opacity: 0 }, g);
    const shaft = el('line', { stroke: COBALT, 'stroke-width': 6, 'stroke-linecap': 'butt' }, arrow);
    const head = el('path', { fill: COBALT }, arrow);
    const loadLabel = text(g, 0, 0, 'load', { fill: COBALT, 'font-family': MONO, 'font-size': 20, opacity: 0 });
    const bar = el('rect', { x: 980, y: 620, width: 28, height: 0, fill: COBALT }, g);
    el('line', { x1: 940, y1: 620, x2: 1040, y2: 620, stroke: RULE, 'stroke-width': 2 }, g);
    const strideLabel = text(g, 940, 318, '', { fill: MUTED, 'font-family': MONO, 'font-size': 22 });
    text(g, 940, 660, 'one number per stride', { fill: MUTED, 'font-size': 18 });
    text(g, 940, 250, 'you cannot see it working', { fill: MUTED, 'font-size': 20, opacity: 0.9 });

    const H = { x: 520, y: 215 }, L1 = 200, L2 = 200, GROUND = 620, A = 110, LIFT = 70;
    const CYCLES = 3;
    const pose = (theta: number) => {
      let fx: number, fy: number, stance: boolean;
      if (theta < 0.6) { const s = theta / 0.6; fx = H.x + A - s * 2 * A; fy = GROUND; stance = true; }
      else { const s = (theta - 0.6) / 0.4; fx = H.x - A + s * 2 * A; fy = GROUND - LIFT * Math.sin(Math.PI * s); stance = false; }
      const dx = fx - H.x, dy = fy - H.y;
      const d = Math.min(Math.hypot(dx, dy), L1 + L2 - 2);
      const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
      const h = Math.sqrt(Math.max(L1 * L1 - a * a, 0));
      const ux = dx / d, uy = dy / d;
      const mx = H.x + a * ux, my = H.y + a * uy;
      const k1 = { x: mx + h * uy, y: my - h * ux }, k2 = { x: mx - h * uy, y: my + h * ux };
      const k = k1.x > k2.x ? k1 : k2;
      const load = stance
        ? 0.35 + 0.65 * Math.max(Math.exp(-Math.pow((theta - 0.08) / 0.07, 2)), 0.85 * Math.exp(-Math.pow((theta - 0.5) / 0.07, 2)))
        : 0.1;
      return { f: { x: fx, y: fy }, k, load, stance };
    };

    register('knee', (p) => {
      const q = ramp(p, 0.06, 0.94);
      const phase = (q * CYCLES) % 1;
      const { f, k, load } = pose(phase);
      thigh.setAttribute('x1', H.x); thigh.setAttribute('y1', H.y); thigh.setAttribute('x2', k.x); thigh.setAttribute('y2', k.y);
      shank.setAttribute('x1', k.x); shank.setAttribute('y1', k.y); shank.setAttribute('x2', f.x); shank.setAttribute('y2', f.y);
      foot.setAttribute('x1', f.x - 14); foot.setAttribute('y1', f.y - 6); foot.setAttribute('x2', f.x + 46); foot.setAttribute('y2', f.y - 6);
      hip.setAttribute('cx', H.x); hip.setAttribute('cy', H.y);
      knee.setAttribute('cx', k.x); knee.setAttribute('cy', k.y);
      dashed.setAttribute('cx', k.x); dashed.setAttribute('cy', k.y);
      body.setAttribute('opacity', String(ramp(p, 0, 0.08)));
      // The arrow comes down into the knee; its length is the load.
      const len = 40 + 170 * load;
      const top = k.y - 60 - len;
      shaft.setAttribute('x1', k.x); shaft.setAttribute('y1', top); shaft.setAttribute('x2', k.x); shaft.setAttribute('y2', k.y - 78);
      head.setAttribute('d', `M${k.x - 14} ${k.y - 80} L${k.x + 14} ${k.y - 80} L${k.x} ${k.y - 56} Z`);
      arrow.setAttribute('opacity', String(ramp(p, 0.1, 0.16)));
      loadLabel.setAttribute('x', k.x + 22); loadLabel.setAttribute('y', top + 6); loadLabel.setAttribute('opacity', arrow.getAttribute('opacity'));
      bar.setAttribute('height', String(260 * load)); bar.setAttribute('y', String(620 - 260 * load));
      strideLabel.textContent = `stride ${Math.min(Math.floor(q * CYCLES) + 1, CYCLES)} of ${CYCLES}`;
      void easeOut; void easeInOut; void pulse; void lerp; void clamp01; void PAPER2;
    });
  }
}

// ---------- Scene 2: the same joint, drawn by hand: outline, then shading, then the load ----------
{
  const root = document.querySelector('[data-scene="sketch"]');
  if (root) {
    const svg = must<SVGSVGElement>(root, 'svg');
    const g = el('g', {}, svg);
    const H = { x: 470, y: 150 }, K = { x: 560, y: 380 }, F = { x: 520, y: 610 };
    const drawn = (name: string, d: string, width: number) => {
      const path = el(name, { d, fill: 'none', stroke: INK, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, g);
      return path;
    };
    const outline = [
      drawn('path', `M${H.x} ${H.y} L${K.x} ${K.y}`, 14),
      drawn('path', `M${K.x} ${K.y} L${F.x} ${F.y}`, 11),
      drawn('path', `M${F.x - 16} ${F.y} L${F.x + 60} ${F.y}`, 8),
    ];
    const hip = el('circle', { cx: H.x, cy: H.y, r: 10, fill: PAPER, stroke: INK, 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, g);
    const joint = el('circle', { cx: K.x, cy: K.y, r: 30, fill: 'none', stroke: MUTED, 'stroke-width': 2, 'stroke-dasharray': '5 7', opacity: 0 }, g);
    const hatch = el('g', { stroke: INK, 'stroke-width': 2, opacity: 0 }, g);
    const r = rng(3);
    for (let i = 0; i < 26; i++) {
      const t = i / 26, px = H.x + (K.x - H.x) * t, py = H.y + (K.y - H.y) * t;
      el('line', { x1: px - 10, y1: py + 8, x2: px + 10, y2: py - 8 }, hatch);
    }
    for (let i = 0; i < 22; i++) {
      const t = i / 22, px = K.x + (F.x - K.x) * t, py = K.y + (F.y - K.y) * t;
      el('line', { x1: px - 8 - r() * 2, y1: py + 7, x2: px + 8, y2: py - 7 }, hatch);
    }
    const arrow = el('g', { opacity: 0 }, g);
    const shaft = el('line', { x1: K.x, y1: K.y - 230, x2: K.x, y2: K.y - 64, stroke: COBALT, 'stroke-width': 6 }, arrow);
    const head = el('path', { d: `M${K.x - 14} ${K.y - 66} L${K.x + 14} ${K.y - 66} L${K.x} ${K.y - 40} Z`, fill: COBALT }, arrow);
    const labels = [
      text(g, H.x - 70, H.y - 24, 'hip', { fill: MUTED, 'font-family': MONO, 'font-size': 20, opacity: 0 }),
      text(g, K.x + 44, K.y + 8, 'knee', { fill: MUTED, 'font-family': MONO, 'font-size': 20, opacity: 0 }),
      text(g, F.x + 70, F.y + 8, 'ankle', { fill: MUTED, 'font-family': MONO, 'font-size': 20, opacity: 0 }),
      text(g, K.x + 22, K.y - 236, 'load', { fill: COBALT, 'font-family': MONO, 'font-size': 20, opacity: 0 }),
    ];
    el('line', { x1: 150, y1: 660, x2: 1050, y2: 660, stroke: RULE, 'stroke-width': 2 }, g);
    text(g, 150, 640, 'a technical drawing has to be true', { fill: MUTED, 'font-size': 20, opacity: 0 }).setAttribute('data-note', '1');

    register('sketch', (p) => {
      const t1 = ramp(p, 0.04, 0.3), t2 = ramp(p, 0.1, 0.38), t3 = ramp(p, 0.16, 0.44), t4 = ramp(p, 0.2, 0.46);
      outline[0].setAttribute('stroke-dashoffset', String(1 - easeInOut(t1)));
      outline[1].setAttribute('stroke-dashoffset', String(1 - easeInOut(t2)));
      outline[2].setAttribute('stroke-dashoffset', String(1 - easeInOut(t3)));
      hip.setAttribute('stroke-dashoffset', String(1 - easeInOut(t4)));
      hatch.setAttribute('opacity', String(0.8 * ramp(p, 0.44, 0.66)));
      joint.setAttribute('opacity', String(ramp(p, 0.5, 0.6)));
      const grow = easeOut(ramp(p, 0.68, 0.88));
      arrow.setAttribute('opacity', String(grow > 0 ? 1 : 0));
      const topY = K.y - 64 - 166 * grow;
      shaft.setAttribute('y1', String(topY)); shaft.setAttribute('y2', String(K.y - 64));
      head.setAttribute('opacity', String(ramp(p, 0.8, 0.88)));
      labels.forEach((l, i) => l.setAttribute('opacity', String(ramp(p, 0.3 + i * 0.05, 0.4 + i * 0.05))));
      g.querySelector('[data-note="1"]')?.setAttribute('opacity', String(ramp(p, 0.86, 0.96) * 0.9));
    });
  }
}

// ---------- Scene 4: a slide read patch by patch; the unknown refused ----------
{
  const root = document.querySelector('[data-scene="slide"]');
  if (root) {
    const svg = must<SVGSVGElement>(root, 'svg');
    const defs = el('defs', {}, svg);
    const clip = el('clipPath', { id: 'slide-clip' }, defs);
    const S = { x: 130, y: 50, w: 700, h: 525 };
    el('rect', { x: S.x, y: S.y, width: S.w, height: S.h }, clip);
    const g = el('g', {}, svg);
    el('rect', { x: S.x - 10, y: S.y - 10, width: S.w + 20, height: S.h + 20, fill: PAPER, stroke: RULE, 'stroke-width': 2 }, g);
    const tissue = el('g', { 'clip-path': 'url(#slide-clip)' }, g);
    el('rect', { x: S.x, y: S.y, width: S.w, height: S.h, fill: '#f0d6dd' }, tissue);
    const r = rng(7);
    const U = { x: S.x + 500, y: S.y + 370, w: 170, h: 130 };
    const nucleus = (x: number, y: number, rad: number) => el('ellipse', { cx: x, cy: y, rx: rad, ry: rad * 0.7, fill: '#5a3370', opacity: 0.78, transform: `rotate(${r() * 180} ${x} ${y})` }, tissue);
    for (let i = 0; i < 420; i++) nucleus(S.x + r() * S.w, S.y + r() * S.h, 3 + r() * 2.5);
    for (let gl = 0; gl < 12; gl++) {
      const cx = S.x + 50 + r() * (S.w - 100), cy = S.y + 50 + r() * (S.h - 100), R = 36 + r() * 34;
      if (cx > U.x - 90 && cx < U.x + U.w + 90 && cy > U.y - 90 && cy < U.y + U.h + 90) continue;
      el('ellipse', { cx, cy, rx: R * 0.8, ry: R, fill: '#f9ebef' }, tissue);
      for (let k = 0; k < 34; k++) { const a = r() * Math.PI * 2, rr = R * (0.8 + r() * 0.3); nucleus(cx + Math.cos(a) * rr * 0.8, cy + Math.sin(a) * rr, 3.5 + r() * 2); }
    }
    el('rect', { x: U.x, y: U.y, width: U.w, height: U.h, fill: '#dde4ee' }, tissue);
    for (let i = 0; i < 34; i++) el('circle', { cx: U.x + r() * U.w, cy: U.y + r() * U.h, r: 4 + r() * 7, fill: '#ffffff', opacity: 0.85 }, tissue);

    const COLS = 24, ROWS = 18, cw = S.w / COLS, chh = S.h / ROWS;
    const patches = el('g', {}, g);
    const cells: { rect: SVGRectElement; bad: boolean }[] = [];
    for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) {
      const x = S.x + col * cw, y = S.y + row * chh;
      const cx = x + cw / 2, cy = y + chh / 2;
      const bad = cx > U.x && cx < U.x + U.w && cy > U.y && cy < U.y + U.h;
      const rect = el('rect', { x: x + 1, y: y + 1, width: cw - 2, height: chh - 2, fill: bad ? FAIL : 'none', 'fill-opacity': bad ? 0.32 : 0, stroke: bad ? FAIL : PASS, 'stroke-opacity': bad ? 0.9 : 0.4, 'stroke-width': 1.5, opacity: 0 }, patches);
      cells.push({ rect, bad });
    }
    const scan = el('line', { x1: S.x - 10, y1: S.y, x2: S.x + S.w + 10, y2: S.y, stroke: COBALT, 'stroke-width': 3 }, g);
    const read = text(g, 900, 120, 'patches read 0', { 'font-family': MONO, 'font-size': 22, fill: INK });
    const refusedT = text(g, 900, 156, 'refused 0', { 'font-family': MONO, 'font-size': 22, fill: FAIL });
    const dial = el('g', { transform: 'translate(1000 300)' }, g);
    el('path', { d: 'M -92 38 A 100 100 0 0 1 -35 -93', fill: 'none', stroke: PASS, 'stroke-width': 10, 'stroke-linecap': 'round' }, dial);
    el('path', { d: 'M 35 -93 A 100 100 0 0 1 92 38', fill: 'none', stroke: FAIL, 'stroke-width': 10, 'stroke-linecap': 'round' }, dial);
    const needle = el('line', { x1: 0, y1: 0, x2: 0, y2: -86, stroke: INK, 'stroke-width': 5, 'stroke-linecap': 'round', transform: 'rotate(-60)' }, dial);
    el('circle', { r: 8, fill: INK }, dial);
    text(g, 940, 420, 'known', { fill: MUTED, 'font-size': 18 });
    text(g, 1010, 420, 'unknown', { fill: FAIL, 'font-size': 18 });
    const chip = el('g', { opacity: 0 }, g);
    const chipW = 330;
    el('rect', { x: U.x + U.w / 2 - chipW / 2, y: U.y + U.h + 14, width: chipW, height: 34, fill: FAIL }, chip);
    text(chip, U.x + U.w / 2, U.y + U.h + 38, 'refused: not a tissue it knows', { fill: '#ffffff', 'font-size': 19, 'text-anchor': 'middle' });

    register('slide', (p) => {
      const q = ramp(p, 0.06, 0.84);
      const scanY = S.y + q * S.h;
      scan.setAttribute('y1', String(scanY)); scan.setAttribute('y2', String(scanY));
      scan.setAttribute('opacity', String(p > 0.9 ? 0 : 1));
      let n = 0, bad = 0;
      for (const c of cells) {
        const y = Number(c.rect.getAttribute('y')) + 1;
        const on = y <= scanY;
        c.rect.setAttribute('opacity', on ? '1' : '0');
        if (on) { n++; if (c.bad) bad++; }
      }
      read.textContent = `patches read ${n}`;
      refusedT.textContent = `refused ${bad}`;
      needle.setAttribute('transform', `rotate(${bad > 0 ? 55 : -60})`);
      chip.setAttribute('opacity', String(ramp(p, 0.62, 0.7)));
    });
  }
}

// ---------- Scene 6: a page in as concepts and back as code; two hundred squares ----------
{
  const root = document.querySelector('[data-scene="code"]');
  if (root) {
    const svg = must<SVGSVGElement>(root, 'svg');
    const g = el('g', {}, svg);
    const lines = [
      'def read_page(page, book):', '    tokens = book.tokenize(page)', '    codes = book.encode(tokens)', '    for level in book.levels(codes):', '        sketch = book.decode(level)', '        if book.test(sketch):', '            yield level, sketch', '', 'def write_page(levels, book):', '    out = []', '    for level in levels:', '        out.append(book.writer(level))', '    page = book.decode(out)', '    if not book.test(page):', '        raise EditRefused(page)', '    return page', '', 'class EditRefused(Exception):', '    pass', '    # the edit did not pass its own tests',
    ];
    const pageG = el('g', {}, g);
    el('rect', { x: 70, y: 40, width: 440, height: 620, fill: PAPER, stroke: RULE, 'stroke-width': 2 }, pageG);
    const tokens: SVGTSpanElement[] = [];
    const lineEls: SVGTextElement[] = [];
    lines.forEach((line, i) => {
      const t = el('text', { x: 92, y: 76 + i * 30, 'font-family': MONO, 'font-size': 18, fill: INK }, pageG) as unknown as SVGTextElement;
        let cursor = 0;
      for (const part of line.split(' ')) {
        const span = el('tspan', { x: 92 + cursor * 10.9, fill: INK }, t) as unknown as SVGTSpanElement;
        span.textContent = part;
        tokens.push(span);
        cursor += part.length + 1;
      }
      lineEls.push(t);
    });
    // ladder
    const ladderG = el('g', {}, g);
    const chips: SVGRectElement[] = [];
    for (let i = 0; i < 48; i++) chips.push(el('rect', { x: 560, y: 640 - i * 12.5, width: 120, height: 8, fill: '#d6d0c4' }, ladderG));
    text(g, 560, 690, '48 levels of concepts', { fill: MUTED, 'font-size': 18 });
    // grids
    const grid = (x: number, y: number, label: string) => {
      const cells: SVGRectElement[] = [];
      for (let i = 0; i < 100; i++) cells.push(el('rect', { x: x + (i % 10) * 30, y: y + Math.floor(i / 10) * 30, width: 22, height: 22, fill: '#d6d0c4' }, g));
      text(g, x, y + 330, label, { fill: INK, 'font-family': MONO, 'font-size': 19 });
      return cells;
    };
    const tokCells = grid(740, 60, 'tokens right: 99 of 100');
    const pageCells = grid(740, 420, 'pages whole: 35 of 100');
    const r = rng(11);
    const order = Array.from({ length: 100 }, (_, i) => i).sort(() => r() - 0.5);
    const whole = new Set(order.slice(0, 35));
    const wrongToken = 63, wrongSpan = 64;
    const GREEN = 'var(--pass)', GREY = '#b9b2a6';

    register('code', (p) => {
      pageG.setAttribute('opacity', String(ramp(p, 0, 0.1)));
      const enc = ramp(p, 0.14, 0.4);
      chips.forEach((c, i) => c.setAttribute('fill', i < enc * 48 ? COBALT : '#d6d0c4'));
      const fold = pulse(p, 0.14, 0.46, 0.08);
      lineEls.forEach((t, i) => {
          t.setAttribute('opacity', String(1 - 0.55 * fold));
        t.setAttribute('transform', `translate(${-14 * fold} 0)`);
      });
      const wr = ramp(p, 0.46, 0.74);
      tokens.forEach((s, i) => s.setAttribute('fill', i < wr * tokens.length ? (i === wrongSpan ? GREY : GREEN) : INK));
      const gg = ramp(p, 0.78, 0.98);
      const filled = Math.floor(gg * 200);
      tokCells.forEach((c, i) => c.setAttribute('fill', i < filled ? (i === wrongToken ? GREY : GREEN) : '#d6d0c4'));
      pageCells.forEach((c, i) => c.setAttribute('fill', i + 100 < filled ? (whole.has(i) ? GREEN : GREY) : '#d6d0c4'));
    });
  }
}
