import { credentials, education } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Education() {
  return (
    <section id="education" className="tight">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="mono">05 / Journey</Reveal>
          <Reveal as="h2">Education</Reveal>
        </div>
        <div className="timeline">
          {education.map((e) => (
            <Reveal className="tl" key={e.years}>
              <p className="mono">{e.years}</p>
              <h3>{e.title}</h3>
              <p>{e.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="credential-section">
          <Reveal as="h3">Certifications &amp; recognition</Reveal>
          <div className="credential-grid">
            {credentials.map((credential) => (
              <Reveal className="card credential-card" key={credential.title}>
                <p className="mono">{credential.type}</p>
                <h3>{credential.title}</h3>
                <p>{credential.issuer}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
