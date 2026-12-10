'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return;

    const root = rootRef.current;
    if (!root) return;

    const dot = root.querySelector<HTMLElement>('.cursor__dot');
    const ring = root.querySelector<HTMLElement>('.cursor__ring');
    const label = root.querySelector<HTMLElement>('.cursor__label');
    if (!dot || !ring || !label) return;

    document.body.classList.add('has-cursor');

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let rx = tx;
    let ry = ty;
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let raf = 0;
    let visible = false;
    let currentTarget: Element | null = null;

    const setLabel = (text: string | null) => {
      if (!text) {
        root.classList.remove('has-label');
        label.textContent = '';
        return;
      }
      label.textContent = text;
      root.classList.add('has-label');
    };

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        rx = tx;
        ry = ty;
        visible = true;
        root.classList.add('is-visible');
      }
      dot.style.transform = `translate3d(${tx}px,${ty}px,0) translate(-50%,-50%)`;
      root.classList.remove('is-idle', 'is-out');
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => root.classList.add('is-idle'), 2200);
    };

    const frame = () => {
      rx += (tx - rx) * 0.32;
      ry += (ty - ry) * 0.32;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
      label.style.transform = `translate3d(${rx + 18}px,${ry + 20}px,0)`;
      raf = requestAnimationFrame(frame);
    };

    const onDown = () => root.classList.add('is-down');
    const onUp = () => root.classList.remove('is-down');
    const onLeave = () => root.classList.add('is-out');
    const onEnter = () => root.classList.remove('is-out');

    const onOver = (e: PointerEvent) => {
      const target = (e.target as Element | null)?.closest(
        'a, button, [data-cursor], input, textarea, select, .marquee__item'
      );
      if (!target) {
        currentTarget = null;
        root.classList.remove('is-hover', 'is-text');
        setLabel('');
        return;
      }
      if (target.matches('input, textarea, select')) {
        currentTarget = null;
        root.classList.remove('is-hover');
        root.classList.add('is-text');
        setLabel('');
        return;
      }
      currentTarget = target;
      root.classList.add('is-hover');
      root.classList.remove('is-text');
      setLabel(target.getAttribute('data-cursor'));
    };

    const onOut = (e: PointerEvent) => {
      if (!currentTarget) return;
      if (e.relatedTarget && currentTarget.contains(e.relatedTarget as Node)) return;
      currentTarget = null;
      root.classList.remove('is-hover', 'is-text');
      setLabel('');
    };

    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointerleave', onLeave);
    document.addEventListener('pointerenter', onEnter);
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('pointerout', onOut, { passive: true });

    raf = requestAnimationFrame(frame);

    return () => {
      document.body.classList.remove('has-cursor');
      if (idleTimer) clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('pointerenter', onEnter);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('pointerout', onOut);
    };
  }, []);

  return (
    <div ref={rootRef} className="cursor" aria-hidden="true">
      <div className="cursor__ring" />
      <div className="cursor__dot" />
      <div className="cursor__label" />
    </div>
  );
}
