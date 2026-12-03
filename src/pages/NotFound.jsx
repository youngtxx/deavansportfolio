import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
      <p className="eyebrow">404</p>
      <h1>This page doesn&apos;t exist.</h1>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
        Back home
      </Link>
    </div>
  );
}