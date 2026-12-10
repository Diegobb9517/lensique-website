import React, { useEffect } from 'react';
import './CotizaWhatsAppPage.css';

const WHATSAPP_COTIZA_URL =
  'https://wa.me/523316929111?text=Hola%2C%20quiero%20cotizar%20mis%20lentes';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/%C3%93ptica+Lensique/@20.6662272,-103.4069055,981m/data=!3m1!1e3!4m6!3m5!1s0x8428af9d3c6568e9:0x7110d24fa99f3680!8m2!3d20.6662272!4d-103.4043306!16s%2Fg%2F11yg0p0y92';

interface CotizaWhatsAppPageProps {
  onNavigateHome?: () => void;
}

export const CotizaWhatsAppPage: React.FC<CotizaWhatsAppPageProps> = ({ onNavigateHome }) => {
  useEffect(() => {
    document.title = 'Cotiza tus lentes por WhatsApp | Óptica Lensique';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Cotiza tus lentes por WhatsApp en Óptica Lensique Zapopan. Mándanos tu receta y te decimos el precio el mismo día.'
      );
    }

    // Ensure GA4 script loads immediately on this Google Ads landing page so fast taps are measured
    if (typeof window !== 'undefined' && typeof (window as any).loadDeferredAnalytics === 'function') {
      (window as any).loadDeferredAnalytics();
    }
  }, []);

  const handleWhatsAppClick = () => {
    if (typeof window !== 'undefined') {
      if (typeof (window as any).loadDeferredAnalytics === 'function') {
        (window as any).loadDeferredAnalytics();
      }
      if (typeof (window as any).gtag === 'function') {
        (window as any).gtag('event', 'contacto_whatsapp', {
          origen: 'landing_cotiza',
          pagina: window.location.pathname
        });
      }
      if (typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'Lead');
      }
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  const homeHref = typeof window !== 'undefined' ? `/${window.location.search || ''}` : '/';

  return (
    <div className="cotiza-wa-page">
      <header className="cotiza-wa-header">
        <a
          href={homeHref}
          onClick={handleLogoClick}
          className="cotiza-wa-logo-link"
          aria-label="Ir al inicio - Óptica Lensique"
        >
          <img
            src="/logo.webp"
            alt="Óptica Lensique"
            className="cotiza-wa-logo"
            width="126"
            height="24"
            decoding="async"
          />
        </a>
      </header>

      <main className="cotiza-wa-main">
        <h1 className="cotiza-wa-title">Cotiza tus lentes por WhatsApp</h1>
        <p className="cotiza-wa-subtitle">
          Mándanos tu receta y te decimos el precio el mismo día.
        </p>

        <a
          href={WHATSAPP_COTIZA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="cotiza-wa-cta"
          data-wa-tracked="true"
          data-wa-origen="landing_cotiza"
          onClick={handleWhatsAppClick}
        >
          <svg
            viewBox="0 0 448 512"
            width="22"
            height="22"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <path
              fill="currentColor"
              d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.4 69.4 26.5 106.3 26.5h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.3-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.4-8.6-44.6-27.4-16.4-14.7-27.5-32.8-30.7-38.4-3.2-5.6-.3-8.6 2.5-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.5 5.5-9.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
            />
          </svg>
          <span>Escribir por WhatsApp</span>
        </a>

        <ul className="cotiza-wa-signals">
          <li>Examen de vista sin costo al comprar tus lentes</li>
          <li>Lo realiza un oftalmólogo certificado</li>
          <li>Óptica en Chapalita, Zapopan — con estacionamiento</li>
        </ul>

        <div className="cotiza-wa-location">
          <p className="cotiza-wa-address">
            ¿Prefieres venir?{' '}
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="cotiza-wa-maps-link"
            >
              Av. Guadalupe 1296, Jardines de San Ignacio
            </a>
          </p>
          <p className="cotiza-wa-hours">
            Lunes a viernes 10:00 a 20:00 · Sábados 10:00 a 18:00
          </p>
        </div>
      </main>
    </div>
  );
};

export default CotizaWhatsAppPage;
