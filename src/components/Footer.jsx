import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import { siteConfig } from '../data/siteConfig.js';
import { whatsappAppLink, gmailLink } from '../utils/contactLinks.js';
import Logo from './Logo.jsx';
import './footer.css';

const SITEMAP = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Experience', to: '/experience' },
  { label: 'Education', to: '/education' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Blog', to: '/blog' },
  { label: 'Personal Life', to: '/personal' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const socials = [
    { label: 'WhatsApp', href: whatsappAppLink(), icon: FaWhatsapp, color: '#25D366' },
    { label: 'Gmail', href: gmailLink(), icon: SiGmail, color: '#EA4335', external: true },
    { label: 'LinkedIn', href: siteConfig.socials.linkedin, icon: FaLinkedin, color: '#0A66C2', external: true },
    { label: 'GitHub', href: siteConfig.socials.github, icon: FaGithub, color: 'var(--text-primary)', external: true },
  ];

  return (
    <footer className="site-footer">
      <hr className="gold-rule" />
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <div className="site-footer__brandline">
            <Logo size={44} title="" />
            <p className="site-footer__name">{siteConfig.name}</p>
          </div>
          <p className="site-footer__tag">{siteConfig.tagline}</p>
          <div className="site-footer__socials">
            {socials.map(({ label, href, icon: Icon, color, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon size={18} color={color} />
              </a>
            ))}
          </div>
        </div>

        <nav className="site-footer__sitemap" aria-label="Footer">
          {SITEMAP.map((link) => (
            <Link key={link.to} to={link.to}>{link.label}</Link>
          ))}
        </nav>
      </div>
      <div className="container">
        <div className="site-footer__legal">
          <span>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}