import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { experience } from '../data/experience.js';
import PageHero from '../components/PageHero.jsx';
import './experience.css';

export default function Experience() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Where I have worked and what I have led."
        lead="Programmes, communities and an industrial attachment, newest first."
      />

      <section className="section">
        <div className="container">
          <div className="experience__list">
            {experience.map((job) => (
              <article key={job.org} className="card experience-item">
                <div className="experience-item__head">
                  <div>
                    {job.title && <p className="experience-item__title">{job.title}</p>}
                    <h2 className="experience-item__org">{job.org}</h2>
                  </div>
                  {job.period && <span className="experience-item__period">{job.period}</span>}
                </div>
                {job.summary && <p>{job.summary}</p>}
                {job.highlights.length > 0 && (
                  <ul>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {job.link && (
                  <Link to={job.link} className="experience-item__link">
                    Read more <ArrowRight size={14} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}