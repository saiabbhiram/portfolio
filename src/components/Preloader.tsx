'use client';

import { useEffect, useRef, useState } from 'react';

export function Preloader() {
  const preRef = useRef<HTMLDivElement | null>(null);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const pre = preRef.current;
    const body = document.body;
    const hero = document.getElementById('hero');

    body.classList.add('is-loading');

    if (!pre) {
      body.classList.remove('is-loading');
      hero?.classList.add('is-in');
      document.dispatchEvent(new CustomEvent('preloader:done'));
      return;
    }

    const fill = pre.querySelector<HTMLElement>('.pipeline__fill');
    const pctEl = pre.querySelector<HTMLElement>('.boot__pct .n');
    const statusEl = pre.querySelector<HTMLElement>('.boot__status');
    const stages = Array.from(pre.querySelectorAll<HTMLElement>('.stage'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const plan = [
      { el: stages[0], on: 2, done: 24, msg: 'compiling & building container images' },
      { el: stages[1], on: 26, done: 54, msg: 'running unit & integration tests' },
      { el: stages[2], on: 56, done: 84, msg: 'rolling out to production cluster' },
      { el: stages[3], on: 86, done: 99, msg: 'verifying health checks' },
    ];

    const setStatus = (txt: string, ok: boolean) => {
      if (!statusEl) return;
      statusEl.innerHTML = ok
        ? `<span class="ok">✓ ${txt}</span>`
        : `<span class="text-muted">›</span> ${txt}<span class="text-muted">…</span>`;
    };

    const apply = (p: number) => {
      if (fill) fill.style.width = `${p}%`;
      if (pctEl) pctEl.textContent = String(Math.round(p));
      plan.forEach((s) => {
        if (!s.el) return;
        if (p >= s.done) {
          if (!s.el.classList.contains('is-done')) {
            s.el.classList.remove('is-active');
            s.el.classList.add('is-done');
          }
        } else if (p >= s.on) {
          if (!s.el.classList.contains('is-active') && !s.el.classList.contains('is-done')) {
            s.el.classList.add('is-active');
            setStatus(s.msg, false);
          }
        }
      });
    };

    let finished = false;
    let rafId = 0;

    const reveal = () => {
      setStatus('deployment successful · live', true);
      if (pctEl) pctEl.textContent = '100';
      setTimeout(() => {
        pre.classList.add('is-done');
        body.classList.remove('is-loading');
        hero?.classList.add('is-in');
        document.dispatchEvent(new CustomEvent('preloader:done'));
        setTimeout(() => setRemoved(true), 1000);
      }, reduce ? 120 : 480);
    };

    if (reduce) {
      stages.forEach((s) => s.classList.add('is-done'));
      apply(100);
      reveal();
      return;
    }

    const DURATION = 2100;
    let start: number | null = null;
    const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const frame = (now: number) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / DURATION, 1);
      apply(easeInOut(t) * 100);
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else if (!finished) {
        finished = true;
        reveal();
      }
    };

    const startT = setTimeout(() => {
      rafId = requestAnimationFrame(frame);
    }, 260);

    const safetyT = setTimeout(() => {
      if (!finished) {
        finished = true;
        apply(100);
        reveal();
      }
    }, 5200);

    return () => {
      clearTimeout(startT);
      clearTimeout(safetyT);
      cancelAnimationFrame(rafId);
      body.classList.remove('is-loading');
    };
  }, []);

  if (removed) return null;

  return (
    <div
      ref={preRef}
      className="preloader"
      id="preloader"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="preloader__glow" />
      <div className="preloader__scan" />
      <div className="boot">
        <div className="boot__cmd">
          <span className="prompt">sai@prod</span>{' '}
          <span>:~$ deploy --env production --portfolio</span> <span className="caret" />
        </div>

        <div className="pipeline" aria-hidden="true">
          <div className="pipeline__track">
            <span className="pipeline__fill" />
          </div>

          <div className="stage" data-stage="build">
            <div className="stage__dot">
              <svg
                className="default"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m8 3-6 9 6 9M16 3l6 9-6 9M14 3l-4 18" />
              </svg>
              <span className="spin" />
              <svg
                className="stage__check"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="stage__label">Build</span>
          </div>

          <div className="stage" data-stage="test">
            <div className="stage__dot">
              <svg
                className="default"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 3v6l-5 9a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 18l-5-9V3M8 3h8M8 14h8" />
              </svg>
              <span className="spin" />
              <svg
                className="stage__check"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="stage__label">Test</span>
          </div>

          <div className="stage" data-stage="deploy">
            <div className="stage__dot">
              <svg
                className="default"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m4.5 16.5 3 3M9 15l-4.5 1.5M14 6l4 4M12.5 2.5 6 9l-2 5 5-2 6.5-6.5a3.5 3.5 0 0 0-3-3z" />
                <path d="M15 9a3.5 3.5 0 0 0-3-3" />
              </svg>
              <span className="spin" />
              <svg
                className="stage__check"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="stage__label">Deploy</span>
          </div>

          <div className="stage" data-stage="release">
            <div className="stage__dot">
              <svg
                className="default"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2 3 7v10l9 5 9-5V7z" />
                <path d="m3 7 9 5 9-5M12 12v10" />
              </svg>
              <span className="spin" />
              <svg
                className="stage__check"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <span className="stage__label">Release</span>
          </div>
        </div>

        <div className="boot__foot">
          <div className="boot__status">
            <span className="text-muted">›</span> initializing build environment
            <span className="text-muted">…</span>
          </div>
          <div className="boot__pct">
            <span className="n tnum">0</span>
            <span className="s">%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
