import React from 'react';
import { blogPosts } from '../data/blogPosts';
import './BlogEditorial.css';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

export default function BlogList() {
  const [featured, ...restPosts] = blogPosts;

  return (
    <div className="blog-page">
      {/* 1. Encabezado editorial */}
      <section className="blog-header">
        <div className="blog-header-inner">
          <span className="blog-eyebrow">Diario de salud visual</span>
          <h1 className="blog-h1">El Blog de Lensique</h1>
          <p className="blog-lead">
            Guías claras y honestas sobre salud visual, micas y cuidado ocular, explicadas por nuestros especialistas.
          </p>
        </div>
      </section>

      {/* 2. Artículo destacado — Split 50/50 de borde a borde */}
      {featured && (
        <a href={`/blog/${featured.slug}`} className="blog-featured">
          <div className="blog-featured-media" data-photo-slot="blog-destacado">
            <img
              src={featured.image}
              alt={featured.title.replace(' | Óptica Lensique', '')}
              width="800"
              height="600"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="blog-featured-content">
            <div className="blog-featured-inner">
              <span className="blog-date">{formatDate(featured.datePublished)}</span>
              <h2 className="blog-featured-title">
                {featured.title.replace(' | Óptica Lensique', '')}
              </h2>
              <p className="blog-featured-excerpt">{featured.excerpt}</p>
              <span className="blog-read-link">Leer artículo</span>
            </div>
          </div>
        </a>
      )}

      {/* 3. Más artículos — Tríptico fotográfico de borde a borde (gap: 0) */}
      {restPosts.length > 0 && (
        <section className="blog-grid-section">
          <div className="blog-grid">
            {restPosts.map((post) => (
              <a
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-grid-item"
              >
                <div className="blog-grid-media">
                  <img
                    src={post.image}
                    alt={post.title.replace(' | Óptica Lensique', '')}
                    width="640"
                    height="480"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="blog-grid-body">
                  <span className="blog-date">{formatDate(post.datePublished)}</span>
                  <h2 className="blog-grid-title">
                    {post.title.replace(' | Óptica Lensique', '')}
                  </h2>
                  <p className="blog-grid-excerpt">{post.excerpt}</p>
                  <span className="blog-read-link">Leer artículo</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* 4. Banda final CTA — Navy sólido de borde a borde */}
      <section className="blog-cta-band">
        <div className="blog-cta-inner">
          <h2 className="blog-cta-title">¿Dudas sobre tu graduación o tus micas?</h2>
          <p className="blog-cta-text">
            Agenda un examen de la vista en Zapopan o explora nuestro catálogo con asesoría de especialista.
          </p>
          <div className="blog-cta-actions">
            <a href="/examen-de-la-vista" className="blog-cta-btn">
              Conocer examen de la vista
            </a>
            <a href="/catalogo" className="blog-cta-secondary">
              Explorar catálogo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
