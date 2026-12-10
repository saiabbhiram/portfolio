import { MARQUEE_ITEMS } from '@/data/portfolio';

export function Marquee() {
  return (
    <div className="marquee" aria-label="DevOps &amp; Cloud ecosystem">
      <div className="marquee__track" id="marqueeTrack">
        {MARQUEE_ITEMS.map((item) => (
          <span key={`a-${item}`} className="marquee__item">
            <span className="d" />
            {item}
          </span>
        ))}
        {MARQUEE_ITEMS.map((item) => (
          <span key={`b-${item}`} className="marquee__item" aria-hidden="true">
            <span className="d" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
