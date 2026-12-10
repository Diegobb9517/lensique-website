import React from 'react';
import { blogPosts } from '../data/blogPosts';
import { ArrowLeft } from 'lucide-react';
import { marked } from 'marked';
import './BlogEditorial.css';

export default function BlogPost({ slug }: { slug: string }) {
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="blog-post-not-found">
          <h2>Artículo no encontrado</h2>
          <a href="/blog" className="blog-post-back">Volver al blog</a>
        </div>
      </div>
    );
  }

  const contentHtml = marked.parse(post.body) as string;

  return (
    <div className="blog-post-page">
      <article className="blog-post-wrap">
        <a href="/blog" className="blog-post-back">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Todos los artículos</span>
        </a>

        <div className="blog-post-cover">
          <img src={post.image} alt={post.title} decoding="async" />
        </div>

        <div className="blog-content-wrapper" dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </article>
    </div>
  );
}
