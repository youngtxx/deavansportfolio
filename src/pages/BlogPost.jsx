import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { blogPosts } from '../data/blog.js';
import './detailPage.css';

function renderBlock(block, i) {
  if (typeof block === 'string') return <p key={i}>{block}</p>;
  if (block.heading) return <h2 key={i}>{block.heading}</h2>;
  if (block.list) {
    return (
      <ul key={i}>
        {block.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return null;
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="container container--narrow detail-page">
        <p>Post not found.</p>
        <Link to="/blog">Back to blog</Link>
      </div>
    );
  }

  return (
    <article className="container container--narrow detail-page">
      <Link to="/blog" className="detail-page__back">
        <ArrowLeft size={16} /> Back to blog
      </Link>

      <p className="eyebrow">
        {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        {' · '}
        {post.readMinutes} min read
      </p>
      <h1>{post.title}</h1>
      <p className="section-lead">{post.excerpt}</p>

      {post.tags && (
        <ul className="detail-page__tags">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      )}

      <section className="detail-page__body">{post.body.map(renderBlock)}</section>
    </article>
  );
}