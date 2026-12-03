import { GraduationCap, Award, BookOpen, Building2 } from 'lucide-react';
import { formalEducation, attachment, certificationsTimeline, continuousLearning } from '../data/education.js';
import PageHero from '../components/PageHero.jsx';
import './education.css';

export default function Education() {
  return (
    <>
      <PageHero
        eyebrow="Education"
        title="Degree, attachment, certifications and what I am learning now."
      />

      <section className="section education">
        <div className="container">
          <div className="education__block">
            <h2><GraduationCap size={22} aria-hidden="true" /> Formal Education</h2>
            <div className="education__timeline">
              {formalEducation.map((item) => (
                <div key={item.degree} className="education__item">
                  <span className="education__period">{item.period || item.tag || 'Degree'}</span>
                  <div>
                    <p className="education__degree">{item.degree}</p>
                    {(item.school || item.location) && (
                      <p className="education__school">{[item.school, item.location].filter(Boolean).join(', ')}</p>
                    )}
                    {item.notes && <p className="education__notes">{item.notes}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="education__block">
            <h2><Building2 size={22} aria-hidden="true" /> {attachment.title}</h2>
            <div className="card education__attachment">
              <p className="education__degree">{attachment.place}</p>
              <p className="education__school">Supervisor: {attachment.supervisor}</p>
              {attachment.period && <p className="education__notes">{attachment.period}</p>}
              {attachment.highlights.length > 0 && (
                <ul className="education__learning-list">
                  {attachment.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="education__block">
            <h2><Award size={22} aria-hidden="true" /> Certifications</h2>
            <div className="trio-grid">
              {certificationsTimeline.map((cert) => (
                <div key={cert.name} className="card education__cert-card">
                  <p className="education__cert-name">{cert.name}</p>
                  <p className="education__cert-meta">{[cert.issuer, cert.status].filter(Boolean).join(' · ')}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="education__block">
            <h2><BookOpen size={22} aria-hidden="true" /> Continuous Learning</h2>
            <ul className="education__learning-list">
              {continuousLearning.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}