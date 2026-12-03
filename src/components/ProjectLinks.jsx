import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { siteConfig } from '../data/siteConfig.js';
import './projectLinks.css';

/**
 * Demo + GitHub buttons for a project.
 *  demoUrl:  link -> "Live demo" | '' -> "Demo coming soon" | null -> hidden
 *  repoUrl:  link -> "View code"  | '' -> "GitHub" (your profile) | null -> hidden
 */
export default function ProjectLinks({ project, stacked = false }) {
  const { demoUrl, repoUrl } = project;
  const showDemo = demoUrl !== null;
  const showRepo = repoUrl !== null;
  if (!showDemo && !showRepo) return null;

  return (
    <div className={`project-links ${stacked ? 'project-links--stacked' : ''}`}>
      {showDemo &&
        (demoUrl ? (
          <a className="btn btn-primary project-links__btn" href={demoUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={15} /> Live demo
          </a>
        ) : (
          <span className="btn btn-ghost project-links__btn project-links__btn--soon" aria-disabled="true">
            <ExternalLink size={15} /> Demo coming soon
          </span>
        ))}
      {showRepo && (
        <a
          className="btn btn-ghost project-links__btn"
          href={repoUrl || siteConfig.socials.github}
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub size={15} /> {repoUrl ? 'View code' : 'GitHub'}
        </a>
      )}
    </div>
  );
}