import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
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
          1. Hero & Intro (Editorial)
          ------------------------------------------------------------------ */}
      <section className="cl-hero">
        <div className="cl-container">
          <div className="cl-badge">
            <Sparkles size={14} color="#9a7b3e" />
            <span>Adaptación por especialista · Zapopan y Guadalajara</span>
          </div>

          <h1 className="cl-hero-title">Lentes de contacto en Zapopan</h1>
          <p className="cl-hero-subtitle">Visión libre, cómoda y con validación de especialista</p>

          <p className="cl-hero-intro">
            Ya sea tu primera vez con lentes de contacto o busques renovar tus cajas de marcas originales en Zapopan y Guadalajara, cada ojo tiene su propia geometría y lágrima. En Óptica Lensique combinamos <strong>valoración clínica</strong> y respaldo oftalmológico con marcas certificadas para miopía, hipermetropía, astigmatismo y presbicia, con opción de cotizar y comprar en línea.
          </p>

          <div className="cl-hero-actions">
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
              <ArrowRight size={16} />
            </a>

            <button
              type="button"
              className="cl-btn cl-btn-secondary"
              onClick={() => handleWhatsApp('Hola, quiero información sobre lentes de contacto en Zapopan')}
            >
              <MessageCircle size={16} />
              <span>WhatsApp 33 1692 9111</span>
            </button>
          </div>

          <div className="cl-hero-image-wrap">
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
          1B. Importancia de la validación / adaptación por especialista
          ------------------------------------------------------------------ */}
      <section className="cl-section" id="adaptacion-especialista">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Salud ocular primero</span>
            <h2 className="cl-section-title">¿Por qué validar y adaptar tus lentes con un especialista?</h2>
            <p className="cl-section-desc">
              Los lentes de contacto son dispositivos médicos que descansan directamente sobre tu córnea. Antes de usarlos —especialmente si es tu primera vez— una valoración profesional evita incomodidades, resequedad e infecciones.
            </p>
          </div>

          <div className="cl-specialist-grid">
            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <Stethoscope size={22} />
              </div>
              <h3>Medición clínica precisa</h3>
              <p>
                La graduación de anteojos no siempre es idéntica a la de lentes de contacto. Nuestro especialista verifica potencia, curva base (BC), diámetro y eje de astigmatismo para lograr estabilidad y nitidez.
              </p>
            </div>

            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <Eye size={22} />
              </div>
              <h3>Evaluación de salud corneal y lágrima</h3>
              <p>
                Revisamos la calidad de tu película lagrimal y las horas de uso frente a pantallas para recomendar el material con mayor paso de oxígeno (hidrogel de silicona) adecuado a tu ojo.
              </p>
            </div>

            <div className="cl-specialist-card">
              <div className="cl-specialist-icon">
                <ShieldCheck size={22} />
              </div>
              <h3>Acompañamiento para primera vez</h3>
              <p>
                Si nunca has usado lentes de contacto, te enseñamos paso a paso en consultorio cómo colocarlos, retirarlos y mantenerlos higiénicos con el respaldo de nuestro optometrista y oftalmólogo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          2. Guía: Cómo ponerte los lentes de contacto (paso a paso)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="como-ponertelos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Paso a paso ilustrado</span>
            <h2 className="cl-section-title">Cómo ponerte los lentes de contacto</h2>
            <p className="cl-section-desc">
              Sigue estos 3 pasos clave (o consulta los 7 pasos en detalle más abajo). Con un poco de práctica, te tomará menos de un minuto cada mañana.
            </p>
          </div>

          {/* Visual Triad Cards */}
          <div className="cl-visual-steps-grid">
            <div className="cl-visual-step-card">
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
                <h3 className="cl-visual-step-heading">Lávate y seca bien las manos</h3>
                <p className="cl-visual-step-text">
                  Usa agua y jabón neutro, y seca bien con una toalla sin pelusa. Es el paso más importante para cuidar tu salud ocular.
                </p>
              </div>
            </div>

            <div className="cl-visual-step-card">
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
                <h3 className="cl-visual-step-heading">Revisa forma en la yema</h3>
                <p className="cl-visual-step-text">
                  Pon el lente en la yema del índice y verifica que no esté al revés: debe parecer un tazón con bordes hacia arriba, no un plato abierto.
                </p>
              </div>
            </div>

            <div className="cl-visual-step-card">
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
                <h3 className="cl-visual-step-heading">Coloca suave y parpadea</h3>
                <p className="cl-visual-step-text">
                  Sujeta los párpados con suavidad para evitar el parpadeo, acerca el lente despacio hasta tocar el ojo y parpadea para que se acomode naturalmente.
                </p>
              </div>
            </div>
          </div>

          {/* Complete 7 Steps Editorial Sequence */}
          <div className="cl-steps-accordion-box">
            <h3 className="cl-steps-list-title">
              <span>Los 7 pasos en detalle</span>
            </h3>

            <div className="cl-steps-list">
              <div className="cl-step-item">
                <div className="cl-step-badge">01</div>
                <div className="cl-step-content">
                  Lava y seca bien tus <strong>manos</strong> con una toalla sin pelusa. Es el paso esencial para evitar transferir residuos al ojo.
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">02</div>
                <div className="cl-step-content">
                  Saca el lente del estuche o blíster con la <strong>yema</strong> del dedo (nunca con las uñas) y colócalo sobre el dedo índice. Revisa que esté limpio e íntegro.
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">03</div>
                <div className="cl-step-content">
                  Verifica su <strong>orientación</strong>: un lente correcto parece un tazón con bordes rectos hacia arriba; si los bordes se abren hacia afuera como un plato, voltéalo con suavidad.
                  <p className="cl-step-callout">
                    Nota: si forma una «U» uniforme está correcto; si los bordes se abren en «V», dale la vuelta.
                  </p>
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">04</div>
                <div className="cl-step-content">
                  Con tu mano libre, sujeta el <strong>párpado</strong> superior desde la base de las pestañas para evitar el reflejo involuntario de parpadear.
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">05</div>
                <div className="cl-step-content">
                  Baja el párpado <strong>inferior</strong> con el dedo medio de la misma mano que sostiene el lente.
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">06</div>
                <div className="cl-step-content">
                  Mira al frente o hacia arriba y acerca el lente despacio hasta <strong>tocar</strong> el ojo; suéltalo con suavidad y notarás cómo la humedad natural lo atrae.
                </div>
              </div>

              <div className="cl-step-item">
                <div className="cl-step-badge">07</div>
                <div className="cl-step-content">
                  Cierra el ojo un momento, mueve la mirada en varias direcciones para <strong>acomodarlo</strong> sobre la córnea y parpadea suavemente.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          3. Guía: Cómo quitártelos
          ------------------------------------------------------------------ */}
      <section className="cl-section" id="como-quitartelos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Técnica de retiro</span>
            <h2 className="cl-section-title">Cómo quitártelos</h2>
            <p className="cl-section-desc">
              Retirarlos es un movimiento suave y seguro que no toca la córnea directamente.
            </p>
          </div>

          <div className="cl-remove-grid">
            <div className="cl-remove-card">
              <span className="cl-remove-num">01</span>
              <p className="cl-remove-text">
                Lava y seca tus <strong>manos</strong> minuciosamente antes de tocar tus ojos.
              </p>
            </div>

            <div className="cl-remove-card">
              <span className="cl-remove-num">02</span>
              <p className="cl-remove-text">
                Mira hacia <strong>arriba</strong> y baja suavemente el párpado inferior con el dedo medio.
              </p>
            </div>

            <div className="cl-remove-card">
              <span className="cl-remove-num">03</span>
              <p className="cl-remove-text">
                Con el índice, <strong>desliza</strong> el lente suavemente hacia la parte blanca del ojo.
              </p>
            </div>

            <div className="cl-remove-card">
              <span className="cl-remove-num">04</span>
              <p className="cl-remove-text">
                <strong>Pellízcalo</strong> con cuidado entre las yemas del pulgar y el índice, sin usar las uñas.
              </p>
            </div>

            <div className="cl-remove-card">
              <span className="cl-remove-num">05</span>
              <p className="cl-remove-text">
                Si es mensual, guárdalo en <strong>solución</strong> nueva sin reutilizarla; si es diario, deséchalo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          4. Higiene y cuidado (lo que sí y lo que no)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="higiene">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Salud e higiene ocular</span>
            <h2 className="cl-section-title">Higiene y cuidado: lo que sí y lo que no</h2>
            <p className="cl-section-desc">
              Los buenos hábitos garantizan ojos sanos, frescos y confortables durante todo el día.
            </p>
          </div>

          <div className="cl-hygiene-split">
            {/* SÍ */}
            <div className="cl-hygiene-card yes">
              <div className="cl-hygiene-header">
                <h3 className="cl-hygiene-title">Lo que sí debes hacer</h3>
              </div>
              <ul className="cl-hygiene-list">
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Mantén tus <strong>manos</strong> limpias y secas antes de manipular o retirar tus lentes.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Usa solo la <strong>solución</strong> recomendada para enjuagar y almacenar, y renueva el estuche cada 3 meses.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Respeta el <strong>reemplazo</strong>: un lente diario es para un solo día y no debe extenderse.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Retíralos antes de <strong>dormir</strong>, salvo indicación expresa de tu especialista.</span>
                </li>
              </ul>
            </div>

            {/* NO */}
            <div className="cl-hygiene-card no">
              <div className="cl-hygiene-header">
                <h3 className="cl-hygiene-title">Lo que nunca debes hacer</h3>
              </div>
              <ul className="cl-hygiene-list">
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Nunca uses <strong>agua</strong> de la llave ni saliva: contienen microorganismos que pueden infectar la córnea.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>No reutilices un lente <strong>diario</strong>: el material pierde hidratación y retiene bacterias tras el primer uso.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>No los <strong>compartas</strong> con nadie: son dispositivos médicos personales e intransferibles.</span>
                </li>
                <li>
                  <span className="cl-hygiene-bullet">—</span>
                  <span>Evita bañarte o <strong>nadar</strong> con ellos puestos para proteger tus ojos de bacterias presentes en el agua.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="cl-hygiene-image-box">
            <img
              src={solutionImg}
              alt="Frasco de solución desinfectante multipropósito para lentes de contacto junto a estuche esterilizado abierto con tapas L y R"
              className="cl-hygiene-image"
              loading="lazy"
              decoding="async"
            />
            <p className="cl-hygiene-caption">
              Conserva siempre tus lentes en solución multipropósito nueva. Nunca reutilices líquido ni uses agua común.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          5. Señales de alerta (Nota editorial discreta, sin recuadro de color)
          ------------------------------------------------------------------ */}
      <section className="cl-section" style={{ padding: '48px 0' }}>
        <div className="cl-container-sm">
          <div className="cl-alert-card">
            <div className="cl-alert-content">
              <div>
                <h3 className="cl-alert-title">Señales de alerta: cuándo parar y consultarnos</h3>
                <p className="cl-alert-text">
                  Si sientes dolor, enrojecimiento, ardor, lagrimeo o ves <strong>borroso</strong>, retíralos de inmediato y escríbenos. No «aguantes» molestias — tus ojos siempre van primero.
                </p>
              </div>
            </div>

            <div className="cl-alert-action">
              <button
                className="cl-btn cl-btn-outline"
                onClick={() => handleWhatsApp('Hola, tengo molestias con mis lentes de contacto y requiero asesoría')}
              >
                <MessageCircle size={16} />
                <span>Consultar por WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------
          6. Tipos que manejamos (Diarios vs Mensuales, Astigmatismo y Presbicia)
          ------------------------------------------------------------------ */}
      <section className="cl-section cl-section-alt" id="tipos">
        <div className="cl-container">
          <div className="cl-section-header">
            <span className="cl-eyebrow">Variedad y tecnología</span>
            <h2 className="cl-section-title">Tipos de lentes de contacto que manejamos</h2>
            <p className="cl-section-desc">
              Elegimos contigo el reemplazo y diseño óptico que mejor se adapta a tu graduación, tu salud ocular y tu rutina diaria en Zapopan y Guadalajara.
            </p>
          </div>

          <div className="cl-compare-grid" style={{ marginBottom: '36px' }}>
            <div className="cl-compare-card">
              <span className="cl-compare-tag">Máxima higiene y practicidad</span>
              <h3>
                <Clock size={20} color="#16223f" />
                <span>Lentes diarios</span>
              </h3>
              <ul className="cl-compare-list">
                <li><span>—</span><span>Estrenas un par estéril cada mañana y lo desechas al terminar el día, sin líquidos ni estuches.</span></li>
                <li><span>—</span><span>Ideales si alternas con <strong>armazón</strong>, practicas deporte, viajas, tienes ojos sensibles o buscas máxima frescura en tu primera experiencia.</span></li>
              </ul>
            </div>

            <div className="cl-compare-card">
              <span className="cl-compare-tag">Uso constante y alto rendimiento</span>
              <h3>
                <RefreshCw size={20} color="#16223f" />
                <span>Lentes mensuales y quincenales</span>
              </h3>
              <ul className="cl-compare-list">
                <li><span>—</span><span>Fabricados en hidrogel de silicona de alta oxigenación para uso continuo; se limpian y guardan cada noche en solución multipropósito.</span></li>
                <li><span>—</span><span>Ideales para usuarios <strong>habituales</strong> que los llevan casi todos los días y requieren un rango amplio de graduaciones y astigmatismo.</span></li>
              </ul>
            </div>
          </div>

          <div className="cl-types-layout">
            <div className="cl-types-visual-wrap">
              <img
                src={blisterImg}
                alt="Blíster sellado de 6 empaques estériles de lentes de contacto sobre fondo blanco minimalista"
                className="cl-types-img"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="cl-types-list">
              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Eye size={18} color="#9a7b3e" />
                  <span>Esféricos (Miopía e Hipermetropía)</span>
                </h3>
                <p className="cl-type-desc">
                  Corrección precisa para ver nítidamente de lejos o de cerca en formatos diarios, quincenales y mensuales con alta hidratación.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Layers size={18} color="#9a7b3e" />
                  <span>Tóricos (Lentes de contacto para astigmatismo)</span>
                </h3>
                <p className="cl-type-desc">
                  Diseños de estabilización óptica avanzada que mantienen el eje perfectamente alineado al parpadear. Si buscas lentes de contacto para astigmatismo en Guadalajara o Zapopan, validamos tu cilindro y eje exactos.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Compass size={18} color="#9a7b3e" />
                  <span>Multifocales (Presbicia / Vista cansada)</span>
                </h3>
                <p className="cl-type-desc">
                  Transición suave para enfocar de lejos, distancia intermedia (computadora) y lectura de cerca sin depender de anteojos adicionales.
                </p>
              </div>

              <div className="cl-type-card">
                <h3 className="cl-type-title">
                  <Smile size={18} color="#9a7b3e" />
                  <span>De color / cosméticos de grado oftálmico</span>
                </h3>
                <p className="cl-type-desc">
                  Realzan o cambian el tono de tus ojos con materiales originales certificados, con o sin graduación.
                </p>
              </div>
            </div>
          </div>

          <div className="cl-online-box" style={{ marginTop: '40px' }}>
            <div className="cl-online-text">
              <h3>Cotiza y compra tus lentes de contacto en línea</h3>
              <p>
                ¿Ya conoces tu graduación o deseas reponer tus cajas? Explora nuestro catálogo en línea, selecciona tu marca y graduación por ojo y realiza tu pedido con envío a domicilio en Zapopan, Guadalajara y todo México. Nuestro optometrista valida cada orden antes de surtir cajas selladas originales.
              </p>
            </div>
            <div>
              <a
                href="/catalogo?tipo=contacto"
                className="cl-btn cl-btn-primary"
                onClick={handleCatalogClick}
              >
                <ShoppingBag size={16} />
                <span>Ver lentes de contacto</span>
                <ArrowRight size={16} />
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
