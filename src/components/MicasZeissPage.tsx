import React, { useState, useEffect, useRef } from 'react';
import './MicasZeissPage.css';

import zeissLogo from '../assets/zeiss_logo.png';
import imgBlueGuard from '../assets/zeiss/blueguard.jpg';
import imgPhotoFusion from '../assets/zeiss/photofusion.jpg';
import imgDuraVision from '../assets/zeiss/duravision.jpg';
import imgSmartLife from '../assets/zeiss/zeiss_smartlife_progresivos.jpg';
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

  return (
    <div className="micas-zeiss-page">
      <div className="mz-hero">
        <div className="mz-hero-inner">
          <img className="mz-zl" src={zeissLogo} alt="ZEISS" />
          <h1>Micas ZEISS en Zapopan</h1>
          <p>Precisión óptica alemana con antirreflejante, filtro azul y diseño progresivo personalizado.</p>
          <div className="mz-hero-cta">
            <a
              href="#cotizador-micas"
              onClick={(e) => {
                e.preventDefault();
                scrollToCotizador();
              }}
            >
              Elegir mis micas
            </a>
          </div>
        </div>
      </div>

      <div className="mz-wrap">
        <div className="mz-lead">
          <div className="mz-k">Tecnología ZEISS</div>
          <h2>Elige la mica según tu día a día</h2>
        </div>

        <div className="mz-grid">
          <div className="mz-card" data-photo-slot="micas-zeiss-01">
            <div className="mz-imgwrap">
              <img src={imgBlueGuard} alt="ZEISS BlueGuard" loading="lazy" />
            </div>
            <div className="mz-cbody">
              <h3 className="mz-ct">ZEISS BlueGuard</h3>
              <p className="mz-cb">Filtra luz azul de pantallas para reducir fatiga visual.</p>
            </div>
          </div>

          <div className="mz-card" data-photo-slot="micas-zeiss-02">
            <div className="mz-imgwrap">
              <img src={imgPhotoFusion} alt="ZEISS PhotoFusion X" loading="lazy" />
            </div>
            <div className="mz-cbody">
              <h3 className="mz-ct">ZEISS PhotoFusion X</h3>
              <p className="mz-cb">Se oscurece al sol y se aclara rápido en interiores.</p>
            </div>
          </div>

          <div className="mz-card" data-photo-slot="micas-zeiss-03">
            <div className="mz-imgwrap">
              <img src={imgDuraVision} alt="ZEISS DuraVision" loading="lazy" />
            </div>
            <div className="mz-cbody">
              <h3 className="mz-ct">ZEISS DuraVision</h3>
              <p className="mz-cb">Antirreflejante de alta nitidez y mayor resistencia.</p>
            </div>
          </div>

          <div className="mz-card" data-photo-slot="micas-zeiss-04">
            <div className="mz-imgwrap">
              <img src={imgSmartLife} alt="ZEISS Progresivo" loading="lazy" />
            </div>
            <div className="mz-cbody">
              <h3 className="mz-ct">ZEISS Progresivo</h3>
              <p className="mz-cb">Enfoque continuo de lejos, computadora y lectura.</p>
            </div>
          </div>

          <div className="mz-card" data-photo-slot="micas-zeiss-05">
            <div className="mz-imgwrap">
              <img src={imgUVProtect} alt="ZEISS UVProtect" loading="lazy" />
            </div>
            <div className="mz-cbody">
              <h3 className="mz-ct">ZEISS UVProtect</h3>
              <p className="mz-cb">Protección UV total incluso en lentes transparentes.</p>
            </div>
          </div>
        </div>

        {/* Disciplined 3-Column Selection Guide */}
        <section className="mz-guide-section">
          <div className="mz-lead">
            <div className="mz-k">Guía rápida</div>
            <h2>¿Qué tipo de mica necesitas?</h2>
          </div>
          <div className="mz-guide-grid">
            <div className="mz-guide-item">
              <h3>Micas monofocales</h3>
              <p>Una sola distancia de enfoque para miopía, astigmatismo o hipermetropía.</p>
            </div>
            <div className="mz-guide-item">
              <h3>Micas progresivas</h3>
              <p>Transición suave de lejos, intermedia y cerca sin líneas visibles.</p>
            </div>
            <div className="mz-guide-item">
              <h3>Tratamientos antirreflejantes</h3>
              <p>Eliminan reflejos nocturnos y repelen polvo y agua al limpiar.</p>
            </div>
          </div>
        </section>

        <div className="mz-note">
          Imágenes y marca ZEISS usadas con autorización. © Carl Zeiss. Lensique es distribuidor autorizado de lentes oftálmicos Carl Zeiss Vision en México.
        </div>
      </div>

      {/* Cotizador de Micas Interactivo (Funcionalidad 100% intacta) */}
      <section id="cotizador-micas" className="mz-cotizador-section">
        <div className="mz-cotizador-header">
          <div className="mz-k">Cotizador interactivo</div>
          <h2 className="mz-cotizador-title">Cotiza tus micas en menos de un minuto</h2>
          <p className="mz-cotizador-sub">
            Calcula tus micas monofocales o progresivas ZEISS según tu graduación.
          </p>
        </div>
        <div
          className="mz-cotizador-iframe-wrap"
          style={{ height: iframeHeight ? `${iframeHeight}px` : undefined }}
        >
          <iframe
            ref={iframeRef}
            onLoad={handleIframeLoad}
            src={`/asesor_zeiss.html?v=2.0.0${typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tipo') ? `&initialType=${encodeURIComponent(new URLSearchParams(window.location.search).get('tipo')!)}` : ''}${typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('montaje') ? `&montaje=${encodeURIComponent(new URLSearchParams(window.location.search).get('montaje')!)}` : ''}`}
            title="Asesor Visual ZEISS · Cotizador de Micas"
            className="mz-cotizador-iframe"
          />
        </div>
      </section>
    </div>
  );
};
