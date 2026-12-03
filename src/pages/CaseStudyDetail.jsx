import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { caseStudies } from '../data/caseStudies.js';
import './detailPage.css';

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return (
      <div className="container container--narrow detail-page">
        <p>Case study not found.</p>
        <Link to="/case-studies">Back to case studies</Link>
      </div>
    );
  }

  return (
    <article className="container container--narrow detail-page">
      <Link to="/case-studies" className="detail-page__back">
        <ArrowLeft size={16} /> Back to case studies
      </Link>

      <p className="eyebrow">{study.client}</p>
      <h1>{study.title}</h1>

      <div className="detail-page__metrics">
        {study.metrics.map((m) => (
          <div key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>

      <section className="detail-page__body">
        <h2>Raw problem</h2>
        <p>{study.stages.raw}</p>

        <h2>The decision</h2>
        <p>{study.stages.insight}</p>

        <h2>Impact</h2>
        <p>{study.stages.impact}</p>
      </section>
    </article>
  );
}
