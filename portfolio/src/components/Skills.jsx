import { skills } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Skills() {
  return (
    <section id="skills" className="tight">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="mono">03 / Toolkit</Reveal>
          <Reveal as="h2">What I work <span className="serif">with</span></Reveal>
        </div>
        <div className="skill-groups">
          {skills.map((g, i) => (
            <Reveal className="card" delay={i * 0.1} key={g.tag}>
              <p className="mono">{g.tag}</p>
              <h3>{g.title}</h3>
              <div className="tags">
                {g.items.map((t) => <span className="tag" key={t}>{t}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
