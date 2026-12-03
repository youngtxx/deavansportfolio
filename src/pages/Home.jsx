import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Briefcase, BarChart3, Code2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { SiGmail } from 'react-icons/si';
import TeaserCard from '../components/TeaserCard.jsx';
import Logo from '../components/Logo.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { projects } from '../data/projects.js';
import { asset } from '../utils/asset.js';
import { whatsappAppLink, gmailLink } from '../utils/contactLinks.js';
import './home.css';

export default function Home() {
  const [photoFailed, setPhotoFailed] = useState(false);
  const currentProjects = projects.filter((p) => p.current);

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="home-hero">
        <img src={asset('/hero-pattern.svg')} alt="" className="home-hero__pattern" aria-hidden="true" />
        <div className="container home-hero__grid">
          <div className="home-hero__copy">
            <p className="eyebrow">{siteConfig.hero.eyebrow}</p>
            <h1 className="home-hero__headline">{siteConfig.hero.headline}</h1>
            <p className="section-lead">{siteConfig.hero.intro}</p>
            <div className="home-hero__actions">
              <Link to="/projects" className="btn btn-primary">
                View Projects <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Hire Me
              </Link>
              <a href={asset('/resume.pdf')} download className="home-hero__resume-link">
                <Download size={15} /> Download résumé
              </a>
            </div>
          </div>

          <div className="home-hero__portrait">
            <div className="home-hero__frame">
              {siteConfig.photo && !photoFailed ? (
                <img
                  src={asset(siteConfig.photo)}
                  alt={siteConfig.photoAlt}
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="home-hero__logo">
                  <Logo size={150} ring={false} title="YT logo" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Three doors into the rest of the site ===== */}
      <section className="section">
        <div className="container">
          <p className="eyebrow">Start here</p>
          <h2 className="section-heading">Three ways to see how I work.</h2>

          <div className="trio-grid home-teasers">
            <TeaserCard
              icon={Briefcase}
              title="Project Management"
              description="How I plan and lead programmes, from Nettoon to Oyu Creatives."
              to="/case-studies"
            />
            <TeaserCard
              icon={BarChart3}
              title="Data Analysis"
              description="Where my SQL, Python and reporting skills stand, with honest levels."
              to="/skills"
            />
            <TeaserCard
              icon={Code2}
              title="Software & AI"
              description="What I build in Python, including my own AI assistant."
              to="/projects"
            />
          </div>
        </div>
      </section>

      {/* ===== Currently working on ===== */}
      <section className="home-now">
        <div className="container">
          <p className="eyebrow">Currently working on</p>
          <h2 className="section-heading">What I am building and managing right now.</h2>

          <div className="trio-grid home-now__grid">
            {currentProjects.map((project) => (
              <article key={project.slug} className="card home-now-card">
                <Link to={`/projects/${project.slug}`} className="home-now-card__media" aria-label={project.title}>
                  <img src={asset(project.image)} alt="" loading="lazy" />
                  <span className="home-now-card__status">{project.status}</span>
                </Link>
                <div className="home-now-card__body">
                  <span className="home-now-card__role">{project.role}</span>
                  <h3>{project.title.split(':')[0]}</h3>
                  <p>{project.summary}</p>
                  <Link to={`/projects/${project.slug}`} className="home-now-card__link">
                    Read the project <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <ul className="home-now__facts">
            <li><strong>BSc</strong><span>Computer Science</span></li>
            <li><strong>KEMRI</strong><span>Industrial attachment</span></li>
            <li><strong>PMP</strong><span>Certification in progress</span></li>
          </ul>
        </div>
      </section>

      {/* ===== Closing call to action ===== */}
      <section className="home-cta">
        <div className="container home-cta__inner">
          <div>
            <h2>Have a project, a role, or a question?</h2>
            <p>Message me directly. The message is already written for you.</p>
          </div>
          <div className="home-cta__buttons">
            <a href={whatsappAppLink()} className="btn btn-primary">
              <FaWhatsapp size={18} /> WhatsApp
            </a>
            <a href={gmailLink()} className="btn btn-ghost" target="_blank" rel="noreferrer">
              <SiGmail size={16} color="#EA4335" /> Gmail
            </a>
          </div>
        </div>
      </section>
    </>
  );
}