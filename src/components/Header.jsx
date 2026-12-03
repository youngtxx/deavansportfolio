import { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Download, ChevronDown } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { siteConfig } from '../data/siteConfig.js';
import Logo from './Logo.jsx';
import { asset } from '../utils/asset.js';
import './header.css';

const MAIN_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Blog', to: '/blog' },
];

const MORE_LINKS = [
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Personal Life', to: '/personal' },
  { label: 'Testimonials', to: '/testimonials' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function onClickOutside(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
    }
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const linkClass = ({ isActive }) => (isActive ? 'is-active' : '');

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container site-header__row">
        <Link to="/" className="site-header__logo" onClick={() => setMenuOpen(false)}>
          <Logo size={34} title="" />
          {siteConfig.name}
        </Link>

        <nav className={`site-header__nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
          {MAIN_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={() => setMenuOpen(false)}>
              {link.label}
            </NavLink>
          ))}

          <div className="site-header__more" ref={moreRef}>
            <button
              className="site-header__more-btn"
              onClick={() => setMoreOpen((o) => !o)}
              aria-expanded={moreOpen}
            >
              More <ChevronDown size={15} />
            </button>
            {moreOpen && (
              <div className="site-header__more-menu">
                {MORE_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={linkClass}
                    onClick={() => {
                      setMoreOpen(false);
                      setMenuOpen(false);
                    }}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/contact" className={linkClass} onClick={() => setMenuOpen(false)}>
            Contact
          </NavLink>
        </nav>

        <div className="site-header__actions">
          <ThemeToggle />
          <a className="btn btn-ghost site-header__resume" href={asset('/resume.pdf')} download>
            <Download size={16} /> <span className="site-header__resume-text">Resume</span>
          </a>
          <Link className="btn btn-primary" to="/contact">
            Hire Me
          </Link>
          <button
            className="site-header__burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}