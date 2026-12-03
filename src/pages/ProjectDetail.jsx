import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { projects } from '../data/projects.js';
import { asset } from '../utils/asset.js';
import ProjectLinks from '../components/ProjectLinks.jsx';
import './projectDetail.css';

function List({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <ul className="pd-list">
      {items.map((item) => (
        <li key={item}>
          <Check size={16} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <div className="container container--narrow pd">
        <p>Project not found.</p>
        <Link to="/projects">Back to projects</Link>
      </div>
    );
  }

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    ['My role', project.role],
    ['Duration', project.duration],
    ['Team', project.team],
    ['Status', project.status],
  ].filter(([, v]) => v);

  return (
    <article className="pd">
      <div className="container">
        <Link to="/projects" className="pd__back">
          <ArrowLeft size={16} /> All projects
        </Link>

        <header className="pd__header">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          <p className="section-lead">{project.summary}</p>
        </header>

        <img className="pd__hero" src={asset(project.image)} alt={`Illustration for ${project.title}`} />

        <div className="pd__layout">
          <div className="pd__main">
            {project.overview?.length > 0 && (
              <section>
                <h2>Overview</h2>
                {project.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </section>
            )}

            {project.statusNote && (
              <aside className="pd__note">
                <strong>Where it stands</strong>
                <p>{project.statusNote}</p>
              </aside>
            )}

            {project.responsibilities?.length > 0 && (
              <section>
                <h2>My responsibilities</h2>
                <List items={project.responsibilities} />
              </section>
            )}

            {project.phases?.length > 0 && (
              <section>
                <h2>Roadmap phases</h2>
                <ol className="pd__phases">
                  {project.phases.map((phase, i) => (
                    <li key={phase}>
                      <span>{i + 1}</span>
                      {phase}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.features?.length > 0 && (
              <section>
                <h2>{project.group === 'academic' ? 'Core functionality' : 'Key features'}</h2>
                <List items={project.features} />
              </section>
            )}

            {project.planned?.length > 0 && (
              <section>
                <h2>Planned next</h2>
                <List items={project.planned} />
              </section>
            )}

            {(project.problem || project.approach || project.result) && (
              <section>
                {project.problem && (
                  <>
                    <h2>The problem</h2>
                    <p>{project.problem}</p>
                  </>
                )}
                {project.approach && (
                  <>
                    <h2>The approach</h2>
                    <p>{project.approach}</p>
                  </>
                )}
                {project.result && (
                  <>
                    <h2>The result</h2>
                    <p>{project.result}</p>
                  </>
                )}
              </section>
            )}

            {project.demonstrates?.length > 0 && (
              <section>
                <h2>What this project demonstrates</h2>
                <ul className="pd__tags">
                  {project.demonstrates.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.lessons?.length > 0 && (
              <section>
                <h2>What I learned</h2>
                <List items={project.lessons} />
              </section>
            )}
          </div>

          <aside className="pd__side">
            <div className="card pd__facts">
              <h3>At a glance</h3>
              <dl>
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pd__metric">
                <strong>{project.metric.value}</strong>
                <span>{project.metric.label}</span>
              </div>

              {project.stack.length > 0 && (
                <>
                  <p className="pd__label">Tools and focus</p>
                  <ul className="pd__tags">
                    {project.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </>
              )}

              <ProjectLinks project={project} stacked />
            </div>
          </aside>
        </div>

        <nav className="pd__pager" aria-label="More projects">
          <Link to={`/projects/${prev.slug}`}>
            <span>Previous</span>
            <strong><ArrowLeft size={14} /> {prev.title.split(':')[0]}</strong>
          </Link>
          <Link to={`/projects/${next.slug}`}>
            <span>Next</span>
            <strong>{next.title.split(':')[0]} <ArrowRight size={14} /></strong>
          </Link>
        </nav>
      </div>
    </article>
  );
}