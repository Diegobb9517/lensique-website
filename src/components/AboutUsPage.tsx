import React from 'react';
import { MapPin, Clock, ShieldCheck, Eye, Sparkles, ArrowRight, Calendar, MessageCircle } from 'lucide-react';
import './AboutUsPage.css';

import clinicWideImg from '../assets/DSC00118.jpg';
import storeShowroomImg from '../assets/store_showroom.jpg';
import slitLampExamImg from '../assets/slit_lamp_exam.jpg';
import waitingRoomImg from '../assets/waiting_room.jpg';
import framesDisplayImg from '../assets/frames_display.jpg';
import cv7600Img from '../assets/cv7600_phoropter.jpg';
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
  aboutTitle = 'Nuestra pasión es tu visión',
  aboutText = 'Cuidado clínico de tu vista y armazones de diseño seleccionados con precisión en Chapalita, Zapopan.'
}) => {
  const cleanWa = contactWhatsapp.replace(/\D/g, '');
  const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent('Hola, me gustaría conocer más sobre sus servicios en Óptica Lensique.')}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contactLocation)}`;

  const spaces = [
    {
      slot: 'nosotros-espacio-01',
      img: storeShowroomImg,
      alt: 'Showroom y probadores de armazones en Óptica Lensique',
      tag: 'Showroom',
      title: 'Probadores con luz natural',
      desc: 'Vitrinas abiertas y asesoría personalizada sin prisas.'
    },
    {
      slot: 'nosotros-espacio-02',
      img: slitLampExamImg,
      alt: 'Revisión visual personalizada con especialista en Óptica Lensique',
      tag: 'Atención clínica',
      title: 'Valoración por especialista',
      desc: 'Diagnóstico visual respaldado por oftalmólogo certificado.'
    },
    {
      slot: 'nosotros-espacio-03',
      img: waitingRoomImg,
      alt: 'Sala de espera cómoda en Óptica Lensique',
      tag: 'Recepción',
      title: 'Bienvenida puntual',
      desc: 'Un espacio sereno para recibirte a tu hora agendada.'
    },
    {
      slot: 'nosotros-espacio-04',
      img: framesDisplayImg,
      alt: 'Armazones oftálmicos de calidad en Óptica Lensique',
      tag: 'Armazones',
      title: 'Acetato pulido y titanio',
      desc: 'Monturas ligeras elegidas por balance y durabilidad.'
    },
    {
      slot: 'nosotros-espacio-05',
      img: cv7600Img,
      alt: 'Tecnología de graduación digital en Óptica Lensique',
      tag: 'Tecnología',
      title: 'Graduación digital CV-7600',
      desc: 'Precisión milimétrica en astigmatismo y progresivos.'
    },
    {
      slot: 'nosotros-espacio-06',
      img: micasImg,
      alt: 'Micas oftálmicas ZEISS en Óptica Lensique',
      tag: 'Micas ZEISS',
      title: 'Óptica alemana certificada',
      desc: 'Montaje preciso con antirreflejante y filtro azul.'
    }
  ];

  return (
    <div className="about-page-wrapper">
      {/* 1. Photo-First 50/50 Hero (ONLY Playfair Serif H1 on page) */}
      <section className="about-hero">
        <div className="about-hero-split">
          <div className="about-hero-copy">
            <span className="about-hero-badge">Óptica Lensique · Zapopan, Jal.</span>
            <h1 className="about-hero-title">{aboutTitle}</h1>
            <p className="about-hero-text">{aboutText}</p>
            <div className="about-hero-actions">
              <button
                type="button"
                className="about-btn-primary"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                <Calendar size={16} aria-hidden="true" />
                Agendar examen de vista
              </button>
              <button
                type="button"
                className="about-btn-secondary"
                onClick={() => onOpenCatalog('Todas')}
              >
                Explorar armazones
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="about-hero-media" data-photo-slot="nosotros-hero">
            <img
              src={clinicWideImg}
              alt="Consultorio privado y examen de la vista en Óptica Lensique"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 2. Uniform 3-Column Architectural Photo Grid (All 4:3) */}
      <section className="about-gallery-section">
        <div className="about-section-header">
          <span className="about-section-badge">Nuestros espacios</span>
          <h2 className="about-section-title">Conoce la clínica y showroom</h2>
          <p className="about-section-subtitle">
            Consultorio equipado y probadores diseñados para elegir con calma.
          </p>
        </div>

        <div className="about-gallery-grid">
          {spaces.map((item) => (
            <div key={item.slot} className="about-space-card" data-photo-slot={item.slot}>
              <div className="about-space-img-wrap">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="about-space-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="about-space-tag">{item.tag}</span>
              <h3 className="about-space-title">{item.title}</h3>
              <p className="about-space-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Disciplined 3-Column Pillars */}
      <section className="about-pillars-section">
        <div className="about-pillars-container">
          <div className="about-section-header">
            <span className="about-section-badge">Estándar Lensique</span>
            <h2 className="about-section-title">Por qué confiar en nosotros</h2>
          </div>

          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <div className="about-pillar-icon"><Eye size={20} aria-hidden="true" /></div>
              <h3 className="about-pillar-title">Examen clínico preciso</h3>
              <p className="about-pillar-text">
                Evaluación digital completa respaldada por oftalmólogo.
              </p>
            </div>

            <div className="about-pillar-card">
              <div className="about-pillar-icon"><ShieldCheck size={20} aria-hidden="true" /></div>
              <h3 className="about-pillar-title">Garantía de adaptación</h3>
              <p className="about-pillar-text">
                Ajustamos tu graduación hasta lograr total comodidad.
              </p>
            </div>

            <div className="about-pillar-card">
              <div className="about-pillar-icon"><Sparkles size={20} aria-hidden="true" /></div>
              <h3 className="about-pillar-title">Asesoría de estilo</h3>
              <p className="about-pillar-text">
                Elegimos montura y mica ideales para tu rostro y rutina.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Location 50/50 Split */}
      <section className="about-location-section">
        <div className="about-location-card">
          <div className="about-location-info">
            <h2>Visítanos en Zapopan</h2>
            <p>
              Pruébate armazones sin prisas y realiza tu examen en Chapalita.
            </p>

            <div className="about-location-items">
              <div className="about-loc-item">
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>Ubicación</strong>
                  {contactLocation}
                </div>
              </div>
              <div className="about-loc-item">
                <Clock size={18} aria-hidden="true" />
                <div>
                  <strong>Horario de atención</strong>
                  Lunes a viernes: 10:00 a 20:00 · Sábados: 10:00 a 18:00
                </div>
              </div>
            </div>

            <div className="about-location-actions">
              <button
                type="button"
                className="about-btn-white"
                onClick={() => onOpenBooking('Examen de la Vista')}
              >
                <Calendar size={16} aria-hidden="true" />
                Agendar cita
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about-btn-wa"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Escribir por WhatsApp
              </a>
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="about-btn-wa"
              >
                <MapPin size={16} aria-hidden="true" />
                Ver en Google Maps
              </a>
            </div>
          </div>

          <div className="about-location-media">
            <div className="about-location-facade" data-photo-slot="nosotros-fachada">
              <img
                src={storeFacadeImg}
                alt="Fachada exterior de Óptica Lensique en Zapopan"
                className="about-facade-img"
                loading="lazy"
                decoding="async"
              />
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
        </div>
      </section>
    </div>
  );
};
