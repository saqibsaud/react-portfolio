import { useEffect, useState } from 'react';

const sections = [
  ['home', 'Home'],
  ['about', 'About'],
  ['resume', 'Resume'],
  ['portfolio', 'Works'],
  ['testimonials', 'Testimonials'],
  ['contact', 'Contact'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // The current section is the last one whose top has passed the upper third.
      const line = window.innerHeight * 0.35;
      const passed = sections.filter(([id]) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= line;
      });
      if (passed.length) setCurrent(passed[passed.length - 1][0]);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`site-nav${scrolled ? ' scrolled' : ''}`} aria-label="Main">
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-controls="nav-list"
        aria-label={open ? 'Hide navigation' : 'Show navigation'}
        onClick={() => setOpen(!open)}
      />
      <ul id="nav-list" className={open ? 'open' : ''}>
        {sections.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? 'true' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
