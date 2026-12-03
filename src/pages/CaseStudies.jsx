import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { caseStudies } from '../data/caseStudies.js';
import PageHero from '../components/PageHero.jsx';
import './caseStudies.css';

export default function CaseStudies() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Programs I've led, with the outcomes to show for it."
      />
      <section className="section">
        <div className="container">
          <div className="case-studies__list">
            {caseStudies.map((study) => (
              <Link 
                to={`/case-studies/${study.slug}`} 
                key={study.slug} 
                className="case-study-card"
              >
                <div className="case-study-card__content">
                  <p className="eyebrow">{study.client}</p>
                  <h2>{study.title}</h2>
                  <p className="case-study-card__raw">{study.stages.raw}</p>
                </div>
                <div className="case-study-card__meta">
                  <span>{study.duration}</span>
                  <ArrowRight size={20} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}