import { Link } from 'react-router-dom';
import { Download, MapPin, Clock, Briefcase, BarChart3, Code2, Phone } from 'lucide-react';
import { FaWhatsapp, FaGithub, FaLinkedin } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import PageHero from '../components/PageHero.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { asset } from '../utils/asset.js';
import { whatsappAppLink, whatsappWebLink, gmailLink, mailtoLink } from '../utils/contactLinks.js';
import './contact.css';

const handleOf = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const SERVICES = [
  {
    icon: Briefcase,
    title: 'Project management',
    text: 'Programme planning, charters, team coordination and delivery for creative and technical projects.',
  },
  {
    icon: BarChart3,
    title: 'Data analysis',
    text: 'Cleaning data, SQL and Python analysis, and clear reporting that people can act on.',
  },
  {
    icon: Code2,
    title: 'Software & AI',
    text: 'Python tools, automation and AI-powered helpers built around a real need.',
  },
];

const STEPS = [
  { title: 'Send a message', text: 'Use WhatsApp or Gmail below. The message is already written, so just add your details.' },
  { title: 'We talk it through', text: 'A short chat to understand the goal, the timeline and what success looks like.' },
  { title: 'We agree the plan', text: 'A clear scope, timeline and way of working, before any work starts.' },
];

const FAQS = [
  { q: 'What is the fastest way to reach you?', a: 'WhatsApp. It opens the app with a message ready to send.' },
  { q: 'What should I include in my message?', a: 'What you need help with, your timeline, and how to reach you. A few lines is enough.' },
  { q: 'Which time zone are you in?', a: `${siteConfig.timezone}. ${siteConfig.availability}.` },
  { q: 'Can I see your résumé first?', a: 'Yes, you can download it below or from the menu at the top of any page.' },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project."
        lead="Choose how you want to reach me. Each button opens the app with a message already written, seeking my services."
      />

      <section className="section contact">
        <div className="container">
          {/* ---- Direct channels ---- */}
          <div className="contact__channels">
            <a className="card contact-card contact-card--primary" href={whatsappAppLink()}>
              <span className="contact-card__icon" style={{ background: '#25D366' }}>
                <FaWhatsapp size={26} color="#fff" />
              </span>
              <h2>WhatsApp</h2>
              <p>Opens the WhatsApp app with a message ready to send.</p>
              <span className="contact-card__detail">{siteConfig.phone}</span>
              <span className="contact-card__cta">Open WhatsApp</span>
            </a>

            <a className="card contact-card" href={gmailLink()} target="_blank" rel="noreferrer">
              <span className="contact-card__icon contact-card__icon--light">
                <SiGmail size={26} color="#EA4335" />
              </span>
              <h2>Gmail</h2>
              <p>Opens a new email with the subject and message already written.</p>
              <span className="contact-card__detail">{siteConfig.email}</span>
              <span className="contact-card__cta">Write an email</span>
            </a>

            <a className="card contact-card" href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
              <span className="contact-card__icon contact-card__icon--light">
                <FaLinkedin size={26} color="#0A66C2" />
              </span>
              <h2>LinkedIn</h2>
              <p>See my professional profile, experience and certifications.</p>
              <span className="contact-card__detail">{handleOf(siteConfig.socials.linkedin)}</span>
              <span className="contact-card__cta">View profile</span>
            </a>

            <a className="card contact-card" href={siteConfig.socials.github} target="_blank" rel="noreferrer">
              <span className="contact-card__icon contact-card__icon--light">
                <FaGithub size={26} color="#181717" />
              </span>
              <h2>GitHub</h2>
              <p>Browse my code and see what I am building.</p>
              <span className="contact-card__detail">{handleOf(siteConfig.socials.github)}</span>
              <span className="contact-card__cta">View GitHub</span>
            </a>
          </div>

          <p className="contact__fallbacks">
            WhatsApp not opening? <a href={whatsappWebLink()} target="_blank" rel="noreferrer">Use the web link</a>.
            Not using Gmail? <a href={mailtoLink()}>Open your default mail app</a>.
          </p>

          {/* ---- Quick facts ---- */}
          <ul className="contact__facts">
            <li><Phone size={18} aria-hidden="true" /> <span>{siteConfig.phone}</span></li>
            <li><MapPin size={18} aria-hidden="true" /> <span>{siteConfig.location}</span></li>
            <li><Clock size={18} aria-hidden="true" /> <span>{siteConfig.timezone}</span></li>
            <li>
              <Download size={18} aria-hidden="true" />
              <a href={asset('/resume.pdf')} download>Download résumé</a>
            </li>
          </ul>

          {/* ---- What I can help with ---- */}
          <h2 className="contact__heading">What I can help with</h2>
          <div className="trio-grid">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card contact-service">
                <div className="contact-service__icon"><Icon size={20} aria-hidden="true" /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          {/* ---- How it works ---- */}
          <h2 className="contact__heading">How working together goes</h2>
          <ol className="trio-grid contact__steps">
            {STEPS.map((step, i) => (
              <li key={step.title} className="card contact-step">
                <span className="contact-step__num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          {/* ---- FAQ ---- */}
          <h2 className="contact__heading">Quick answers</h2>
          <div className="contact__faq">
            {FAQS.map((item) => (
              <details key={item.q} className="contact-faq">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>

          <p className="contact__privacy">
            Your messages go straight to my WhatsApp and Gmail. See the <Link to="/privacy">privacy policy</Link>.
          </p>
        </div>
      </section>
    </>
  );
}