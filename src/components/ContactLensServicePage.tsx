import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Eye,
  Calendar,
  MessageCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  RefreshCw,
  Compass,
  Layers,
  Smile,
  MapPin,
  Phone,
  Stethoscope,
  ShoppingBag
} from 'lucide-react';
import './ContactLensServicePage.css';
import { ProductCard } from './ProductCard';
import contactLensesImg from '../assets/contact_lenses.webp';

import heroImg from '../assets/contact_lens/hero.webp';
import washImg from '../assets/contact_lens/wash.webp';
import fingerImg from '../assets/contact_lens/finger.webp';
import eyeImg from '../assets/contact_lens/eye.webp';
import blisterImg from '../assets/contact_lens/blister.webp';
import solutionImg from '../assets/contact_lens/solution.webp';

interface ContactLensServicePageProps {
  onNavigateToCatalog: (category?: string) => void;
  onOpenWhatsApp: (message?: string) => void;
  onBookExam: () => void;
  onViewProduct?: (product: any) => void;
  featuredProducts?: any[];
  contactWhatsapp?: string;
}

export const ContactLensServicePage: React.FC<ContactLensServicePageProps> = ({
  onNavigateToCatalog,
  onOpenWhatsApp,
  onBookExam,
  onViewProduct,
  featuredProducts = [],
  contactWhatsapp = '523316929111'
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const contactSliderRef = useRef<HTMLDivElement>(null);

  const scrollContact = (direction: 'left' | 'right') => {
    if (contactSliderRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      contactSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Lentes de contacto en Zapopan y Guadalajara | Óptica Lensique';

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Lentes de contacto con adaptación por especialista en Zapopan. Marcas originales (Acuvue, Biofinity, Air Optix) para miopía, astigmatismo y presbicia. Agenda tu valoración.'
      );
    }

    const schemaId = 'ld-json-lentes-contacto';
    if (!document.getElementById(schemaId)) {
      const script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": ["MedicalBusiness", "Optician"],
            "@id": "https://www.lensique.com.mx/#optician",
            "name": "Óptica Lensique",
            "url": "https://www.lensique.com.mx/lentes-de-contacto",
            "telephone": "+523316929111",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Av. Guadalupe 1296, Chapalita / Jardines de San Ignacio",
              "addressLocality": "Zapopan",
              "addressRegion": "Jalisco",
              "postalCode": "45040",
              "addressCountry": "MX"
            },
            "openingHours": ["Mo-Fr 10:00-20:00", "Sa 10:00-17:00"],
            "areaServed": ["Zapopan", "Guadalajara", "Zona Metropolitana de Guadalajara"]
          },
          {
            "@type": "Service",
            "name": "Adaptación y venta de lentes de contacto en Zapopan y Guadalajara",
            "serviceType": "Adaptación de lentes de contacto por especialista",
            "description": "Valoración y adaptación profesional de lentes de contacto diarios, mensuales, tóricos para astigmatismo y multifocales para presbicia con marcas originales (Acuvue, Biofinity, Air Optix, Bausch + Lomb).",
            "provider": { "@id": "https://www.lensique.com.mx/#optician" },
            "areaServed": ["Zapopan", "Guadalajara"],
            "url": "https://www.lensique.com.mx/lentes-de-contacto"
          }
        ]
      });
      document.head.appendChild(script);
    }

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) {
        metaDesc.setAttribute('content', originalDesc);
      }
      const existing = document.getElementById(schemaId);
      if (existing) existing.remove();
    };
  }, []);

  const handleWhatsApp = (text?: string) => {
    const msg = text || 'Hola, tengo dudas sobre lentes de contacto';
    if (onOpenWhatsApp) {
      onOpenWhatsApp(msg);
    } else {
      const cleanPhone = contactWhatsapp.replace(/\D/g, '');
      window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onBookExam) {
      onBookExam();
    } else {
      window.history.pushState(null, '', '/agendar-cita');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleCatalogClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigateToCatalog('Lentes de Contacto');
  };

  return (
    <div className="cl-page">
      {/* ------------------------------------------------------------------
          1. Photo-First 50/50 Hero (ONLY Playfair Serif H1 on page)
          ------------------------------------------------------------------ */}
      <section className="cl-hero">
        <div className="cl-hero-split">
          <div className="cl-hero-copy">
            <div className="cl-badge">
              <span>Adaptación por especialista · Zapopan y Guadalajara</span>
            </div>

            <h1 className="cl-hero-title">Lentes de contacto en Zapopan</h1>

            <p className="cl-hero-intro">
              Marcas originales para miopía, astigmatismo y presbicia con validación clínica y compra en línea.
            </p>

            <div className="cl-hero-actions">
              <a
                href="/agendar-cita"
                className="cl-btn cl-btn-primary"
                onClick={handleBookClick}
              >
                <Calendar size={16} aria-hidden="true" />
                <span>Agendar valoración</span>
              </a>

              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn cl-btn-outline"
                onClick={handleCatalogClick}
              >
                <span>Ver lentes de contacto</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="cl-btn cl-btn-secondary"
                onClick={() => handleWhatsApp('Hola, quiero información sobre lentes de contacto en Zapopan')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>WhatsApp 33 1692 9111</span>
              </button>
            </div>
          </div>

          <div className="cl-hero-image-wrap" data-photo-slot="contacto-hero">
            <img
              src={heroImg}
              alt="Lente de contacto transparente con gota de agua sobre superficie cristalina en Óptica Lensique Zapopan"
              className="cl-hero-image"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          1B. Validación / adaptación por especialista (3-Column Grid)
          ------------------------------------------------------------------ */}
      <section className="cl-section" id="adaptacion-especialista">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Salud ocular primero</span>
            <h2 className="cl-section-title">Adaptación validada por especialista</h2>
            <p className="cl-section-desc">
              Cada ojo tiene geometría y lágrima únicas; la valoración clínica evita molestias.
            </p>
          </div>

          <div className="cl-specialist-grid">
            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <Stethoscope size={20} aria-hidden="true" />
              </div>
              <h3>Medición clínica precisa</h3>
              <p>
                Validamos potencia, curva base, diámetro y eje de astigmatismo.
              </p>
            </div>

            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <Eye size={20} aria-hidden="true" />
              </div>
              <h3>Salud corneal y lágrima</h3>
              <p>
                Elegimos hidrogel de silicona con la oxigenación ideal para tu ojo.
              </p>
            </div>

            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <ShieldCheck size={20} aria-hidden="true" />
              </div>
              <h3>Guía para primera vez</h3>
              <p>
                Te enseñamos colocación, retiro e higiene en consultorio paso a paso.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          2. Guía: Cómo ponerte los lentes (3-Col Photo Grid + Concise Steps)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="como-ponertelos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Paso a paso</span>
            <h2 className="cl-section-title">Cómo ponerte los lentes de contacto</h2>
            <p className="cl-section-desc">
              Tres pasos esenciales que tomarán menos de un minuto cada mañana.
            </p>
          </div>

          <div className="cl-visual-steps-grid">
            <div className="cl-visual-step-card" data-photo-slot="contacto-paso-01">
              <div className="cl-visual-step-img-box">
                <img
                  src={washImg}
                  alt="Manos lavándose minuciosamente bajo un chorro de agua limpia antes de manipular lentes de contacto"
                  className="cl-visual-step-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cl-visual-step-body">
                <span className="cl-visual-step-num">01</span>
                <h3 className="cl-visual-step-heading">Lava y seca tus manos</h3>
                <p className="cl-visual-step-text">
                  Usa jabón neutro y toalla sin pelusa antes de tocar tus lentes.
                </p>
              </div>
            </div>

            <div className="cl-visual-step-card" data-photo-slot="contacto-paso-02">
              <div className="cl-visual-step-img-box">
                <img
                  src={fingerImg}
                  alt="Lente de contacto transparente colocado sobre la yema del dedo índice"
                  className="cl-visual-step-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cl-visual-step-body">
                <span className="cl-visual-step-num">02</span>
                <h3 className="cl-visual-step-heading">Revisa su orientación</h3>
                <p className="cl-visual-step-text">
                  Sobre la yema del índice debe formar una «U» limpia, sin abrirse.
                </p>
              </div>
            </div>

            <div className="cl-visual-step-card" data-photo-slot="contacto-paso-03">
              <div className="cl-visual-step-img-box">
                <img
                  src={eyeImg}
                  alt="Acercamiento de colocación suave de lente de contacto transparente en el ojo"
                  className="cl-visual-step-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cl-visual-step-body">
                <span className="cl-visual-step-num">03</span>
                <h3 className="cl-visual-step-heading">Coloca y parpadea</h3>
                <p className="cl-visual-step-text">
                  Sujeta ambos párpados, acerca el lente con calma y parpadea suave.
                </p>
              </div>
            </div>
          </div>

          <div className="cl-steps-accordion-box">
            <h3 className="cl-steps-list-title">Detalle paso a paso</h3>

            <div className="cl-steps-list">
              <div className="cl-step-item">
                <div className="cl-step-badge">01</div>
                <div className="cl-step-content">Lava y seca tus manos con una toalla sin pelusa.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">02</div>
                <div className="cl-step-content">Saca el lente con la yema del dedo índice, sin usar las uñas.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">03</div>
                <div className="cl-step-content">Comprueba que forme una «U» recta; si se abre en «V», voltéalo.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">04</div>
                <div className="cl-step-content">Sujeta el párpado superior con tu mano libre para evitar parpadear.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">05</div>
                <div className="cl-step-content">Baja el párpado inferior con el dedo medio de la mano con el lente.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">06</div>
                <div className="cl-step-content">Mira al frente, acerca el lente despacio y suéltalo con suavidad.</div>
              </div>
              <div className="cl-step-item">
                <div className="cl-step-badge">07</div>
                <div className="cl-step-content">Cierra el ojo un segundo y parpadea suave para centrarlo.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          3. Cómo quitártelos (Disciplined 5-Column Grid)
          ------------------------------------------------------------------ */}
      <section className="cl-section" id="como-quitartelos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Técnica de retiro</span>
            <h2 className="cl-section-title">Cómo quitártelos</h2>
            <p className="cl-section-desc">
              Movimiento suave y seguro sin tocar directamente la córnea.
            </p>
          </div>

          <div className="cl-remove-grid">
            <div className="cl-remove-card">
              <span className="cl-remove-num">01</span>
              <p className="cl-remove-text">Lava y seca tus manos antes de tocar tus ojos.</p>
            </div>
            <div className="cl-remove-card">
              <span className="cl-remove-num">02</span>
              <p className="cl-remove-text">Mira hacia arriba y baja el párpado inferior.</p>
            </div>
            <div className="cl-remove-card">
              <span className="cl-remove-num">03</span>
              <p className="cl-remove-text">Desliza el lente hacia la parte blanca del ojo.</p>
            </div>
            <div className="cl-remove-card">
              <span className="cl-remove-num">04</span>
              <p className="cl-remove-text">Pellízcalo suavemente con las yemas, sin uñas.</p>
            </div>
            <div className="cl-remove-card">
              <span className="cl-remove-num">05</span>
              <p className="cl-remove-text">Guárdalo en solución nueva o deséchalo si es diario.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          4. Higiene y cuidado (Photo-First 50/50 + Clean Rules)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="higiene">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Salud e higiene</span>
            <h2 className="cl-section-title">Higiene diaria: lo que sí y lo que no</h2>
            <p className="cl-section-desc">
              Hábitos simples para mantener tus ojos sanos y confortables.
            </p>
          </div>

          <div className="cl-hygiene-split">
            <div className="cl-hygiene-card yes">
              <div className="cl-hygiene-header">
                <h3 className="cl-hygiene-title">Lo que sí debes hacer</h3>
              </div>
              <ul className="cl-hygiene-list">
                <li><span className="cl-hygiene-bullet">—</span><span>Manipularlos siempre con manos limpias y secas.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Usar solución multipropósito nueva y renovar el estuche cada 3 meses.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Respetar estrictamente el tiempo de reemplazo indicado.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Retirarlos antes de dormir salvo indicación médica.</span></li>
              </ul>
            </div>

            <div className="cl-hygiene-card no">
              <div className="cl-hygiene-header">
                <h3 className="cl-hygiene-title">Lo que nunca debes hacer</h3>
              </div>
              <ul className="cl-hygiene-list">
                <li><span className="cl-hygiene-bullet">—</span><span>Usar agua de la llave o saliva sobre tus lentes.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Reutilizar un lente diario después de su jornada.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Compartir tus lentes de contacto con otra persona.</span></li>
                <li><span className="cl-hygiene-bullet">—</span><span>Bañarte o nadar con los lentes puestos.</span></li>
              </ul>
            </div>
          </div>

          <div className="cl-hygiene-image-box" data-photo-slot="contacto-higiene">
            <img
              src={solutionImg}
              alt="Frasco de solución desinfectante multipropósito para lentes de contacto junto a estuche esterilizado"
              className="cl-hygiene-image"
              loading="lazy"
              decoding="async"
            />
            <p className="cl-hygiene-caption">
              Conserva tus lentes siempre en solución multipropósito nueva; nunca reutilices el líquido.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          5. Señales de alerta (Compact Editorial Notice)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-compact">
        <div className="cl-container">
          <div className="cl-alert-card">
            <div className="cl-alert-content">
              <h3 className="cl-alert-title">¿Sientes ardor, enrojecimiento o visión borrosa?</h3>
              <p className="cl-alert-text">
                Retíralos de inmediato y escríbenos. Tus ojos siempre van primero.
              </p>
            </div>
            <div className="cl-alert-action">
              <button
                className="cl-btn cl-btn-outline"
                onClick={() => handleWhatsApp('Hola, tengo molestias con mis lentes de contacto y requiero asesoría')}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          6. Tipos que manejamos (Uniform Grids + Large Photo)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="tipos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Opciones y reemplazo</span>
            <h2 className="cl-section-title">Tipos de lentes de contacto</h2>
            <p className="cl-section-desc">
              Elegimos el diseño óptico y reemplazo ideal para tu graduación y rutina.
            </p>
          </div>

          <div className="cl-compare-grid">
            <div className="cl-compare-card">
              <span className="cl-compare-tag">Máxima frescura</span>
              <h3>
                <Clock size={18} color="#16223f" aria-hidden="true" />
                <span>Lentes diarios</span>
              </h3>
              <p className="cl-compare-desc">
                Un par estéril cada mañana, sin líquidos ni estuches; ideal para deporte, viajes o primera experiencia.
              </p>
            </div>

            <div className="cl-compare-card">
              <span className="cl-compare-tag">Uso constante</span>
              <h3>
                <RefreshCw size={18} color="#16223f" aria-hidden="true" />
                <span>Lentes mensuales y quincenales</span>
              </h3>
              <p className="cl-compare-desc">
                Hidrogel de silicona de alta oxigenación para uso diario habitual con amplio rango de graduaciones.
              </p>
            </div>
          </div>

          <div className="cl-types-layout">
            <div className="cl-types-visual-wrap" data-photo-slot="contacto-tipos">
              <img
                src={blisterImg}
                alt="Blíster sellado de empaques estériles de lentes de contacto"
                className="cl-types-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="cl-types-list">
              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Eye size={17} color="#8f7a55" aria-hidden="true" />
                  <span>Esféricos</span>
                </h3>
                <p className="cl-type-desc">
                  Corrección precisa para miopía e hipermetropía con alta hidratación.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Layers size={17} color="#8f7a55" aria-hidden="true" />
                  <span>Tóricos (astigmatismo)</span>
                </h3>
                <p className="cl-type-desc">
                  Estabilización óptica que mantiene tu eje alineado en cada parpadeo.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Compass size={17} color="#8f7a55" aria-hidden="true" />
                  <span>Multifocales (presbicia)</span>
                </h3>
                <p className="cl-type-desc">
                  Enfoque continuo de lejos, computadora y lectura sin anteojos extra.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Smile size={17} color="#8f7a55" aria-hidden="true" />
                  <span>De color oftálmicos</span>
                </h3>
                <p className="cl-type-desc">
                  Realzan el tono natural con materiales certificados, con o sin graduación.
                </p>
              </div>
            </div>
          </div>

          <div className="cl-online-box">
            <div className="cl-online-text">
              <h3>Cotiza y compra en línea</h3>
              <p>
                Selecciona tu marca y graduación por ojo con validación de optometrista antes de surtir cajas selladas.
              </p>
            </div>
            <div>
              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn cl-btn-primary"
                onClick={handleCatalogClick}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                <span>Ver lentes de contacto</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          Garantía Lensique
          ------------------------------------------------------------------ */}
      <section className="cl-section" style={{ padding: '48px 0' }}>
        <div className="cl-container-sm">
          <div className="cl-guarantee-banner">
            <p className="cl-guarantee-text">
              Garantía Lensique: venta de cajas selladas originales, validación de receta por optometrista antes de surtir y devolución de cajas selladas hasta 15 días.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          9. Marcas que manejamos
          ------------------------------------------------------------------ */}
      <section className="cl-section">
        <div className="cl-container">
          <div className="cl-section-header" style={{ marginBottom: '24px' }}>
            <span className="cl-eyebrow">Marcas líderes mundiales</span>
            <h2 className="cl-section-title">Marcas de confianza</h2>
            <p className="cl-section-desc">
              Trabajamos únicamente con laboratorios certificados internacionalmente para garantizar máxima permeabilidad al oxígeno.
            </p>
          </div>

          <div className="cl-brands-wrap">
            <span className="cl-brand-chip">Acuvue (Johnson & Johnson)</span>
            <span className="cl-brand-chip">Biofinity (CooperVision)</span>
            <span className="cl-brand-chip">Bausch + Lomb</span>
            <span className="cl-brand-chip">Biotrue</span>
            <span className="cl-brand-chip">Air Optix (Alcon)</span>
            <span className="cl-brand-chip">Clariti 1 Day</span>
            <span className="cl-brand-chip">Dailies Total</span>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          10. FAQ (Acordeón interactivo)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="faq">
        <div className="cl-container-sm">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Dudas frecuentes</span>
            <h2 className="cl-section-title">Preguntas sobre lentes de contacto</h2>
            <p className="cl-section-desc">
              Resolvemos las dudas más habituales sobre uso, seguridad y compra en línea.
            </p>
          </div>

          <div className="cl-faq-list">
            <div className={`cl-faq-item ${openFaqIndex === 0 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(0)} type="button">
                <span>¿Con astigmatismo puedo usar lentes de contacto?</span>
                <ChevronDown size={20} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 0 && (
                <div className="cl-faq-body">
                  Sí, con lentes tóricos para astigmatismo. Existen diseños de estabilización avanzados que mantienen el eje visual alineado con cada parpadeo, brindando una visión nítida y estable.
                </div>
              )}
            </div>

            <div className={`cl-faq-item ${openFaqIndex === 1 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(1)} type="button">
                <span>¿Son seguros para mis ojos?</span>
                <ChevronDown size={20} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 1 && (
                <div className="cl-faq-body">
                  Sí, bien usados y con la graduación correcta. Con hábitos de higiene adecuados (lavado de manos, respeto al tiempo de reemplazo y soluciones estériles), el riesgo de infección es mínimo.
                </div>
              )}
            </div>

            <div className={`cl-faq-item ${openFaqIndex === 2 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(2)} type="button">
                <span>¿Qué necesito si es mi primera vez usando lentes de contacto?</span>
                <ChevronDown size={20} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 2 && (
                <div className="cl-faq-body">
                  Agenda una valoración de adaptación en nuestra óptica en Zapopan (Av. Guadalupe 1296, Chapalita). Evaluamos tu graduación, curvatura corneal y película lagrimal, y nuestro especialista te guía paso a paso en colocación, retiro e higiene para que empieces con total seguridad.
                </div>
              )}
            </div>

            <div className={`cl-faq-item ${openFaqIndex === 3 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(3)} type="button">
                <span>¿Dónde comprar lentes de contacto originales en Zapopan y en línea?</span>
                <ChevronDown size={20} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 3 && (
                <div className="cl-faq-body">
                  Puedes visitarnos directamente en Chapalita, Zapopan, o cotizar y comprar en línea desde nuestro catálogo si ya conoces tu graduación. Todas las órdenes son validadas por un optometrista antes de surtir cajas selladas originales (Acuvue, Biofinity, Air Optix, Bausch + Lomb y más).
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          11. Catálogo destacado en vivo (Carrusel deslizable estilo Home)
          ------------------------------------------------------------------ */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="cl-section cl-products-carousel-section" style={{ padding: '60px 0' }}>
          <div className="cl-container">
            <div className="cl-section-header" style={{ marginBottom: '36px' }}>
              <span className="cl-eyebrow">Modelos disponibles</span>
              <h2 className="cl-section-title" style={{ margin: '4px 0 8px' }}>Lentes de contacto destacados</h2>
              <p className="cl-section-desc" style={{ margin: '0 auto', maxWidth: '640px' }}>
                Cajas selladas originales con respaldo de optometrista y entrega rápida en Zapopan, Guadalajara y todo México.
              </p>
            </div>

            <div className="cl-slider-container">
              <button
                className="cl-floating-arrow prev"
                aria-label="Desplazar Izquierda"
                onClick={() => scrollContact('left')}
                type="button"
              >
                <ChevronLeft size={24} />
              </button>

              <div className="wp-slider" ref={contactSliderRef}>
                {featuredProducts.slice(0, 8).map((product: any, idx: number) => (
                  <ProductCard
                    key={`contact-feat-${idx}-${product.id || idx}`}
                    product={product}
                    fallbackImage={contactLensesImg}
                    onClick={() => onViewProduct && onViewProduct(product)}
                  />
                ))}
              </div>

              <button
                className="cl-floating-arrow next"
                aria-label="Desplazar Derecha"
                onClick={() => scrollContact('right')}
                type="button"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            <div style={{ textAlign: 'center', marginTop: '36px' }}>
              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn cl-btn-primary"
                onClick={handleCatalogClick}
              >
                <span>Ver lentes de contacto</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------
          11B. Ubicación, Horarios y Mapa en Zapopan
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="ubicacion">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Visítanos en Chapalita</span>
            <h2 className="cl-section-title">Adaptación de lentes de contacto en Zapopan</h2>
            <p className="cl-section-desc">
              Te atendemos en consultorio clínico con respaldo de optometrista y oftalmólogo, a unos minutos de Guadalajara.
            </p>
          </div>

          <div className="cl-location-grid">
            <div className="cl-location-info">
              <div className="cl-location-item">
                <div className="cl-location-icon">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>Dirección</h3>
                  <p>Av. Guadalupe 1296, Chapalita / Jardines de San Ignacio, 45040 Zapopan, Jalisco.</p>
                </div>
              </div>

              <div className="cl-location-item">
                <div className="cl-location-icon">
                  <Clock size={20} />
                </div>
                <div>
                  <h3>Horarios de atención</h3>
                  <p>
                    Lunes a Viernes: 10:00 AM – 8:00 PM<br />
                    Sábados: 10:00 AM – 5:00 PM
                  </p>
                </div>
              </div>

              <div className="cl-location-item">
                <div className="cl-location-icon">
                  <Phone size={20} />
                </div>
                <div>
                  <h3>Teléfono y WhatsApp</h3>
                  <p>
                    <a
                      href="tel:+523316929111"
                      style={{ color: '#16223f', fontWeight: 600, textDecoration: 'none' }}
                    >
                      33 1692 9111
                    </a>
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                <a
                  href="/agendar-cita"
                  className="cl-btn cl-btn-primary"
                  onClick={handleBookClick}
                >
                  <Calendar size={16} />
                  <span>Agendar valoración</span>
                </a>
                <a
                  href="/catalogo?tipo=contacto"
                  className="cl-btn cl-btn-outline"
                  onClick={handleCatalogClick}
                >
                  <span>Ver lentes de contacto</span>
                </a>
              </div>
            </div>

            <div className="cl-map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.3776262453664!2d-103.4009712850734!3d20.65431698620248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ae7d4a46a489%3A0x6b8f75c6c06b29f!2sAv.%20Guadalupe%201296%2C%20Chapalita%2C%2044500%20Guadalajara%2C%20Jal.%2C%20Mexico!5e0!3m2!1sen!2sus!4v1711949100000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="cl-map-frame"
                title="Ubicación de Óptica Lensique en Av. Guadalupe 1296, Chapalita, Zapopan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          12. CTA Final (Apple Style Banner)
          ------------------------------------------------------------------ */}
      <section className="cl-cta-final">
        <div className="cl-container">
          <div className="cl-cta-final-box">
            <h2 className="cl-cta-final-title">Visión libre y cómoda todos los días</h2>
            <p className="cl-cta-final-desc">
              Agenda tu valoración de adaptación con especialista en Zapopan o explora nuestras cajas originales disponibles para cotizar y comprar en línea.
            </p>

            <div className="cl-cta-final-actions">
              <a
                href="/agendar-cita"
                className="cl-btn cl-btn-white"
                onClick={handleBookClick}
              >
                <Calendar size={16} />
                <span>Agendar valoración</span>
              </a>

              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn cl-btn-outline"
                style={{ color: '#ffffff', borderColor: 'rgba(255,255,255,0.4)' }}
                onClick={handleCatalogClick}
              >
                <span>Ver lentes de contacto</span>
                <ArrowRight size={16} />
              </a>

              <button
                type="button"
                className="cl-btn cl-btn-secondary"
                onClick={() => handleWhatsApp('Hola, tengo dudas sobre lentes de contacto')}
              >
                <MessageCircle size={16} />
                <span>WhatsApp 33 1692 9111</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
