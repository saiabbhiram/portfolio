'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

const GLYPHS = '#</>{}[]=+*^:~10';

export function PortfolioEffects() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ── Smooth scroll (Lenis) ─────────────────────────────── */
    let lenis: Lenis | null = null;
    let lenisRaf = 0;

    if (!reduce) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      const raf = (t: number) => {
        lenis?.raf(t);
        lenisRaf = requestAnimationFrame(raf);
      };
      lenisRaf = requestAnimationFrame(raf);
    }

    const onAnchorClick = (e: Event) => {
      const a = (e.currentTarget as HTMLAnchorElement);
      const id = a.getAttribute('href');
      if (!id || id.length < 2 || !id.startsWith('#')) return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(el as HTMLElement, { offset: -76 });
      } else {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
      history.replaceState(null, '', id);
    };

    const anchors = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    anchors.forEach((a) => a.addEventListener('click', onAnchorClick));

    /* ── Magnetic buttons, 3D idcard tilt & spotlight ──────── */
    const cleanups: Array<() => void> = [];

    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>('.magnetic').forEach((el) => {
        const strength = 0.32;
        const r = 90;
        const onMove = (e: PointerEvent) => {
          const b = el.getBoundingClientRect();
          const mx = e.clientX - (b.left + b.width / 2);
          const my = e.clientY - (b.top + b.height / 2);
          const f = Math.max(0, 1 - Math.hypot(mx, my) / (r + b.width / 2));
          el.style.setProperty('--mx', `${(mx * strength * f).toFixed(1)}px`);
          el.style.setProperty('--my', `${(my * strength * f).toFixed(1)}px`);
        };
        const onLeave = () => {
          el.style.setProperty('--mx', '0px');
          el.style.setProperty('--my', '0px');
        };
        el.addEventListener('pointermove', onMove);
        el.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('pointermove', onMove);
          el.removeEventListener('pointerleave', onLeave);
        });
      });

      const idcard = document.querySelector<HTMLElement>('.idcard');
      if (idcard) {
        const onMove = (e: PointerEvent) => {
          const r = idcard.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          idcard.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`);
          idcard.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
        };
        const onLeave = () => {
          idcard.style.setProperty('--rx', '0deg');
          idcard.style.setProperty('--ry', '0deg');
        };
        idcard.addEventListener('pointermove', onMove, { passive: true });
        idcard.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          idcard.removeEventListener('pointermove', onMove);
          idcard.removeEventListener('pointerleave', onLeave);
        });
      }

      document
        .querySelectorAll<HTMLElement>(
          '.idcard, .principle, .spec, .stack-card, .crow, .aw, .edu, .copyline'
        )
        .forEach((el) => {
          el.classList.add('has-spotlight');
          if (!el.querySelector(':scope > .spotlight')) {
            const s = document.createElement('span');
            s.className = 'spotlight';
            s.setAttribute('aria-hidden', 'true');
            el.appendChild(s);
          }
          const onMove = (e: PointerEvent) => {
            const b = el.getBoundingClientRect();
            el.style.setProperty('--px', `${(((e.clientX - b.left) / b.width) * 100).toFixed(2)}%`);
            el.style.setProperty('--py', `${(((e.clientY - b.top) / b.height) * 100).toFixed(2)}%`);
          };
          el.addEventListener('pointermove', onMove, { passive: true });
          cleanups.push(() => el.removeEventListener('pointermove', onMove));
        });
    }

    /* ── Text decode (scramble → settle) ───────────────────── */
    const decode = (el: HTMLElement, duration = 900) => {
      const final = el.getAttribute('data-decode') || el.textContent || '';
      const len = final.length;
      let t0: number | null = null;
      const frame = (now: number) => {
        if (t0 === null) t0 = now;
        const p = Math.min((now - t0) / duration, 1);
        const settled = Math.floor(p * len);
        let out = final.slice(0, settled);
        for (let i = settled; i < len; i++) {
          out += final[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        el.textContent = out;
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = final;
      };
      requestAnimationFrame(frame);
    };

    let decoded = false;
    const runDecodes = () => {
      if (reduce) return;
      document.querySelectorAll<HTMLElement>('[data-decode]').forEach((el, i) => {
        const final = el.getAttribute('data-decode') || el.textContent || '';
        el.textContent = final;
        setTimeout(() => decode(el, 850 + i * 150), i * 130);
      });
    };

    const heroIn = () => {
      if (decoded) return;
      decoded = true;
      const hero = document.getElementById('hero');
      hero?.classList.add('is-in');
      runDecodes();
    };

    document.addEventListener('preloader:done', heroIn);
    if (!document.getElementById('preloader')) heroIn();
    const heroFallbackT = setTimeout(heroIn, 4600);

    if (finePointer && !reduce) {
      document.querySelectorAll<HTMLElement>('.hero__title [data-decode]').forEach((el) => {
        let last = 0;
        const parent = el.parentElement;
        if (!parent) return;
        const onEnter = () => {
          const now = Date.now();
          if (!decoded || now - last < 2600) return;
          last = now;
          decode(el, 650);
        };
        parent.addEventListener('pointerenter', onEnter);
        cleanups.push(() => parent.removeEventListener('pointerenter', onEnter));
      });
    }

    /* ── Reveal on scroll ──────────────────────────────────── */
    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            en.target.classList.add('is-visible');
            observer?.unobserve(en.target);
          });
        },
        { rootMargin: '0px 0px -12% 0px' }
      );
      document
        .querySelectorAll('[data-reveal], [data-stagger]')
        .forEach((el) => observer?.observe(el));
    } else {
      document
        .querySelectorAll('[data-reveal], [data-stagger]')
        .forEach((el) => el.classList.add('is-visible'));
    }

    return () => {
      cancelAnimationFrame(lenisRaf);
      lenis?.destroy();
      clearTimeout(heroFallbackT);
      document.removeEventListener('preloader:done', heroIn);
      anchors.forEach((a) => a.removeEventListener('click', onAnchorClick));
      observer?.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return null;
}
