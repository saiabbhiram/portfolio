import { CERTIFICATIONS, EDUCATION, INTERESTS } from '@/data/portfolio';

export function Credentials() {
  return (
    <section className="section" id="credentials">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <span className="idx">04</span> — ls -la credentials/
          </span>
          <h2 data-reveal="">Proof, not promises.</h2>
        </div>

        {/* Certifications */}
        <div className="credgroup">
          <div className="credgroup__label" data-reveal="">
            certifications
          </div>
          <div data-stagger="">
            {CERTIFICATIONS.map((cert) => (
              <div key={`${cert.issuer}-${cert.name}`} className="crow">
                <span className="crow__issuer">{cert.issuer}</span>
                <span className="crow__name">{cert.name}</span>
                <span className="crow__dates">{cert.domain}</span>
                <span className="crow__go">
                  certified{' '}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Focus & Interests */}
        <div className="credgroup">
          <div className="credgroup__label" data-reveal="">
            focus &amp; interests
          </div>
          <div className="release__chips" data-stagger="">
            {INTERESTS.map((interest) => (
              <span key={interest} className="kchip">
                <span className="d" />
                {interest}
              </span>
            ))}
          </div>
        </div>

        {/* Education & Training */}
        <div className="credgroup" style={{ marginBottom: 0 }}>
          <div className="credgroup__label" data-reveal="">
            education &amp; training
          </div>
          <div className="edu-list" data-stagger="">
            {EDUCATION.map((edu) => (
              <div key={`${edu.degree}-${edu.institution}`} className="edu">
                <span className="edu__ico">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5M22 10v6" />
                  </svg>
                </span>
                <div>
                  <div className="edu__deg">{edu.degree}</div>
                  <div className="edu__field">{edu.field}</div>
                  <div className="edu__school">{edu.institution}</div>
                </div>
                <span className="edu__years">{edu.years}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
