import PageHero from '../components/PageHero.jsx';
import { siteConfig } from '../data/siteConfig.js';
import './detailPage.css';

// TODO: review this text and adjust it to match what you actually do with
// visitor data. This is a plain-language template, not legal advice.
const LAST_UPDATED = siteConfig.privacyUpdated;

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="Privacy Policy" lead={`Last updated: ${LAST_UPDATED}`} />
      <section className="section">
        <div className="container container--narrow detail-page__body">
          <h2>What this site collects</h2>
          <p>
            This site has no forms, accounts or comments, and it does not ask you for personal information.
          </p>

          <h2>When you contact me</h2>
          <p>
            The WhatsApp and Gmail buttons open those apps with a message already written. Nothing is sent
            until you press send in the app. If you do send a message, it travels through WhatsApp or Gmail,
            and their own privacy policies apply to that step. I only use what you send to reply to you.
          </p>

          <h2>Analytics</h2>
          <p>
            If this site is hosted on Vercel, it may use Vercel Analytics to count visits and see which pages
            are viewed. It does not use advertising cookies.
          </p>

          <h2>Theme preference</h2>
          <p>
            Your light/dark choice is saved in your browser&apos;s local storage so the site
            remembers it. It never leaves your device.
          </p>

          <h2>How long I keep messages</h2>
          <p>
            I keep emails for as long as needed to respond and for my records, and I delete them on
            request. {/* TODO: change if you handle this differently */}
          </p>

          <h2>Your rights and contact</h2>
          <p>
            You can ask me to see, correct or delete anything you sent me. Write to{' '}
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}