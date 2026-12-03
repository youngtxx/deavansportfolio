import { Heart, Palette, Clapperboard, Music, Telescope, Plane, Footprints, Crown, BookOpen, Users, Camera, UtensilsCrossed, Gamepad2 } from 'lucide-react';
import { personalIntro, hobbies, funFacts } from '../data/personal.js';
import PageHero from '../components/PageHero.jsx';
import './personal.css';

const ICONS = {
  art: Palette,
  film: Clapperboard,
  music: Music,
  space: Telescope,
  travel: Plane,
  run: Footprints,
  chess: Crown,
  book: BookOpen,
  people: Users,
  camera: Camera,
  food: UtensilsCrossed,
  game: Gamepad2,
};

export default function Personal() {
  return (
    <>
      <PageHero
        eyebrow="Personal Life"
        title="There&apos;s more to the story than project plans."
      />

      <section className="section personal">
        <div className="container">
          <p className="personal__intro section-lead">{personalIntro}</p>

          <h2 className="personal__subhead"><Heart size={20} aria-hidden="true" /> Hobbies &amp; Interests</h2>
          <div className="trio-grid">
            {hobbies.map((hobby) => {
              const Icon = ICONS[hobby.icon] || Heart;
              return (
                <div key={hobby.title} className="card personal__hobby-card">
                  <div className="personal__hobby-icon">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3>{hobby.title}</h3>
                  <p>{hobby.description}</p>
                </div>
              );
            })}
          </div>

          <div className="card personal__facts">
            <h3>A few fun facts</h3>
            <ul>
              {funFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}