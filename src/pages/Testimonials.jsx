import { Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials.js';
import PageHero from '../components/PageHero.jsx';
import './testimonials.css';

export default function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="What people say after the project ends, not during the pitch."
      />
      <section className="section">
        <div className="container trio-grid">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="card testimonial-card">
              <Quote size={22} aria-hidden="true" />
              <p>{t.quote}</p>
              <footer>
                <span className="testimonial-card__name">{t.name}</span>
                <span className="testimonial-card__role">{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
