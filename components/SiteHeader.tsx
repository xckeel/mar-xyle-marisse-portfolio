'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const navLinks = [
  { href: '#profile', label: 'Profile' },
  { href: '#services', label: 'Services' },
  { href: '#experience', label: 'Experience' },
  { href: '#training', label: 'Training' },
  { href: '#contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  /* Condense the header once the page leaves the top. */
  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  /* Highlight the section currently in view. */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Mobile menu ergonomics: Escape closes, desktop width resets. */
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 820) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className={`header${isScrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="container header__inner">
        <Link href="#home" className="brand" aria-label="Mar Xyle Marisse — home" onClick={() => setIsOpen(false)}>
          <span className="brand__mark" aria-hidden="true">MX</span>
          <span className="brand__text">
            <span className="brand__name">Mar Xyle Marisse</span>
            <span className="brand__role">Virtual Executive Assistant</span>
          </span>
        </Link>

        <nav className={`nav${isOpen ? ' is-open' : ''}`} id="nav" aria-label="Primary navigation">
          {navLinks.map(({ href, label }) => {
            const isActive = activeId === href.slice(1);
            return (
              <Link
                key={href}
                href={href}
                className={`nav__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            );
          })}
          <Link href="#contact" className="btn btn--sm nav__cta" onClick={() => setIsOpen(false)}>
            Let&apos;s talk
          </Link>
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
