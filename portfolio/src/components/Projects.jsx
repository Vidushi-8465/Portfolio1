import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, socials } from '../data.js';
import Reveal from './Reveal.jsx';

export default function Projects() {
  const [sel, setSel] = useState(null);
  const p = sel !== null ? projects[sel] : null;

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSel(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="tight">
      <div className="wrap">
        <div className="head">
          <Reveal as="p" className="mono">04 / Selected work</Reveal>
          <Reveal as="h2">Things I've <span className="serif">built</span></Reveal>
        </div>

        {projects.map((pr, i) => (
          <Reveal className="proj" key={pr.title} onClick={() => setSel(i)} role="button" tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSel(i)}>
            <span className="no mono">0{i + 1}</span>
            <div>
              <h3>{pr.title}</h3>
              <p>{pr.short}</p>
              <div className="tags">{pr.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </div>
            <span className="arrow">→</span>
          </Reveal>
        ))}

        <Reveal className="more">
          <a href={socials[1].url} className="btn ghost" target="_blank" rel="noopener noreferrer">More on GitHub ↗</a>
        </Reveal>
      </div>

      <AnimatePresence>
        {p && (
          <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSel(null)}>
            <motion.div className="modal-box" role="dialog" aria-modal="true"
              initial={{ y: 40, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}>
              <button className="close" aria-label="Close" onClick={() => setSel(null)}>✕</button>
              <p className="mono">0{sel + 1} / Project</p>
              <h3>{p.title}</h3>
              <p><strong>What I built:</strong> {p.built}</p>
              {p.links.length > 0 && (
                <div className="row">
                  {p.links.map((l) => (
                    <a key={l.url + l.label} className="btn ghost" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
