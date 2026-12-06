import { useState } from 'react';
import { profile, socials } from '../data.js';
import Reveal from './Reveal.jsx';

// Set this in portfolio/.env locally and as a GitHub Actions secret when deploying.
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;

export default function Contact() {
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!FORM_ID) {
      setMsg('Form is not connected yet. Add VITE_FORMSPREE_ID to portfolio/.env, then restart the dev server.');
      return;
    }
    setMsg('Sending...');
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const result = res.headers.get('content-type')?.includes('application/json')
        ? await res.json()
        : null;
      if (!res.ok) {
        const details = Array.isArray(result?.errors)
          ? result.errors.map((error) => error.message).join(' ')
          : '';
        throw new Error(details || `Formspree returned an error (${res.status}). Check the form ID and settings.`);
      }
      setMsg("Thanks, your message is on its way. I'll get back to you soon.");
      form.reset();
    } catch (error) {
      setMsg(error instanceof TypeError
        ? "Couldn't connect to Formspree. Check your connection and try again."
        : error instanceof Error
          ? error.message
          : 'Something went wrong. Please email me directly.');
    }
  };

  return (
    <section id="contact" className="tight">
      <div className="wrap contact-grid">
        <div>
          <Reveal as="p" className="mono">06 / Contact</Reveal>
          <Reveal as="h2">Let's <span className="serif">talk.</span></Reveal>
          <Reveal as="p" className="muted-p">Have a project in mind, want to work together, or just want to say hi? Drop me a note.</Reveal>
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
