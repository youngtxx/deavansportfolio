import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './teaserCard.css';

export default function TeaserCard({ icon: Icon, title, description, to }) {
  return (
    <Link to={to} className="card teaser-card">
      <div className="teaser-card__icon">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="teaser-card__link">
        Explore <ArrowRight size={14} />
      </span>
    </Link>
  );
}
