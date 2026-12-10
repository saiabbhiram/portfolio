import { EXPERIENCES, IMPACT_STATS, PROJECTS } from '@/data/portfolio';

export function Experience() {
  return (
    <section className="section" id="work">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <span className="idx">02</span> — git log --career
          </span>
          <h2 data-reveal="">Deployment history.</h2>
        </div>

        <div className="timeline" data-reveal="">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className={`release${exp.current ? '' : ' release--past'}`}
              data-reveal=""
            >
              <div className="release__aside">
                <span className="release__tag">{exp.tag}</span>
                <h3 className="release__co">{exp.company}</h3>
                <p className="release__period">{exp.period}</p>
              </div>

              <div className="release__main">
                <h4 className="release__role">
                  {exp.role}
                  {exp.current && <span className="now">now</span>}
                </h4>

                <p className="release__sum">{exp.summary}</p>

                <ul className="release__bullets">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="release__chips" data-stagger="">
                  {exp.chips.map((chip) => (
                    <span key={chip} className="kchip">
                      <span className="d" />
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Selected outcomes — numbered stat strip */}
        <div className="impact-strip" data-reveal="">
          <span className="eyebrow">
            <span className="idx">02a</span> — git diff --stat
          </span>

          <h3 className="impact-title">Milestones, diffed.</h3>

          <p className="impact-sub">
            Hands-on CI/CD pipelines, containerized workloads, cloud setups, and operational accuracy.
          </p>

          <div className="impact-grid" data-stagger="">
            {IMPACT_STATS.map((stat) => (
              <article key={stat.label} className="impact-stat">
                <strong className="impact-stat__n">
                  {stat.value}
                  {stat.suffix && <span>{stat.suffix}</span>}
                </strong>
                <span className="impact-stat__l">{stat.label}</span>
              </article>
            ))}
          </div>
        </div>

        {/* Highlighted Projects */}
        <div className="impact-strip" id="projects" data-reveal="">
          <span className="eyebrow">
            <span className="idx">02b</span> — ls -la projects/
          </span>

          <h3 className="impact-title">Deployed &amp; automated builds.</h3>

          <p className="impact-sub">
            Real-world CI/CD pipelines, Docker containers, AWS EC2 + Nginx deployments, and AI search systems.
          </p>

          <div className="awards3" data-stagger="">
            {PROJECTS.map((project) => (
              <article key={project.title} className="aw">
                <div className="aw__top">
                  <div className="aw__year">{project.index}</div>
                  <span className="aw__tag">{project.tag}</span>
                </div>
                <h4 className="aw__t">{project.title}</h4>
                <p className="aw__d">{project.description}</p>
                <div className="aw__foot">
                  <span className="aw__stack">{project.stack.join(' · ')}</span>
                  <a
                    className="aw__link"
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="repo"
                  >
                    {project.repoLabel}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
