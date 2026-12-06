import { experience } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Experience() {
  return (
    <section id="experience" className="tight">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="mono">02 / Experience</Reveal>
          <Reveal as="h2">Where I've <span className="serif">worked</span></Reveal>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <Reveal className="tl" key={item.role}>
              <p className="mono">{item.dates}</p>
              <h3>{item.role}</h3>
              <p>{item.company}</p>
              <p className="experience-project">{item.project}</p>
              <ul className="experience-highlights">
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="tags">
                {item.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
