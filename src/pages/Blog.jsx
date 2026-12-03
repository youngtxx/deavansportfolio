import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/blog.js';
import PageHero from '../components/PageHero.jsx';
import './blog.css';

export default function Blog() {
  return (
    <>
      <PageHero
        eyebrow="Blog / Articles"
        title="Notes from a PM learning to build the things I used to just request."
      />
      <section className="section">
        <div className="container">
          <div className="blog__list">
            {blogPosts.map((post) => (
              <Link to={`/blog/${post.slug}`} key={post.slug} className="blog-item">
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <div className="blog-item__meta">
                  <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</span>
                  <span>{post.readMinutes} min read</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}