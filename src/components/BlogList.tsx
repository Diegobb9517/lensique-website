import React from 'react';
import { blogPosts } from '../data/blogPosts';
import { Calendar, ChevronRight } from 'lucide-react';
import './BlogEditorial.css';

export default function BlogList() {
  const [featuredPost, ...otherPosts] = blogPosts;

  return (
    <div className="blog-ed-page">
      <header className="blog-ed-hero">
        <div className="blog-ed-hero-inner">
          <span className="blog-ed-eyebrow">Salud visual · Editorial</span>
          <h1 className="blog-ed-title">El Blog de Lensique</h1>
          <p className="blog-ed-subtitle">
            Consejos, guías y verdades sobre salud visual, explicadas con honestidad por nuestros expertos.
          </p>
        </div>
      </header>

      <div className="blog-ed-container">
        {featuredPost && (
          <a href={`/blog/${featuredPost.slug}`} className="blog-ed-featured">
            <div className="blog-ed-featured-media">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="blog-ed-featured-body">
              <div className="blog-ed-meta">
                <Calendar size={14} aria-hidden="true" />
                <span>
                  {new Date(featuredPost.datePublished).toLocaleDateString('es-MX', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </span>
              </div>
              <h2 className="blog-ed-featured-title">
                {featuredPost.title.replace(' | Óptica Lensique', '')}
              </h2>
              <p className="blog-ed-featured-excerpt">{featuredPost.excerpt}</p>
              <span className="blog-ed-read-link">
                Leer más <ChevronRight size={15} aria-hidden="true" />
              </span>
            </div>
          </a>
        )}

        {otherPosts.length > 0 && (
          <div className="blog-ed-grid">
            {otherPosts.map((post) => (
              <a key={post.slug} href={`/blog/${post.slug}`} className="blog-ed-card">
                <div className="blog-ed-card-media">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="blog-ed-card-body">
                  <div className="blog-ed-meta">
                    <Calendar size={14} aria-hidden="true" />
                    <span>
                      {new Date(post.datePublished).toLocaleDateString('es-MX', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="blog-ed-card-title">
                    {post.title.replace(' | Óptica Lensique', '')}
                  </h2>
                  <p className="blog-ed-card-excerpt">{post.excerpt}</p>
                  <span className="blog-ed-read-link">
                    Leer más <ChevronRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
