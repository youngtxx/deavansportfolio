import { skillCategories } from '../data/skills.js';
import { certificationsTimeline } from '../data/education.js';
import SkillRing from '../components/SkillRing.jsx';
import PageHero from '../components/PageHero.jsx';
import { Award } from 'lucide-react';
import './skills.css';

export default function Skills() {
  return (
    <>
      <PageHero
        eyebrow="Skills & Expertise"
        title="An honest level check, not a buzzword list."
        lead="Project management is where I have the most depth. Data analysis and software development are intermediate and growing, backed by a BSc in Computer Science."
      />

      <section className="section skills">
        <div className="container">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="skills__category">
              <div className="skills__category-header">
                <h2>{cat.category}</h2>
                <span className={`skills__level-badge skills__level-badge--${cat.level.toLowerCase()}`}>
                  {cat.level}
                </span>
              </div>
              <p className="section-lead">{cat.description}</p>

              <div className="skills__rings">
                {cat.skills.map((skill) => (
                  <SkillRing key={skill.name} label={skill.name} percent={skill.percent} />
                ))}
              </div>
            </div>
          ))}

          <div className="skills__certs card">
            <h3>Certifications</h3>
            <ul>
              {certificationsTimeline.map((cert) => (
                <li key={cert.name}>
                  <Award size={18} aria-hidden="true" />
                  <div>
                    <p className="skills__cert-name">{cert.name}</p>
                    <p className="skills__cert-meta">{[cert.issuer, cert.status].filter(Boolean).join(' · ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}