import { marquee } from '../data.js';

export default function Marquee() {
  const items = [...marquee, ...marquee]; // duplicated for a seamless loop
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {items.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}
