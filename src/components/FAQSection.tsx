import React, { useState, useMemo } from 'react';
import { Search, ShieldCheck, CheckCircle2, Truck, Plus, Minus, X, ArrowRight } from 'lucide-react';
import './FAQSection.css';

type FaqCategory = 'all' | 'receta' | 'micas' | 'envios' | 'pagos';

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'all'>;
  categoryLabel: string;
  keywords: string;
  question: string;
  schemaAnswer: string;
  renderAnswer: (actions: {
    goCatalog: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    goPath: (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => void;
    goReturns: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  }) => React.ReactNode;
}

const CATEGORIES: { id: FaqCategory; label: string }[] = [
  { id: 'all', label: 'Todas' },
  { id: 'receta', label: 'Receta y compra' },
  { id: 'micas', label: 'Micas ZEISS' },
  { id: 'envios', label: 'Envíos y tiempos' },
  { id: 'pagos', label: 'Pagos y garantía' }
];

const FAQS: FaqItem[] = [
  {
    id: 'receta',
    category: 'receta',
    categoryLabel: 'Receta y compra',
    keywords: 'receta graduacion comprar foto optometrista sin receta otro lugar especialista',
    question: '¿Cómo compro en línea con mi receta (o si aún no la tengo)?',
    schemaAnswer:
      'Puedes elegir tu armazón y micas ZEISS en línea e ingresar tu receta vigente de cualquier especialista en el configurador, o apartar tu compra hoy y enviar foto de tu receta después (hasta 7 días naturales). Nuestro optometrista valida cada graduación antes de fabricar.',
    renderAnswer: ({ goCatalog }) => (
      <>
        <p>Comprar tus lentes graduados en línea es muy sencillo y 100% guiado:</p>
        <ul className="lsq-faq-bullets">
          <li>
            <strong>Si ya tienes tu receta:</strong> elige tu armazón y micas ZEISS, ingresa tu graduación en el configurador o compártela al finalizar. Aceptamos recetas vigentes de cualquier especialista.
          </li>
          <li>
            <strong>Si aún no la tienes a la mano:</strong> puedes apartar tu compra hoy y enviarnos foto de tu receta después (tienes hasta 7 días naturales).
          </li>
          <li>
            <strong>Validación clínica incluida:</strong> un optometrista revisa cada graduación antes de fabricar para asegurar exactitud.
          </li>
        </ul>
        <a href="/catalogo" onClick={goCatalog} className="lsq-faq-inline-link">
          <span>Explorar catálogo de armazones</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </>
    )
  },
  {
    id: 'garantia',
    category: 'pagos',
    categoryLabel: 'Pagos y garantía',
    keywords: 'garantia adaptacion devolucion progresivos ajuste cambio seguridad riesgo fabrica danos',
    question: '¿Y si no me adapto o algo no queda perfecto?',
    schemaAnswer:
      'Tus micas ZEISS y armazones cuentan con garantía de graduación exacta, 30 días de garantía de adaptación para ajustes de graduación y progresivos con validación por optometrista, y 1 año de garantía contra daños por fábrica en armazones y micas.',
    renderAnswer: ({ goReturns }) => (
      <>
        <p>Compras en línea con respaldo total y sin incertidumbre:</p>
        <ul className="lsq-faq-bullets">
          <li>
            <strong>Garantía de graduación exacta</strong> validada antes de envío.
          </li>
          <li>
            <strong>30 días de garantía de adaptación</strong> para ajustes de graduación y adaptación en progresivos con validación por optometrista.
          </li>
          <li>
            <strong>1 año de garantía contra daños por fábrica</strong> en armazones y micas.
          </li>
        </ul>
        <a href="/devoluciones" onClick={goReturns} className="lsq-faq-inline-link">
          <span>Ver política de devoluciones y garantías</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </>
    )
  },
  {
    id: 'micas',
    category: 'micas',
    categoryLabel: 'Micas ZEISS',
    keywords: 'micas zeiss monofocales bifocales progresivos filtro azul fotocromatico delgadas indice graduacion alta',
    question: '¿Cómo sé qué micas ZEISS elegir para mi graduación?',
    schemaAnswer:
      'En nuestro configurador y cotizador en línea te guiamos según tu uso y graduación: monofocales, bifocales y progresivos, filtro azul BlueGuard, fotocromático PhotoFusion X y recomendación automática de índice de delgadez hasta 1.74.',
    renderAnswer: ({ goPath }) => (
      <>
        <p>En nuestro configurador en línea te guiamos paso a paso según tu uso y graduación:</p>
        <ul className="lsq-faq-bullets">
          <li>
            <strong>Monofocales, bifocales y progresivos:</strong> visión nítida adaptada a una o todas las distancias.
          </li>
          <li>
            <strong>BlueGuard y PhotoFusion X:</strong> filtro de luz azul para pantallas o fotocromático inteligente para sol.
          </li>
          <li>
            <strong>Índice de delgadez recomendado:</strong> si tu graduación es media o alta, te sugerimos el índice más estético y ligero (hasta 1.74).
          </li>
        </ul>
        <a href="/cotizador" onClick={goPath('/cotizador')} className="lsq-faq-inline-link">
          <span>Abrir cotizador interactivo de micas</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </>
    )
  },
  {
    id: 'envios',
    category: 'envios',
    categoryLabel: 'Envíos y tiempos',
    keywords: 'envio envios entrega cuanto tarda dias habiles rastreo seguimiento mexico guadalajara zapopan',
    question: '¿Cuánto tarda en llegar mi pedido y cómo lo rastreo?',
    schemaAnswer:
      'Los tiempos de fabricación y entrega son estimados y están sujetos a cambios según disponibilidad de laboratorio, graduación o paquetería. Referencia aproximada: micas ZEISS de 5 a 7 días hábiles; micas de laboratorio nacional de 3 a 8 días hábiles; armazón sobre pedido de 10 a 14 días hábiles; lentes de contacto alrededor de 3 días esféricos y 8 a 15 días tóricos o multifocales. Envíos a todo México ($150 MXN ZMG, $250 MXN nacional, sin cargo adicional desde $2,500 MXN) con rastreo en línea.',
    renderAnswer: ({ goPath }) => (
      <>
        <p>
          Enviamos con empaque protegido a <strong>todo México</strong> con rastreo en tiempo real. Estos son los <strong>tiempos estimados de referencia</strong>:
        </p>
        <ul className="lsq-faq-bullets">
          <li>
            <strong>Micas ZEISS:</strong> aprox. 5 a 7 días hábiles.
          </li>
          <li>
            <strong>Micas de laboratorio nacional:</strong> aprox. 3 a 8 días hábiles según graduación.
          </li>
          <li>
            <strong>Armazón sobre pedido:</strong> aprox. 10 a 14 días hábiles.
          </li>
          <li>
            <strong>Lentes de contacto:</strong> aprox. 3 días esféricos · 8 a 15 días tóricos o multifocales (8 a 16 semanas tóricos multifocales).
          </li>
        </ul>
        <p style={{ fontSize: '13.5px', color: '#475569' }}>
          <em>Nota:</em> Todos los plazos son aproximados y están <strong>sujetos a cambios</strong> según disponibilidad de laboratorio, marca, complejidad de tu graduación o logística de paquetería. Siempre te mantenemos al tanto del avance de tu pedido.
        </p>
        <p>
          <strong>Envío:</strong> $150 MXN en ZMG · $250 MXN nacional · <strong>sin cargo adicional en pedidos desde $2,500 MXN</strong> (o recolección en clínica Zapopan).
        </p>
        <a href="/seguimiento" onClick={goPath('/seguimiento')} className="lsq-faq-inline-link">
          <span>Rastrear un pedido en línea</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </>
    )
  },
  {
    id: 'pagos',
    category: 'pagos',
    categoryLabel: 'Pagos y garantía',
    keywords: 'pagar pago tarjeta msi meses sin intereses mercado pago paypal oxxo spei reembolso seguro',
    question: '¿Qué métodos de pago aceptan en línea?',
    schemaAnswer:
      'Aceptamos pagos 100% seguros con Mercado Pago (tarjetas Visa, Mastercard, AMEX, OXXO, SPEI y 3 o 6 Meses Sin Intereses) y PayPal. Si al validar tu receta nuestro optometrista determina que no procede, cancelamos y te reembolsamos el 100%.',
    renderAnswer: () => (
      <>
        <p>Procesamos todos los pagos con cifrado SSL de 256 bits a través de:</p>
        <ul className="lsq-faq-bullets">
          <li>
            <strong>Mercado Pago:</strong> Visa, Mastercard, AMEX, OXXO, SPEI y <strong>3 o 6 Meses Sin Intereses</strong>.
          </li>
          <li>
            <strong>PayPal:</strong> pago protegido con tu cuenta o tarjeta.
          </li>
        </ul>
        <p>
          Si al validar tu receta nuestro optometrista determina que no procede para fabricación segura, cancelamos y te reembolsamos el 100%.
        </p>
      </>
    )
  },
  {
    id: 'examen',
    category: 'receta',
    categoryLabel: 'Receta y compra',
    keywords: 'examen vista consulta zapopan guadalajara oftalmologo clinica cita',
    question: '¿También puedo hacerme el examen de la vista con ustedes?',
    schemaAnswer:
      'Sí. Puedes comprar 100% en línea desde cualquier ciudad de México, y si te encuentras en Zapopan o Guadalajara puedes agendar tu examen visual de 10 a 15 minutos con nuestro especialista en Av. Guadalupe 1296, Chapalita. La graduación es de uso interno y se entrega impresa al adquirir tus lentes o micas con nosotros.',
    renderAnswer: ({ goPath }) => (
      <>
        <p>
          Sí. Aunque puedes comprar 100% en línea desde cualquier ciudad de México, si te encuentras en Zapopan o Guadalajara puedes agendar tu{' '}
          <strong>examen visual de 10 a 15 minutos</strong> con nuestro especialista en Av. Guadalupe 1296, Chapalita.
        </p>
        <p>
          La graduación del examen es de uso interno y se entrega impresa al adquirir tus lentes o micas con nosotros.
        </p>
        <a href="/examen-de-la-vista" onClick={goPath('/examen-de-la-vista')} className="lsq-faq-inline-link">
          <span>Conocer cómo es el examen de la vista</span>
          <ArrowRight size={14} aria-hidden="true" />
        </a>
      </>
    )
  }
];

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

interface FAQSectionProps {
  limit?: number;
  onOpenAll?: () => void;
  onOpenCatalog?: () => void;
  onNavigate?: (path: string) => void;
  onOpenReturns?: () => void;
}

export function FAQSection({ onOpenCatalog, onNavigate, onOpenReturns }: FAQSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('receta');

  const filteredFaqs = useMemo(() => {
    const q = normalizeText(searchQuery.trim());
    return FAQS.filter((faq) => {
      const catOk = activeCategory === 'all' || faq.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return normalizeText(`${faq.question} ${faq.keywords} ${faq.categoryLabel}`).includes(q);
    });
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const q = normalizeText(searchQuery.trim());
    const nextList = FAQS.filter((faq) => {
      const catOk = cat === 'all' || faq.category === cat;
      if (!catOk) return false;
      if (!q) return true;
      return normalizeText(`${faq.question} ${faq.keywords} ${faq.categoryLabel}`).includes(q);
    });
    setOpenId(nextList.length > 0 ? nextList[0].id : null);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim()) {
      const q = normalizeText(value.trim());
      const firstMatch = FAQS.find((faq) => {
        const catOk = activeCategory === 'all' || faq.category === activeCategory;
        return catOk && normalizeText(`${faq.question} ${faq.keywords} ${faq.categoryLabel}`).includes(q);
      });
      if (firstMatch) setOpenId(firstMatch.id);
    }
  };

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const goCatalog = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpenCatalog) {
      e.preventDefault();
      onOpenCatalog();
    }
  };

  const goPath = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.history.pushState(null, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goReturns = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onOpenReturns) {
      e.preventDefault();
      onOpenReturns();
    }
  };

  const schemaData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.schemaAnswer
        }
      }))
    }),
    []
  );

  return (
    <section id="faq" className="lsq-faq-section" aria-labelledby="faq-section-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

      <div className="lsq-faq-container">
        {/* Header */}
        <div className="lsq-faq-header">
          <span className="lsq-faq-eyebrow">Compra en línea sin complicaciones</span>
          <h2 id="faq-section-heading" className="lsq-faq-title">
            Preguntas Frecuentes
          </h2>
          <p className="lsq-faq-subtitle">
            Resuelve tus dudas en segundos y pide tus lentes graduados ZEISS o lentes de contacto 100% en línea con respaldo clínico real.
          </p>
        </div>

        {/* Main Column: Search, Clean Underline Tabs & Borderless Accordion */}
        <div className="lsq-faq-main">
          <div className="lsq-faq-search-wrap">
            <label htmlFor="faq-search-input" className="lsq-sr-only">
              Buscar en preguntas frecuentes
            </label>
            <span className="lsq-faq-search-icon" aria-hidden="true">
              <Search size={16} />
            </span>
            <input
              id="faq-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Busca tu duda (ej. receta, envíos, 6 MSI, garantía...)"
              aria-label="Buscar en preguntas frecuentes"
              className="lsq-faq-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="lsq-faq-search-clear"
                onClick={() => {
                  setSearchQuery('');
                  setOpenId('receta');
                }}
                aria-label="Limpiar búsqueda"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="lsq-faq-filters" role="group" aria-label="Filtrar preguntas frecuentes por tema">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`lsq-faq-filter-btn ${isActive ? 'active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="lsq-faq-empty">
              <p className="lsq-faq-empty-title">
                No encontramos una coincidencia exacta para “{searchQuery}”
              </p>
              <p className="lsq-faq-empty-desc">
                Intenta con otra palabra clave o escríbenos directo al 33 1692 9111 para orientarte.
              </p>
              <button
                type="button"
                className="lsq-faq-btn-outline"
                style={{ width: 'auto', padding: '9px 20px' }}
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setOpenId('receta');
                }}
              >
                Ver todas las preguntas
              </button>
            </div>
          ) : (
            <div className="lsq-faq-list">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className={`lsq-faq-item ${isOpen ? 'open' : ''}`}>
                    <button
                      type="button"
                      className="lsq-faq-trigger"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                    >
                      <span className="lsq-faq-item-q">{faq.question}</span>
                      <span className="lsq-faq-toggle-icon" aria-hidden="true">
                        {isOpen ? <Minus size={18} strokeWidth={1.8} /> : <Plus size={18} strokeWidth={1.8} />}
                      </span>
                    </button>

                    <div id={`faq-panel-${faq.id}`} className="lsq-faq-panel" role="region">
                      <div className="lsq-faq-panel-inner">
                        <div className="lsq-faq-answer">
                          {faq.renderAnswer({ goCatalog, goPath, goReturns })}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Clean Borderless Trust Pillars & Actions (Left below header on desktop, bottom on mobile) */}
        <div className="lsq-faq-trust">
          <div className="lsq-faq-pillar">
            <span className="lsq-faq-pillar-icon" aria-hidden="true">
              <ShieldCheck size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="lsq-faq-pillar-title">Optometrista valida tu receta</div>
              <div className="lsq-faq-pillar-desc">Revisamos cada graduación antes de fabricar tus micas.</div>
            </div>
          </div>

          <div className="lsq-faq-pillar">
            <span className="lsq-faq-pillar-icon" aria-hidden="true">
              <CheckCircle2 size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="lsq-faq-pillar-title">30 días de adaptación · 1 año de garantía</div>
              <div className="lsq-faq-pillar-desc">Ajustes de graduación y 1 año contra daños por fábrica.</div>
            </div>
          </div>

          <div className="lsq-faq-pillar">
            <span className="lsq-faq-pillar-icon" aria-hidden="true">
              <Truck size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="lsq-faq-pillar-title">Envíos asegurados a todo México</div>
              <div className="lsq-faq-pillar-desc">Sin cargo adicional desde $2,500 MXN con rastreo en línea.</div>
            </div>
          </div>

          <div className="lsq-faq-actions">
            <a href="/catalogo" onClick={goCatalog} className="lsq-faq-btn-outline">
              Explorar catálogo en línea
            </a>
            <div className="lsq-faq-secondary-links">
              <a href="/cotizador" onClick={goPath('/cotizador')} className="lsq-faq-text-link">
                <span>Cotizar mis micas ZEISS</span>
                <ArrowRight size={14} aria-hidden="true" />
              </a>
              <div className="lsq-faq-wa-note">
                ¿Duda puntual?
                <a
                  href={`https://wa.me/523316929111?text=${encodeURIComponent('Hola, tengo una duda antes de comprar mis lentes en línea.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lsq-faq-wa-link"
                >
                  WhatsApp 33 1692 9111
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
