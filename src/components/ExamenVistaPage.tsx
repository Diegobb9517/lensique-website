import React, { useEffect } from 'react';
import './ExamenVistaPage.css';
import {
  Calendar, ShieldCheck, Eye, Clock, MapPin,
  MessageCircle, Award, Stethoscope,
  Layers, ArrowRight, Glasses, Sparkles
} from 'lucide-react';

import cv7600Img from '../assets/cv-7600.jpg';
import clinicRoomImg from '../assets/clinic-room.jpg';
import slitLampImg from '../assets/slit_lamp_exam.jpg';

interface ExamenVistaPageProps {
  onOpenBooking: (reason?: string) => void;
  onOpenCatalog?: () => void;
  onOpenCotizador?: () => void;
  contactWhatsapp?: string;
  contactLocation?: string;
}

export const ExamenVistaPage: React.FC<ExamenVistaPageProps> = ({
  onOpenBooking,
  onOpenCatalog,
  contactWhatsapp = '+52 33 1692 9111',
  contactLocation = 'Av. Guadalupe 1296, Jardines de San Ignacio, 45040 Zapopan, Jal.'
}) => {
  useEffect(() => {
    document.title = 'Examen de la vista en Zapopan y Guadalajara | Óptica Lensique';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cleanPhone = (contactWhatsapp || '523316929111').replace(/\D/g, '');

  return (
    <div className="examen-page-wrapper">
      {/* 1. Photo-First 50/50 Hero (ONLY Playfair Serif H1 on page) */}
      <section className="examen-hero">
        <div className="examen-hero-split">
          <div className="examen-hero-copy">
            <div className="examen-hero-badge">
              <Stethoscope size={15} aria-hidden="true" />
              <span>Salud visual · Zapopan y Guadalajara</span>
            </div>
            <h1 className="examen-hero-title">Examen de la vista en Zapopan</h1>
            <p className="examen-hero-text">
              Evaluación clínica con tecnología digital y respaldo de oftalmólogo en Chapalita.
            </p>
            <div className="examen-hero-actions">
              <button
                className="examen-btn-primary"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                <Calendar size={17} aria-hidden="true" />
                <span>Agendar mi examen</span>
              </button>
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hola, me gustaría agendar un examen de la vista en Óptica Lensique')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="examen-btn-secondary"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="examen-hero-media" data-photo-slot="examen-hero">
            <img
              src={clinicRoomImg}
              alt="Consultorio clínico de examen de la vista en Óptica Lensique Zapopan"
              width="960"
              height="720"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 2. Disciplined 4-Column Pillars Bar */}
      <div className="examen-pillars-bar">
        <div className="examen-pillars-grid">
          <div className="examen-pillar-item">
            <div className="examen-pillar-icon"><Award size={20} aria-hidden="true" /></div>
            <div className="examen-pillar-title">Respaldo oftalmológico</div>
            <div className="examen-pillar-desc">Valoración personalizada por especialista.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-icon"><Sparkles size={20} aria-hidden="true" /></div>
            <div className="examen-pillar-title">Tecnología CV-7600</div>
            <div className="examen-pillar-desc">Graduación digital exacta sin fatiga visual.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-icon"><ShieldCheck size={20} aria-hidden="true" /></div>
            <div className="examen-pillar-title">Garantía de adaptación</div>
            <div className="examen-pillar-desc">Ajuste preciso en micas y lentes de contacto.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-icon"><Clock size={20} aria-hidden="true" /></div>
            <div className="examen-pillar-title">En 10 a 15 minutos</div>
            <div className="examen-pillar-desc">Evaluación ágil y puntual, sin esperas.</div>
          </div>
        </div>
      </div>

      {/* 3. Disciplined 4-Column Process Grid */}
      <section className="examen-section">
        <div className="examen-section-header">
          <span className="examen-section-eyebrow">Diagnóstico integral</span>
          <h2 className="examen-section-title">¿Qué incluye tu examen en Lensique?</h2>
          <p className="examen-section-subtitle">
            Cuatro etapas clínicas precisas en 10 a 15 minutos.
          </p>
        </div>

        <div className="examen-steps-grid">
          <div className="examen-step-card">
            <span className="examen-step-number">01</span>
            <h3 className="examen-step-title">Refracción computarizada</h3>
            <p className="examen-step-desc">
              Medición digital de miopía, astigmatismo, hipermetropía y presbicia.
            </p>
          </div>

          <div className="examen-step-card">
            <span className="examen-step-number">02</span>
            <h3 className="examen-step-title">Foróptero digital CV-7600</h3>
            <p className="examen-step-desc">
              Cambio instantáneo de graduaciones para máxima nitidez sin cansancio.
            </p>
          </div>

          <div className="examen-step-card">
            <span className="examen-step-number">03</span>
            <h3 className="examen-step-title">Balance binocular</h3>
            <p className="examen-step-desc">
              Ajuste de visión lejana, intermedia y lectura en perfecta armonía.
            </p>
          </div>

          <div className="examen-step-card">
            <span className="examen-step-number">04</span>
            <h3 className="examen-step-title">Asesoría óptica</h3>
            <p className="examen-step-desc">
              Recomendación clara de micas ZEISS o lentes de contacto para tu rutina.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Equipment & Clinic Uniform 3-Column Photo Grid */}
      <section className="examen-freq-bg">
        <div className="examen-section">
          <div className="examen-section-header">
            <span className="examen-section-eyebrow">Consultorio y tecnología</span>
            <h2 className="examen-section-title">Equipo de alta precisión</h2>
            <p className="examen-section-subtitle">
              Tecnología diagnóstica moderna en un espacio privado en Chapalita.
            </p>
          </div>

          <div className="examen-tech-grid">
            <div className="examen-tech-card" data-photo-slot="examen-equipo-01">
              <div className="examen-tech-imgwrap">
                <img src={cv7600Img} alt="Foróptero digital CV-7600 en Óptica Lensique" loading="lazy" decoding="async" width="480" height="360" />
              </div>
              <div className="examen-tech-body">
                <h3 className="examen-tech-name">Foróptero digital CV-7600</h3>
                <p className="examen-tech-desc">
                  Comparación digital milimétrica para definir tu graduación exacta.
                </p>
              </div>
            </div>

            <div className="examen-tech-card" data-photo-slot="examen-equipo-02">
              <div className="examen-tech-imgwrap">
                <img src={clinicRoomImg} alt="Consultorio optométrico en Zapopan Lensique" loading="lazy" decoding="async" width="480" height="360" />
              </div>
              <div className="examen-tech-body">
                <h3 className="examen-tech-name">Consultorio clínico privado</h3>
                <p className="examen-tech-desc">
                  Espacio tranquilo en Zapopan para revisarte sin prisas.
                </p>
              </div>
            </div>

            <div className="examen-tech-card" data-photo-slot="examen-equipo-03">
              <div className="examen-tech-imgwrap">
                <img src={slitLampImg} alt="Examen con lámpara de hendidura en Lensique" loading="lazy" decoding="async" width="480" height="360" />
              </div>
              <div className="examen-tech-body">
                <h3 className="examen-tech-name">Biomicroscopía ocular</h3>
                <p className="examen-tech-desc">
                  Lámpara de hendidura para evaluar salud corneal y lágrima.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Frequency by Age — Disciplined 3-Column Grid */}
      <section className="examen-section">
        <div className="examen-section-header">
          <span className="examen-section-eyebrow">Prevención visual</span>
          <h2 className="examen-section-title">¿Cada cuánto revisar tu vista?</h2>
          <p className="examen-section-subtitle">
            Una revisión periódica previene fatiga visual y cambios no detectados.
          </p>
        </div>

        <div className="examen-freq-grid">
          <div className="examen-freq-card">
            <span className="examen-freq-tag">Hasta 17 años</span>
            <h3 className="examen-freq-title">Cada año</h3>
            <p className="examen-freq-text">
              Monitoreo de desarrollo visual, miopía y enfoque escolar.
            </p>
          </div>

          <div className="examen-freq-card">
            <span className="examen-freq-tag">18 a 39 años</span>
            <h3 className="examen-freq-title">Cada 1 a 2 años</h3>
            <p className="examen-freq-text">
              Control de fatiga digital, resequedad y ajustes de graduación.
            </p>
          </div>

          <div className="examen-freq-card">
            <span className="examen-freq-tag">40 años en adelante</span>
            <h3 className="examen-freq-title">Cada año</h3>
            <p className="examen-freq-text">
              Detección oportuna de presbicia y salud ocular preventiva.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Location & Map 50/50 Split */}
      <section className="examen-freq-bg">
        <div className="examen-section">
          <div className="examen-location-card">
            <div className="examen-location-info">
              <span className="examen-section-eyebrow">Ubicación</span>
              <h2 className="examen-section-title" style={{ textAlign: 'left', marginBottom: '12px' }}>
                Visítanos en Chapalita, Zapopan
              </h2>
              <p className="examen-section-subtitle" style={{ textAlign: 'left', marginBottom: '28px' }}>
                Fácil acceso y estacionamiento cercano en Jardines de San Ignacio.
              </p>

              <div className="examen-loc-item">
                <div className="examen-loc-icon"><MapPin size={18} aria-hidden="true" /></div>
                <div>
                  <div className="examen-loc-title">Dirección</div>
                  <div className="examen-loc-desc">{contactLocation}</div>
                </div>
              </div>

              <div className="examen-loc-item">
                <div className="examen-loc-icon"><Clock size={18} aria-hidden="true" /></div>
                <div>
                  <div className="examen-loc-title">Horarios</div>
                  <div className="examen-loc-desc">
                    Lunes a viernes: 10:00 AM – 8:00 PM · Sábados: 10:00 AM – 5:00 PM
                  </div>
                </div>
              </div>

              <div className="examen-loc-item">
                <div className="examen-loc-icon"><MessageCircle size={18} aria-hidden="true" /></div>
                <div>
                  <div className="examen-loc-title">WhatsApp y citas</div>
                  <div className="examen-loc-desc">{contactWhatsapp}</div>
                </div>
              </div>

              <button
                className="examen-btn-primary"
                onClick={() => onOpenBooking('Examen de la Vista')}
                style={{ marginTop: '8px', alignSelf: 'flex-start' }}
              >
                <Calendar size={17} aria-hidden="true" />
                <span>Agendar cita ahora</span>
              </button>
            </div>

            <div className="examen-map-wrap">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.3776262453664!2d-103.4009712850734!3d20.65431698620248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ae7d4a46a489%3A0x6b8f75c6c06b29f!2sAv.%20Guadalupe%201296%2C%20Chapalita%2C%2044500%20Guadalajara%2C%20Jal.%2C%20Mexico!5e0!3m2!1sen!2sus!4v1711949100000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="examen-map-frame"
                title="Ubicación de Óptica Lensique en Zapopan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Cross-linking — Disciplined 3-Column Grid */}
      <section className="examen-section">
        <div className="examen-section-header">
          <span className="examen-section-eyebrow">Complementa tu visita</span>
          <h2 className="examen-section-title">Elige tu siguiente paso</h2>
        </div>

        <div className="examen-cross-grid">
          <div className="examen-cross-item">
            <Glasses size={22} className="examen-cross-icon" aria-hidden="true" />
            <h3 className="examen-cross-title">Armazones de diseñador</h3>
            <p className="examen-cross-desc">
              Modelos ligeros seleccionados para equilibrar tus facciones.
            </p>
            <a
              href="/catalogo"
              className="examen-cross-link"
              onClick={(e) => {
                if (onOpenCatalog) {
                  e.preventDefault();
                  onOpenCatalog();
                }
              }}
            >
              <span>Explorar catálogo</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="examen-cross-item">
            <Layers size={22} className="examen-cross-icon" aria-hidden="true" />
            <h3 className="examen-cross-title">Micas ZEISS</h3>
            <p className="examen-cross-desc">
              Tecnología óptica alemana con antirreflejante y filtro azul.
            </p>
            <a
              href="/micas"
              className="examen-cross-link"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/micas');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Conocer micas ZEISS</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="examen-cross-item">
            <Eye size={22} className="examen-cross-icon" aria-hidden="true" />
            <h3 className="examen-cross-title">Lentes de contacto</h3>
            <p className="examen-cross-desc">
              Marcas originales con adaptación validada por especialista.
            </p>
            <a
              href="/lentes-de-contacto"
              className="examen-cross-link"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/lentes-de-contacto');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Ver lentes de contacto</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 8. Final CTA Banner */}
      <section className="examen-cta-banner">
        <h2 className="examen-cta-title">¿Listo para ver con total nitidez?</h2>
        <p className="examen-cta-text">
          Agenda tu examen de la vista en Chapalita, Zapopan con tecnología digital.
        </p>
        <button
          className="examen-cta-btn"
          onClick={() => onOpenBooking('Examen de la Vista')}
        >
          <Calendar size={18} aria-hidden="true" />
          <span>Agendar mi examen</span>
        </button>
      </section>
    </div>
  );
};
