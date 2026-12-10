'use client';

import { useState } from 'react';
import { PROFILE } from '@/data/portfolio';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const done = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).then(done).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const ta = document.createElement('textarea');
      ta.value = PROFILE.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        done();
      } catch {
        // ignore copy errors
      }
      document.body.removeChild(ta);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <span className="eyebrow" data-reveal="">
          <span className="idx">05</span> — ping sai
        </span>
        <h2 className="contact__title" data-reveal="">
          Let&apos;s build
          <br />
          <span className="grad">something reliable.</span>
        </h2>
        <p className="contact__sub" data-reveal="">
          Have a project, opportunity, or idea? Always happy to connect with teams and engineers
          working in Cloud Computing, DevOps, Infrastructure Engineering, and Automation.
        </p>

        <div className="contact__actions" data-reveal="">
          <a
            className="btn btn--primary btn--lg magnetic"
            href={`mailto:${PROFILE.email}`}
            data-cursor="send"
          >
            Email me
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
          <a
            className="btn btn--ghost btn--lg"
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
          >
            <svg className="btn__ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56z" />
            </svg>
            LinkedIn
          </a>
          <a
            className="btn btn--ghost btn--lg"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="open"
          >
            <svg className="btn__ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.85 1.24 1.85 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5z" />
            </svg>
            GitHub
          </a>
        </div>

        <div data-reveal="">
          <button
            className={`copyline${copied ? ' is-copied' : ''}`}
            id="copyEmail"
            onClick={handleCopy}
            data-copy={PROFILE.email}
            data-cursor="copy"
            type="button"
            aria-live="polite"
          >
            <span className="p">$</span>
            <span className="addr">echo {PROFILE.email} | clip</span>
            <span className="ok">✓ copied to clipboard</span>
          </button>
        </div>

        <div className="contact__meta" data-reveal="" style={{ marginTop: '2.2rem' }}>
          <span>base: {PROFILE.location}</span>
          <a
            href={PROFILE.coordinates.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="map"
          >
            {PROFILE.coordinates.label} ↗
          </a>
          <span>tz: {PROFILE.timezone}</span>
        </div>
      </div>
    </section>
  );
}
