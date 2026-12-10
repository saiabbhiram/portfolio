'use client';

import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/portfolio';

const NAV_LINKS = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#projects', label: 'Projects' },
  { href: '#stack', label: 'Stack' },
  { href: '#credentials', label: 'Proof' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [clock, setClock] = useState('00:00:00');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const initial =
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(initial);

    const onScroll = () => {
      headerRef.current?.classList.toggle('is-scrolled', window.scrollY > 24);
      if (navRef.current) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        navRef.current.style.setProperty(
          '--scroll',
          Math.min(1, window.scrollY / max).toFixed(4)
        );
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);

    // IST Clock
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
    const clockTimer = setInterval(tick, 1000);

    // Scroll spy
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => Boolean(el)
    );
    let spy: IntersectionObserver | null = null;
    if (sections.length && 'IntersectionObserver' in window) {
      spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) setActiveId(en.target.id);
          });
        },
        { rootMargin: '-45% 0px -50% 0px' }
      );
      sections.forEach((s) => spy?.observe(s));
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
      clearInterval(clockTimer);
      spy?.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      document.documentElement.classList.add('theme-anim');
      setTimeout(() => document.documentElement.classList.remove('theme-anim'), 420);
    }
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f2f5f2' : '#08090b');
    window.dispatchEvent(new CustomEvent('themechange'));
  };

  return (
    <header ref={headerRef} className="site-header" id="siteHeader">
      <nav
        ref={navRef}
        className={`nav${menuOpen ? ' is-open' : ''}`}
        id="nav"
        aria-label="Primary"
      >
        <a className="brand" href="#hero" aria-label={`${PROFILE.fullName} — home`}>
          <span className="brand__mark">{PROFILE.initials}</span>
          <span className="brand__name">
            Sai&nbsp;Abbhiram <span className="role">— {PROFILE.brandRole}</span>
          </span>
        </a>

        <div className="nav__links" id="navLinks">
          {NAV_LINKS.map((link) => {
            const isActive = `#${activeId}` === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`nav__link${isActive ? ' is-active' : ''}`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="nav__right">
          <span className="nav__status" title="Local time · Hyderabad (IST)">
            <span className="live" />
            {PROFILE.shortStatus}
            <span className="clock tnum" data-clock>
              {clock}
            </span>
          </span>

          <button
            className="theme-toggle"
            id="themeToggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
            data-cursor="theme"
          >
            <svg
              className="tt-sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg
              className="tt-moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          </button>

          <a className="btn btn--primary nav__cta magnetic" href="#contact" data-cursor="connect">
            Let&apos;s talk
          </a>

          <button
            className="nav__toggle"
            id="navToggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
