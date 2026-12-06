import { useState } from 'react';
import { profile, socials } from '../data.js';
import Reveal from './Reveal.jsx';

// Create a free form at formspree.io and put its ID in .env as VITE_FORMSPREE_ID
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;

export default function Contact() {
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORM_ID) {
      setMsg('Form not configured yet. Please email me directly.');
      return;
    }
    setMsg('Sending…');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      setMsg("Thanks! I'll get back to you soon.");
      form.reset();
    } catch {
      setMsg('Something went wrong. Please email me directly.');
    }
  };

  return (
    <section id="contact" className="tight">
      <div className="wrap contact-grid">
        <div>
          <Reveal as="p" className="mono">06 / Contact</Reveal>
          <Reveal as="h2">Let's <span className="serif">talk.</span></Reveal>
          <Reveal as="p" className="muted-p">Internships, collaborations or just a hello.</Reveal>
          <Reveal as="a" className="big-mail" href={`mailto:${profile.email}`}>{profile.email}</Reveal>
          <Reveal as="a" className="big-mail phone-link" href={`tel:${profile.phone.replaceAll(' ', '')}`}>{profile.phone}</Reveal>
          <Reveal className="socials">
            {socials.map((s) => (
              <a key={s.label} className="btn ghost" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>
            ))}
          </Reveal>
        </div>

        <Reveal as="form" onSubmit={submit}>
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <textarea name="message" placeholder="Message" required />
          <button className="btn primary" type="submit">Send message →</button>
          <p className="form-msg" role="status">{msg}</p>
        </Reveal>
      </div>
    </section>
  );
}
