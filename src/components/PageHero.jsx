import './pageHero.css';

export default function PageHero({ eyebrow, title, lead }) {
  return (
    <div className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="section-lead">{lead}</p>}
      </div>
      <hr className="gold-rule" />
    </div>
  );
}
