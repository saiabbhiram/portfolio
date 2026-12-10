'use client';

import { useState } from 'react';
import { STACK_CARDS, STACK_YAML } from '@/data/portfolio';

export function TechStack() {
  const [hotKeys, setHotKeys] = useState<string[] | null>(null);
  const isLinking = hotKeys !== null;

  return (
    <section className="section" id="stack">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" data-reveal="">
            <span className="idx">03</span> — cat stack.yaml
          </span>
          <h2 data-reveal="">The toolchain, declared.</h2>
        </div>

        <div className="stack-stage" data-reveal="">
          <div className="stack-stage__copy">
            <span className="stack-stage__label">devops &amp; cloud toolkit</span>
            <p>
              Distinguishing tools applied directly in hands-on CI/CD and AWS deployments from
              orchestration and IaC tools actively practiced in Multi-Cloud labs.
            </p>
            <div className="stack-stage__legend">
              <span>
                <span className="text-accent">● hands-on:</span> AWS, Jenkins, Docker, Linux, Nginx,
                Git, MySQL
              </span>
              <span>
                <span className="text-accent">◌ learning:</span> Kubernetes, Helm, Terraform,
                Ansible, Prometheus, Grafana
              </span>
            </div>
          </div>

          <div className="stack-stage__surface">
            <figure className={`spec spec--peek${isLinking ? ' is-linking' : ''}`}>
              <figcaption>
                <span className="d" />
                <span className="path">infra/</span>stack.yaml
                <span className="path">· tracked · drift checked</span>
                <span className="spec__hint">hover a card ↓</span>
              </figcaption>
              <span className="spec__scan" aria-hidden="true" />
              <div className="spec__mask">
                <pre data-stagger="">
                  <span className="ln">
                    <span className="no">1</span>
                    <span>
                      <span className="k">stack</span>
                      <span className="p">:</span>
                    </span>
                  </span>

                  {STACK_YAML.map((entry, idx) => {
                    const isHot = hotKeys ? hotKeys.includes(entry.key) : false;
                    const paddedKey = `${entry.key}:`.padEnd(15, ' ');
                    return (
                      <span
                        key={entry.key}
                        className={`ln ln--indent${isHot ? ' is-hot' : ''}`}
                        onPointerEnter={() => setHotKeys([entry.key])}
                        onPointerLeave={() => setHotKeys(null)}
                      >
                        <span className="no">{idx + 2}</span>
                        <span>
                          {'  '}
                          <span className="k">{paddedKey}</span>
                          <span className="p">[</span>
                          {entry.items.map((item, i) => (
                            <span key={item}>
                              <span className="v">{item}</span>
                              {i < entry.items.length - 1 && <span className="p">, </span>}
                            </span>
                          ))}
                          <span className="p">]</span>
                        </span>
                      </span>
                    );
                  })}

                  <span className="ln">
                    <span className="no">{STACK_YAML.length + 2}</span>
                    <span />
                  </span>

                  <span
                    className={`ln${isHotMode(hotKeys) ? ' is-hot' : ''}`}
                    onPointerEnter={() => setHotKeys(STACK_YAML.map((s) => s.key))}
                    onPointerLeave={() => setHotKeys(null)}
                  >
                    <span className="no">{STACK_YAML.length + 3}</span>
                    <span>
                      <span className="k">mode</span>
                      <span className="p">:</span>{' '}
                      <span className="v">automate_everything</span>{' '}
                      <span className="c">
                        # reliable infra • automated ci/cd • continuous learning
                      </span>
                      <span className="cursor-line" />
                    </span>
                  </span>
                </pre>
              </div>
            </figure>

            <div className="stack-cards" data-stagger="">
              {STACK_CARDS.map((card) => {
                const cardHot =
                  hotKeys !== null && card.keys.some((k) => hotKeys.includes(k));
                return (
                  <article
                    key={card.title}
                    className={`stack-card${cardHot ? ' is-hot' : ''}`}
                    data-keys={card.keys.join(',')}
                    onPointerEnter={() => setHotKeys(card.keys)}
                    onPointerLeave={() => setHotKeys(null)}
                  >
                    <span className="stack-card__k">{card.kicker}</span>
                    <strong>{card.title}</strong>
                    <p>{card.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function isHotMode(hotKeys: string[] | null): boolean {
  return hotKeys !== null && hotKeys.length === STACK_YAML.length;
}
