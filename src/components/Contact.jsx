import { useState } from 'react';
import Icon from './Icon';

// A visitor's address can't be set as the sender of a mailto link, so it goes in the body.
export const buildMailto = (to, { name, email, subject, message }) => {
  const body = `${message}\n\nFrom: ${name} <${email}>`.replace(/\r?\n/g, '\r\n');
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export default function Contact({ data }) {
  const [status, setStatus] = useState('idle');
  const [mailto, setMailto] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setStatus('sending');
    try {
      // Netlify Forms receives this post: see the static form in index.html.
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fields).toString(),
      });
      if (!response.ok) throw new Error(`Form post failed: ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setMailto(buildMailto(data.email, Object.fromEntries(fields)));
      setStatus('failed');
    }
  };

  return (
    <section id="contact">
      <div className="row icon-split">
        <h2>
          <Icon name="envelope" />
          <span>Get In Touch</span>
        </h2>
        <div>
          <p className="lead">{data.contactmessage}</p>
          <form name="contact" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact" />
            <p hidden>
              <label>
                Leave this empty <input name="company" tabIndex="-1" autoComplete="off" />
              </label>
            </p>

            <label htmlFor="name">
              Name <span aria-hidden="true">*</span>
            </label>
            <input id="name" name="name" autoComplete="name" required />

            <label htmlFor="email">
              Email <span aria-hidden="true">*</span>
            </label>
            <input id="email" name="email" type="email" autoComplete="email" required />

            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" />

            <label htmlFor="message">
              Message <span aria-hidden="true">*</span>
            </label>
            <textarea id="message" name="message" rows="8" required />

            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </form>
          <div role="status">
            {status === 'sent' && <p className="notice">Your message was sent, thank you!</p>}
            {status === 'failed' && (
              <p className="notice error">
                Sorry, your message couldn't be sent. Please <a href={mailto}>email it to me instead</a>, at{' '}
                {data.email}.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
