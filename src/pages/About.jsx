import { Link } from 'react-router-dom';
import { GraduationCap, Building2, Award, MapPin } from 'lucide-react';
import { softSkills } from '../data/skills.js';
import { attachment } from '../data/education.js';
import { siteConfig } from '../data/siteConfig.js';
import PageHero from '../components/PageHero.jsx';
import './about.css';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        title="A computer scientist who leads projects."
        lead="The story behind the work, and the strengths I lead with."
      />

      <section className="section about">
        <div className="container about__grid">
          <div className="about__story">
            <h2>From computer science to project management</h2>
            <p>
              I hold a Bachelor of Science in Computer Science, and I completed my industrial attachment at the
              Kenya Medical Research Institute (KEMRI). That mix of technical training and real workplace
              experience shaped how I work: I like to understand how things are built before I plan how to
              deliver them.
            </p>
            <p>
              Today I work as a project manager. I am Program Manager and COO at Nettoon, a global animation platform,
              coordinating a team of 20+, and I lead the programme behind Oyu Creatives, a Kenyan creative house of
              actors and dancers. I also plan and coordinate Afrikespace and Magna Coders, two open-source initiatives.
            </p>
            <p>
              I keep growing on the technical side too. I work in data analysis, Python, AI and networking, and
              I am building my own AI assistant. The goal is simple: a project manager who can talk to the
              creatives and to the engineers in the same meeting, and who is working toward the PMP
              certification.
            </p>
            <p>
              <Link to="/experience" className="about__link">See my experience</Link> or{' '}
              <Link to="/projects" className="about__link">browse my projects</Link>.
            </p>
          </div>

          <div className="about__side">
            <div className="about__facts card">
              <h3>Quick facts</h3>
              <ul>
                <li><GraduationCap size={18} aria-hidden="true" /> <span>BSc Computer Science</span></li>
                <li><Building2 size={18} aria-hidden="true" /> <span>Attachment at KEMRI</span></li>
                <li><Award size={18} aria-hidden="true" /> <span>PMP in progress</span></li>
                <li><MapPin size={18} aria-hidden="true" /> <span>{siteConfig.location}</span></li>
              </ul>
            </div>

            <div className="about__attachment card">
              <p className="eyebrow">Industrial attachment</p>
              <h3>{attachment.place}</h3>
              <p>
                Completed my attachment at KEMRI under the supervision of {attachment.supervisor}.
              </p>
            </div>

            <div className="about__soft card">
              <h3>Soft skills I lead with</h3>
              <ul>
                {softSkills.map((skill) => (
                  <li key={skill.title}>
                    <p className="about__soft-title">{skill.title}</p>
                    <p className="about__soft-desc">{skill.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}