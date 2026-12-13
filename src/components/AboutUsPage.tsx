import React from 'react';
import './AboutUsPage.css';

import clinicWideImg from '../assets/DSC00118.jpg';
import storeShowroomImg from '../assets/store_showroom.jpg';
import slitLampExamImg from '../assets/slit_lamp_exam.jpg';
import waitingRoomImg from '../assets/waiting_room.jpg';
import framesDisplayImg from '../assets/frames_display.jpg';
import cv7600Img from '../assets/cv7600_phoropter.jpg';
import hallwayGardenImg from '../assets/hallway_garden.jpg';
import storeFacadeImg from '../assets/store_facade.jpg';
import micasImg from '../assets/DSC09710.jpg';

interface AboutUsPageProps {
  onOpenBooking: (serviceName?: string) => void;
  onOpenCatalog: (filter?: string) => void;
  contactWhatsapp?: string;
  contactLocation?: string;
  aboutTitle?: string;
  aboutText?: string;
}

export const AboutUsPage: React.FC<AboutUsPageProps> = ({
  onOpenBooking,
  onOpenCatalog,
  contactWhatsapp = '523316929111',
  contactLocation = 'Av. Guadalupe 1296, Jardines de San Ignacio, 45040 Zapopan, Jal.',
  aboutTitle = 'Nuestra Pasión es tu Visión',
  aboutText = 'En Óptica Lensique combinamos precisión clínica con una selección cuidada de armazones de diseño. Nacimos en Zapopan para ofrecer un espacio moderno, cercano y transparente donde cuidar tu vista sea cómodo y personalizado.'
}) => {
  const cleanWa = contactWhatsapp.replace(/\D/g, '');
  const displayPhone = cleanWa.endsWith('3316929111') ? '33 1692 9111' : contactWhatsapp;
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent('Hola, me gustaría conocer más sobre sus servicios en Óptica Lensique.')}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactLocation)}`;

  return (
    <div className="about-page-wrapper">
      {/* 1. Hero Editorial 50/50 de borde a borde */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="about-hero-inner">
            <span className="about-eyebrow">Conoce Óptica Lensique · Zapopan, Jal.</span>
            <h1 className="about-hero-title">{aboutTitle}</h1>
            <p className="about-hero-text">{aboutText}</p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="about-btn-primary"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                Agendar examen de vista
              </button>
              <button
                type="button"
                className="about-text-link-btn"
                onClick={() => onOpenCatalog('Todas')}
              >
                Explorar armazones
              </button>
            </div>
          </div>
        </div>

        <div className="about-hero-media" data-photo-slot="nosotros-hero-fachada">
          <img
            src={storeFacadeImg}
            alt="Fachada de Óptica Lensique en Zapopan"
            width="1024"
            height="683"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </section>

      {/* 2. Galería de Instalaciones — Fotografías reales pegadas de borde a borde (gap: 0) */}
      <section className="about-gallery-section">
        <div className="about-section-header">
          <span className="about-eyebrow">Nuestra casa de visión</span>
          <h2 className="about-section-title">Conoce nuestros espacios</h2>
          <p className="about-section-subtitle">
            Diseñamos cada rincón para tu comodidad: un consultorio equipado para cuidar tu vista y una óptica donde elegir tus lentes se siente sin prisas.
          </p>
        </div>

        {/* Destacado 50/50: Consultorio Principal */}
        <div className="about-feature-split">
          <div className="about-feature-media" data-photo-slot="nosotros-consultorio">
            <img
              src={clinicWideImg}
              alt="Consultorio privado y examen de la vista en Óptica Lensique"
              width="1024"
              height="683"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="about-feature-body">
            <div className="about-feature-inner">
              <span className="about-eyebrow">Consultorio principal</span>
              <h3 className="about-feature-title">Tu examen de la vista en un espacio privado y tranquilo</h3>
              <p className="about-feature-desc">
                Un entorno cómodo y equipado con tecnología digital para revisar tu graduación y cuidar la salud de tus ojos con total precisión.
              </p>
            </div>
          </div>
        </div>

        {/* Fila de 2 fotos pegadas (50/50) */}
        <div className="about-row-two">
          <div className="about-panel" data-photo-slot="nosotros-showroom">
            <div className="about-panel-media">
              <img
                src={storeShowroomImg}
                alt="Showroom y probadores de armazones en Óptica Lensique"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Showroom y probadores</span>
              <h3>Elige tus armazones con calma y luz natural</h3>
              <p>
                Vitrinas abiertas y asesoría personalizada para encontrar la montura que armoniza con tu rostro y tu rutina.
              </p>
            </div>
          </div>

          <div className="about-panel" data-photo-slot="nosotros-atencion">
            <div className="about-panel-media">
              <img
                src={slitLampExamImg}
                alt="Revisión visual personalizada con especialista en Óptica Lensique"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Atención personalizada</span>
              <h3>Revisión detallada por especialistas certificados</h3>
              <p>
                Evaluamos tu salud ocular, te explicamos cada resultado con claridad y recomendamos la solución visual adecuada.
              </p>
            </div>
          </div>
        </div>

        {/* Fila de 3 fotos pegadas (tríptico) */}
        <div className="about-row-three">
          <div className="about-panel" data-photo-slot="nosotros-recepcion">
            <div className="about-panel-media">
              <img
                src={waitingRoomImg}
                alt="Sala de espera cómoda en Óptica Lensique"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Recepción</span>
              <h3>Una bienvenida cálida y puntual</h3>
              <p>
                Sala tranquila pensada para recibirte a la hora acordada, sin largas esperas.
              </p>
            </div>
          </div>

          <div className="about-panel" data-photo-slot="nosotros-armazones">
            <div className="about-panel-media">
              <img
                src={framesDisplayImg}
                alt="Armazones oftálmicos de calidad en Óptica Lensique"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Armazones seleccionados</span>
              <h3>Materiales ligeros y duraderos</h3>
              <p>
                Acetato pulido, titanio y metales flexibles que se adaptan con naturalidad a tus facciones.
              </p>
            </div>
          </div>

          <div className="about-panel" data-photo-slot="nosotros-foroptero">
            <div className="about-panel-media">
              <img
                src={cv7600Img}
                alt="Foróptero digital CV-7600 en Óptica Lensique"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Graduación digital</span>
              <h3>Medición exacta para tu receta</h3>
              <p>
                Tecnología digital ideal para graduaciones altas, astigmatismo o lentes progresivos.
              </p>
            </div>
          </div>
        </div>

        {/* Fila de 2 fotos pegadas (50/50) */}
        <div className="about-row-two">
          <div className="about-panel" data-photo-slot="nosotros-jardin">
            <div className="about-panel-media">
              <img
                src={hallwayGardenImg}
                alt="Instalaciones con jardín interior en Óptica Lensique"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Nuestras instalaciones</span>
              <h3>Espacios amplios con luz natural</h3>
              <p>
                Diseño arquitectónico con áreas verdes interiores pensado para que cada visita sea relajada.
              </p>
            </div>
          </div>

          <div className="about-panel" data-photo-slot="nosotros-micas">
            <div className="about-panel-media">
              <img
                src={micasImg}
                alt="Micas oftálmicas ZEISS en Óptica Lensique"
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-panel-body">
              <span className="about-eyebrow">Micas oftálmicas</span>
              <h3>Tecnología alemana ZEISS</h3>
              <p>
                Montaje de alta precisión con tratamientos antirreflejantes, filtro de luz azul y protección UV total.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pilares de Confianza — 3 columnas abiertas sin recuadros ni íconos */}
      <section className="about-pillars-section">
        <div className="about-container">
          <div className="about-section-header">
            <span className="about-eyebrow">El estándar Lensique</span>
            <h2 className="about-section-title">Por qué confiar en nosotros</h2>
            <p className="about-section-subtitle">
              Transparencia clínica, respaldo de especialista y acompañamiento real en cada par de lentes.
            </p>
          </div>

          <div className="about-pillars-grid">
            <div className="about-pillar-item">
              <h3>Examen clínico exhaustivo</h3>
              <p>
                Evaluaciones completas con equipo digital para cuidar tanto tu agudeza visual como la salud integral de tus ojos.
              </p>
            </div>

            <div className="about-pillar-item">
              <h3>Garantía real de adaptación</h3>
              <p>
                Si percibes cualquier incomodidad con tu graduación o progresivos, te acompañamos y ajustamos tus micas hasta lograr total confort.
              </p>
            </div>

            <div className="about-pillar-item">
              <h3>Asesoría de imagen y ajuste</h3>
              <p>
                Elegimos el armazón adecuado a tus facciones, puente nasal, tipo de mica y ritmo diario.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Ubicación y Visita — Split 50/50 de borde a borde, sin recuadros ni íconos */}
      <section className="about-location-section">
        <div className="about-location-grid">
          <div className="about-location-info">
            <div className="about-location-inner">
              <span className="about-eyebrow">Visítanos</span>
              <h2 className="about-location-title">Te esperamos en Chapalita, Zapopan</h2>
              <p className="about-location-lead">
                Ven a conocer nuestras instalaciones, pruébate armazones sin prisas y realiza tu examen de la vista.
              </p>

              <div className="about-loc-list">
                <div>
                  <div className="about-loc-label">Dirección</div>
                  <div className="about-loc-value">{contactLocation}</div>
                </div>
                <div>
                  <div className="about-loc-label">Horarios de atención</div>
                  <div className="about-loc-value">Lunes a viernes 10:00 a 20:00 · Sábados 10:00 a 18:00</div>
                </div>
                <div>
                  <div className="about-loc-label">WhatsApp y citas</div>
                  <div className="about-loc-value">{displayPhone}</div>
                </div>
              </div>

              <div className="about-location-actions">
                <button
                  type="button"
                  className="about-btn-primary"
                  onClick={() => onOpenBooking('Examen de la Vista')}
                >
                  Agendar cita
                </button>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-text-link"
                >
                  Escribir por WhatsApp
                </a>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-text-link"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="about-location-map">
            <iframe
              title="Ubicación Óptica Lensique en Zapopan"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.284305786377!2d-103.40742122475355!3d20.65803278090001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ad02cb11b1db%3A0xe74adfcbe3f345c5!2sAv.%20Guadalupe%201296%2C%20Jardines%20de%20San%20Ignacio%2C%2045040%20Zapopan%2C%20Jal.!5e0!3m2!1ses-419!2smx!4v1700000000000!5m2!1ses-419!2smx"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 5. Banda Final CTA — Navy sólido de borde a borde */}
      <section className="about-cta-band">
        <div className="about-cta-inner">
          <h2 className="about-cta-title">Cuidamos tu vista con precisión clínica</h2>
          <p className="about-cta-text">
            Agenda tu examen de la vista en Zapopan o explora nuestro catálogo en línea con envío a todo México.
          </p>
          <div className="about-cta-actions">
            <button
              type="button"
              className="about-cta-btn-cream"
              onClick={() => onOpenBooking('Examen de la Vista')}
            >
              Agendar mi cita en Lensique
            </button>
            <button
              type="button"
              className="about-cta-link-light"
              onClick={() => onOpenCatalog('Todas')}
            >
              Explorar catálogo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
