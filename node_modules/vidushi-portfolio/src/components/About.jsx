import { profile, stats } from '../data.js';
import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-grid">
        <div>
          <Reveal as="p" className="mono">01 / About</Reveal>
          <Reveal as="h2">I like solving the hard parts, <span className="serif">then making them useful.</span></Reveal>
          <Reveal as="p" className="about-text" delay={0.1}>
            {profile.about} <em>{profile.aboutMuted}</em>
          </Reveal>
        </div>
        <Reveal className="stats" delay={0.2}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <small>{s.label}</small>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
