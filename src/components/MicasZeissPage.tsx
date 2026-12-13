import React, { useState, useEffect, useRef } from 'react';
import './MicasZeissPage.css';

import zeissLogo from '../assets/zeiss_logo.png';
import heroMicasImg from '../assets/DSC09710.jpg';
import imgBlueGuard from '../assets/zeiss/blueguard.jpg';
import imgPhotoFusion from '../assets/zeiss/photofusion.jpg';
import imgDuraVision from '../assets/zeiss/duravision.jpg';
import imgProgresivo from '../assets/zeiss/zeiss_smartlife_progresivos.jpg';
import imgUVProtect from '../assets/zeiss/uvprotect.jpg';

interface MicasZeissPageProps {
  onSelectArmazones?: () => void;
}

export const MicasZeissPage: React.FC<MicasZeissPageProps> = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Micas ZEISS en Zapopan y Guadalajara | Lentes a tu medida · Lensique';
    function handleMsg(e: MessageEvent) {
      if (e.data && e.data.type === 'lensique-cotizador-resize' && typeof e.data.height === 'number') {
        if (e.data.height > 250) {
          setIframeHeight(e.data.height);
        }
      }
    }
    window.addEventListener('message', handleMsg);
    return () => window.removeEventListener('message', handleMsg);
  }, []);

  const handleIframeLoad = () => {
    try {
      const doc = iframeRef.current?.contentDocument;
      if (doc) {
        const modal = doc.querySelector('.modal');
        const h = modal ? Math.ceil(modal.scrollHeight) : Math.ceil(doc.body.scrollHeight);
        if (h > 250) setIframeHeight(h);
      }
    } catch (_) {}
  };

  const scrollToCotizador = () => {
    const el = document.getElementById('cotizador-micas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goToExamen = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.history.pushState(null, '', '/examen-de-la-vista');
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const iframeSrc = `/asesor_zeiss.html?v=2.1.1${
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tipo')
      ? `&initialType=${encodeURIComponent(new URLSearchParams(window.location.search).get('tipo')!)}`
      : ''
  }${
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('montaje')
      ? `&montaje=${encodeURIComponent(new URLSearchParams(window.location.search).get('montaje')!)}`
      : ''
  }`;

  return (
    <div className="micas-zeiss-page">
      {/* 1. Hero Editorial 50/50 de borde a borde */}
      <section className="mz-hero">
        <div className="mz-hero-content">
          <div className="mz-hero-inner">
            <div className="mz-brand-row">
              <img className="mz-zl" src={zeissLogo} alt="ZEISS" width="28" height="28" />
              <span className="mz-eyebrow">Tecnología óptica alemana · Zapopan</span>
            </div>
            <h1>Micas ZEISS en Zapopan</h1>
            <p className="mz-hero-copy">
              Tratamientos antirreflejantes, protección contra luz azul y micas progresivas personalizadas para una visión nítida y confortable cada día.
            </p>
            <div className="mz-hero-actions">
              <a
                href="#cotizador-micas"
                className="mz-btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToCotizador();
                }}
              >
                Cotizar mis micas
              </a>
              <a href="/examen-de-la-vista" className="mz-text-link" onClick={goToExamen}>
                Agendar examen de la vista
              </a>
            </div>
          </div>
        </div>

        <div className="mz-hero-media" data-photo-slot="micas-hero">
          <img
            src={heroMicasImg}
            alt="Micas oftálmicas ZEISS en Óptica Lensique Zapopan"
            width="800"
            height="600"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      {/* 2. Tecnología ZEISS — Galería editorial de borde a borde (gap: 0, sin recuadros) */}
      <section className="mz-gallery-section">
        <div className="mz-section-header">
          <span className="mz-eyebrow">Tecnología ZEISS</span>
          <h2>Elige la mica según tu día a día</h2>
        </div>

        <div className="mz-container">
          <div className="mz-row-five">
            <div className="mz-panel" data-photo-slot="micas-blueguard">
              <div className="mz-imgwrap">
                <img src={imgBlueGuard} alt="ZEISS BlueGuard" width="320" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="mz-cbody">
                <h3 className="mz-ct">ZEISS BlueGuard</h3>
                <p className="mz-cb">Filtra la luz azul de pantallas para reducir la fatiga visual.</p>
              </div>
            </div>

            <div className="mz-panel" data-photo-slot="micas-photofusion">
              <div className="mz-imgwrap">
                <img src={imgPhotoFusion} alt="ZEISS PhotoFusion X" width="300" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="mz-cbody">
                <h3 className="mz-ct">ZEISS PhotoFusion X</h3>
                <p className="mz-cb">Fotocromático: se oscurece al sol y se aclara en interiores.</p>
              </div>
            </div>

            <div className="mz-panel" data-photo-slot="micas-duravision">
              <div className="mz-imgwrap">
                <img src={imgDuraVision} alt="ZEISS DuraVision" width="320" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="mz-cbody">
                <h3 className="mz-ct">ZEISS DuraVision</h3>
                <p className="mz-cb">Antirreflejante de alta gama: mayor nitidez, menos reflejos y alta resistencia.</p>
              </div>
            </div>

            <div className="mz-panel" data-photo-slot="micas-progresivo">
              <div className="mz-imgwrap">
                <img src={imgProgresivo} alt="ZEISS Progresivo" width="300" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="mz-cbody">
                <h3 className="mz-ct">ZEISS Progresivo</h3>
                <p className="mz-cb">Visión clara a todas las distancias, adaptada a tu rutina diaria.</p>
              </div>
            </div>

            <div className="mz-panel" data-photo-slot="micas-uvprotect">
              <div className="mz-imgwrap">
                <img src={imgUVProtect} alt="ZEISS UVProtect" width="320" height="400" loading="lazy" decoding="async" />
              </div>
              <div className="mz-cbody">
                <h3 className="mz-ct">ZEISS UVProtect</h3>
                <p className="mz-cb">Protección solar UV total integrada en lentes transparentes.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mz-cta-bar">
          <a
            href="#cotizador-micas"
            className="mz-btn-primary"
            onClick={(e) => {
              e.preventDefault();
              scrollToCotizador();
            }}
          >
            Elegir mis micas
          </a>
          <span className="mz-cta-caption">Cotiza tus micas en menos de un minuto con tecnología ZEISS.</span>
        </div>
      </section>

      {/* 3. Guía de Elección — 3 columnas abiertas en crema, sin recuadros */}
      <section className="mz-guide-section">
        <div className="mz-container">
          <div className="mz-section-header">
            <span className="mz-eyebrow">Guía de elección</span>
            <h2>¿Qué tipo de mica necesito para mis lentes?</h2>
          </div>

          <div className="mz-guide-grid">
            <div className="mz-guide-item">
              <h3>Micas monofocales</h3>
              <p>
                Corrigen una sola distancia de enfoque: ideales para miopía, astigmatismo o hipermetropía, de lejos o exclusivamente para lectura.
              </p>
            </div>

            <div className="mz-guide-item">
              <h3>Micas progresivas</h3>
              <p>
                Diseñadas para presbicia a partir de los 40 años. Permiten enfocar de lejos, computadora y lectura en un solo lente sin líneas divisorias.
              </p>
            </div>

            <div className="mz-guide-item">
              <h3>Tratamientos antirreflejantes</h3>
              <p>
                ZEISS DuraVision elimina reflejos molestos de luces nocturnas y pantallas, mejora la transparencia y repele polvo y agua.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Micas progresivas — Columna editorial angosta sin caja */}
      <section className="mz-editorial-section">
        <div className="mz-editorial-inner">
          <span className="mz-eyebrow">Precisión personalizada</span>
          <h2>Micas progresivas ZEISS: visión nítida en todas las distancias</h2>
          <p>
            A diferencia de los bifocales tradicionales con línea visible, las micas progresivas personalizadas ZEISS ofrecen una transición óptica suave entre cada zona de visión. En Óptica Lensique en Zapopan tomamos medidas de centrado y alturas pupilares con precisión digital para una adaptación cómoda desde el primer día.
          </p>
          <p className="mz-note">
            Imágenes y marca ZEISS usadas con autorización. © Carl Zeiss. Lensique es distribuidor autorizado de lentes oftálmicos Carl Zeiss Vision en México.
          </p>
        </div>
      </section>

      {/* 5. Cotizador Interactivo de Micas (100% intacto funcionalmente) */}
      <section id="cotizador-micas" className="mz-cotizador-section">
        <div className="mz-cotizador-header">
          <span className="mz-eyebrow">Cotizador interactivo</span>
          <h2 className="mz-cotizador-title">Cotiza tus micas en menos de un minuto</h2>
          <p className="mz-cotizador-sub">
            Descubre opciones monofocales o progresivas con tecnología ZEISS y calcula el costo exacto según tu receta.
          </p>
        </div>
        <div
          className="mz-cotizador-iframe-wrap"
          style={{ height: iframeHeight ? `${iframeHeight}px` : undefined }}
        >
          <iframe
            ref={iframeRef}
            onLoad={handleIframeLoad}
            src={iframeSrc}
            title="Asesor Visual ZEISS · Cotizador de Micas"
            className="mz-cotizador-iframe"
          />
        </div>
      </section>
    </div>
  );
};
