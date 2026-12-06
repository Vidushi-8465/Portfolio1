import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '../data.js';
import Reveal from './Reveal.jsx';

const base = import.meta.env.BASE_URL;

export default function Hero() {
  const { scrollY } = useScroll();
  const gridY = useTransform(scrollY, [0, 800], [0, 120]);

  return (
    <section id="home" className="hero">
      <motion.div className="grid-bg" style={{ y: gridY }} />
      <div className="glow" />
      <div className="wrap hero-grid">
        <div>
          <Reveal as="p" className="mono">{profile.location}</Reveal>

          <h1 aria-label={profile.headline.join(' ').replaceAll('*', '')}>
            {profile.headline.map((word, i) => {
              const accent = word.startsWith('*');
              return (
                <span className="w" key={i} aria-hidden="true">
                  <motion.span
                    className={accent ? 'serif' : ''}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word.replaceAll('*', '')}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          <Reveal as="p" className="lead" delay={0.7}>{profile.lead}</Reveal>
          <Reveal className="cta" delay={0.85}>
            <a href="#projects" className="btn primary">See selected work →</a>
            <a href={`${base}${profile.resume}`} className="btn ghost" download>Resume ↓</a>
          </Reveal>
          <Reveal as="p" className="status mono" delay={1}>
            <span className="dot" />{profile.status}
          </Reveal>
        </div>

        <Reveal className="photo" delay={0.5}>
          <img src={`${base}${profile.photo}`} alt={profile.name} onError={(e) => (e.currentTarget.style.display = 'none')} />
        </Reveal>
      </div>
    </section>
  );
}
