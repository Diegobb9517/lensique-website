import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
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

    const metaDesc = document.querySelector('meta[name="description"]');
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
            "openingHours": ["Mo-Fr 10:00-20:00", "Sa 10:00-18:00"],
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
      {/* 1. Hero Editorial — Split 50/50 borde a borde con foto protagonista y 1 CTA */}
      <section className="cl-hero">
        <div className="cl-hero-content">
          <div className="cl-hero-inner">
            <span className="cl-hero-eyebrow">Adaptación por especialista · Zapopan y Guadalajara</span>
            <h1 className="cl-hero-title">Lentes de contacto en Zapopan</h1>
            <p className="cl-hero-intro">
              Ya sea tu primera vez con lentes de contacto o busques renovar cajas originales, validamos tu graduación con optometrista y respaldo oftalmológico para miopía, astigmatismo y presbicia.
            </p>
            <div className="cl-hero-actions">
              <a
                href="/agendar-cita"
                className="cl-btn-primary"
                onClick={handleBookClick}
              >
                Agendar valoración
              </a>
              <a
                href="/catalogo?tipo=contacto"
                className="cl-text-link"
                onClick={handleCatalogClick}
              >
                Ver lentes de contacto
              </a>
            </div>
          </div>
        </div>

        <div className="cl-hero-media" data-photo-slot="contacto-hero">
          <img
            src={heroImg}
            alt="Lente de contacto transparente con gota de agua en Óptica Lensique Zapopan"
            width="1024"
            height="685"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* 2. Franja de garantía editorial — sin cajas ni íconos */}
      <div className="cl-pillars-bar">
        <div className="cl-pillars-grid">
          <div className="cl-pillar-item">
            <div className="cl-pillar-title">Cajas selladas originales</div>
            <div className="cl-pillar-desc">Laboratorios certificados de talla mundial.</div>
          </div>
          <div className="cl-pillar-item">
            <div className="cl-pillar-title">Validación de especialista</div>
            <div className="cl-pillar-desc">Revisión de receta por optometrista antes de surtir.</div>
          </div>
          <div className="cl-pillar-item">
            <div className="cl-pillar-title">Compra en línea o consultorio</div>
            <div className="cl-pillar-desc">Envíos en Zapopan, Guadalajara y todo México.</div>
          </div>
          <div className="cl-pillar-item">
            <div className="cl-pillar-title">Devolución hasta 15 días</div>
            <div className="cl-pillar-desc">Respaldo en cajas cerradas y sin alteraciones.</div>
          </div>
        </div>
      </div>

      {/* 3. Validación / adaptación por especialista — 3 columnas limpias sin recuadros ni íconos */}
      <section className="cl-section" id="adaptacion-especialista">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Salud ocular primero</span>
            <h2 className="cl-section-title">¿Por qué validar y adaptar tus lentes con un especialista?</h2>
            <p className="cl-section-desc">
              Los lentes de contacto descansan directamente sobre tu córnea. Una valoración clínica evita resequedad, molestias e infecciones desde el primer día.
            </p>
          </div>

          <div className="cl-specialist-grid">
            <div className="cl-specialist-item">
              <h3>Medición clínica precisa</h3>
              <p>
                La graduación de anteojos no siempre equivale a la de contacto. Verificamos potencia, curva base, diámetro y eje de astigmatismo.
              </p>
            </div>

            <div className="cl-specialist-item">
              <h3>Salud corneal y lágrima</h3>
              <p>
                Evaluamos tu película lagrimal y horas frente a pantallas para recomendar materiales de hidrogel de silicona con alto paso de oxígeno.
              </p>
            </div>

            <div className="cl-specialist-item">
              <h3>Acompañamiento para primera vez</h3>
              <p>
                Te guiamos en consultorio en colocación, retiro e higiene con respaldo de optometrista y oftalmólogo para que empieces con confianza.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Tipos que manejamos — Diarios vs. Mensuales sin cajas + Split 50/50 con blisterImg */}
      <section className="cl-section cl-section-cream" id="tipos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Variedad y tecnología</span>
            <h2 className="cl-section-title">Tipos de lentes de contacto que manejamos</h2>
            <p className="cl-section-desc">
              Elegimos contigo el reemplazo y diseño óptico que mejor se adapta a tu graduación y rutina diaria.
            </p>
          </div>

          <div className="cl-compare-grid">
            <div className="cl-compare-item">
              <span className="cl-compare-tag">Máxima higiene y practicidad</span>
              <h3>Lentes diarios</h3>
              <p>
                Estrenas un par estéril cada mañana y lo desechas al final del día, sin líquidos ni estuches. Ideales si alternas con armazón, haces deporte, viajas o tienes ojos sensibles.
              </p>
            </div>

            <div className="cl-compare-item">
              <span className="cl-compare-tag">Uso constante y alto rendimiento</span>
              <h3>Lentes mensuales y quincenales</h3>
              <p>
                Hidrogel de silicona de alta oxigenación para uso continuo, limpiándolos cada noche en solución. Ideales para usuarios habituales y rangos amplios de graduación o astigmatismo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4B. Split 50/50 — Foto blister borde a borde | 4 diseños ópticos sin recuadros ni íconos */}
      <section className="cl-split-section">
        <div className="cl-split-grid">
          <div className="cl-split-media" data-photo-slot="contacto-tipos-blister">
            <img
              src={blisterImg}
              alt="Blíster sellado de lentes de contacto estériles en Óptica Lensique"
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="cl-split-content cl-split-content-white">
            <div className="cl-split-inner">
              <span className="cl-eyebrow">Diseños ópticos</span>
              <h2 className="cl-split-title">Graduaciones para cada necesidad visual</h2>

              <div className="cl-editorial-list">
                <div className="cl-editorial-item">
                  <h3>Esféricos (Miopía e hipermetropía)</h3>
                  <p>Corrección nítida de lejos o cerca en formatos diarios, quincenales y mensuales.</p>
                </div>

                <div className="cl-editorial-item">
                  <h3>Tóricos para astigmatismo</h3>
                  <p>Estabilización óptica avanzada para mantener el eje alineado al parpadear en Zapopan y Guadalajara.</p>
                </div>

                <div className="cl-editorial-item">
                  <h3>Multifocales para presbicia</h3>
                  <p>Transición suave entre visión lejana, computadora y lectura sin depender de lentes adicionales.</p>
                </div>

                <div className="cl-editorial-item">
                  <h3>De color grado oftálmico</h3>
                  <p>Materiales certificados con o sin graduación para realzar el tono natural de tus ojos.</p>
                </div>
              </div>

              <div className="cl-split-actions">
                <a
                  href="/catalogo?tipo=contacto"
                  className="cl-btn-primary"
                  onClick={handleCatalogClick}
                >
                  Cotizar y comprar en línea
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Marcas originales — Banda tipográfica limpia sin pastillas */}
      <section className="cl-brands-band">
        <div className="cl-container">
          <span className="cl-eyebrow">Marcas originales certificadas</span>
          <div className="cl-brands-row">
            <span>Acuvue</span>
            <span>Biofinity</span>
            <span>Air Optix</span>
            <span>Bausch + Lomb</span>
            <span>Biotrue</span>
            <span>Clariti 1 Day</span>
            <span>Dailies Total</span>
          </div>
        </div>
      </section>

      {/* 6. Catálogo destacado en vivo (Carrusel deslizable con ProductCard) */}
      {featuredProducts && featuredProducts.length > 0 && (
        <section className="cl-section cl-products-carousel-section">
          <div className="cl-container">
            <div className="cl-section-header">
              <span className="cl-eyebrow">Modelos disponibles</span>
              <h2 className="cl-section-title">Lentes de contacto destacados</h2>
              <p className="cl-section-desc">
                Cajas selladas originales con respaldo de optometrista y entrega rápida en Zapopan, Guadalajara y todo México.
              </p>
            </div>

            <div className="cl-slider-container">
              <button
                className="cl-floating-arrow prev"
                aria-label="Desplazar izquierda"
                onClick={() => scrollContact('left')}
                type="button"
              >
                <ChevronLeft size={22} />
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
                aria-label="Desplazar derecha"
                onClick={() => scrollContact('right')}
                type="button"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="cl-center-action">
              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn-primary"
                onClick={handleCatalogClick}
              >
                Ver todos los lentes de contacto
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 7. Cómo ponerte los lentes — Tríptico fotográfico borde a borde (gap: 0) + guía limpia */}
      <section className="cl-gallery-section" id="como-ponertelos">
        <div className="cl-gallery-header">
          <span className="cl-eyebrow">Guía práctica</span>
          <h2 className="cl-section-title">Cómo ponerte los lentes de contacto</h2>
          <p className="cl-section-desc">
            Con práctica diaria, colocar tus lentes toma menos de un minuto cada mañana.
          </p>
        </div>

        <div className="cl-triptych-grid">
          <div className="cl-triptych-panel" data-photo-slot="contacto-paso-lavado">
            <div className="cl-triptych-media">
              <img
                src={washImg}
                alt="Lavado de manos con agua y jabón neutro antes de manipular lentes de contacto"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cl-triptych-body">
              <h3>Lávate y seca bien las manos</h3>
              <p>
                Usa agua y jabón neutro y seca con una toalla sin pelusa antes de tocar tus lentes.
              </p>
            </div>
          </div>

          <div className="cl-triptych-panel" data-photo-slot="contacto-paso-yema">
            <div className="cl-triptych-media">
              <img
                src={fingerImg}
                alt="Lente de contacto transparente colocado sobre la yema del dedo índice"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cl-triptych-body">
              <h3>Revisa su forma en la yema</h3>
              <p>
                Colócalo en el índice y confirma que forme una «U» limpia con bordes hacia arriba, sin pestaña hacia afuera.
              </p>
            </div>
          </div>

          <div className="cl-triptych-panel" data-photo-slot="contacto-paso-colocar">
            <div className="cl-triptych-media">
              <img
                src={eyeImg}
                alt="Colocación suave de lente de contacto transparente en el ojo"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="cl-triptych-body">
              <h3>Coloca suave y parpadea</h3>
              <p>
                Sujeta ambos párpados con suavidad, acerca el lente despacio al ojo y parpadea para que se acomode.
              </p>
            </div>
          </div>
        </div>

        {/* Detalle paso a paso en columna editorial angosta sin recuadros ni emojis */}
        <div className="cl-editorial-guide">
          <h3 className="cl-editorial-guide-title">El proceso paso a paso</h3>
          <ol className="cl-clean-ol">
            <li>Lávate y seca bien las manos con una toalla sin pelusa para no transferir residuos al ojo.</li>
            <li>Saca el lente del estuche o blíster con la yema del dedo (nunca con las uñas) y confirma que esté intacto.</li>
            <li>Verifica la orientación: debe parecer un tazón redondo con bordes rectos hacia arriba; si se abre hacia afuera, voltéalo suavemente.</li>
            <li>Con la mano libre, sujeta el párpado superior desde la base de las pestañas para evitar el reflejo de parpadear.</li>
            <li>Baja el párpado inferior con el dedo medio de la mano que sostiene el lente.</li>
            <li>Mira hacia arriba o al frente y acerca el lente despacio hasta que la humedad del ojo lo atraiga.</li>
            <li>Cierra el ojo un segundo, mueve la mirada en distintas direcciones y parpadea suavemente.</li>
          </ol>
          <p className="cl-editorial-note">
            Regla rápida: si el perfil forma una «U» suave está en posición correcta; si los bordes abren hacia afuera en «V», dale la vuelta.
          </p>
        </div>
      </section>

      {/* 8. Cómo quitártelos — 5 columnas abiertas en 1 renglón, sin recuadros ni 01-05 */}
      <section className="cl-section cl-section-cream" id="como-quitartelos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Técnica de retiro</span>
            <h2 className="cl-section-title">Cómo quitártelos</h2>
            <p className="cl-section-desc">
              Un movimiento suave y seguro que retira el lente sin tocar directamente la córnea.
            </p>
          </div>

          <div className="cl-remove-grid">
            <div className="cl-remove-item">
              <h3>Manos limpias</h3>
              <p>Lávate y seca minuciosamente las manos antes de tocar tus ojos.</p>
            </div>

            <div className="cl-remove-item">
              <h3>Mira hacia arriba</h3>
              <p>Dirige la vista hacia arriba y baja suavemente el párpado inferior.</p>
            </div>

            <div className="cl-remove-item">
              <h3>Desliza el lente</h3>
              <p>Con el índice, deslízalo despacio hacia la parte blanca del ojo.</p>
            </div>

            <div className="cl-remove-item">
              <h3>Retira con las yemas</h3>
              <p>Tómalo suavemente entre pulgar e índice sin utilizar las uñas.</p>
            </div>

            <div className="cl-remove-item">
              <h3>Guarda o desecha</h3>
              <p>Si es mensual, usa solución nueva en su estuche; si es diario, deséchalo.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Higiene y cuidado — Split 50/50 editorial (Sí / No sin cajas ni emojis | foto solutionImg borde a borde) */}
      <section className="cl-split-section" id="higiene">
        <div className="cl-split-grid">
          <div className="cl-split-content cl-split-content-white">
            <div className="cl-split-inner">
              <span className="cl-eyebrow">Salud e higiene ocular</span>
              <h2 className="cl-split-title">Higiene y cuidado diario</h2>

              <div className="cl-hygiene-columns">
                <div className="cl-hygiene-group">
                  <h3>Lo que sí debes hacer</h3>
                  <ul>
                    <li>Manipula tus lentes siempre con manos limpias y secas.</li>
                    <li>Usa solo solución multipropósito recomendada y renueva el estuche cada 3 meses.</li>
                    <li>Respeta el tiempo de reemplazo: un lente diario es de un solo día.</li>
                    <li>Retíralos antes de dormir salvo indicación clínica específica.</li>
                  </ul>
                </div>

                <div className="cl-hygiene-group">
                  <h3>Lo que debes evitar</h3>
                  <ul>
                    <li>Nunca uses agua de la llave ni saliva para enjuagar tus lentes.</li>
                    <li>No reutilices lentes diarios ni solución usada del estuche.</li>
                    <li>No compartas lentes de contacto con otras personas.</li>
                    <li>Evita bañarte o nadar con ellos puestos.</li>
                  </ul>
                </div>
              </div>

              <p className="cl-editorial-note">
                Si presentas dolor, enrojecimiento, ardor o visión borrosa, retíralos de inmediato.{' '}
                <button
                  type="button"
                  className="cl-inline-link-btn"
                  onClick={() => handleWhatsApp('Hola, tengo molestias con mis lentes de contacto y requiero asesoría')}
                >
                  Consultar por WhatsApp
                </button>
              </p>
            </div>
          </div>

          <div className="cl-split-media" data-photo-slot="contacto-solucion">
            <img
              src={solutionImg}
              alt="Solución multipropósito y estuche limpio para lentes de contacto en Óptica Lensique"
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 10. FAQ — Acordeón editorial limpio sin recuadros */}
      <section className="cl-section" id="faq">
        <div className="cl-container-sm">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Dudas frecuentes</span>
            <h2 className="cl-section-title">Preguntas sobre lentes de contacto</h2>
          </div>

          <div className="cl-faq-list">
            <div className={`cl-faq-item ${openFaqIndex === 0 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(0)} type="button">
                <span>¿Con astigmatismo puedo usar lentes de contacto?</span>
                <ChevronDown size={18} className="cl-faq-chevron" />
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
                <ChevronDown size={18} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 1 && (
                <div className="cl-faq-body">
                  Sí, bien adaptados y con la graduación correcta. Con hábitos de higiene adecuados —lavado de manos, respeto al tiempo de reemplazo y soluciones estériles— el riesgo de infección es mínimo.
                </div>
              )}
            </div>

            <div className={`cl-faq-item ${openFaqIndex === 2 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(2)} type="button">
                <span>¿Qué necesito si es mi primera vez usando lentes de contacto?</span>
                <ChevronDown size={18} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 2 && (
                <div className="cl-faq-body">
                  Agenda una valoración de adaptación en nuestra óptica en Zapopan (Av. Guadalupe 1296, Chapalita). Evaluamos tu graduación, curvatura corneal y película lagrimal, y nuestro especialista te guía paso a paso en colocación, retiro e higiene.
                </div>
              )}
            </div>

            <div className={`cl-faq-item ${openFaqIndex === 3 ? 'open' : ''}`}>
              <button className="cl-faq-btn" onClick={() => toggleFaq(3)} type="button">
                <span>¿Dónde comprar lentes de contacto originales en Zapopan y en línea?</span>
                <ChevronDown size={18} className="cl-faq-chevron" />
              </button>
              {openFaqIndex === 3 && (
                <div className="cl-faq-body">
                  Puedes visitarnos directamente en Chapalita, Zapopan, o cotizar y comprar en línea desde nuestro catálogo si ya conoces tu graduación. Todas las órdenes son validadas por un optometrista antes de surtir cajas selladas originales.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Ubicación, Horarios y Mapa — Split 50/50 de borde a borde idéntico a /examen-de-la-vista */}
      <section className="cl-location-section" id="ubicacion">
        <div className="cl-location-grid">
          <div className="cl-location-info">
            <div className="cl-location-inner">
              <span className="cl-eyebrow">Visítanos en Chapalita</span>
              <h2 className="cl-location-title">Adaptación de lentes de contacto en Zapopan</h2>
              <p className="cl-location-lead">
                Consultorio clínico con respaldo de optometrista y oftalmólogo, con estacionamiento y fácil acceso.
              </p>

              <div className="cl-loc-list">
                <div className="cl-loc-item">
                  <div className="cl-loc-label">Dirección</div>
                  <div className="cl-loc-value">Av. Guadalupe 1296, Jardines de San Ignacio, 45040 Zapopan, Jalisco.</div>
                </div>

                <div className="cl-loc-item">
                  <div className="cl-loc-label">Horarios de atención</div>
                  <div className="cl-loc-value">Lunes a viernes 10:00 a 20:00 · Sábados 10:00 a 18:00</div>
                </div>

                <div className="cl-loc-item">
                  <div className="cl-loc-label">WhatsApp y citas</div>
                  <div className="cl-loc-value">
                    <a href="tel:+523316929111" className="cl-phone-link">33 1692 9111</a>
                  </div>
                </div>
              </div>

              <div className="cl-hero-actions">
                <a
                  href="/agendar-cita"
                  className="cl-btn-primary"
                  onClick={handleBookClick}
                >
                  Agendar valoración
                </a>
                <a
                  href="/catalogo?tipo=contacto"
                  className="cl-text-link"
                  onClick={handleCatalogClick}
                >
                  Ver lentes de contacto
                </a>
              </div>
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
      </section>

      {/* 12. Banda Final CTA — Navy sólido de borde a borde, idéntico a /examen-de-la-vista */}
      <section className="cl-cta-final">
        <div className="cl-cta-inner">
          <h2 className="cl-cta-final-title">Visión libre y cómoda todos los días</h2>
          <p className="cl-cta-final-desc">
            Agenda tu valoración de adaptación con especialista en Zapopan o cotiza tus cajas originales en línea.
          </p>
          <div className="cl-cta-final-actions">
            <a
              href="/agendar-cita"
              className="cl-cta-btn-cream"
              onClick={handleBookClick}
            >
              Agendar valoración
            </a>
            <button
              type="button"
              className="cl-cta-link-light"
              onClick={() => handleWhatsApp('Hola, tengo dudas sobre lentes de contacto')}
            >
              Consultar por WhatsApp
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
