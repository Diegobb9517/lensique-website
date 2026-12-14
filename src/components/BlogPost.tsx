import React from 'react';
import { blogPosts } from '../data/blogPosts';
import { marked } from 'marked';
import './BlogEditorial.css';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

export default function BlogPost({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="blog-page">
        <div className="blog-not-found">
          <h1>Artículo no encontrado</h1>
          <a href="/blog" className="blog-read-link">
            Volver al blog
          </a>
        </div>
      </div>
    );
  }

  const contentHtml = marked.parse(post.body) as string;
  const cleanTitle = post.title.replace(' | Óptica Lensique', '');
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="blog-page">
      {/* Encabezado editorial del artículo */}
      <header className="blog-post-header">
        <div className="blog-post-header-inner">
          <a href="/blog" className="blog-back-link">
            Todos los artículos
          </a>
          <span className="blog-date">{formatDate(post.datePublished)}</span>
          <h1 className="blog-h1">{cleanTitle}</h1>
          <div className="blog-post-meta">{post.author}</div>
        </div>
      </header>

      {/* Imagen principal editorial en proporción natural 3:2 */}
      <div className="blog-post-hero-media">
        <img
          src={post.image}
          alt={cleanTitle}
          width="1200"
          height="800"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {/* Cuerpo del artículo en columna angosta editorial */}
      <article className="blog-article-container">
        <div
          className="blog-content-wrapper"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>

      {/* Más artículos en tríptico 3:2 */}
      {relatedPosts.length > 0 && (
        <section className="blog-grid-section">
          <div className="blog-grid-heading-bar">
            <span className="blog-eyebrow">Sigue leyendo</span>
            <h2 className="blog-grid-heading">Más artículos de Lensique</h2>
          </div>
          <div className="blog-grid">
            {relatedPosts.map((rel) => (
              <a
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="blog-grid-item"
              >
                <div className="blog-grid-media">
                  <img
                    src={rel.image}
                    alt={rel.title.replace(' | Óptica Lensique', '')}
                    width="720"
                    height="480"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="blog-grid-body">
                  <span className="blog-date">{formatDate(rel.datePublished)}</span>
                  <h3 className="blog-grid-title">
                    {rel.title.replace(' | Óptica Lensique', '')}
                  </h3>
                  <p className="blog-grid-excerpt">{rel.excerpt}</p>
                  <span className="blog-read-link">Leer artículo</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Banda final CTA */}
      <section className="blog-cta-band">
        <div className="blog-cta-inner">
          <h2 className="blog-cta-title">¿Quieres una valoración personalizada?</h2>
          <p className="blog-cta-text">
            Agenda tu examen de la vista en Chapalita, Zapopan con respaldo de oftalmólogo y tecnología digital.
          </p>
          <div className="blog-cta-actions">
            <a href="/examen-de-la-vista" className="blog-cta-btn">
              Agendar examen de la vista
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
