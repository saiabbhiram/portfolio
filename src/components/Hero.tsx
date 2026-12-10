'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/portfolio';

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [clock, setClock] = useState('00:00:00');

  useEffect(() => {
    let fmt: Intl.DateTimeFormat | null = null;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch {
      fmt = null;
    }
    const tick = () => {
      setClock(fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8));
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  /* ── Hero canvas — the real sky over Hyderabad, live ───────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const RAD = Math.PI / 180;
    const LAT = PROFILE.coordinates.lat * RAD;
    const LON = PROFILE.coordinates.lon;

    let W = 0;
    let H = 0;
    let frameN = 0;
    let lastSky = 0;
    let ox = 0;
    let oy = 0;
    let running = false;
    let rafId = 0;

    interface DustParticle {
      x: number;
      y: number;
      r: number;
      a: number;
      tw: number;
      ph: number;
      green: boolean;
      deep: boolean;
    }
    interface SkyStar {
      up: boolean;
      x: number;
      y: number;
      m: number;
    }
    interface Meteor {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      max: number;
    }

    let dust: DustParticle[] = [];
    const sky: SkyStar[] = [];
    let meteors: Meteor[] = [];
    let phs: number[] = [];
    let twk: number[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    /* Bright-star catalog (J2000): [RA hours, Dec°, magnitude] */
    const CAT: Array<[number, number, number]> = [
      [5.919, 7.41, 0.5], [5.242, -8.2, 0.13], [5.419, 6.35, 1.64],
      [5.679, -1.94, 1.77], [5.604, -1.2, 1.69], [5.533, -0.3, 2.23],
      [5.796, -9.67, 2.09], [6.752, -16.72, -1.46], [6.378, -17.96, 1.98],
      [7.14, -26.39, 1.83], [6.977, -28.97, 1.5], [7.401, -29.3, 2.45],
      [11.062, 61.75, 1.79], [11.031, 56.38, 2.37], [11.897, 53.69, 2.44],
      [12.257, 57.03, 3.31], [12.9, 55.96, 1.77], [13.399, 54.93, 2.27],
      [13.792, 49.31, 1.86], [0.153, 59.15, 2.27], [0.675, 56.54, 2.23],
      [0.945, 60.72, 2.47], [1.43, 60.24, 2.68], [1.907, 63.67, 3.38],
      [16.49, -26.43, 1.09], [16.005, -22.62, 2.32], [16.091, -19.81, 2.62],
      [16.836, -34.29, 2.29], [17.56, -37.1, 1.63], [17.622, -43.0, 1.87],
      [12.443, -63.1, 0.76], [12.795, -59.69, 1.25], [12.519, -57.11, 1.64],
      [12.252, -58.75, 2.79], [4.599, 16.51, 0.85], [5.438, 28.61, 1.68],
      [5.627, 21.14, 3.0], [7.577, 31.89, 1.57], [7.755, 28.03, 1.14],
      [6.629, 16.4, 1.92], [10.139, 11.97, 1.35], [10.333, 19.84, 2.28],
      [11.235, 20.52, 2.56], [11.818, 14.57, 2.13], [20.69, 45.28, 1.25],
      [20.371, 40.26, 2.2], [19.512, 27.96, 3.18], [19.75, 45.13, 2.87],
      [20.77, 33.97, 2.46], [18.616, 38.78, 0.03], [18.835, 33.36, 3.52],
      [18.982, 32.69, 3.24], [19.846, 8.87, 0.77], [19.771, 10.61, 2.72],
      [19.922, 6.41, 3.71], [5.278, 45.99, 0.08], [5.995, 44.95, 1.9],
      [5.995, 37.21, 2.65], [4.95, 33.17, 2.69], [23.079, 15.21, 2.49],
      [23.063, 28.08, 2.42], [0.14, 29.09, 2.06], [0.22, 15.18, 2.83],
      [14.66, -60.83, -0.27], [14.064, -60.37, 0.61], [6.399, -52.7, -0.74],
      [14.261, 19.18, -0.05], [13.42, -11.16, 0.97], [7.655, 5.22, 0.34],
      [22.961, -29.62, 1.16], [1.629, -57.24, 0.46], [2.53, 89.26, 1.98],
    ];

    const CONS: Array<{ n: string; l: Array<[number, number]> }> = [
      { n: 'ORION', l: [[0, 2], [2, 5], [5, 4], [4, 3], [3, 0], [3, 6], [5, 1], [1, 6]] },
      { n: 'CANIS MAJOR', l: [[7, 8], [7, 9], [9, 10], [9, 11]] },
      { n: 'URSA MAJOR', l: [[12, 13], [13, 14], [14, 15], [15, 12], [15, 16], [16, 17], [17, 18]] },
      { n: 'CASSIOPEIA', l: [[19, 20], [20, 21], [21, 22], [22, 23]] },
      { n: 'SCORPIUS', l: [[26, 25], [25, 24], [24, 27], [27, 28], [28, 29]] },
      { n: 'CRUX', l: [[30, 32], [31, 33]] },
      { n: 'TAURUS', l: [[34, 35], [34, 36]] },
      { n: 'GEMINI', l: [[37, 38], [38, 39]] },
      { n: 'LEO', l: [[40, 41], [41, 42], [42, 43]] },
      { n: 'CYGNUS', l: [[44, 45], [45, 46], [47, 45], [45, 48]] },
      { n: 'LYRA', l: [[49, 50], [50, 51], [51, 49]] },
      { n: 'AQUILA', l: [[53, 52], [52, 54]] },
      { n: 'AURIGA', l: [[55, 56], [56, 57], [57, 58], [58, 55]] },
      { n: 'PEGASUS', l: [[59, 60], [60, 61], [61, 62], [62, 59]] },
      { n: 'CENTAURUS', l: [[63, 64]] },
    ];

    const getPalette = () =>
      document.documentElement.getAttribute('data-theme') === 'light'
        ? { star: '13,18,16', acc: '13,122,78', dim: 0.8 }
        : { star: '244,246,248', acc: '62,207,142', dim: 1 };

    let PAL = getPalette();

    const computeSky = () => {
      const d = Date.now() / 86400000 + 2440587.5 - 2451545.0;
      const lst = (((280.46061837 + 360.98564736629 * d + LON) % 360) + 360) % 360;
      for (let i = 0; i < CAT.length; i++) {
        const ra = CAT[i][0] * 15;
        const dec = CAT[i][1] * RAD;
        const ha = (((lst - ra + 540) % 360) - 180) * RAD;
        const sA = Math.sin(dec) * Math.sin(LAT) + Math.cos(dec) * Math.cos(LAT) * Math.cos(ha);
        const alt = Math.asin(sA);
        const cA = (Math.sin(dec) - sA * Math.sin(LAT)) / (Math.cos(alt) * Math.cos(LAT));
        let az = Math.acos(Math.max(-1, Math.min(1, cA)));
        if (Math.sin(ha) > 0) az = 6.2832 - az;
        const rel = (((az / RAD - 180 + 540) % 360) - 180);
        sky[i] = {
          up: alt > -0.02,
          x: (rel / 360 + 0.5) * W,
          y: H * (0.97 - (alt / RAD / 90) * 0.93),
          m: CAT[i][2],
        };
      }
    };

    const build = () => {
      dust = [];
      meteors = [];
      phs = [];
      twk = [];
      const n = Math.min(150, Math.round((W * H) / 9000));
      for (let i = 0; i < n; i++) {
        const deep = Math.random() < 0.55;
        dust.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: 0.4 + Math.pow(Math.random(), 2.2) * (deep ? 0.6 : 1.0),
          a: 0.1 + Math.random() * (deep ? 0.2 : 0.3),
          tw: 0.35 + Math.random() * 1.15,
          ph: Math.random() * 6.283,
          green: Math.random() < 0.12,
          deep,
        });
      }
      for (let i = 0; i < CAT.length; i++) {
        phs.push(Math.random() * 6.283);
        twk.push(0.3 + Math.random() * 0.9);
      }
      computeSky();
      lastSky = Date.now();
    };

    const size = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      canvas.width = Math.floor(W * DPR);
      canvas.height = Math.floor(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      build();
    };

    const spawnMeteor = () => {
      const ltr = Math.random() < 0.7;
      meteors.push({
        x: W * (0.1 + Math.random() * 0.6),
        y: H * (0.04 + Math.random() * 0.3),
        vx: (ltr ? 1 : -1) * (5.5 + Math.random() * 3),
        vy: 2.2 + Math.random() * 1.6,
        life: 0,
        max: 36 + ((Math.random() * 22) | 0),
      });
    };

    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, W, H);
      const t = performance.now() / 1000;
      const dim = PAL.dim;

      const ptx = mouse.active ? (mouse.x / W - 0.5) * 2 : 0;
      const pty = mouse.active ? (mouse.y / H - 0.5) * 2 : 0;
      if (animate) {
        ox += (ptx - ox) * 0.03;
        oy += (pty - oy) * 0.03;
      }

      for (let i = 0; i < dust.length; i++) {
        const s = dust[i];
        let al = s.a;
        if (animate) al *= 0.7 + 0.3 * Math.sin(s.ph + t * s.tw * 3.2);
        const px = s.x + ox * (s.deep ? 4 : 9);
        const py = s.y + oy * (s.deep ? 3 : 6);
        ctx.fillStyle = `rgba(${s.green ? PAL.acc : PAL.star},${(al * dim).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, 6.2832);
        ctx.fill();
      }

      const sx = ox * 8;
      const sy = oy * 5;
      ctx.save();
      ctx.translate(sx, sy);

      for (let i = 0; i < CONS.length; i++) {
        const c = CONS[i];
        const seen: Record<number, number> = {};
        let upN = 0;
        let total = 0;
        let cxm = 0;
        let cym = 0;

        ctx.strokeStyle = `rgba(${PAL.star},${(0.11 * dim).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let j = 0; j < c.l.length; j++) {
          for (let k = 0; k < 2; k++) {
            const idx = c.l[j][k];
            if (!seen[idx]) {
              seen[idx] = 1;
              total++;
              if (sky[idx]?.up) {
                upN++;
                cxm += sky[idx].x;
                cym += sky[idx].y;
              }
            }
          }
          const A = sky[c.l[j][0]];
          const B = sky[c.l[j][1]];
          if (!A?.up || !B?.up || Math.abs(A.x - B.x) > W * 0.5) continue;
          ctx.moveTo(A.x, A.y);
          ctx.lineTo(B.x, B.y);
        }
        ctx.stroke();

        if (upN && upN >= total * 0.6) {
          ctx.font = '600 9px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = `rgba(${PAL.star},${(0.26 * dim).toFixed(3)})`;
          ctx.fillText(c.n, cxm / upN, cym / upN + 16);
        }
      }

      for (let i = 0; i < sky.length; i++) {
        const st = sky[i];
        if (!st || !st.up) continue;
        const r = Math.max(0.6, Math.min(2.6, 2.2 - st.m * 0.42));
        let a2 = Math.max(0.3, Math.min(0.95, 0.82 - st.m * 0.16));
        if (animate) a2 *= 0.78 + 0.22 * Math.sin(phs[i] + t * twk[i] * 3.4);
        if (mouse.active) {
          const dx = st.x + sx - mouse.x;
          const dy = st.y + sy - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 8100) a2 = Math.min(1, a2 + (1 - Math.sqrt(d2) / 90) * 0.4);
        }
        if (st.m < 0.2) {
          ctx.fillStyle = `rgba(${PAL.acc},${(0.07 * dim).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(st.x, st.y, r + 5, 0, 6.2832);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${PAL.star},${(a2 * dim).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, r, 0, 6.2832);
        ctx.fill();
      }
      ctx.restore();

      const DIRS: Array<[string, number]> = [
        ['N', 0],
        ['E', 90],
        ['S', 180],
        ['W', 270],
      ];
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let di = 0; di < DIRS.length; di++) {
        const drel = (((DIRS[di][1] - 180 + 540) % 360) - 180);
        const bx = (drel / 360 + 0.5) * W;
        for (let dj = -1; dj <= 1; dj++) {
          const xx = bx + dj * W;
          if (xx < -20 || xx > W + 20) continue;
          ctx.strokeStyle = `rgba(${PAL.acc},${(0.5 * dim).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(xx, H - 30);
          ctx.lineTo(xx, H - 23);
          ctx.stroke();
          ctx.fillStyle = `rgba(${PAL.acc},${(0.55 * dim).toFixed(3)})`;
          ctx.fillText(DIRS[di][0], xx, H - 11);
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (animate) {
          m.x += m.vx;
          m.y += m.vy;
          m.life++;
        }
        if (m.life >= m.max) {
          meteors.splice(i, 1);
          continue;
        }
        const k = Math.sin(3.1416 * (m.life / m.max));
        const tailX = m.x - m.vx * 9;
        const tailY = m.y - m.vy * 9;
        const lg = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        lg.addColorStop(0, `rgba(${PAL.acc},${(0.55 * k * dim).toFixed(3)})`);
        lg.addColorStop(1, `rgba(${PAL.acc},0)`);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
        ctx.fillStyle = `rgba(${PAL.star},${(0.85 * k * dim).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.3, 0, 6.2832);
        ctx.fill();
      }
    };

    const loop = () => {
      if (document.hidden) {
        running = false;
        return;
      }
      frameN++;
      if (Date.now() - lastSky > 30000) {
        computeSky();
        lastSky = Date.now();
      }
      if (frameN % 320 === 0 && Math.random() < 0.55 && meteors.length < 2) {
        spawnMeteor();
      }
      draw(true);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (!running && !reduce) {
        running = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onThemeChange = () => {
      PAL = getPalette();
      if (reduce) draw(false);
    };
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    const onPointerMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.bottom && e.clientY > r.top) {
        mouse.x = e.clientX - r.left;
        mouse.y = e.clientY - r.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    let rt: ReturnType<typeof setTimeout> | null = null;
    const onResize = () => {
      if (rt) clearTimeout(rt);
      rt = setTimeout(size, 200);
    };

    canvas.style.pointerEvents = 'none';
    window.addEventListener('themechange', onThemeChange);
    document.addEventListener('visibilitychange', onVisibility);
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

    size();
    if (reduce) draw(false);
    else start();

    return () => {
      cancelAnimationFrame(rafId);
      if (rt) clearTimeout(rt);
      window.removeEventListener('themechange', onThemeChange);
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas className="hero__canvas" ref={canvasRef} id="heroCanvas" aria-hidden="true" />

      <div className="container">
        <div className="hero__grid">
          <div className="hero__intro">
            <span className="eyebrow hero__eyebrow">
              {PROFILE.role} <span className="reg">&nbsp;· {PROFILE.region}</span>
            </span>

            <h1 className="hero__title" aria-label={PROFILE.fullName}>
              <span className="line line--fill">
                <span data-decode={PROFILE.firstName}>{PROFILE.firstName}</span>
              </span>
              <span className="line line--grad">
                <span data-decode={PROFILE.lastName}>{PROFILE.lastName}</span>
                <span className="blink" aria-hidden="true" />
              </span>
            </h1>

            <p className="lead hero__lead">
              Automating infrastructure.{' '}
              <span className="em">Streamlining deployments.</span> Building reliable cloud systems.
            </p>

            <p className="hero__sub">{PROFILE.heroIntro}</p>

            <div className="hero__actions">
              <a className="btn btn--primary btn--lg magnetic" href="#contact" data-cursor="connect">
                Let&apos;s connect
                <svg
                  className="btn__ico"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
              <a className="btn btn--ghost btn--lg" href="#projects" data-cursor="open">
                <svg
                  className="btn__ico"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 6h16M4 12h16M4 18h10" />
                </svg>
                View projects
              </a>
            </div>

            <div className="status-strip" aria-label="Status">
              <div className="stat">
                <span className="stat__k">status</span>
                <span className="stat__v live">
                  <span className="dot" />
                  open to entry-level roles
                </span>
              </div>
              <div className="stat">
                <span className="stat__k">region</span>
                <span className="stat__v">{PROFILE.region}</span>
              </div>
              <div className="stat">
                <span className="stat__k">core</span>
                <span className="stat__v">AWS · Linux · Docker · K8s</span>
              </div>
              <div className="stat">
                <span className="stat__k">local</span>
                <span className="stat__v tnum" data-clock>
                  {clock}
                </span>
              </div>
            </div>
          </div>

          {/* Git graph — a release, drawn live · hover a commit for its hash */}
          <div className="hero__graph" aria-hidden="true">
            <svg className="git" viewBox="0 0 420 560" fill="none">
              <path className="g-line g-main" d="M150 20 V 540" pathLength="1" />
              <path
                className="g-line g-branch"
                d="M150 120 C 150 168, 300 156, 300 204 V 356 C 300 404, 150 392, 150 440"
                pathLength="1"
              />
              <path
                className="g-flow"
                d="M150 120 C 150 168, 300 156, 300 204 V 356 C 300 404, 150 392, 150 440"
                pathLength="1"
              />

              <g className="g-commit" data-cursor="c0ffee1">
                <circle className="g-hit" cx="150" cy="60" r="22" />
                <circle className="g-c g-c--main d1" cx="150" cy="60" r="7" />
                <text className="g-t g-t--dim d1" x="130" y="64" textAnchor="end">
                  main
                </text>
              </g>
              <g className="g-commit" data-cursor="fea7c1a">
                <circle className="g-hit" cx="150" cy="120" r="22" />
                <circle className="g-c g-c--acc d2" cx="150" cy="120" r="7" />
                <text className="g-t d2" x="130" y="124" textAnchor="end">
                  checkout -b feat/ci
                </text>
              </g>
              <g className="g-commit" data-cursor="add5afe">
                <circle className="g-hit" cx="300" cy="240" r="22" />
                <circle className="g-c g-c--acc d3" cx="300" cy="240" r="7" />
                <text className="g-t d3" x="320" y="244">
                  + Jenkinsfile
                </text>
              </g>
              <g className="g-commit" data-cursor="5ecc0de">
                <circle className="g-hit" cx="300" cy="320" r="22" />
                <circle className="g-c g-c--acc d4" cx="300" cy="320" r="7" />
                <text className="g-t g-t--acc d4" x="320" y="324">
                  docker + ec2 ✓ live
                </text>
              </g>
              <g className="g-commit" data-cursor="decade00">
                <circle className="g-hit" cx="150" cy="440" r="22" />
                <circle className="g-c g-c--acc d5" cx="150" cy="440" r="7" />
                <text className="g-t d5" x="130" y="444" textAnchor="end">
                  merge → main
                </text>
              </g>

              <g className="g-commit g-head" data-cursor="HEAD → v2.0">
                <circle className="g-hit" cx="150" cy="505" r="26" />
                <circle className="g-c g-c--acc d5" cx="150" cy="505" r="8" />
                <circle className="g-ring" cx="150" cy="505" r="9" />
                <g className="g-tag">
                  <g className="g-tag__in">
                    <rect x="174" y="491" width="142" height="28" rx="14" />
                    <text x="245" y="509" textAnchor="middle">
                      v2.0 · deployed
                    </text>
                  </g>
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>

      <a className="scroll-cue" href="#about" aria-label="Scroll down" data-cursor="scroll">
        <span className="txt">scroll</span>
        <span className="rail" />
      </a>
    </section>
  );
}
