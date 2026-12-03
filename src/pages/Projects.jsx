import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, competencies } from '../data/projects.js';
import { asset } from '../utils/asset.js';
import PageHero from '../components/PageHero.jsx';
import ProjectLinks from '../components/ProjectLinks.jsx';
import './projects.css';

const FILTERS = [
  { id: 'all', label: 'All projects' },
  { id: 'management', label: 'Project management' },
  { id: 'software', label: 'Software & AI' },
  { id: 'academic', label: 'Academic' },
];

const titleOf = (slug) => projects.find((p) => p.slug === slug)?.title.split(':')[0] || slug;

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = projects.filter((p) => filter === 'all' || p.group === filter);
  const currentCount = projects.filter((p) => p.current).length;

  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Programmes I lead and platforms I help build."
        lead="From coordinating a 20+ person animation platform to building my own AI assistant. Each project says plainly whether it is current, ongoing or academic."
      />

      <section className="section">
        <div className="container">
          <ul className="projects-stats">
            <li><strong>{projects.length}</strong><span>Projects</span></li>
            <li><strong>{currentCount}</strong><span>Currently active</span></li>
            <li><strong>20+</strong><span>Largest team coordinated</span></li>
            <li><strong>BSc</strong><span>Computer Science</span></li>
          </ul>

          <div className="projects-filters" role="group" aria-label="Filter projects">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`projects-filter ${filter === f.id ? 'is-active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visible.map((project) => (
              <article key={project.slug} className="card project-card">
                <Link to={`/projects/${project.slug}`} className="project-card__media" aria-label={`Read about ${project.title}`}>
                  <img src={asset(project.image)} alt="" loading="lazy" />
                  {project.status && (
                    <span className={`project-card__status ${project.current ? 'is-current' : ''}`}>
                      {project.status}
                    </span>
                  )}
                </Link>

                <div className="project-card__body">
                  <span className="project-card__category">{project.category}</span>
                  <h3>
                    <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="project-card__summary">{project.summary}</p>

                  {(project.role || project.duration) && (
                    <p className="project-card__meta">
                      {[project.role, project.duration].filter(Boolean).join(' · ')}
                    </p>
                  )}

                  <ul className="project-card__stack">
                    {project.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>

                  <div className="project-card__metric">
                    <span className="project-card__metric-value">{project.metric.value}</span>
                    <span className="project-card__metric-label">{project.metric.label}</span>
                  </div>

                  <div className="project-card__footer">
                    <ProjectLinks project={project} />
                    <Link to={`/projects/${project.slug}`} className="project-card__details">
                      Full details <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="competencies">
            <p className="eyebrow">What the projects show</p>
            <h2>Skills across my projects</h2>
            <div className="competencies__table" role="table" aria-label="Competencies by project">
              {competencies.map((c) => (
                <div key={c.name} className="competencies__row" role="row">
                  <span className="competencies__name" role="cell">{c.name}</span>
                  <span className="competencies__projects" role="cell">
                    {c.projects.map((slug) => (
                      <Link key={slug} to={`/projects/${slug}`}>{titleOf(slug)}</Link>
                    ))}
                  </span>
                </div>
              ))}
            </div>
            <p className="competencies__note">
              Some projects are ongoing or academic, so they are labelled that way rather than presented as
              finished products.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}