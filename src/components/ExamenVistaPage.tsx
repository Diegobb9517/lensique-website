import React, { useEffect } from 'react';
import './ExamenVistaPage.css';
import heroExamImg from '../assets/phoropter_chart.jpg';
import cv7600Img from '../assets/cv7600_phoropter.jpg';
import clinicRoomImg from '../assets/clinic-room.jpg';
import slitLampImg from '../assets/slit_lamp_exam.jpg';
import framesDisplayImg from '../assets/frames_display.jpg';
import zeissMicasImg from '../assets/DSC09710.jpg';
import contactLensHeroImg from '../assets/contact_lens/hero.webp';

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
  onOpenCotizador,
  contactWhatsapp = '+52 33 1692 9111',
  contactLocation = 'Av. Guadalupe 1296, Jardines de San Ignacio, 45040 Zapopan, Jal.'
}) => {
  useEffect(() => {
    document.title = 'Examen de la vista en Zapopan y Guadalajara | Óptica Lensique';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const cleanPhone = (contactWhatsapp || '523316929111').replace(/\D/g, '');
  const displayPhone = cleanPhone.endsWith('3316929111') ? '33 1692 9111' : contactWhatsapp;

  return (
    <div className="examen-page-wrapper">
      {/* 1. Hero Editorial — Split 50/50 de borde a borde con foto real, 1 CTA + enlace */}
      <section className="examen-hero">
        <div className="examen-hero-content">
          <div className="examen-hero-inner">
            <span className="examen-hero-eyebrow">Salud visual · Zapopan y Guadalajara</span>
            <h1 className="examen-hero-title">Examen de la vista en Zapopan</h1>
            <p className="examen-hero-text">
              Evaluación clínica integral en Chapalita con tecnología diagnóstica digital y respaldo de oftalmólogo, para obtener tu graduación exacta.
            </p>
            <div className="examen-hero-actions">
              <button
                className="examen-btn-primary"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                Agendar mi examen
              </button>
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent('Hola, me gustaría agendar un examen de la vista en Óptica Lensique')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="examen-hero-link"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="examen-hero-media" data-photo-slot="examen-hero">
          <img
            src={heroExamImg}
            alt="Foróptero y cartilla de examen de la vista en Óptica Lensique Zapopan"
            width="1024"
            height="685"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      {/* 2. Key Pillars Bar — Franja editorial sin íconos ni recuadros */}
      <div className="examen-pillars-bar">
        <div className="examen-pillars-grid">
          <div className="examen-pillar-item">
            <div className="examen-pillar-title">Atención por especialista</div>
            <div className="examen-pillar-desc">Respaldo clínico de oftalmólogo.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-title">Tecnología CV-7600</div>
            <div className="examen-pillar-desc">Foróptero digital de alta precisión.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-title">Garantía de adaptación</div>
            <div className="examen-pillar-desc">Ajuste fino para tus nuevas micas.</div>
          </div>
          <div className="examen-pillar-item">
            <div className="examen-pillar-title">Rápido y preciso</div>
            <div className="examen-pillar-desc">Evaluación en 10 a 15 minutos.</div>
          </div>
        </div>
      </div>

      {/* 3. What includes */}
      <section className="examen-section">
        <div className="examen-section-header">
          <span className="examen-section-eyebrow">Diagnóstico integral</span>
          <h2 className="examen-section-title">¿Qué incluye tu examen de la vista en Lensique?</h2>
          <p className="examen-section-subtitle">
            Un examen visual profesional va mucho más allá de leer letras en una cartilla. 
            Realizamos una valoración clínica completa para cuidar tu salud visual y tu rendimiento diario.
          </p>
        </div>

        <div className="examen-steps-grid">
          <div className="examen-step-card">
            <h3 className="examen-step-title">Refracción computarizada</h3>
            <p className="examen-step-desc">
              Medición digital milimétrica de miopía, astigmatismo, hipermetropía o presbicia.
            </p>
          </div>

          <div className="examen-step-card">
            <h3 className="examen-step-title">Foróptero digital CV-7600</h3>
            <p className="examen-step-desc">
              Alternamos graduaciones al instante para lograr máxima nitidez sin fatiga visual.
            </p>
          </div>

          <div className="examen-step-card">
            <h3 className="examen-step-title">Agudeza y balance binocular</h3>
            <p className="examen-step-desc">
              Evaluamos visión lejana, computadora y lectura para que ambos ojos trabajen en armonía.
            </p>
          </div>

          <div className="examen-step-card">
            <h3 className="examen-step-title">Asesoría óptica personalizada</h3>
            <p className="examen-step-desc">
              Te recomendamos las micas ZEISS o lentes de contacto ideales para tu rutina diaria.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Frequency by Age */}
      <section className="examen-freq-bg">
        <div className="examen-section">
          <div className="examen-section-header">
            <span className="examen-section-eyebrow">Prevención y cuidado</span>
            <h2 className="examen-section-title">¿Cada cuánto debes realizarte un examen de la vista?</h2>
            <p className="examen-section-subtitle">
              La visión cambia de manera gradual. Un chequeo oportuno previene dolores de cabeza, fatiga visual y deterioro no detectado.
            </p>
          </div>

          <div className="examen-freq-grid">
            <div className="examen-freq-card">
              <span className="examen-freq-tag">Niños y jóvenes · Hasta 17 años</span>
              <div className="examen-freq-cadence">Cada año</div>
              <h3 className="examen-freq-title">Desarrollo visual y aprendizaje</h3>
              <p className="examen-freq-text">
                El 80% del aprendizaje infantil entra por la vista. Una revisión anual detecta a tiempo miopía, astigmatismo y fatiga escolar.
              </p>
            </div>

            <div className="examen-freq-card">
              <span className="examen-freq-tag">Adultos · 18 a 39 años</span>
              <div className="examen-freq-cadence">Cada 1 a 2 años</div>
              <h3 className="examen-freq-title">Trabajo digital y pantallas</h3>
              <p className="examen-freq-text">
                Clave si pasas más de 6 horas frente a computadora o celular. Monitoreamos fatiga visual, resequedad y cambios de graduación.
              </p>
            </div>

            <div className="examen-freq-card">
              <span className="examen-freq-tag">A partir de los 40 años</span>
              <div className="examen-freq-cadence">Cada año</div>
              <h3 className="examen-freq-title">Presbicia y salud preventiva</h3>
              <p className="examen-freq-text">
                El cristalino pierde flexibilidad natural para enfocar de cerca. Evaluamos tu salud ocular y soluciones progresivas a medida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Technology & Clinic — Galería editorial de borde a borde, sin recuadros */}
      <section className="examen-tech-section">
        <div className="examen-tech-header">
          <span className="examen-section-eyebrow">Precisión e Innovación</span>
          <h2 className="examen-section-title">Equipo de alta precisión en nuestro consultorio</h2>
          <p className="examen-section-subtitle">
            Tecnología óptica avanzada y atención cercana para lograr una graduación exacta desde el primer día.
          </p>
        </div>

        <div className="examen-tech-grid">
          <div className="examen-tech-card" data-photo-slot="examen-equipo-foroptero">
            <div className="examen-tech-imgwrap">
              <img src={cv7600Img} alt="Foróptero digital CV-7600 en Óptica Lensique" loading="lazy" decoding="async" width="640" height="480" />
            </div>
            <div className="examen-tech-body">
              <h3 className="examen-tech-name">Foróptero digital CV-7600</h3>
              <p className="examen-tech-desc">
                Cambio computarizado de lentes en milisegundos para comparar graduaciones sin dudas ni fatiga.
              </p>
            </div>
          </div>

          <div className="examen-tech-card" data-photo-slot="examen-equipo-consultorio">
            <div className="examen-tech-imgwrap">
              <img src={clinicRoomImg} alt="Consultorio optométrico en Zapopan Lensique" loading="lazy" decoding="async" width="640" height="480" />
            </div>
            <div className="examen-tech-body">
              <h3 className="examen-tech-name">Consultorio clínico privado</h3>
              <p className="examen-tech-desc">
                Un espacio tranquilo en Zapopan, diseñado para una consulta relajada, sin prisas ni interrupciones.
              </p>
            </div>
          </div>

          <div className="examen-tech-card" data-photo-slot="examen-equipo-biomicroscopia">
            <div className="examen-tech-imgwrap">
              <img src={slitLampImg} alt="Examen con lámpara de hendidura en Lensique" loading="lazy" decoding="async" width="640" height="480" />
            </div>
            <div className="examen-tech-body">
              <h3 className="examen-tech-name">Biomicroscopía ocular</h3>
              <p className="examen-tech-desc">
                Lámpara de hendidura para evaluar con detalle la córnea, la superficie ocular y lentes de contacto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Location & Map — Split editorial 50/50 de borde a borde, sin recuadros ni íconos */}
      <section className="examen-location-section">
        <div className="examen-location-card">
          <div className="examen-location-info">
            <div className="examen-location-inner">
              <span className="examen-location-eyebrow">Ubicación</span>
              <h2 className="examen-location-title">Visítanos en Chapalita, Zapopan</h2>
              <p className="examen-location-lead">
                Consultorio en zona céntrica de Zapopan, con estacionamiento y fácil acceso.
              </p>

              <div className="examen-loc-list">
                <div className="examen-loc-item">
                  <div className="examen-loc-title">Dirección</div>
                  <div className="examen-loc-desc">{contactLocation}</div>
                </div>

                <div className="examen-loc-item">
                  <div className="examen-loc-title">Horarios de atención</div>
                  <div className="examen-loc-desc">
                    Lunes a viernes 10:00 a 20:00 · Sábados 10:00 a 18:00
                  </div>
                </div>

                <div className="examen-loc-item">
                  <div className="examen-loc-title">WhatsApp y citas</div>
                  <div className="examen-loc-desc">{displayPhone}</div>
                </div>
              </div>

              <button
                className="examen-location-cta"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                Agendar cita ahora
              </button>
            </div>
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
      </section>

      {/* 7. Complementa tu visita — Tríptico fotográfico borde a borde, sin recuadros ni íconos */}
      <section className="examen-complement-section">
        <div className="examen-complement-header">
          <span className="examen-complement-eyebrow">Complementa tu visita</span>
          <h2 className="examen-complement-title">Elige la mejor opción para tu visión</h2>
        </div>

        <div className="examen-complement-grid">
          <div className="examen-complement-panel" data-photo-slot="examen-complementa-armazones">
            <div className="examen-complement-media">
              <img
                src={framesDisplayImg}
                alt="Armazones de diseñador en Óptica Lensique"
                loading="lazy"
                decoding="async"
                width="640"
                height="480"
              />
            </div>
            <div className="examen-complement-body">
              <h3 className="examen-complement-name">Armazones de diseñador</h3>
              <p className="examen-complement-desc">
                Monturas ligeras elegidas para equilibrar tus facciones.
              </p>
              <a
                href="/catalogo"
                className="examen-complement-link"
                onClick={(e) => {
                  if (onOpenCatalog) {
                    e.preventDefault();
                    onOpenCatalog();
                  }
                }}
              >
                Explorar catálogo
              </a>
            </div>
          </div>

          <div className="examen-complement-panel" data-photo-slot="examen-complementa-micas">
            <div className="examen-complement-media">
              <img
                src={zeissMicasImg}
                alt="Micas oftálmicas ZEISS en Óptica Lensique"
                loading="lazy"
                decoding="async"
                width="640"
                height="480"
              />
            </div>
            <div className="examen-complement-body">
              <h3 className="examen-complement-name">Micas ZEISS</h3>
              <p className="examen-complement-desc">
                Óptica alemana con antirreflejante, filtro azul y progresivos.
              </p>
              <a
                href="/micas"
                className="examen-complement-link"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState(null, '', '/micas');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Conocer micas ZEISS
              </a>
            </div>
          </div>

          <div className="examen-complement-panel" data-photo-slot="examen-complementa-contacto">
            <div className="examen-complement-media">
              <img
                src={contactLensHeroImg}
                alt="Lentes de contacto originales con adaptación profesional"
                loading="lazy"
                decoding="async"
                width="640"
                height="480"
              />
            </div>
            <div className="examen-complement-body">
              <h3 className="examen-complement-name">Lentes de contacto</h3>
              <p className="examen-complement-desc">
                Marcas originales con adaptación validada por especialista.
              </p>
              <a
                href="/lentes-de-contacto"
                className="examen-complement-link"
                onClick={(e) => {
                  e.preventDefault();
                  window.history.pushState(null, '', '/lentes-de-contacto');
                  window.dispatchEvent(new PopStateEvent('popstate'));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Ver lentes de contacto
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Final CTA Banner — Banda editorial navy de borde a borde, sin degradado ni recuadro */}
      <section className="examen-cta-banner">
        <div className="examen-cta-inner">
          <h2 className="examen-cta-title">Tu salud visual merece la mejor atención</h2>
          <p className="examen-cta-text">
            Agenda tu examen de la vista en Zapopan y obtén una graduación respaldada por especialistas.
          </p>
          <button
            className="examen-cta-btn"
            onClick={() => onOpenBooking('Examen de la Vista')}
          >
            Agendar mi cita en Lensique
          </button>
        </div>
      </section>
    </div>
  );
};

export default ExamenVistaPage;
