import { PROFILE } from '@/data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__row">
        <a className="footer__brand" href="#hero" data-cursor="top">
          <span className="brand__mark">{PROFILE.initials}</span> {PROFILE.fullName}
        </a>
        <span className="footer__mono">
          © 2026 · deployed from Hyderabad · status:{' '}
          <span className="text-accent">{PROFILE.shortStatus}</span>
        </span>
        <div className="footer__links">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
          >
            GitHub
          </a>
          <a href={`mailto:${PROFILE.email}`} data-cursor="send">
            Email
          </a>
          <a href="#hero" data-cursor="top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
