'use client';

import { useState } from 'react';
import { PRINCIPLES, PROFILE } from '@/data/portfolio';

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about__grid">
          {/* identity card */}
          <aside className="idcard" data-reveal="left">
            <div className="idcard__head">
              <span>identity.card</span>
              <span className="on">verified</span>
            </div>
            <div className="idcard__photo">
              {!imgError ? (
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.fullName}
                  width={1254}
                  height={1254}
                  loading="lazy"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="idcard__fallback">
                  <div className="idcard__monogram">{PROFILE.initials}</div>
                  <div className="idcard__hint">
                    {PROFILE.fullName}
                    <br />
                    <span className="text-muted">add /public/images/profile.png</span>
                  </div>
                </div>
              )}
              <span className="idcard__scan" />
            </div>
            <div className="idcard__meta">
              <div className="idcard__row">
                <span className="k">uid</span>
                <span className="v">{PROFILE.uid}</span>
              </div>
              <div className="idcard__row">
                <span className="k">role</span>
                <span className="v">devops &amp; cloud engineer</span>
              </div>
              <div className="idcard__row">
                <span className="k">base</span>
                <span className="v">{PROFILE.coordinates.label}</span>
              </div>
              <div className="idcard__row">
                <span className="k">tz</span>
                <span className="v">{PROFILE.timezone}</span>
              </div>
              <div className="idcard__row">
                <span className="k">training</span>
                <span className="v">10000 Coders · Multi-Cloud</span>
              </div>
              <div className="idcard__row">
                <span className="k">status</span>
                <span className="v acc">● open to entry-level roles</span>
              </div>
            </div>
          </aside>

          {/* manifesto */}
          <div className="about__body">
            <div className="section-head">
              <span className="eyebrow" data-reveal="">
                <span className="idx">01</span> — whoami
              </span>
              <h2 data-reveal="">
                Building reliable infrastructure.
                <br />
                Simplifying operations.
              </h2>
            </div>

            <p className="lead-big" data-reveal="">
              Aspiring DevOps &amp; Cloud Engineer{' '}
              <span className="dim">based in Hyderabad, India.</span>
            </p>

            <p data-reveal="">
              I completed my <span className="hl">B.Tech in Computer Science and Business Systems</span>{' '}
              from Vignana Bharathi Institute of Technology (VBIT). After graduation, I joined the{' '}
              <span className="hl">Multi-Cloud DevOps training program at 10000 Coders</span> to
              strengthen my practical knowledge of cloud computing, Linux administration,
              automation, and modern DevOps practices.
            </p>

            <p data-reveal="">
              I have hands-on experience building{' '}
              <span className="hl">
                CI/CD pipelines using Jenkins, containerizing applications with Docker, deploying
                applications on AWS EC2, configuring Nginx
              </span>
              , and working with infrastructure automation tools such as{' '}
              <span className="hl">Terraform and Ansible</span>. My goal is to become a skilled
              DevOps and Cloud Engineer who builds reliable, scalable, and automated infrastructure.
            </p>

            <div className="ops-principles" data-stagger="">
              {PRINCIPLES.map((p) => (
                <article key={p.num} className="principle">
                  <span className="principle__n">{p.num}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
