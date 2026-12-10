import React from 'react';
import { blogPosts } from '../data/blogPosts';
import { ChevronRight } from 'lucide-react';
import './BlogEditorial.css';

export default function BlogList() {
  return (
    <div className="blog-ed-page">
      <header className="blog-ed-hero">
        <div className="blog-ed-hero-inner">
          <span className="blog-ed-eyebrow">Salud visual</span>
          <h1 className="blog-ed-title">El Blog de Lensique</h1>
          <p className="blog-ed-subtitle">
            Guías claras y honestas sobre salud ocular, micas y cuidado diario.
          </p>
        </div>
      </header>

      <div className="blog-ed-container">
        <div className="blog-ed-grid">
          {blogPosts.map((post, idx) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="blog-ed-card"
              data-photo-slot={`blog-post-0${idx + 1}`}
            >
              <div className="blog-ed-card-media">
                <img
                  src={post.image}
                  alt={post.title}
                  loading={idx < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
              <div className="blog-ed-card-body">
                <span className="blog-ed-meta">
                  {new Date(post.datePublished).toLocaleDateString('es-MX', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
                <h2 className="blog-ed-card-title">
                  {post.title.replace(' | Óptica Lensique', '')}
                </h2>
                <p className="blog-ed-card-excerpt">{post.excerpt}</p>
                <span className="blog-ed-read-link">
                  Leer artículo <ChevronRight size={15} aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
