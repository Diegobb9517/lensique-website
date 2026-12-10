import React, { useState, useEffect, useRef, useMemo } from 'react';
import Reveal from './components/Reveal';
import { 
  Search, Menu, X, MapPin, MessageCircle,
  Calendar, Clock, ChevronLeft, ChevronRight, User, Heart, ShoppingBag,
  Camera, Trash2, Shield, ShieldCheck, Glasses, Sparkles, CreditCard, Stethoscope, AlertTriangle,
  Eye, Sun, Laptop, Layers, CheckCircle2
} from 'lucide-react';
import { ImageWithSkeleton } from './components/ImageWithSkeleton';
import { LazySection } from './components/LazySection';
import type { InfoPageData, ServiceInfoData } from './types';

// Code-split heavy below-the-fold components and modals for mobile performance
const ProductCarousel = React.lazy(() => import('./components/ProductCarousel'));
const TechnologyInfoPage = React.lazy(() => import('./components/TechnologyInfoPage'));
const LensConfiguratorModal = React.lazy(() => import('./components/LensConfiguratorModal'));
const StyleQuiz = React.lazy(() => import('./components/StyleQuiz').then(m => ({ default: m.StyleQuiz })));
const ContactLensQuiz = React.lazy(() => import('./components/ContactLensQuiz').then(m => ({ default: m.ContactLensQuiz })));
const ContactLensConfiguratorModal = React.lazy(() => import('./components/ContactLensConfiguratorModal'));
const ServiceDetailsPage = React.lazy(() => import('./components/ServiceDetailsPage'));
const InfoPage = React.lazy(() => import('./components/InfoPage'));
const ServiceInfoModal = React.lazy(() => import('./components/ServiceInfoModal'));
const FAQSection = React.lazy(() => import('./components/FAQSection').then(m => ({ default: m.FAQSection })));
const GoogleReviewsSection = React.lazy(() => import('./components/GoogleReviewsSection'));
const BlogList = React.lazy(() => import('./components/BlogList'));
const BlogPost = React.lazy(() => import('./components/BlogPost'));
const ContactLensServicePage = React.lazy(() => import('./components/ContactLensServicePage').then(m => ({ default: m.ContactLensServicePage })));
const MicaDetailModal = React.lazy(() => import('./components/MicaDetailModal'));
const CartDrawer = React.lazy(() => import('./components/CartDrawer').then(m => ({ default: m.CartDrawer })));
const TriageModal = React.lazy(() => import('./components/TriageModal').then(m => ({ default: m.TriageModal })));
const OrderTracking = React.lazy(() => import('./components/OrderTracking'));
const MicasZeissPage = React.lazy(() => import('./components/MicasZeissPage').then(m => ({ default: m.MicasZeissPage })));
const AboutUsPage = React.lazy(() => import('./components/AboutUsPage').then(m => ({ default: m.AboutUsPage })));
const ExamenVistaPage = React.lazy(() => import('./components/ExamenVistaPage').then(m => ({ default: m.ExamenVistaPage })));
const VirtualTryOn = React.lazy(() => import('./components/VirtualTryOn'));
const CotizaWhatsAppPage = React.lazy(() => import('./components/CotizaWhatsAppPage'));

const logo = '/logo.webp';
const heroImg = '/hero-desktop.webp';
import { getDisplayName, formatProductTitle, getContactLensUsage, getContactLensFormat, formatContactLensTitle, getProductSlug, findProductBySlug, slugify, isInStock, isProvisionalName, formatBrandName, toTitleCase } from './lib/format';
import { getOfficialHdImage, getContactLensCardSpecs } from './lib/productImages';
import { BASE_LENS_PRICE } from './lib/constants';
import { ProductCard, FormatProductName } from './components/ProductCard';
import { CollectionRow } from './components/CollectionRow';
import { CustomSelect } from './components/CustomSelect';
import { useCart } from './context/CartContext';
import { calculateDeliveryTime, getDeliveryEstimate, addBusinessDays } from './lib/delivery';
import initialContent from '../content2.json';
const formatWhatsappNumber = (waStr: string) => {
  if (!waStr) return '+52 33 1692 9111';
  const clean = waStr.replace(/\D/g, '');
  if (clean.length === 12 && clean.startsWith('52')) {
    return `+${clean.substring(0,2)} ${clean.substring(2,4)} ${clean.substring(4,8)} ${clean.substring(8,12)}`;
  }
  if (clean.length === 10) {
    return `+52 ${clean.substring(0,2)} ${clean.substring(2,6)} ${clean.substring(6,10)}`;
  }
  return waStr;
};

import cv7600Img from './assets/cv-7600.jpg';
import clinicRoomImg from './assets/clinic-room.jpg';
import eyeExamImg1 from './assets/eye_exam_1.jpg';
import eyeExamImg2 from './assets/eye_exam_2.jpg';
import armazonesServiceImg from './assets/DSC09746.jpg';
import contactLensesImg from './assets/contact_lenses.webp';

import premiumMonofocal from './assets/premium_monofocal_1785865329187.jpg';
import premiumBifocal from './assets/premium_bifocal_v2_1785866208612.jpg';
import premiumProgressive from './assets/zeiss_smartlife_progresivos.jpg';
import premiumPhotochromic from './assets/premium_photochromic_1785865389796.jpg';
import premiumBluelight from './assets/premium_bluelight_1785865397362.jpg';
import premiumCustom from './assets/premium_custom_1785865421645.jpg';
import premiumAntireflective from './assets/premium_antireflective_1785865428939.jpg';
import premiumPolarized from './assets/premium_polarized_1785866183086.jpg';
import zeissBlueGuardImg from './assets/zeiss/blueguard.jpg';
import zeissPhotoFusionImg from './assets/zeiss/photofusion.jpg';
import zeissDuraVisionImg from './assets/zeiss/duravision.jpg';
import zeissSmartLifeImg from './assets/zeiss/smartlife.jpg';
import zeissUVProtectImg from './assets/zeiss/uvprotect.jpg';
import solutionImg from './assets/contact_lens/solution.webp';
import contactLensHeroWebp from './assets/contact_lens/hero.webp';
/* Real photo slots for Home editorial redesign (replace files in src/assets/home-editorial/ when new photos arrive) */
import homeEquipoExamenImg from './assets/home-editorial/equipo-examen.webp';
import homeConsultorioImg from './assets/home-editorial/consultorio.webp';
import homeArmazonesTiendaImg from './assets/home-editorial/armazones-tienda.webp';
import homeShowroomTiendaImg from './assets/home-editorial/showroom-tienda.webp';
import './App.css';
import './styles/home-editorial.css';

if (typeof window !== 'undefined') {
  const warmBackend = () => fetch('https://lensique-pos.onrender.com/api/ping').catch(() => {});
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(warmBackend, { timeout: 3000 });
  } else {
    setTimeout(warmBackend, 1500);
  }
}

const API_BASE = 'https://lensique-pos.onrender.com';

export const resolveImageUrl = (url: string, fallback: string | undefined, width?: number) => {
  const isInvalid = (val: any) => !val || val === 'undefined' || val === 'null' || val === '';
  
  if (isInvalid(url)) {
    return isInvalid(fallback) ? '' : (fallback as string);
  }
  
  let targetUrl = String(url).trim();

  // Si ya es una URL completa (http/https), data URI o blob, devolver directa
  if (targetUrl.startsWith('data:') || targetUrl.startsWith('blob:') || targetUrl.startsWith('http://') || targetUrl.startsWith('https://')) {
    return targetUrl;
  }

  // Si es un asset compilado por Vite o archivo estático del frontend de Lensique
  if (
    targetUrl.startsWith('/assets/') ||
    targetUrl.startsWith('assets/') ||
    targetUrl.startsWith('/images/') ||
    targetUrl.startsWith('/blog/') ||
    targetUrl.startsWith('/hero') ||
    targetUrl.startsWith('/logo') ||
    targetUrl.startsWith('/solution') ||
    targetUrl.startsWith('/favicon') ||
    targetUrl.includes('solution') ||
    targetUrl.includes('care-kit')
  ) {
    return targetUrl.startsWith('/') ? targetUrl : `/${targetUrl}`;
  }

  // De lo contrario, es una imagen servida por el backend del POS (p. ej. /api/files/:id o /uploads/...)
  const cleanUrl = targetUrl.startsWith('/') ? targetUrl : `/${targetUrl}`;
  return `${API_BASE}${cleanUrl}`;
};

const safeJsonParse = (str: any, fallback: any = []) => {
  if (!str) return fallback;
  if (typeof str !== 'string') return Array.isArray(str) ? str : fallback;
  try {
    return JSON.parse(str);
  } catch (e) {
    console.warn('JSON Parse Error:', e, 'on string:', str);
    return fallback;
  }
};

// Catalog will be fetched from API


function FullCatalog({ 
    isOpen, 
    onClose, 
    onViewProduct, 
    onTryOn,
    catalogData, 
    initialFilter = 'Todas',
    initialSearchQuery = '',
    initialBrand = 'Todas',
    onConfigureProduct,
    isStandalone = false,
    isPage = false
  }: { 
    isOpen: boolean, 
    onClose: () => void, 
    onViewProduct: (product: any) => void,
    onConfigureProduct: (product: any) => void,
    onTryOn: (product: any) => void,
    catalogData: any[], 
    initialFilter?: string,
    initialSearchQuery?: string,
    initialBrand?: string,
    isStandalone?: boolean,
    isPage?: boolean
}) {
  const { items, setIsCartOpen } = useCart();
  const [filter, setFilter] = useState('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [contactUsageFilter, setContactUsageFilter] = useState('Todos');
  const [availabilityFilter, setAvailabilityFilter] = useState('Todos');
  const availableBrands = Array.from(new Set(
    (catalogData || [])
      .filter(p => filter === 'Todas' || (
        filter === 'Armazones' ? !(p.category || 'vista').toLowerCase().includes('contacto') :
        filter === 'Lentes de Contacto' ? (p.category || 'vista').toLowerCase().includes('contacto') :
        (p.category || 'vista').toLowerCase().includes(filter.toLowerCase())
      ))
      .map(p => p.brand || 'Varios')
  )).sort();
  
  const [selectedBrand, setSelectedBrand] = useState('Todas');
  const [sortBy, setSortBy] = useState('destacados');
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    setVisibleCount(24);
  }, [filter, searchQuery, selectedBrand, contactUsageFilter, availabilityFilter, sortBy]);

  useEffect(() => {
    if (isPage || isStandalone) {
      document.body.classList.remove('no-scroll');
      if (document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    }
  }, [isPage, isStandalone]);

  useEffect(() => {
    if (isOpen) {
      const searchParams = new URLSearchParams(window.location.search);
      const tipo = searchParams.get('tipo');
      let effectiveFilter = initialFilter || 'Todas';
      if (tipo === 'armazones') effectiveFilter = 'Armazones';
      else if (tipo === 'contacto' || tipo === 'lentes-de-contacto') effectiveFilter = 'Lentes de Contacto';

      setFilter(effectiveFilter);
      setSearchQuery(initialSearchQuery || '');
      setSelectedBrand(initialBrand || 'Todas');
      setContactUsageFilter('Todos');
      if (searchParams.get('disponibilidad') === 'existencia') {
        setAvailabilityFilter('En existencia');
      } else {
        setAvailabilityFilter('Todos');
      }
    }
  }, [isOpen, initialFilter, initialSearchQuery, initialBrand]);

  // Update selectedBrand if it becomes invalid (e.g. data changes)
  useEffect(() => {
    if (selectedBrand !== 'Todas' && availableBrands.length > 0 && !availableBrands.includes(selectedBrand)) {
      setSelectedBrand('Todas');
    }
  }, [availableBrands, selectedBrand]);

  const filteredProducts = (catalogData || []).map(p => {
    return {
      ...p,
      image: resolveImageUrl(p.image_url, p.image),
      model: p.model || p.sku 
    };
  }).filter(p => {
    const searchLower = searchQuery.toLowerCase();
    const nameLower = (p.name || '').toLowerCase();
    const brandLower = (p.brand || '').toLowerCase();
    const modelLower = (p.model || '').toLowerCase();
    
    const matchesSearch = searchQuery === '' || 
                         nameLower.includes(searchLower) || 
                         brandLower.includes(searchLower) ||
                         modelLower.includes(searchLower);

    // If searching, we relax the brand/category requirement unless they specifically filter
    const matchesBrand = searchQuery !== '' || selectedBrand === 'Todas' || (p.brand || 'Varios') === selectedBrand;
    const matchesCategory = searchQuery !== '' || filter === 'Todas' || (
      filter === 'Armazones' ? !(p.category || 'vista').toLowerCase().includes('contacto') :
      filter === 'Lentes de Contacto' ? ((p.category || 'vista').toLowerCase().includes('contacto') && (contactUsageFilter === 'Todos' || getContactLensUsage(p.name) === contactUsageFilter)) :
      (p.category || 'vista').toLowerCase().includes(filter.toLowerCase())
    );
    
    const isContactLens = String(p.category || 'vista').toLowerCase().includes('contacto');
    const outOfStock = !isInStock(p);
    const matchesAvailability = availabilityFilter === 'Todos' || isContactLens || !outOfStock;
    
    return matchesSearch && matchesBrand && matchesCategory && matchesAvailability;
  }).sort((a, b) => {
    const getProductDisplayPrice = (p: any): number => {
      const isFrame = !String(p.category || '').toLowerCase().includes('sol') && !String(p.category || '').toLowerCase().includes('contacto');
      return (Number(p.price_incl_tax) || 0) + (isFrame ? BASE_LENS_PRICE : 0);
    };

    if (sortBy === 'precio-menor') {
      const diff = getProductDisplayPrice(a) - getProductDisplayPrice(b);
      if (diff !== 0) return diff;
      const aOut = !isInStock(a);
      const bOut = !isInStock(b);
      if (!aOut && bOut) return -1;
      if (aOut && !bOut) return 1;
      return 0;
    }

    if (sortBy === 'precio-mayor') {
      const diff = getProductDisplayPrice(b) - getProductDisplayPrice(a);
      if (diff !== 0) return diff;
      const aOut = !isInStock(a);
      const bOut = !isInStock(b);
      if (!aOut && bOut) return -1;
      if (aOut && !bOut) return 1;
      return 0;
    }

    if (sortBy === 'populares') {
      // 1. Popularity / sales / views if available
      const aPop = Number(a.popularity ?? a.views ?? a.sales ?? a.ventas ?? 0);
      const bPop = Number(b.popularity ?? b.views ?? b.sales ?? b.ventas ?? 0);
      if (aPop !== bPop) return bPop - aPop;

      // 2. Featured / destacado flag if available
      const aFeat = Boolean(a.is_featured || a.featured || a.destacado);
      const bFeat = Boolean(b.is_featured || b.featured || b.destacado);
      if (aFeat !== bFeat) return aFeat ? -1 : 1;

      // 3. Fallback to default catalog order (in-stock first for frames)
      const aIsContact = String(a.category || 'vista').toLowerCase().includes('contacto');
      const bIsContact = String(b.category || 'vista').toLowerCase().includes('contacto');
      if (!aIsContact && !bIsContact) {
        const aOutOfStock = !isInStock(a);
        const bOutOfStock = !isInStock(b);
        if (!aOutOfStock && bOutOfStock) return -1;
        if (aOutOfStock && !bOutOfStock) return 1;
      }
      return 0;
    }

    if (sortBy === 'novedades') {
      const aTime = a.created_at ? new Date(a.created_at).getTime() : 0;
      const bTime = b.created_at ? new Date(b.created_at).getTime() : 0;
      if (aTime !== bTime) return bTime - aTime;
      return (Number(b.id) || 0) - (Number(a.id) || 0);
    }

    // Default: 'destacados' / Relevancia (original behavior)
    const aIsContact = String(a.category || 'vista').toLowerCase().includes('contacto');
    const bIsContact = String(b.category || 'vista').toLowerCase().includes('contacto');
    if (!aIsContact && !bIsContact) {
      const aOutOfStock = !isInStock(a);
      const bOutOfStock = !isInStock(b);
      if (!aOutOfStock && bOutOfStock) return -1;
      if (aOutOfStock && !bOutOfStock) return 1;
    }
    return 0;
  });

  if (!isOpen) return null;

  return (
        <div 
          className={isStandalone ? "full-catalog-view standalone" : (isPage ? "full-catalog-view is-page" : "full-catalog-view lsq-fade-in")} 
          style={isStandalone ? {position:"relative", zIndex:1, height:"auto", minHeight:"100vh"} : (isPage ? {position: "relative", zIndex: 1, height: "auto", minHeight: "100vh", top: "auto", left: "auto", overflowY: "visible"} : {})}
        >
          {/* Combined Top bar: Volver, Logo, Cart */}
          <div className="catalog-topbar" style={{ display: isStandalone ? "none" : "flex" }}>
            <div className="catalog-topbar-left">
              <button className="catalog-back" onClick={onClose} aria-label="Volver">
                <ChevronLeft size={18} /> <span>Volver</span>
              </button>
            </div>
            
            <div className="catalog-topbar-center">
              <img 
                src={logo} 
                alt="Lensique" 
                className="catalog-header-logo" 
                width="140"
                height="35"
                onClick={onClose}
                style={{ cursor: 'pointer' }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClose(); }}
                aria-label="Ir al inicio"
              />
            </div>
            
            <div className="catalog-topbar-right">
              <span className="catalog-topbar-count">
                {filteredProducts.length} modelo{filteredProducts.length !== 1 ? 's' : ''}
              </span>
              <button 
                className="nav-icon-btn catalog-cart-btn" 
                onClick={() => setIsCartOpen(true)} 
                aria-label="Carrito de compras"
              >
                <ShoppingBag size={20} color="#0f172a" />
                {items.length > 0 && (
                  <span className="catalog-cart-badge">
                    {items.length}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Unified Toolbar: Pestañas + Dropdowns a la izquierda, Buscador compacto a la derecha */}
          <div className="catalog-toolbar">
            <div className="catalog-toolbar-left">
              <div className="filter-pills">
                {[
                  { id: 'Todas', label: 'Todas' },
                  { id: 'Armazones', label: 'Armazones' },
                  { id: 'Lentes de Contacto', label: 'Contacto' }
                ].map(item => (
                  <button 
                    key={item.id} 
                    className={`filter-pill ${filter === item.id ? 'active' : ''}`}
                    onClick={() => {
                      setFilter(item.id);
                      if (typeof window !== 'undefined' && window.location.pathname === '/catalogo') {
                        const url = new URL(window.location.href);
                        if (item.id === 'Armazones') url.searchParams.set('tipo', 'armazones');
                        else if (item.id === 'Lentes de Contacto') url.searchParams.set('tipo', 'contacto');
                        else url.searchParams.delete('tipo');
                        window.history.replaceState({}, '', url.toString());
                      }
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              
              <div className="filter-group">
                <CustomSelect
                  value={selectedBrand}
                  onChange={(val) => {
                    setSelectedBrand(val);
                    if (val === 'Todas') {
                      window.history.pushState(null, '', '/catalogo');
                      document.title = "Catálogo | Óptica Lensique";
                    } else {
                      window.history.pushState(null, '', `/marca/${slugify(val)}`);
                      document.title = `Armazones ${val} en Zapopan | Óptica Lensique`;
                    }
                  }}
                  options={[
                    { label: 'Marcas', value: 'Todas' },
                    ...availableBrands.map(b => ({ label: b, value: b }))
                  ]}
                />
              </div>

              <div className="filter-group">
                <CustomSelect
                  value={sortBy}
                  onChange={(val) => setSortBy(val)}
                  triggerLabel={sortBy === 'destacados' ? 'Ordenar por' : undefined}
                  options={[
                    { label: 'Destacados / Relevancia', value: 'destacados' },
                    { label: 'Precio: menor a mayor', value: 'precio-menor' },
                    { label: 'Precio: mayor a menor', value: 'precio-mayor' },
                    { label: 'Más populares', value: 'populares' },
                    { label: 'Novedades', value: 'novedades' }
                  ]}
                />
              </div>

              {filter === 'Armazones' && (
                <div className="filter-group">
                  <CustomSelect
                    value={availabilityFilter}
                    onChange={(val) => {
                      setAvailabilityFilter(val);
                      const url = new URL(window.location.href);
                      if (val === 'En existencia') {
                        url.searchParams.set('disponibilidad', 'existencia');
                      } else {
                        url.searchParams.delete('disponibilidad');
                      }
                      window.history.pushState({}, '', url);
                    }}
                    options={[
                      { label: 'Disponibilidad', value: 'Todos' },
                      { label: 'En existencia', value: 'En existencia' },
                      { label: 'Sobre pedido', value: 'Sobre pedido' }
                    ]}
                  />
                </div>
              )}

              {filter === 'Lentes de Contacto' && (
                <div className="filter-group">
                  <CustomSelect
                    value={contactUsageFilter}
                    onChange={(val) => setContactUsageFilter(val)}
                    options={[
                      { label: 'Uso', value: 'Todos' },
                      ...['Uso Diario', 'Uso Quincenal', 'Uso Mensual', 'Uso Anual'].map(u => ({ label: u, value: u }))
                    ]}
                  />
                </div>
              )}
            </div>

            <div className="catalog-toolbar-right">
              {isStandalone && (
                <span className="catalog-topbar-count catalog-standalone-count">
                  {filteredProducts.length} modelo{filteredProducts.length !== 1 ? 's' : ''}
                </span>
              )}
              <div className="catalog-search-compact">
                <Search size={15} className="catalog-search-icon" />
                <input 
                  type="text" 
                  placeholder="Buscar modelo…" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="catalog-search-input"
                  aria-label="Buscar modelo"
                />
                {searchQuery && (
                  <button 
                    type="button" 
                    className="catalog-search-clear" 
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="catalog-content">
            <div className="catalog-products">
              {(catalogData && catalogData.length > 0) ? (
                <>
                <div className="products-grid">
                  {filteredProducts.slice(0, visibleCount).map(product => (
                    <ProductCard 
                      key={product.id}
                      product={product}
                      fallbackImage={String(product.category).toLowerCase().includes('contacto') ? contactLensesImg : heroImg}
                      onClick={() => {
                        if (String(product.category || '').toLowerCase().includes('contacto')) {
                          onViewProduct(product);
                        } else {
                          onViewProduct(product);
                        }
                      }}
                      onSelectAction={(prod) => {
                        if (String(prod.category || '').toLowerCase().includes('contacto')) {
                          onViewProduct(prod);
                        } else {
                          onConfigureProduct(prod);
                        }
                      }}
                    />
                  ))}
                </div>
                {visibleCount < filteredProducts.length && (
                  <div style={{ textAlign: 'center', marginTop: '40px', paddingBottom: '40px' }}>
                    <button 
                      className="btn btn-wp-secondary" 
                      onClick={() => setVisibleCount(prev => prev + 24)}
                    >
                      Cargar más modelos
                    </button>
                  </div>
                )}
                </>
              ) : (
                <div className="products-grid">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                    <div key={i} className="product-card-editorial skeleton-card">
                      <div className="skeleton-img"></div>
                      <div className="skeleton-text skeleton-title"></div>
                      <div className="skeleton-text skeleton-sub"></div>
                    </div>
                  ))}
                </div>
              )}
              {(catalogData && catalogData.length > 0 && filteredProducts.length === 0) && (
                <div className="no-results">
                  <div className="no-results-icon"><Search size={32} /></div>
                  <h3>No encontramos modelos</h3>
                  <p>Intenta con otra marca o categoría.</p>
                </div>
              )}
            </div>
          </div>
        </div>
  );
}

// VirtualTryOn extracted to ./components/VirtualTryOn.tsx (lazy-loaded)

class ErrorBoundary extends React.Component<any, { hasError: boolean, error: any }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return <div style={{ padding: '50px', background: 'red', color: 'white' }}>
        <h1>Something went wrong!</h1>
        <pre>{this.state.error?.toString()}</pre>
        <pre>{this.state.error?.stack}</pre>
      </div>;
    }
    return this.props.children;
  }
}

function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}

const warrantyData: InfoPageData = {
  title: 'Garantía Lensique',
  subtitle: (
    <>
      <strong style={{ display: 'block', fontSize: '20px', color: '#111827', marginBottom: '8px' }}>Compra con confianza</strong>
      Antes de fabricar, un optometrista valida tu pedido. Y cada una de tus micas ZEISS cuenta con el respaldo de nuestra garantía:
    </>
  ),
  layout: 'grid',
  sections: [
    {
      heading: '1. Graduación exacta',
      icon: CheckCircle2,
      content: <p>Tus micas se fabrican con los estándares de precisión alemana ZEISS. Si por algún error de laboratorio se elaboran fuera de norma respecto a tu receta, las <strong>rehacemos sin costo</strong>.</p>
    },
    {
      heading: '2. Ajuste de graduación — 30 días',
      icon: Clock,
      content: <p>Si en tus primeros <strong>30 días</strong> notas que tu vista cambió o requieres un ajuste fino respecto a tu receta inicial, tráenos tu <strong>receta nueva válida</strong> y las micas anteriores, y rehacemos tu trabajo.</p>
    },
    {
      heading: '3. Adaptación a tus progresivos',
      icon: Layers,
      content: <p>Adaptarse a un lente progresivo toma unos días y nosotros te acompañamos en el proceso. Si aun así sientes incomodidad, evaluamos tu caso: podemos escalar al siguiente diseño ZEISS de mayor campo visual cubriendo únicamente la <strong>diferencia de precio</strong>, o cambiar tu graduación a lentes de <strong>visión sencilla</strong>.</p>
    },
    {
      heading: '4. Tratamientos y defectos de fábrica — 1 año',
      icon: Sparkles,
      content: <p>Tus tratamientos ZEISS (antirreflejante DuraVision®, fotocromático PhotoFusion® y recubrimientos) y armazones cuentan con <strong>1 año de garantía</strong> contra defectos de fabricación como desprendimiento o craquelado bajo uso normal.</p>
    },
    {
      heading: '5. Revisión al recibir — 24 horas',
      icon: MessageCircle,
      content: <p>Revisa tus lentes en cuanto los recibas. Si detectas cualquier detalle estético o de empaque, repórtanoslo dentro de las primeras <strong>24 horas</strong> por WhatsApp con foto de tu pedido.</p>
    },
    {
      heading: 'Condiciones de garantía',
      icon: ShieldCheck,
      content: (
        <ul style={{ paddingLeft: '20px', margin: 0 }}>
          <li>Aplica <strong>un rehacer por caso</strong> de garantía y es indispensable entregar las micas anteriores.</li>
          <li>Válida con <strong>uso normal</strong>. No cubre: caídas, golpes, rayones por uso o limpieza en seco, exposición a calor excesivo (tableros de auto, vapor), ni químicos abrasivos (alcohol, acetona).</li>
          <li>Para ajustes de graduación se requiere una receta nueva vigente emitida por optometrista u oftalmólogo.</li>
          <li>En compras en línea fuera de Guadalajara/Zapopan: Lensique cubre el envío si se trata de un defecto de fábrica o error de laboratorio; en ajustes de graduación externa, el paciente cubre los costos de envío.</li>
          <li>Los tiempos de entrega de cualquier garantía dependen de los tiempos de producción del laboratorio.</li>
        </ul>
      )
    },
    {
      heading: 'Montaje en Armazones Propios',
      icon: AlertTriangle,
      content: <p>El montaje en armazones proporcionados por el cliente se realiza con el máximo cuidado profesional. No obstante, Óptica Lensique <strong>no asume responsabilidad por daños o roturas</strong> que puedan ocurrir durante el proceso, en particular en armazones usados, desgastados o de material frágil. En caso de daño, se ofrecerá un precio preferencial en un armazón nuevo de nuestro catálogo.</p>
    }
  ]
};

const faqData: InfoPageData = {
  title: 'Preguntas Frecuentes',
  layout: 'grid',
  sections: [
    {
      heading: '¿Cuánto tiempo tardan en entregar mis lentes?',
      icon: Clock,
      content: <p>Para micas monofocales de inventario, el tiempo de entrega es de 2 a 3 días hábiles. Para trabajos de laboratorio (progresivos, altos índices, o tratamientos especiales), el tiempo estimado es de 5 a 7 días hábiles.</p>
    },
    {
      heading: '¿Tienen meses sin intereses?',
      icon: CreditCard,
      content: <p>Sí, contamos con 3 y 6 meses sin intereses pagando con tarjetas de crédito participantes en compras mayores a $2,500 MXN.</p>
    },
    {
      heading: '¿Qué incluye el examen de la vista?',
      icon: Stethoscope,
      content: <p>Nuestro examen visual es completo e incluye: refracción por computadora, agudeza visual, prueba de balance binocular y recomendación personalizada por parte de nuestro Optometrista certificado.</p>
    }
  ]
};

const returnsData: InfoPageData = {
  title: 'Política de devoluciones, cambios y garantías',
  layout: 'default',
  sections: [
    {
      heading: 'Validación de tu receta (antes de fabricar)',
      content: <><p>Todos los pedidos en línea los revisa nuestro optometrista antes de fabricarlos o enviarlos. <strong>Si tu receta no procede o no podemos validarla, cancelamos el pedido y te reembolsamos el 100%</strong> al mismo método de pago.</p><p>Si hiciste tu pedido con la opción <strong>"No la tengo ahora"</strong>, tu pedido queda en espera hasta que nos envíes tu receta por WhatsApp. Si no la recibimos en <strong>7 días naturales</strong>, lo cancelamos y te reembolsamos el 100%.</p></>
    },
    {
      heading: 'Lentes graduados (armazón + micas)',
      content: <ul><li><strong>Cambio o devolución de armazón:</strong> tienes <strong>30 días naturales</strong> desde que recibes tus lentes para cambiar de modelo o color, siempre que esté sin uso y con sus accesorios.</li><li><strong>Garantía de graduación y adaptación (micas ZEISS):</strong> si la graduación no se siente bien, tienes <strong>30 días</strong> para reportar o traer tus lentes:<ul><li><strong>Si hay error de laboratorio</strong> (las micas no coinciden con tu receta): <strong>rehacemos tus micas sin costo</strong>.</li><li><strong>Si tu receta la hicimos en Lensique</strong>: realizamos una revisión clínica sin costo y ajustamos tus micas.</li><li><strong>Si requieres ajuste de graduación con receta externa</strong>: con tu receta nueva válida emitida por optometrista u oftalmólogo y entregando tus micas anteriores, rehacemos tu trabajo respaldado por nuestra garantía (un rehacer por caso).</li><li><strong>En lentes progresivos</strong>: te acompañamos en tu proceso de adaptación. Si requieres mayor campo visual puedes subir al siguiente diseño ZEISS cubriendo solo la diferencia de precio, o cambiar tu graduación a lentes de visión sencilla.</li></ul></li></ul>
    },
    {
      heading: 'Nota sobre receta externa',
      content: <p><em>Al comprar con receta externa: fabricamos tus micas exactamente según la receta que nos proporcionas; la exactitud de esa graduación es responsabilidad de quien la emitió. Conservamos tu receta junto con tu pedido.</em></p>
    },
    {
      heading: 'Tratamientos y defectos de fábrica (1 año)',
      content: <p>Tus tratamientos ZEISS (antirreflejante DuraVision®, fotocromático PhotoFusion® y recubrimientos) y armazones cuentan con <strong>1 año de garantía</strong> contra defectos de fabricación como desprendimiento o craquelado bajo uso normal. No cubre rayones por uso o limpieza en seco, caídas, golpes ni químicos abrasivos (alcohol, acetona).</p>
    },
    {
      heading: 'Lentes de contacto',
      content: <ul><li>Devolución <strong>solo de cajas selladas</strong>, sin abrir ni manipular, hasta <strong>15 días naturales</strong> después de recibirlas. Por higiene, <strong>una caja abierta no se puede devolver</strong>.</li><li>Si la graduación que enviamos <strong>no coincide con tu receta</strong>, la cambiamos sin costo.</li></ul>
    },
    {
      heading: 'Armazones sin graduación y accesorios',
      content: <p>Cambio o devolución hasta <strong>30 días naturales</strong>, sin uso, con etiquetas y empaque original.</p>
    },
    {
      heading: 'Reembolsos',
      content: <p>Al <strong>mismo método de pago</strong> (Mercado Pago o tarjeta). Si el pedido aún no se fabricó, de inmediato; si ya recibiste el producto, en un máximo de <strong>10 días hábiles</strong> después de recibirlo de vuelta.</p>
    },
    {
      heading: 'Envíos de devolución y garantía',
      content: <ul><li>Si el motivo es defecto de fábrica, error de graduación o producto distinto: <strong>Lensique cubre el 100% de los envíos</strong>.</li><li>En cambios por gusto o ajustes de graduación por receta externa fuera de Guadalajara/Zapopan: el envío corre por cuenta del paciente (o sin costo entregando directamente en nuestra sucursal).</li></ul>
    },
    {
      heading: 'No aplica devolución ni garantía',
      content: <p>Lentes de contacto abiertos o manipulados, micas o armazones con daños por mal uso, caídas, rayones por limpieza en seco, exposición a calor excesivo o solventes abrasivos, y productos reportados fuera de los plazos indicados.</p>
    },
    {
      heading: 'Cómo solicitarlo',
      content: <p>Escríbenos por WhatsApp o correo con tu número de pedido y fotos de tu producto si aplica. Te respondemos y damos seguimiento personalizado en horario de tienda.</p>
    }
  ]
};

const privacyData: InfoPageData = {
  title: 'Aviso de Privacidad',
  subtitle: <span style={{ fontSize: '14px', color: '#6b7280' }}>Última actualización: 24 de noviembre de 2026</span>,
  layout: 'default',
  sections: [
    {
      heading: 'Responsable del tratamiento y protección',
      content: <p><strong>Óptica Lensique</strong>, con domicilio en <strong>Av. Guadalupe 1296, Jardines de San Ignacio, Zapopan, Jalisco, C.P. 45040</strong>, es responsable del tratamiento y protección de tus datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). Los datos completos de identificación del responsable están disponibles a solicitud, escribiendo a <a href="mailto:servicio@lensique.com.mx">servicio@lensique.com.mx</a>.</p>
    },
    {
      heading: 'Datos personales que recabamos',
      content: <ul>
        <li><strong>De identificación y contacto:</strong> nombre, teléfono/WhatsApp, correo electrónico y domicilio de envío.</li>
        <li><strong>De tu salud visual:</strong> tu <strong>receta/graduación óptica</strong> y datos relacionados con tu examen de la vista.</li>
        <li><strong>De pago:</strong> los necesarios para procesar tu compra (procesados directamente por <strong>Mercado Pago</strong>; <strong>no almacenamos los datos de tu tarjeta</strong>).</li>
      </ul>
    },
    {
      heading: 'Datos personales sensibles',
      content: <p>Tu <strong>graduación, receta y datos de salud visual</strong> son datos personales sensibles. Los tratamos únicamente para fabricar y validar correctamente tus micas y lentes, y para darte seguimiento. Para su tratamiento solicitamos tu <strong>consentimiento expreso</strong>: al proporcionarnos tu receta o datos de salud para una compra o cita, consientes su uso para estas finalidades.</p>
    },
    {
      heading: 'Finalidades del tratamiento',
      content: <>
        <p><strong>Finalidades principales (necesarias):</strong> Atender tu compra o cita, calcular y fabricar tus lentes/micas, validar tu graduación por un optometrista, entregar tu pedido, facturar, dar soporte y cumplir garantías.</p>
        <p style={{ marginTop: '12px' }}><strong>Finalidades secundarias (opcionales):</strong> Enviarte promociones, dar seguimiento post-venta y realizar encuestas de satisfacción. Puedes negarte a estas sin que afecte tu compra, escribiéndonos a <a href="mailto:servicio@lensique.com.mx">servicio@lensique.com.mx</a>.</p>
      </>
    },
    {
      heading: 'Transferencias',
      content: <p>Compartimos tus datos solo con quien es necesario para cumplir tu servicio: laboratorios y proveedores ópticos (p. ej. Carl Zeiss Vision), servicios de pago (Mercado Pago) y de paquetería para el envío. <strong>No vendemos tus datos</strong> a terceros.</p>
    },
    {
      heading: 'Derechos ARCO y revocación',
      content: <p>Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos, así como a revocar tu consentimiento. Para ejercerlos, escríbenos a <a href="mailto:servicio@lensique.com.mx">servicio@lensique.com.mx</a> indicando tu nombre y solicitud. Te responderemos en los plazos que marca la ley.</p>
    },
    {
      heading: 'Cookies y cambios',
      content: <>
        <p><strong>Cookies:</strong> Nuestro sitio usa cookies; consulta nuestra Política de Cookies.</p>
        <p style={{ marginTop: '8px' }}><strong>Cambios:</strong> Podemos actualizar este aviso. La versión vigente siempre estará disponible en lensique.com.mx.</p>
      </>
    }
  ]
};

const termsData: InfoPageData = {
  title: 'Términos y Condiciones',
  subtitle: <span style={{ fontSize: '14px', color: '#6b7280' }}>Última actualización: 24 de noviembre de 2026</span>,
  layout: 'default',
  sections: [
    {
      heading: '1. Identidad',
      content: <p>Este sitio es operado por <strong>Óptica Lensique</strong>, con domicilio en Av. Guadalupe 1296, Jardines de San Ignacio, Zapopan, Jalisco, C.P. 45040. Contacto: <a href="mailto:servicio@lensique.com.mx">servicio@lensique.com.mx</a> / WhatsApp +52 33 1692 9111. (Los datos fiscales del responsable se proporcionan al facturar.)</p>
    },
    {
      heading: '2. Productos y servicios',
      content: <p>Vendemos armazones, micas graduadas ZEISS, lentes de contacto y servicios de examen de la vista y consulta. Las marcas de terceros (incluida ZEISS) se usan con autorización y son propiedad de sus titulares.</p>
    },
    {
      heading: '3. Precios',
      content: <p>Los precios están en pesos mexicanos (MXN), con IVA incluido, y pueden cambiar sin previo aviso. El precio final de tus micas se calcula según tu graduación; el precio mostrado es una cotización hasta que un optometrista valida tu receta.</p>
    },
    {
      heading: '4. Receta y validación',
      content: <p>Un optometrista valida tu graduación antes de fabricar. Si tu receta no procede o requiere ajuste, te contactamos; si no puede fabricarse, cancelamos y reembolsamos conforme a nuestra política.</p>
    },
    {
      heading: '5. Pagos',
      content: <p>Procesamos pagos a través de Mercado Pago (tarjeta, meses sin intereses cuando aplica, OXXO, SPEI). No almacenamos datos de tarjeta.</p>
    },
    {
      heading: '6. Envíos y entrega',
      content: <p>Puedes recoger en tienda sin costo o recibir por envío (local/nacional, con los costos y tiempos indicados al momento de la compra). Los tiempos de fabricación dependen del tipo de mica.</p>
    },
    {
      heading: '7. Devoluciones y garantías',
      content: <p>Se rigen por nuestra política de Devoluciones y Garantías, disponible en <a href="/devoluciones">lensique.com.mx/devoluciones</a> (incluye garantía de graduación exacta, periodo de adaptación y garantía contra defectos de fabricación).</p>
    },
    {
      heading: '8. Propiedad intelectual',
      content: <p>El contenido del sitio y las marcas son propiedad de sus titulares y no pueden usarse sin autorización.</p>
    },
    {
      heading: '9. Legislación y jurisdicción',
      content: <p>Estos términos se rigen por las leyes mexicanas. Para cualquier controversia, las partes se someten a los tribunales competentes de Zapopan/Guadalajara, Jalisco.</p>
    }
  ]
};

const cookiesData: InfoPageData = {
  title: 'Política de Cookies',
  subtitle: <span style={{ fontSize: '14px', color: '#6b7280' }}>Última actualización: 24 de noviembre de 2026</span>,
  layout: 'default',
  sections: [
    {
      heading: '¿Qué son las cookies?',
      content: <p>Pequeños archivos que el sitio guarda en tu dispositivo para que funcione mejor y recordar tus preferencias.</p>
    },
    {
      heading: '¿Qué cookies usamos?',
      content: <ul>
        <li><strong>Esenciales:</strong> necesarias para que el sitio y el carrito funcionen.</li>
        <li><strong>De desempeño/analíticas:</strong> nos ayudan a entender cómo se usa el sitio para mejorarlo (si aplica, p. ej. Google Analytics / Meta).</li>
      </ul>
    },
    {
      heading: '¿Cómo desactivarlas?',
      content: <>
        <p>Puedes bloquear o borrar las cookies desde la configuración de tu navegador. Si las desactivas, algunas funciones (como el carrito) podrían no funcionar correctamente.</p>
        <p style={{ marginTop: '12px' }}>Al usar el sitio aceptas el uso de cookies conforme a esta política.</p>
      </>
    }
  ]
};

function PaymentSuccessView() {
  const [deliveryMethod, setDeliveryMethod] = useState<'HOME_DELIVERY' | 'STORE_PICKUP' | null>(null);
  const [shippingAddress, setShippingAddress] = useState<string | null>(null);
  const [estimatedDelivery, setEstimatedDelivery] = useState<string | null>(null);
  const [orderInfo, setOrderInfo] = useState<{ folio?: string; publicToken?: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Limpiar carrito de compras en localStorage al confirmarse el pago
    try {
      localStorage.removeItem('lensique_cart');
    } catch(e) {}

    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref') || urlParams.get('external_reference');
    const loadFromLocal = () => {
      setDeliveryMethod(localStorage.getItem('lensique_last_order_delivery_method') as any);
      setShippingAddress(localStorage.getItem('lensique_last_order_shipping_address'));
      setEstimatedDelivery(localStorage.getItem('lensique_last_order_delivery'));
      setIsLoading(false);
    };

    if (ref) {
      const savedItems = JSON.parse(localStorage.getItem('lensique_last_order_items') || '[]');
      const savedTotal = Number(localStorage.getItem('lensique_last_order_total') || '0');

      fetch(`https://lensique-pos.onrender.com/api/checkout/${ref}/public-summary`)
        .then(res => res.json())
        .then(data => {
          if (data && !data.error) {
            setDeliveryMethod(data.deliveryMethod || 'STORE_PICKUP');
            setShippingAddress(data.shippingAddress);
            setEstimatedDelivery(localStorage.getItem('lensique_last_order_delivery'));
            if (data.order) {
              setOrderInfo(data.order);
            }
            setIsLoading(false);

            // Registro preciso de compra en GA4 y Meta Pixel con datos del servidor
            const purchaseItems = (data.items && data.items.length > 0) ? data.items : savedItems;
            const purchaseTotal = Number(data.amount || savedTotal || 0);
            import('./lib/analytics').then(({ trackPurchase }) => trackPurchase(ref, purchaseTotal, purchaseItems));
          } else {
            if (savedTotal > 0) {
              import('./lib/analytics').then(({ trackPurchase }) => trackPurchase(ref, savedTotal, savedItems));
            }
            loadFromLocal();
          }
        })
        .catch(() => {
          if (savedTotal > 0) {
            import('./lib/analytics').then(({ trackPurchase }) => trackPurchase(ref, savedTotal, savedItems));
          }
          loadFromLocal();
        });
    } else {
      loadFromLocal();
    }
  }, []);

  if (isLoading) {
    return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #f8f6f2 0%, #e8e4dc 100%)' }}>Obteniendo confirmación...</div>;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f8f6f2 0%, #e8e4dc 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: "'Inter', 'Helvetica Neue', sans-serif" }}>
      <div style={{ background: '#fff', borderRadius: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', padding: '48px 36px', maxWidth: '460px', width: '100%', textAlign: 'center' as const }}>
        
        <div style={{ width: '80px', height: '80px', background: '#e6f7ee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h2 style={{ fontSize: '28px', fontWeight: 700, color: '#1b2436', margin: '0 0 8px' }}>¡Pago Exitoso!</h2>
        <p style={{ fontSize: '15px', color: '#666', margin: '0 0 24px', lineHeight: 1.5 }}>
          {orderInfo?.folio ? `Tu pedido ${orderInfo.folio} ha sido confirmado y procesado correctamente.` : 'Tu orden ha sido confirmada y procesada correctamente.'}
        </p>
        
        <div style={{ background: '#f0f7ff', border: '1px solid #d0e3f7', borderRadius: '14px', padding: '24px', marginBottom: '24px', textAlign: 'left' as const }}>
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1a3a5c', margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a3a5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {deliveryMethod === 'HOME_DELIVERY' ? 'Instrucciones de Entrega' : 'Instrucciones de Recolección'}
          </h3>
          <p style={{ fontSize: '14px', color: '#2a5a8a', lineHeight: 1.7, margin: 0 }}>
            {deliveryMethod === 'HOME_DELIVERY' ? (
              <>
                Tu pedido será enviado a la siguiente dirección:<br/><br/>
                <strong>{shippingAddress}</strong><br/><br/>
                <em>Te enviaremos un mensaje por WhatsApp en cuanto tu paquete esté en camino con la paquetería.</em>
              </>
            ) : (
              <>
                Tu compra se recoge directamente en nuestra sucursal:<br/><br/>
                <strong>Av. Guadalupe 1296</strong><br/>
                Jardines de San Ignacio, Zapopan, Jal.<br/><br/>
                <em>Te avisaremos por WhatsApp o correo en cuanto tu pedido esté listo para ser entregado.</em>
              </>
            )}
          </p>
          {estimatedDelivery && (
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #d0e3f7', display: 'flex', alignItems: 'center', gap: '8px', color: '#16a34a', fontWeight: 600, fontSize: '14px' }}>
              <Clock size={16} />
              <span>Entrega estimada: {estimatedDelivery}</span>
            </div>
          )}
          {orderInfo?.publicToken && (
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #d0e3f7', textAlign: 'center' }}>
              <a
                href={`/p/${orderInfo.publicToken}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '13.5px', color: '#0066cc', fontWeight: 600, textDecoration: 'underline' }}
              >
                Rastrear estado de mi pedido en línea ›
              </a>
            </div>
          )}
        </div>

        <a 
          href="/"
          style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '14px 24px', border: 'none', borderRadius: '50px', fontSize: '15px', fontWeight: 600, color: '#fff', background: '#1b2436', textDecoration: 'none', cursor: 'pointer', transition: 'background 0.2s' }}
        >
          Volver a la tienda
        </a>
      </div>
    </div>
  );
}

function normalizePath(p: string): string {
  if (!p) return '/';
  const clean = p.split('?')[0].split('#')[0];
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

function getInitialCatalogFilter(): string {
  if (typeof window === 'undefined') return 'Todas';
  const path = normalizePath(window.location.pathname);
  const searchParams = new URLSearchParams(window.location.search);
  const tipo = searchParams.get('tipo');
  if (tipo === 'armazones' || path === '/armazones') return 'Armazones';
  if (tipo === 'contacto' || tipo === 'lentes-de-contacto' || path === '/lentes-de-contacto') return 'Lentes de Contacto';
  if (searchParams.get('disponibilidad') === 'existencia') return 'Armazones';
  return 'Todas';
}

function App() {
  const [currentPath, setCurrentPath] = useState(normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/'));

  useEffect(() => {
    if (window.location.hash && currentPath === '/') {
      const id = window.location.hash.substring(1);
      const scroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      };
      setTimeout(scroll, 100);
      setTimeout(scroll, 500);
      setTimeout(scroll, 1000);
    }
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      const path = normalizePath(window.location.pathname);
      setCurrentPath(path);
      setIsCatalogOpen(path === '/catalogo' || path === '/armazones' || path.startsWith('/marca/'));
      setCatalogInitialFilter(getInitialCatalogFilter());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // SEO Update
  useEffect(() => {
    let title = "Lensique | Óptica en Zapopan, Guadalajara — Examen con oftalmólogo";
    let desc = "Óptica en Zapopan (zona Guadalajara). Armazones de diseño, micas de alta tecnología y lentes de contacto, con respaldo de oftalmólogo. Compra en línea o agenda tu cita.";
    let canonical = `https://www.lensique.com.mx${currentPath}`;

    if (currentPath === '/armazones') {
      title = "Armazones de diseño en Zapopan | Óptica Lensique";
      desc = "Armazones de diseño y lentes oftálmicos en Zapopan (zona Guadalajara), con respaldo de oftalmólogo. Compra en línea o agenda tu cita.";
    } else if (currentPath.startsWith('/marca/')) {
      const slug = currentPath.replace(/^\/marca\//, '').replace(/\/$/, '');
      const catalog = safeJsonParse(settings.full_catalog_data, []);
      if (catalog.length > 0) {
        const uniqueBrands = Array.from(new Set(catalog.map((p: any) => p.brand || 'Varios')));
        const matchedBrand = uniqueBrands.find((b: any) => slugify(b) === slug);
        if (matchedBrand) {
          title = `Armazones ${matchedBrand} en Zapopan | Óptica Lensique`;
        }
      } else {
        title = typeof document !== 'undefined' ? document.title : title;
      }
    } else if (currentPath === '/catalogo' || currentPath === '/') {
      title = "Lensique | Óptica en Zapopan, Guadalajara — Examen con oftalmólogo";
    } else if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      import('./data/blogPosts').then(({ blogPosts }) => {
        const post = blogPosts.find(p => p.slug === slug);
        if (post) {
          document.title = post.title;
          const descEl = document.querySelector('meta[name="description"]');
          if (descEl) descEl.setAttribute('content', post.metaDescription);
        }
      }).catch(() => {});
    } else if (currentPath === '/cotizador') {
      title = "Cotizador de Micas y Lentes Graduados | Óptica Lensique Zapopan";
      desc = "Calcula el costo de tus micas en menos de un minuto. Monofocales, progresivos, antirreflejante y filtro azul. Óptica en Zapopan.";
    } else if (currentPath === '/lentes-de-contacto') {
      title = "Lentes de contacto en Zapopan y Guadalajara | Óptica Lensique";
      desc = "Lentes de contacto con adaptación por especialista en Zapopan. Marcas originales (Acuvue, Biofinity, Air Optix) para miopía, astigmatismo y presbicia. Agenda tu valoración.";
    } else if (currentPath === '/micas') {
      title = "Micas ZEISS · Lensique";
      desc = "Todas nuestras micas son ZEISS: tecnología óptica alemana de precisión, diseñada para cada necesidad de tu vista.";
    } else if (currentPath === '/seguimiento' || currentPath.startsWith('/p/')) {
      title = "Seguimiento de Pedido | Óptica Lensique";
      desc = "Consulta el estado en tiempo real de tu pedido en Óptica Lensique.";
    } else if (currentPath === '/cotiza-tus-lentes') {
      title = "Cotiza tus lentes por WhatsApp | Óptica Lensique";
      desc = "Cotiza tus lentes por WhatsApp en Óptica Lensique Zapopan. Mándanos tu receta y te decimos el precio el mismo día.";
    }

    if (['/armazones', '/micas', '/cotizador', '/lentes-de-contacto', '/cotiza-tus-lentes', '/', '/catalogo', '/seguimiento'].includes(currentPath) || currentPath.startsWith('/blog/') || currentPath.startsWith('/marca/') || currentPath.startsWith('/p/')) {
        document.title = title;
        let descEl = document.querySelector('meta[name="description"]');
        if (descEl) descEl.setAttribute('content', desc);
        let canonicalEl = document.querySelector('link[rel="canonical"]');
        if (!canonicalEl) {
          canonicalEl = document.createElement('link');
          canonicalEl.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalEl);
        }
        canonicalEl.setAttribute('href', canonical);
    }
  }, [currentPath]);

  const isInitialRender = useRef(true);

  useEffect(() => {
    if (currentPath !== '/cotizador' && currentPath !== '/micas') return;
    
    const handleMessage = (event) => {
      if (event.data?.type === 'lensique-mica') {
        const config = event.data.payload;
        if (config) {
          let configText = `Hola, quiero cotizar mis micas. Esto fue lo que seleccioné en el cotizador:\n`;
          const cleanEtiqueta = (config.etiqueta || '').replace(/\bzeiss\s*·?\s*/gi, '').trim();
          if (cleanEtiqueta) configText += `- ${cleanEtiqueta} (índice ${config.indice})\n`;
          if (config.tratamientos && config.tratamientos.length > 0) configText += `- Tratamientos: ${config.tratamientos.join(', ')}\n`;
          if (config.material) configText += `- Material sugerido: ${config.material}\n`;
          if (config.precioCalculado) configText += `\nPrecio estimado: ${config.precioCalculado}\n`;
          const phone = '523316929111';
          const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(configText)}`;
          window.open(url, '_blank');
        }
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [currentPath]);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
    } else {
      import('./lib/analytics').then(({ trackPageView }) => trackPageView());
    }
    if (currentPath !== '/micas') {
      setSelectedMicaCard(null);
    }
  }, [currentPath]);

  const [isPaymentSuccess, setIsPaymentSuccess] = useState(() => window.location.pathname.includes('/pago/exito'));
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<any>(null);
  const [selectedMicaCard, setSelectedMicaCard] = useState<any>(null);
  const [settings, setSettings] = useState<any>({
    hero_title: 'La perfección en tu mirada.',
    hero_subtitle: 'Óptica en Zapopan con examen por especialista. Armazones de diseñador y micas de precisión ZEISS.',
    hero_eyebrow: 'Lensique Premium',
    about_title: 'Nuestro Compromiso',
    about_text: 'Lensique nació en Zapopan con una idea simple: comprar lentes no debería ser aburrido, complicado, ni costoso. Nos dimos cuenta de que la gente tenía que elegir entre diseños increíbles a precios inalcanzables, o armazones genéricos de mala calidad. Por eso decidimos cambiar las reglas. Traemos los armazones con más estilo y usamos tecnología de última generación en nuestro consultorio clínico para darte una graduación perfecta. Todo esto con un trato humano, directo y transparente. Porque ver bien y verte bien es tu derecho, no un lujo.',
    nav_links: JSON.stringify([
      { name: 'Catálogo', href: '/catalogo' },
      { name: 'Examen', href: '/examen-de-la-vista' },
      { name: 'Micas', href: '/micas' },
      { name: 'Lentes de contacto', href: '/lentes-de-contacto' },
      { name: 'Blog', href: '/blog' },
      { name: 'Nosotros', href: '/nosotros' }
    ]),
    category_bricks: JSON.stringify([
      { id: 'm1', title: 'Monofocales', description: 'Visión nítida en una sola distancia.', image: premiumMonofocal },
      { id: 'm2', title: 'Bifocales', description: 'Visión de cerca y de lejos en un solo lente.', image: premiumBifocal },
      { id: 'm4', title: 'Progresivos', description: 'Visión fluida en todas las distancias.', image: premiumProgressive },
      { id: 'm5', title: 'Fotocromático', description: 'Lentes que se adaptan a la luz solar.', image: premiumPhotochromic },
      { id: 'm6', title: 'Luz azul', description: 'Protección para pantallas digitales.', image: premiumBluelight },
      { id: 'm7', title: 'Trabajos personalizados', description: 'Fabricación especial a medida.', image: premiumCustom },
      { id: 'm8', title: 'Antirreflejantes', description: 'Tratamientos premium sin deslumbramientos.', image: premiumAntireflective }
    ]),
    featured_products: typeof (initialContent as any).featured_products === 'string' ? (initialContent as any).featured_products : JSON.stringify((initialContent as any).featured_products || []),
    featured_contact_lenses: typeof (initialContent as any).featured_contact_lenses === 'string' ? (initialContent as any).featured_contact_lenses : JSON.stringify((initialContent as any).featured_contact_lenses || []),
    full_catalog: JSON.stringify([]),
    full_catalog_data: typeof (initialContent as any).full_catalog_data === 'string' ? (initialContent as any).full_catalog_data : JSON.stringify((initialContent as any).full_catalog_data || [])
  });

  
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBookingFromTriage, setIsBookingFromTriage] = useState(false);
  const [bookingReasons, setBookingReasons] = useState<string | null>(null);
  const [selectedInfoPage, setSelectedInfoPage] = useState<InfoPageData | null>(null);
  const [selectedServiceInfo, setSelectedServiceInfo] = useState<ServiceInfoData | null>(null);
  const [isCatalogOpen, setIsCatalogOpen] = useState(
    window.location.pathname === '/catalogo' ||
    window.location.pathname === '/armazones' ||
    window.location.pathname.startsWith('/marca/')
  );
  const [isStyleQuizOpen, setIsStyleQuizOpen] = useState(false);
  const [isContactQuizOpen, setIsContactQuizOpen] = useState(false);
  const { addItem, items, setIsCartOpen, removeItem, isCartOpen } = useCart();
  const [cartMounted, setCartMounted] = useState(false);
  useEffect(() => {
    if (isCartOpen) setCartMounted(true);
  }, [isCartOpen]);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);
  const [tryOnProduct, setTryOnProduct] = useState<any>(null);
  const [isTriageOpen, setIsTriageOpen] = useState(false);
  const [catalogInitialFilter, setCatalogInitialFilter] = useState(getInitialCatalogFilter);
  const [catalogInitialSearchQuery, setCatalogInitialSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState<any | null>(null);
  const [is404Product, setIs404Product] = useState(false);
  const [configuratorProduct, setConfiguratorProduct] = useState<any>(null);
  const [configuratorInitialSection, setConfiguratorInitialSection] = useState<string | null>(null);
  const [contactConfiguratorProduct, setContactConfiguratorProduct] = useState<any>(null);
    const [cotizadorInitialType, setCotizadorInitialType] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState<string>('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [catalogInitialBrand, setCatalogInitialBrand] = useState('Todas');
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth < 768;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 1. Inspect URL on load and handle popstate for /producto/[slug]
  useEffect(() => {
    const handleUrlRoute = () => {
      const path = window.location.pathname;
      if (path.startsWith('/producto/')) {
        const slug = path.replace(/^\/producto\//, '').replace(/\/$/, '');
        const catalog = safeJsonParse(settings.full_catalog_data, []);
        if (catalog.length > 0) {
          const product = findProductBySlug(catalog, slug);
          if (product) {
            const isContact = String(product.category || '').toLowerCase().includes('contacto');
            const searchParams = new URLSearchParams(window.location.search);
            const autoConfigure = searchParams.has('configurar') || searchParams.has('micas');
            if (autoConfigure) {
              if (isContact) {
                setContactConfiguratorProduct(product);
              } else {
                setConfiguratorProduct(product);
              }
            } else {
              setSelectedProductDetail(product);
            }
            setIs404Product(false);
          } else {
            setSelectedProductDetail(null);
            setIs404Product(true);
            document.title = "404 - Página no encontrada | Óptica Lensique";
            let robotsEl = document.querySelector('meta[name="robots"]');
            if (!robotsEl) {
              robotsEl = document.createElement('meta');
              robotsEl.setAttribute('name', 'robots');
              document.head.appendChild(robotsEl);
            }
            robotsEl.setAttribute('content', 'noindex, follow');
          }
        }
      } else {
        setIs404Product(false);
        if (path === '/devoluciones') {
          setSelectedInfoPage(returnsData);
        } else if (path === '/aviso-de-privacidad' || path === '/privacidad') {
          setSelectedInfoPage(privacyData);
        } else if (path === '/terminos' || path === '/terminos-y-condiciones') {
          setSelectedInfoPage(termsData);
        } else if (path === '/cookies' || path === '/politica-de-cookies') {
          setSelectedInfoPage(cookiesData);
        } else if (path === '/agendar-cita') {
          setSelectedProduct('Examen de la Vista');
          setIsBookingOpen(true);
        } else if (path === '/catalogo') {
          if (typeof window !== 'undefined' && window.location.hash && window.location.hash.includes('servicios')) {
            setIsCatalogOpen(false);
            setCurrentPath('/');
            window.history.replaceState(null, '', '/#servicios');
          } else {
            setCatalogInitialFilter(getInitialCatalogFilter());
            setIsCatalogOpen(true);
            setCurrentPath('/catalogo');
          }
        } else if (path.startsWith('/marca/')) {
          const slug = path.replace(/^\/marca\//, '').replace(/\/$/, '');
          const catalog = safeJsonParse(settings.full_catalog_data, []);
          if (catalog.length > 0) {
            const uniqueBrands = Array.from(new Set(catalog.map(p => p.brand || 'Varios')));
            const matchedBrand = uniqueBrands.find((b: any) => slugify(b) === slug);
            if (matchedBrand) {
              setCatalogInitialFilter('Todas');
              setCatalogInitialBrand(matchedBrand as string);
              setIsCatalogOpen(true);
              setCurrentPath('/catalogo');
            } else {
              document.title = "404 - Marca no encontrada | Óptica Lensique";
              let robotsEl = document.querySelector('meta[name="robots"]');
              if (!robotsEl) {
                robotsEl = document.createElement('meta');
                robotsEl.setAttribute('name', 'robots');
                document.head.appendChild(robotsEl);
              }
              robotsEl.setAttribute('content', 'noindex, follow');
            }
          }
        }
      }
    };

    handleUrlRoute();
    window.addEventListener('popstate', handleUrlRoute);
    return () => window.removeEventListener('popstate', handleUrlRoute);
  }, [settings.full_catalog_data]);

  // 2. Sync history pushState, SEO title, meta tags, and JSON-LD when selectedProductDetail changes
  useEffect(() => {
    if (selectedProductDetail) {
      import('./lib/analytics').then(({ trackViewItem }) => trackViewItem(selectedProductDetail));

      const slug = getProductSlug(selectedProductDetail);
      const targetPath = `/producto/${slug}`;
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ productId: selectedProductDetail.id }, '', targetPath);
      }

      // Dynamic Title & Description
      const isContact = String(selectedProductDetail.category || '').toLowerCase().includes('contacto');
      const categoryLabel = isContact ? 'Lentes de Contacto' : 'Armazón oftálmico';
      const displayName = getDisplayName(selectedProductDetail);
      const pageTitle = `${displayName} | ${categoryLabel} | Óptica Lensique`;
      
      const brand = (selectedProductDetail.brand && selectedProductDetail.brand !== 'null') ? `${selectedProductDetail.brand.trim()} ` : '';
      const model = displayName; // Used later for JSON-LD description fallback
      document.title = pageTitle;

      // Dynamic Canonical link
      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      const canonicalUrl = `https://www.lensique.com.mx/producto/${slug}`;
      canonicalEl.setAttribute('href', canonicalUrl);

      // Dynamic Meta Description
      let descEl = document.querySelector('meta[name="description"]');
      if (!descEl) {
        descEl = document.createElement('meta');
        descEl.setAttribute('name', 'description');
        document.head.appendChild(descEl);
      }
      const descText = selectedProductDetail.description || `Compra ${brand}${model} (${categoryLabel}) en Óptica Lensique. Atención profesional y envío disponible.`;
      descEl.setAttribute('content', descText);

      // Dynamic Open Graph Tags
      const setMetaProperty = (property: string, content: string) => {
        let el = document.querySelector(`meta[property="${property}"]`);
        if (!el) {
          el = document.createElement('meta');
          el.setAttribute('property', property);
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };

      const rawImg = (selectedProductDetail.images && selectedProductDetail.images.length > 0) 
        ? selectedProductDetail.images[0].image_url 
        : selectedProductDetail.image_url;
      const absImage = resolveImageUrl(rawImg, 'https://www.lensique.com.mx/hero_glasses.jpg');
      
      setMetaProperty('og:title', pageTitle);
      setMetaProperty('og:description', descText);
      setMetaProperty('og:image', absImage);
      setMetaProperty('og:url', canonicalUrl);
      setMetaProperty('og:type', 'product');

      // Dynamic JSON-LD schema
      const isOutOfStock = selectedProductDetail.stock != null && selectedProductDetail.stock !== '' && Number(selectedProductDetail.stock) <= 0;
      const isFrame = !String(selectedProductDetail.category || '').toLowerCase().includes('sol') && !String(selectedProductDetail.category || '').toLowerCase().includes('contacto');
      const basePrice = Number(selectedProductDetail.price_incl_tax) || 0;
      const displayPrice = basePrice;
      const numericPrice = displayPrice.toFixed(2);
      
      const deliv = calculateDeliveryTime(selectedProductDetail);
      const estAvailabilityDate = addBusinessDays(new Date(), deliv.maxDays || 10).toISOString().split('T')[0];

      const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": `${brand}${model} - ${categoryLabel}`,
        "image": [absImage],
        "description": descText + (isFrame ? ' con opción de micas graduadas ZEISS' : ''),
        "sku": selectedProductDetail.sku || slug,
        "mpn": selectedProductDetail.sku || slug,
        "brand": { "@type": "Brand", "name": selectedProductDetail.brand || "Lensique" },
        "offers": {
          "@type": "Offer",
          "url": canonicalUrl,
          "priceCurrency": "MXN",
          "price": numericPrice,
          "itemCondition": "https://schema.org/NewCondition",
          "availability": isOutOfStock ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
          ...(isOutOfStock ? { "availabilityDate": estAvailabilityDate } : {}),
          "seller": { "@type": "Organization", "name": "Óptica Lensique" }
        }
      };

      // Ensure NO duplicate Product JSON-LD script exists
      const existingProductScripts = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
        .filter(s => s.id === 'product-jsonld' || (s.textContent && (s.textContent.includes('"@type": "Product"') || s.textContent.includes('"@type":"Product"'))));

      let scriptEl = document.getElementById('product-jsonld') as HTMLScriptElement | null;
      if (!scriptEl && existingProductScripts.length > 0) {
        scriptEl = existingProductScripts[0] as HTMLScriptElement;
        scriptEl.id = 'product-jsonld';
      }
      if (existingProductScripts.length > 1) {
        for (let i = 1; i < existingProductScripts.length; i++) {
          existingProductScripts[i].remove();
        }
      }
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'product-jsonld';
        scriptEl.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(productSchema, null, 2);

    } else {
      const catalog = safeJsonParse(settings.full_catalog_data, []);
      if (catalog.length > 0 && window.location.pathname.startsWith('/producto/')) {
        const slug = window.location.pathname.replace(/^\/producto\//, '').replace(/\/$/, '');
        const product = findProductBySlug(catalog, slug);
        if (product) {
          if (window.history.state && window.history.state.productId) {
            window.history.back();
          } else {
             // Do nothing to avoid jumping randomly to /armazones
          }
        }
      }
      
      const scriptEl = document.getElementById('product-jsonld');
      if (scriptEl) scriptEl.remove();
    }
  }, [selectedProductDetail]);

  useEffect(() => {
    if (isBookingOpen) {
      if (window.location.pathname !== '/agendar-cita') {
        window.history.pushState({ booking: true }, '', '/agendar-cita');
      }
      document.title = "Agenda tu Examen de Vista con Oftalmólogo | Óptica Lensique Zapopan";
      
      if (!selectedDate) {
        const today = new Date();
        today.setHours(0,0,0,0);
        setSelectedDate(today);
      }
    } else {
      if (window.location.pathname === '/agendar-cita') {
        window.history.pushState(null, '', '/');
        document.title = "Lensique | Óptica en Zapopan, Guadalajara — Examen con oftalmólogo";
      }
    }
  }, [isBookingOpen]);

  

    useEffect(() => {
    if (currentPath === '/micas' && typeof window !== 'undefined' && window.location.hash.includes('cotizador')) {
      setTimeout(() => {
        const el = document.getElementById('cotizador-micas');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, [currentPath]);

  useEffect(() => {
    if (isCatalogOpen) {
      if (window.location.pathname !== '/catalogo' && !window.location.pathname.startsWith('/marca/') && window.location.pathname !== '/armazones' && window.location.pathname !== '/lentes-de-contacto') {
        setCurrentPath('/catalogo');
        window.history.pushState({ catalog: true }, '', '/catalogo');
        document.title = "Catálogo | Óptica Lensique";
      }
    } else {
      if (window.location.pathname === '/catalogo' || window.location.pathname.startsWith('/marca/')) {
        setCurrentPath('/');
        window.history.pushState(null, '', '/');
        document.title = 'Lensique | Óptica en Zapopan, Guadalajara – Examen con oftalmólogo';
      }
    }
  }, [isCatalogOpen]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    const handleWhatsappClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href*="wa.me"], a[href*="api.whatsapp.com"]');
      if (!link) return;
      if (link.getAttribute('data-wa-tracked') === 'true') return;
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'contacto_whatsapp', {
          origen: link.getAttribute('data-wa-origen') || link.className || 'desconocido',
          pagina: window.location.pathname
        });
      }
    };
    document.addEventListener('click', handleWhatsappClick);
    
    const fetchContent = async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => {
        console.warn('API fetch timed out after 60s - checking if server is waking up...');
        controller.abort();
      }, 60000); 

      try {
        const res = await fetch(`${API_BASE}/api/website/content`, { signal: controller.signal });
        if (res.ok) {
          const data = await res.json();
          setSettings((prev: any) => {
            // Option B: No merge. API is the source of truth.
            const filterCH = (arr: any[]) => arr.filter(p => (p.brand || '').toUpperCase().trim() !== 'CH' && String(p.published) !== '0' && String(p.published) !== 'false' && p.published !== false && p.published !== 0);
            
            const featuredProducts = filterCH(safeJsonParse(data.featured_products));
            const featuredContact = filterCH(safeJsonParse(data.featured_contact_lenses));
            const catalog = filterCH(safeJsonParse(data.full_catalog_data));
            
            return { 
              ...prev, 
              ...data, 
              nav_links: prev.nav_links,
              featured_products: JSON.stringify(featuredProducts),
              featured_contact_lenses: JSON.stringify(featuredContact),
              full_catalog_data: JSON.stringify(catalog)
            };
          });
        }
      } catch (err: any) {
        if (err.name === 'AbortError') {
          console.error('Fetch aborted: The server took too long to respond (Render sleep?).');
        } else {
          console.error('Error fetching website content:', err);
        }
      } finally {
        clearTimeout(timeoutId);
      }
    };

    const scheduleFetch = () => {
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(() => fetchContent(), { timeout: 1500 });
      } else {
        setTimeout(fetchContent, 350);
      }
    };
    scheduleFetch();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleWhatsappClick);
    };
  }, []);

  // UseEffect for body scroll lock: active ONLY while a modal/overlay is genuinely open
  const isAnyOverlayOpen = Boolean(
    isBookingOpen || 
    selectedProductDetail || 
    configuratorProduct || 
    contactConfiguratorProduct || 
    isMobileMenuOpen || 
    isTryOnOpen || 
    selectedTech || 
    selectedMicaCard ||
    isTriageOpen || 
    isStyleQuizOpen || 
    isContactQuizOpen || 
    selectedInfoPage || 
    selectedServiceInfo || 
    isCartOpen
  );

  useEffect(() => {
    if (isAnyOverlayOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
      if (document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    }
    
    return () => {
      document.body.classList.remove('no-scroll');
      if (document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    };
  }, [isAnyOverlayOpen]);

  // Ensure scroll is immediately unlocked when navigating to a standalone page
  useEffect(() => {
    if (!isAnyOverlayOpen) {
      document.body.classList.remove('no-scroll');
      if (document.body.style.overflow === 'hidden') {
        document.body.style.overflow = '';
      }
    }
  }, [currentPath, isAnyOverlayOpen]);

  // Calendar Logic
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: days }, (_, i) => new Date(year, month, i + 1));
  };

  const formatWhatsAppMessage = () => {
    if (!selectedDate || !selectedTime) return '';
    const dateStr = selectedDate.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
    let productMention = '';
    if (selectedProduct) {
      if (selectedProduct === 'Examen de la Vista' || selectedProduct === 'Consulta Médica') {
        productMention = ` para ${selectedProduct.toLowerCase()}`;
      } else {
        productMention = ` por el modelo ${selectedProduct}`;
      }
    }
    const nameIntro = bookingName.trim() ? `Soy ${bookingName.trim()}, me` : 'Me';
    let baseMsg = `Hola Lensique! ${nameIntro} gustaría agendar una cita${productMention} para el ${dateStr} a las ${selectedTime}.`;
    if (bookingReasons) {
      baseMsg += `\nMotivos indicados: ${bookingReasons}.`;
    }
    return baseMsg;
  };

  const handleOpenBooking = (productName?: string, isFromTriage = false, reasons?: string) => {
      setBookingReasons(reasons || null);
      setIsBookingFromTriage(isFromTriage);
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'agendar_cita', {
        pagina: window.location.pathname
      });
    }
    setSelectedProduct(productName || null);
    setIsBookingOpen(true);
  };

  const handleBookingConfirm = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;
    
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'cita_confirmada', {
        pagina: window.location.pathname
      });
    }

    const message = formatWhatsAppMessage();
    const phone = settings.contact_whatsapp || '523316929111';
    const url = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    import('./lib/analytics').then(({ trackLead }) => trackLead());
    window.open(url, '_blank');
    setIsBookingOpen(false);
  };

  const sliderRef = useRef<HTMLDivElement>(null);
  const contactSliderRef = useRef<HTMLDivElement>(null);
  const micasSliderRef = useRef<HTMLDivElement>(null);
  const scrollMicas = (direction: 'left' | 'right') => {
    if (micasSliderRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      micasSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollContact = (direction: 'left' | 'right') => {
    if (contactSliderRef.current) {
      const scrollAmount = direction === 'left' ? -304 : 304;
      contactSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const homeCollections = useMemo(() => {
    const rawCatalog: any[] = safeJsonParse(settings.full_catalog_data, []);
    const fallbackFeatured: any[] = safeJsonParse(settings.featured_products, []);

    // Deduplicate by id, filter out unpublished
    const dedupePublished = (list: any[]) => {
      const uniqueMap = new Map<number | string, any>();
      list.forEach((p: any) => {
        if (p && p.id != null && p.published !== 0 && p.published !== false) {
          if (!uniqueMap.has(p.id)) {
            uniqueMap.set(p.id, p);
          }
        }
      });
      return Array.from(uniqueMap.values());
    };

    const catalogList = dedupePublished(rawCatalog);
    const sourceList = catalogList.length > 0 ? catalogList : dedupePublished(fallbackFeatured);

    const isContact = (p: any) => String(p.category || 'vista').toLowerCase().includes('contacto');

    // 1. Armazones: categoría NO contiene "contacto"
    const armazonesItems = sourceList.filter((p: any) => !isContact(p)).slice(0, 12);

    // 2. Lentes de contacto: categoría contiene "contacto"
    const contactItems = sourceList.filter((p: any) => isContact(p)).slice(0, 12);

    const rows = [
      {
        id: 'armazones',
        title: 'Armazones',
        href: '/armazones',
        targetFilter: 'Armazones',
        targetBrand: 'Todas',
        fallbackImage: heroImg,
        items: armazonesItems
      },
      {
        id: 'lentes-contacto',
        title: 'Lentes de contacto',
        href: '/lentes-de-contacto',
        targetFilter: 'Lentes de Contacto',
        targetBrand: 'Todas',
        fallbackImage: contactLensesImg,
        items: contactItems
      }
    ];

    // Categorías principales: se muestran aunque tengan menos de 4 productos (pero no vacías)
    return rows.filter(r => r.items.length > 0);
  }, [settings.full_catalog_data, settings.featured_products]);

  const handleSeeAllCollection = (col: { href: string; targetFilter?: string; targetBrand?: string }) => {
    setCurrentPath('/catalogo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (col.targetBrand && col.targetBrand !== 'Todas') {
      setCatalogInitialFilter('Todas');
      setCatalogInitialBrand(col.targetBrand);
      setIsCatalogOpen(true);
      window.history.pushState(null, '', col.href || `/marca/${slugify(col.targetBrand)}`);
    } else if (col.targetFilter && col.targetFilter !== 'Todas') {
      setCatalogInitialFilter(col.targetFilter);
      setCatalogInitialBrand('Todas');
      setIsCatalogOpen(true);
      const tipoParam = col.targetFilter === 'Armazones' ? 'armazones' : (col.targetFilter === 'Lentes de Contacto' ? 'contacto' : '');
      const targetUrl = tipoParam ? `/catalogo?tipo=${tipoParam}` : (col.href || '/catalogo');
      window.history.pushState(null, '', targetUrl);
    } else {
      setCatalogInitialFilter('Todas');
      setCatalogInitialBrand('Todas');
      setIsCatalogOpen(true);
      window.history.pushState(null, '', col.href || '/catalogo');
    }
  };

  const scrollPopulares = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = direction === 'left' ? -284 : 284;
      sliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const servicesSliderRef = useRef<HTMLDivElement>(null);

  const scrollServicios = (direction: 'left' | 'right') => {
    if (servicesSliderRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      servicesSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const isEyeExam = !selectedProduct || selectedProduct.toLowerCase().includes('examen');
  
  let timeSlots: string[] = [];
  if (selectedDate) {
    const dayOfWeek = selectedDate.getDay();
    if (dayOfWeek === 6) { // Sábado
      timeSlots = isEyeExam ? [
        '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM'
      ] : [
        '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
      ];
    } else if (dayOfWeek !== 0) { // Lunes - Viernes
      timeSlots = isEyeExam ? [
        '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM',
        '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'
      ] : [
        '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', 
        '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM', '08:00 PM'
      ];
    }
  }

  if (isPaymentSuccess) {
    return <PaymentSuccessView />;
  }

  return (
    <div className={`app-container ${currentPath !== '/cotiza-tus-lentes' ? 'is-editorial-site' : ''} ${currentPath === '/' ? 'is-home-editorial' : ''}`}>
      {selectedTech && (
        <React.Suspense fallback={null}>
          <TechnologyInfoPage 
            tech={selectedTech} 
            resolvedImage={resolveImageUrl(selectedTech.image_url, selectedTech.image) || heroImg}
            onBack={() => setSelectedTech(null)} 
            onBook={() => {
              setSelectedTech(null);
              handleOpenBooking(`Consulta ${selectedTech.title}`);
            }}
          />
        </React.Suspense>
      )}

      {/* Product Detail Modal */}
      {selectedProductDetail && (() => {
          const isContact = String(selectedProductDetail.category || '').toLowerCase().includes('contacto');

          if (isContact) {
            const isOutOfStock = selectedProductDetail.stock != null && selectedProductDetail.stock !== '' && Number(selectedProductDetail.stock) <= 0;
            const basePrice = selectedProductDetail.price_incl_tax || selectedProductDetail.price || 0;
            const deliv = calculateDeliveryTime(selectedProductDetail);
            const fmt = getContactLensFormat(selectedProductDetail);
            const specs = getContactLensCardSpecs(selectedProductDetail);
            const rawImg = (selectedProductDetail.images && selectedProductDetail.images.length > 0) ? selectedProductDetail.images[0].image_url : selectedProductDetail.image_url;
            const imgSrc = resolveImageUrl(rawImg, contactLensesImg, 800) || contactLensesImg;

            return (
              <div
                key="product-detail-modal-overlay"
                className="product-detail-overlay lsq-fade-in"
                style={{ zIndex: 99999 }}
                onClick={() => setSelectedProductDetail(null)}
              >
                <div
                  className="cl-product-modal lsq-modal-in"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button 
                    className="product-detail-close" 
                    onClick={() => setSelectedProductDetail(null)}
                    style={{ position: 'absolute', top: '18px', right: '18px', zIndex: 10, background: 'rgba(255,255,255,0.85)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}
                    aria-label="Cerrar ficha"
                  >
                    <X size={20} color="#16223f" />
                  </button>

                  {/* Izquierda: Imagen limpia en blanco */}
                  <div className="cl-detail-imgcol" style={{ position: 'relative' }}>
                    <div className="cl-detail-badge">
                      {isOutOfStock ? '● SOBRE PEDIDO' : '● EN EXISTENCIA'}
                    </div>
                    <img 
                      src={imgSrc} 
                      alt={selectedProductDetail.name} 
                      onError={(e: any) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = contactLensesImg;
                      }}
                      style={{ maxWidth: '100%', maxHeight: '280px', width: 'auto', height: 'auto', objectFit: 'contain' }}
                    />
                  </div>

                  {/* Derecha: Info con aire */}
                  <div className="cl-detail-info">
                    <div className="cl-detail-cat">Lentes de contacto</div>
                    <h1>
                      <FormatProductName product={selectedProductDetail} />
                    </h1>
                    <div className="cl-detail-price">
                      ${Math.round(basePrice).toLocaleString('es-MX')} <small>/ caja</small>
                    </div>
                    <div className="cl-detail-fmt">
                      {fmt}
                    </div>
                    {specs && (
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '8px 0 12px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 500, color: '#475569', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '999px', padding: '3px 10px', whiteSpace: 'nowrap' }}>
                          {specs.usage}
                        </span>
                      </div>
                    )}
                    <div className="cl-detail-hr" />

                    <div className="cl-detail-deliv">
                      <span className="ic">🕐</span>
                      <div className="tx">
                        <b>{deliv.label}</b>
                        <small>{deliv.subtitle || 'Incluye preparación · te avisamos por WhatsApp cuando esté listo.'}</small>
                      </div>
                    </div>

                    <div className="cl-detail-stock">
                      ¿Lo necesitas antes? <a href="/catalogo?disponibilidad=existencia">Ver modelos en existencia →</a>
                    </div>

                    <button 
                      className="cl-detail-buy"
                      onClick={() => {
                        setContactConfiguratorProduct(selectedProductDetail);
                        setSelectedProductDetail(null);
                      }}
                    >
                      Comprar lentes de contacto
                    </button>

                    <div className="cl-detail-trust">
                      <div><span className="c">✓</span>Asesoría personalizada</div>
                      <div><span className="c">✓</span>Examen de vista incluido</div>
                    </div>

                    {selectedProductDetail.sku && (
                      <div className="cl-detail-sku">
                        SKU · {selectedProductDetail.sku}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          const isOutOfStock = selectedProductDetail.stock != null && selectedProductDetail.stock !== '' && Number(selectedProductDetail.stock) <= 0;
          const isSun = String(selectedProductDetail.category || '').toLowerCase().includes('sol');
          const isFrame = !isSun && !isContact;
          const basePrice = selectedProductDetail.price_incl_tax || selectedProductDetail.price || 0;
          const finalPrice = isFrame ? basePrice + BASE_LENS_PRICE : basePrice;
          const deliv = calculateDeliveryTime(selectedProductDetail);

          return (
            <div
                key="product-detail-modal-overlay"
                className="product-detail-overlay lsq-fade-in"
                style={{ zIndex: 99999 }}
                onClick={() => setSelectedProductDetail(null)}
              >
              <div
                className="product-detail-modal lsq-modal-in"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  className="product-detail-close" 
                  onClick={() => setSelectedProductDetail(null)}
                  style={{ position: 'absolute', top: '18px', right: '18px', zIndex: 10, background: 'rgba(255,255,255,0.85)', border: 'none', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(4px)' }}
                  aria-label="Cerrar ficha"
                >
                  <X size={20} color="#16223f" />
                </button>

                {/* Left: Imagen limpia sobre fondo blanco sin recuadro ni borde */}
                <div className="product-detail-img-col">
                  <div className="product-detail-badge">
                    {isOutOfStock ? '● SOBRE PEDIDO' : '● EN EXISTENCIA'}
                  </div>
                  {(Array.isArray(selectedProductDetail.images) && selectedProductDetail.images.length > 0) ? (
                    <React.Suspense fallback={<div style={{ minHeight: '300px' }} />}>
                      <ProductCarousel 
                        images={selectedProductDetail.images.map((img: any) => ({
                          id: img.id,
                          image_url: resolveImageUrl(img.image_url, undefined)
                        }))}
                        alt={selectedProductDetail.name}
                        hideTryOn={false}
                      />
                    </React.Suspense>
                  ) : (
                    <img
                      src={resolveImageUrl(selectedProductDetail.image_url, selectedProductDetail.image, 800) || heroImg}
                      alt={selectedProductDetail.name}
                      className="product-detail-img"
                      onError={(e: any) => { 
                        const target = e.currentTarget;
                        if (!target.src.includes(heroImg)) target.src = heroImg; 
                      }}
                    />
                  )}
                </div>

                {/* Right: Info con jerarquía y aire */}
                <div className="product-detail-info-col">
                  {/* Categoría UNA SOLA VEZ (marca o 'Armazón') */}
                  <div className="product-detail-cat">
                    {(selectedProductDetail.brand && selectedProductDetail.brand !== 'null')
                      ? formatBrandName(selectedProductDetail.brand)
                      : (isSun ? 'Lentes de Sol' : 'Armazón')}
                  </div>
                  
                  {/* Título grande del modelo */}
                  <h1 className="product-detail-name">
                    <FormatProductName product={selectedProductDetail} />
                  </h1>

                  {/* Precio con desglose claro */}
                  <div className="product-detail-price-box">
                    {isFrame ? (
                      <>
                        <div className="product-detail-price">
                          ${Math.round(basePrice).toLocaleString('es-MX')} <small>· armazón solo</small>
                        </div>
                        <div className="product-detail-breakdown">
                          Armazón ${Math.round(basePrice).toLocaleString('es-MX')} · desde ${Math.round(basePrice + 1899).toLocaleString('es-MX')} con micas
                        </div>
                      </>
                    ) : (
                      <div className="product-detail-price">
                        ${Math.round(basePrice).toLocaleString('es-MX')}
                      </div>
                    )}
                  </div>

                  <div className="product-detail-hr" />

                  {/* Entrega simplificada (sin bloque verde amontonado) */}
                  <div className="product-detail-deliv">
                    <span className="ic">🕐</span>
                    <div className="tx">
                      <b>{deliv.label}</b>
                      <small>{deliv.subtitle || 'Incluye preparación · te avisamos por WhatsApp cuando esté listo.'}</small>
                    </div>
                  </div>

                  {/* Link 'ver en existencia' en su propia línea fuera de entrega */}
                  <div className="product-detail-stock">
                    ¿Lo necesitas antes? <a href="/catalogo?disponibilidad=existencia">Ver modelos en existencia →</a>
                  </div>

                  {/* Dos botones claros con aire entre ellos */}
                  <button 
                    className="product-detail-buy"
                    onClick={() => {
                      if (isSun) {
                        const delTime = calculateDeliveryTime(selectedProductDetail);
                        addItem({
                          type: 'product',
                          title: formatProductTitle(selectedProductDetail, 'Lentes de Sol'),
                          quantity: 1,
                          unit_price: selectedProductDetail.price_incl_tax || 0,
                          product: selectedProductDetail,
                          image: selectedProductDetail.image || (selectedProductDetail.images && selectedProductDetail.images[0]?.image_url),
                          estimatedDeliveryStr: delTime.label,
                          estimatedDeliverySubtitle: delTime.subtitle,
                          maxDeliveryDays: delTime.maxDays,
                          minDeliveryDays: delTime.maxDays
                        });
                        setSelectedProductDetail(null);
                      } else {
                        setSelectedProductDetail(null);
                        setConfiguratorProduct(selectedProductDetail); 
                      }
                    }}
                  >
                    {isSun ? 'Comprar por WhatsApp' : 'Elegir micas'}
                  </button>


                  {/* Fila de confianza con separación */}
                  <div className="product-detail-trust">
                    <div><span className="c">✓</span>Asesoría personalizada</div>
                    <div><span className="c">✓</span>Examen de vista incluido</div>
                  </div>

                  {/* Link agenda con separación */}
                  <a 
                    href="#agendar" 
                    onClick={(e) => { 
                      e.preventDefault(); 
                      handleOpenBooking(selectedProductDetail.name); 
                    }} 
                    className="product-detail-agenda"
                  >
                    ¿Te interesa este modelo? Agenda una cita con nosotros y te asesoramos en persona
                  </a>

                  {/* SKU chico y gris al final */}
                  {selectedProductDetail.sku && (
                    <div className="product-detail-sku">
                      SKU · {selectedProductDetail.sku}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

      {/* Full Catalog View */}
      {isStyleQuizOpen && (
        <React.Suspense fallback={null}>
          <StyleQuiz 
            catalogData={safeJsonParse(settings.full_catalog_data)}
            onClose={() => setIsStyleQuizOpen(false)}
            onViewProduct={(prod) => {
              setIsStyleQuizOpen(false);
              setSelectedProductDetail(prod);
            }}
            onBookAppointment={handleOpenBooking}
          />
        </React.Suspense>
      )}

      {isContactQuizOpen && (
        <React.Suspense fallback={null}>
          <ContactLensQuiz
            catalogData={safeJsonParse(settings.full_catalog_data)}
            onClose={() => setIsContactQuizOpen(false)}
            onViewProduct={(prod) => {
              setIsContactQuizOpen(false);
              setSelectedProductDetail(prod);
            }}
            onBookAppointment={handleOpenBooking}
          />
        </React.Suspense>
      )}


      {isTryOnOpen && (
        <React.Suspense fallback={null}>
          <VirtualTryOn 
            isOpen={isTryOnOpen}
            onClose={() => setIsTryOnOpen(false)}
            product={tryOnProduct}
          />
        </React.Suspense>
      )}

      {contactConfiguratorProduct && (
        <React.Suspense fallback={null}>
          <ContactLensConfiguratorModal
          product={contactConfiguratorProduct}
          onClose={() => setContactConfiguratorProduct(null)}
          onComplete={(config, checkoutNow, careKitToAdd) => {
            setContactConfiguratorProduct(null);
            setSelectedProductDetail(null); // Close product detail

            
            const brandText = contactConfiguratorProduct.brand ? ` ${contactConfiguratorProduct.brand}` : '';
            let configText = `¡Hola! Me interesa comprar lentes de contacto: ${contactConfiguratorProduct.name}${brandText}.\n\nEsta es mi receta:\n`;
            
            const formatEye = (eye: any) => {
              if (eye.sph === 'NA' || eye.sph === 'FOTO' || eye.sph === 'PENDIENTE') return '📋 Receta pendiente — el cliente la enviará por WhatsApp (7 días)';
              let text = `Esfera: ${eye.sph}`;
              if (eye.cyl && eye.axis) text += ` | Cilindro: ${eye.cyl} | Eje: ${eye.axis}`;
              if (eye.add) text += ` | ADD: ${eye.add}`;
              return text;
            };

            const clConfig = config.contactLensConfig;
            if (clConfig.selectedColor) {
              configText += `- Color seleccionado: *${clConfig.selectedColor}*\n`;
            }
            if (clConfig.samePrescription) {
              configText += `- Ambos ojos (OD y OS):\n  ${formatEye(clConfig.prescriptionOD)}\n`;
            } else {
              if (clConfig.quantityOD > 0) {
                configText += `- Ojo Derecho (OD):\n  ${formatEye(clConfig.prescriptionOD)}\n`;
              }
              if (clConfig.quantityOS > 0) {
                configText += `- Ojo Izquierdo (OS):\n  ${formatEye(clConfig.prescriptionOS)}\n`;
              }
            }
            // Curva base y diametro removed as requested
            configText += `- Cantidad: ${clConfig.quantityOD} OD / ${clConfig.quantityOS} OS\n`;
            
            if (clConfig.hasPhoto) {
              configText += `\n*Nota: Adjunté foto de mi receta en el sistema.*\n`;
            }
            
            const totalQty = clConfig.quantityOD + clConfig.quantityOS;
            const unitPrice = Number(contactConfiguratorProduct.price_incl_tax || contactConfiguratorProduct.price || 0);
            const totalPrice = unitPrice * (totalQty > 0 ? totalQty : 1);
            configText += `\n*Precio Estimado Total:* $${Math.round(totalPrice).toLocaleString('es-MX')}\n\n¿Me pueden confirmar el pedido y los métodos de pago?`;

            const delTime = calculateDeliveryTime(contactConfiguratorProduct, clConfig);
            if (!clConfig.rxMethod) {
              clConfig.rxMethod = clConfig.tab === 'rx' ? 'manual' : (clConfig.tab === 'photo' ? 'photo' : 'later');
            }

            const cleanProdName = formatContactLensTitle(contactConfiguratorProduct.name || '');
            const basePrefix = cleanProdName.toLowerCase().startsWith('lentes') ? '' : 'Lentes de contacto ';
            const cleanCartTitle = `${basePrefix}${cleanProdName}`.trim();

            addItem({
              type: 'product',
              title: cleanCartTitle,
              quantity: totalQty > 0 ? totalQty : 1,
              unit_price: unitPrice,
              product: contactConfiguratorProduct,
              image: contactConfiguratorProduct.image || (contactConfiguratorProduct.images && contactConfiguratorProduct.images[0]?.image_url),
              lensConfig: clConfig,
              estimatedDeliveryStr: delTime.label,
              estimatedDeliverySubtitle: delTime.subtitle,
              maxDeliveryDays: delTime.maxDays,
              minDeliveryDays: delTime.minDays,
              // @ts-ignore
              receta: clConfig.prescriptionOD.sph === 'NA' || clConfig.prescriptionPending ? 'PENDIENTE' : undefined,
              // @ts-ignore
              receta_origen: clConfig.prescriptionOD.sph !== 'NA' && !clConfig.prescriptionPending ? 'EXTERNA' : undefined,
              rxText: configText
            });

            const kit = careKitToAdd || clConfig.careKit;
            if (kit) {
              addItem({
                type: 'care_kit',
                concept_type: 'ACCESSORY',
                isCareKit: true,
                title: kit.name || 'Kit de Cuidado para Lentes de Contacto',
                quantity: 1,
                unit_price: Number(kit.price_incl_tax),
                product: kit,
                image: kit.image_url || solutionImg,
                estimatedDeliveryStr: 'Entrega con tus lentes de contacto'
              });
            }

            if (checkoutNow) {
               setIsCartOpen(true);
            }

          }}
        />
        </React.Suspense>
      )}

      {selectedMicaCard && currentPath === '/micas' && (
        <React.Suspense fallback={null}>
          <MicaDetailModal
            mica={selectedMicaCard}
            onClose={() => setSelectedMicaCard(null)}
            onOpenCotizador={() => {
              const micaContent = { m1: 'Monofocales', m2: 'Bifocales', m4: 'Progresivos', m5: 'Fotocromático' };
              const initialType = micaContent[selectedMicaCard.id];
              setSelectedMicaCard(null);
              window.history.pushState({}, '', '/cotizador' + (initialType ? '?tipo=' + encodeURIComponent(initialType) : ''));
              window.dispatchEvent(new PopStateEvent('popstate'));
            }}
          />
        </React.Suspense>
      )}

      

      {configuratorProduct && (
        <React.Suspense fallback={null}>
          <LensConfiguratorModal
          product={configuratorProduct}
          initialSection={configuratorInitialSection}
          onClose={() => {
            setConfiguratorProduct(null);
            setConfiguratorInitialSection(null);
          }}
          onComplete={(config) => {
            setConfiguratorProduct(null);
            setConfiguratorInitialSection(null);
            setSelectedProductDetail(null);
            
            const product = config.originalProduct || configuratorProduct;
            const productPrice = product.price_incl_tax || product.price || 0;

            if (config.onlyFrame) {
              const delTime = calculateDeliveryTime(product, undefined);
              addItem({
                type: 'product',
                title: formatProductTitle(product, 'Armazón'),
                quantity: 1,
                unit_price: productPrice,
                product: product,
                image: product.image || (product.images && product.images[0]?.image_url),
                estimatedDeliveryStr: delTime.label,
                estimatedDeliverySubtitle: delTime.subtitle,
                maxDeliveryDays: delTime.maxDays,
                minDeliveryDays: delTime.maxDays
              });
              setIsCartOpen(true);
              return;
            }

            // Remove any previously added broken item for this product if replacing
            const existingBrokenIndex = items.findIndex(it => it.type === 'frame_with_lenses' && (!it.lensConfig || !it.lensConfig.rxMethod) && it.product?.id === product.id);
            if (existingBrokenIndex >= 0) {
              removeItem(items[existingBrokenIndex].id);
            }

            const safeBrand = (product.brand && product.brand !== 'null') ? product.brand : '';
            let configText = `¡Hola! Me interesa comprar el armazón ${product.name}${safeBrand ? ' ' + safeBrand : ''}.\n\nEsta es mi configuración de micas:\n`;
            
            if (config.etiqueta) {
              const cleanEtiqueta = config.etiqueta.replace(/\bzeiss\s*·?\s*/gi, '').trim();
              configText += `• ${cleanEtiqueta} · índice ${config.indice}\n`;
            }
            if (config.tratamientoNombre && config.tratamiento && config.tratamiento !== 'none') {
              const cleanTrat = config.tratamientoNombre
                .replace(/\b\(?blueguard\)?/gi, '')
                .replace(/\b\(?photofusion\s*x?\)?/gi, '')
                .trim();
              configText += `• Tratamiento: ${cleanTrat}\n`;
            }
            if (config.montaje && config.montaje !== 'completo') {
              const montLabel = config.montaje === 'al_aire' ? 'Al aire (3 piezas)' : 'Semi al aire';
              configText += `• Montaje: ${montLabel}\n`;
            }
            
            const pvp = config.pvp || 0;
            const finalUnitPrice = config.total || (pvp + productPrice);

            configText += `• Precio micas (el par): $${Math.round(pvp).toLocaleString('es-MX')}\n`;
            configText += `• Precio armazón: $${Math.round(productPrice).toLocaleString('es-MX')}\n`;

            const formatRx = (eye: any) => {
              if (!eye) return '';
              let txt = `Esf ${eye.esf >= 0 ? '+' : ''}${(eye.esf || 0).toFixed(2)}`;
              if (eye.cil) txt += ` Cil ${(eye.cil).toFixed(2)}`;
              if (eye.eje) txt += ` Eje ${eye.eje}°`;
              if (eye.add) txt += ` Add +${Number(eye.add).toFixed(2)}`;
              return txt;
            };

            if (config.rxMethod === 'photo') {
              configText += `\n*Nota: Receta adjunta (${config.photoName || 'foto/PDF'}).*\n`;
            } else if (config.rxMethod === 'later') {
              configText += `\n*Nota: Receta pendiente — el cliente la enviará por WhatsApp.*\n`;
            } else if (config.od || config.oi) {
              const odStr = formatRx(config.od);
              const oiStr = formatRx(config.oi);
              if (odStr !== 'Esf +0.00' || oiStr !== 'Esf +0.00' || config.od?.cil || config.oi?.cil) {
                 configText += `\nMi graduación:\n  OD: ${odStr}\n  OI: ${oiStr}\n`;
              }
            }
            
            if (config.pd) {
               if (typeof config.pd === 'object') {
                  configText += `  DI/PD: OD ${config.pd.od || '?'} mm / OI ${config.pd.oi || '?'} mm\n`;
               } else {
                  configText += `  DI/PD: ${config.pd}\n`;
               }
            }

            configText += `\n*Precio Estimado Total:* $${Math.round(finalUnitPrice).toLocaleString('es-MX')}\n\n¿Me pueden confirmar el pedido y los métodos de pago?`;
            config.rxText = configText;
            
            const delTime = calculateDeliveryTime(product, config);
            addItem({
              type: 'frame_with_lenses',
              title: formatProductTitle(product, 'Lentes'),
              quantity: 1,
              unit_price: finalUnitPrice,
              product: product,
              lensConfig: config,
              image: product.image || (product.images && product.images[0]?.image_url),
              estimatedDeliveryStr: delTime.label,
              estimatedDeliverySubtitle: delTime.subtitle,
              maxDeliveryDays: delTime.maxDays,
              minDeliveryDays: delTime.maxDays
            });
            setIsCartOpen(true);
          }}
        />
        </React.Suspense>
      )}

      {cartMounted && (
        <React.Suspense fallback={null}>
          <CartDrawer 
            onOpenConfigurator={(productToOpen, section) => {
              setConfiguratorInitialSection(section || '3');
              setConfiguratorProduct(productToOpen);
            }}
          />
        </React.Suspense>
      )}

      {isTriageOpen && (
        <React.Suspense fallback={null}>
          <TriageModal onClose={() => setIsTriageOpen(false)} onSelectService={handleOpenBooking} />
        </React.Suspense>
      )}

        {/* Mobile sticky agenda bar removed - Agenda CTA is strategic in hero, nav and service cards */}

        {/* Booking Modal */}
        {isBookingOpen && (
          <div className="modal-overlay lsq-fade-in" onClick={() => setIsBookingOpen(false)}>
            <div 
              className="booking-modal lsq-modal-in"
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setIsBookingOpen(false)} aria-label="Cerrar ventana de agendar cita">
                <X size={20} />
              </button>

              <div className="modal-header">
                <h2>{isEyeExam ? 'Agendar examen de vista' : (selectedProduct || 'Agendar tu cita')}</h2>
                <p>Selecciona fecha y hora para tu visita en Zapopan</p>
              </div>

              <div className={`booking-content-grid ${selectedDate ? 'has-date' : ''}`}>
                <div className={`calendar-container ${selectedDate ? 'hidden-on-mobile' : ''}`}>
                  <div className="calendar-nav">
                    <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))} aria-label="Mes anterior">
                      <ChevronLeft size={18} />
                    </button>
                    <h3>
                      {currentMonth.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' })}
                    </h3>
                    <button type="button" onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))} aria-label="Mes siguiente">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  
                  <div className="calendar-grid">
                    {['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => (
                      <div key={`weekday-${d}-${i}`} className="calendar-day-label">{d}</div>
                    ))}
                    {Array.from({ length: new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay() }).map((_, i) => (
                      <div key={`pad-${i}`} className="calendar-day empty"></div>
                    ))}
                    {getDaysInMonth(currentMonth).map(date => {
                      const isSelected = selectedDate?.toDateString() === date.toDateString();
                      const today = new Date();
                      today.setHours(0,0,0,0);
                      const isToday = date.toDateString() === today.toDateString();
                      const isPast = date < today;
                      const isSunday = date.getDay() === 0;
                      const isDisabled = isPast || isSunday;
                      
                      return (
                        <button 
                          type="button"
                          key={`day-${date.toISOString()}`}
                          className={`calendar-day ${isSelected ? 'selected' : ''} ${isDisabled ? 'past' : ''} ${isToday && !isSelected ? 'is-today' : ''}`}
                          disabled={isDisabled}
                          onClick={() => setSelectedDate(date)}
                          aria-label={date.toLocaleDateString('es-MX', { dateStyle: 'full' })}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {selectedDate && (
                  <div 
                    className="booking-right-panel lsq-fade-in"
                  >
                      <div className="time-selection">
                        <div className="time-header">
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <Clock size={15} />
                            <span>Horarios disponibles</span>
                          </div>
                          {selectedDate && (
                            <span className="booking-date-badge">
                              {selectedDate.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric', month: 'short' })}
                            </span>
                          )}
                          <button 
                            type="button"
                            className="d-md-none booking-change-date-btn" 
                            onClick={() => setSelectedDate(null)}
                          >
                            Cambiar fecha
                          </button>
                        </div>
                        <div className="time-grid">
                          {timeSlots.map(time => {
                            let isPastTime = false;
                            if (selectedDate && selectedDate.toDateString() === new Date().toDateString()) {
                              const now = new Date();
                              const [timeStr, modifier] = time.split(' ');
                              let [hours, minutes] = timeStr.split(':').map(Number);
                              if (hours === 12) {
                                hours = modifier === 'AM' ? 0 : 12;
                              } else if (modifier === 'PM') {
                                hours += 12;
                              }
                              const slotTime = new Date(selectedDate);
                              slotTime.setHours(hours, minutes, 0, 0);
                              isPastTime = slotTime < now;
                            }
                            return (
                              <button 
                                type="button"
                                key={`time-${time}`}
                                className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                                onClick={() => setSelectedTime(time)}
                                disabled={isPastTime}
                                aria-label={`Horario ${time}`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="booking-name-wrap">
                        <label htmlFor="booking-name-input">
                          <User size={13} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px' }} />
                          Tu nombre completo
                        </label>
                        <input 
                          id="booking-name-input"
                          type="text" 
                          placeholder="Escribe tu nombre y apellido" 
                          value={bookingName}
                          onChange={(e) => setBookingName(e.target.value)}
                          aria-label="Tu nombre completo"
                        />
                      </div>
                    </div>
                  )}
              </div>

              <div className="modal-footer">
                <button 
                  type="button"
                  className={`btn-booking-confirm ${(!selectedDate || !selectedTime || !bookingName.trim()) ? 'disabled' : ''}`}
                  disabled={!selectedDate || !selectedTime || !bookingName.trim()}
                  onClick={handleBookingConfirm}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                  </svg>
                  {selectedTime ? `Confirmar cita (${selectedTime}) por WhatsApp` : 'Confirmar cita por WhatsApp'}
                </button>
              </div>
            </div>
          </div>
        )}

      {!currentPath.startsWith('/marca/') && currentPath !== '/cotiza-tus-lentes' && (
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="announcement-bar">
          Agenda tu examen de vista hoy. <strong>Atención personalizada en Zapopan.</strong>
        </div>
          <div className="nav-content">
            <div className="nav-left">
              <a href="/" className="logo" aria-label="Ir al inicio - Óptica Lensique">
                <img src={logo} alt="Lensique" className="logo-img" width="126" height="24" decoding="async" />
              </a>
            </div>

            <div className="nav-links d-none-mobile">
              {safeJsonParse(settings.nav_links).map((link: any, i: number) => (
                <a 
                  key={`nav-${i}-${link.name}`} 
                  href={link.href} 
                  className="nav-link"
                  onClick={(e) => {
                    if (link.name === 'Catálogo' || link.href === '/catalogo') {
                      e.preventDefault();
                      setCatalogInitialFilter('Todas');
                      setIsCatalogOpen(true);
                      setCurrentPath('/catalogo');
                      window.history.pushState(null, '', '/catalogo');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.name === 'Examen' || link.href === '/examen-de-la-vista') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/examen-de-la-vista');
                      window.history.pushState(null, '', '/examen-de-la-vista');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.name === 'Servicios' || link.href === '#servicios' || link.href.startsWith('#')) {
                      e.preventDefault();
                      const targetHash = link.href.startsWith('#') ? link.href : '#servicios';
                      const targetId = targetHash.replace('#', '');
                      setIsCatalogOpen(false);
                      if (currentPath !== '/') {
                        setCurrentPath('/');
                        window.history.pushState(null, '', '/' + targetHash);
                        setTimeout(() => {
                          const target = document.getElementById(targetId) || document.querySelector(targetHash);
                          if (target) target.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      } else {
                        window.history.pushState(null, '', targetHash);
                        const target = document.getElementById(targetId) || document.querySelector(targetHash);
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }
                    } else if (link.href === '/micas') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/micas');
                      window.history.pushState(null, '', '/micas');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/lentes-de-contacto') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/lentes-de-contacto');
                      window.history.pushState(null, '', '/lentes-de-contacto');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/blog') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/blog');
                      window.history.pushState(null, '', '/blog');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/nosotros') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/nosotros');
                      window.history.pushState(null, '', '/nosotros');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="nav-right">
              <button 
                className="nav-icon-btn" 
                onClick={() => setIsCartOpen(true)} 
                aria-label="Ver carrito de compras"
                style={{ position: 'relative' }}
              >
                <ShoppingBag size={24} />
                {items.length > 0 && (
                  <span style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#009ee3', color: '#fff', fontSize: '11px', fontWeight: 'bold', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {items.length}
                  </span>
                )}
              </button>

              <button 
                className="nav-icon-btn mobile-menu-btn" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </nav>
      )}

        {isMobileMenuOpen && (
          <div 
            className="mobile-menu lsq-slide-down"
          >
            <a
              href="/"
              className="mobile-link"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                setIsCatalogOpen(false);
                setCurrentPath('/');
                window.history.pushState(null, '', '/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Inicio</span>
              <span style={{ fontSize: '15px', color: '#94a3b8' }}>›</span>
            </a>

            {safeJsonParse(settings.nav_links).map((link: any, i: number) => {
              if (link.name === 'Inicio' || link.href === '/') return null;
              return (
                <a 
                  key={`mob-${i}-${link.name}`} 
                  href={link.href} 
                  className="mobile-link" 
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (link.name === 'Catálogo' || link.href === '/catalogo') {
                      e.preventDefault();
                      setCatalogInitialFilter('Todas');
                      setIsCatalogOpen(true);
                      setCurrentPath('/catalogo');
                      window.history.pushState(null, '', '/catalogo');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.name === 'Examen' || link.href === '/examen-de-la-vista') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/examen-de-la-vista');
                      window.history.pushState(null, '', '/examen-de-la-vista');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/micas') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/micas');
                      window.history.pushState(null, '', '/micas');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/lentes-de-contacto') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/lentes-de-contacto');
                      window.history.pushState(null, '', '/lentes-de-contacto');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/blog') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/blog');
                      window.history.pushState(null, '', '/blog');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href === '/nosotros') {
                      e.preventDefault();
                      setIsCatalogOpen(false);
                      setCurrentPath('/nosotros');
                      window.history.pushState(null, '', '/nosotros');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else if (link.href.startsWith('#') || link.name === 'Servicios') {
                      e.preventDefault();
                      const targetHash = link.href.startsWith('#') ? link.href : '#servicios';
                      const targetId = targetHash.replace('#', '');
                      setIsCatalogOpen(false);
                      if (currentPath !== '/') {
                        setCurrentPath('/');
                        window.history.pushState(null, '', '/' + targetHash);
                        setTimeout(() => {
                          const target = document.getElementById(targetId) || document.querySelector(targetHash);
                          if (target) target.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      } else {
                        window.history.pushState(null, '', targetHash);
                        const target = document.getElementById(targetId) || document.querySelector(targetHash);
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                  }}
                >
                  <span>{link.name}</span>
                  <span style={{ fontSize: '15px', color: '#94a3b8' }}>›</span>
                </a>
              );
            })}

            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleOpenBooking('Examen de la Vista');
                }}
                style={{
                  width: '100%',
                  padding: '14px 20px',
                  background: '#16223f',
                  color: '#ffffff',
                  borderRadius: '50px',
                  fontWeight: 700,
                  fontSize: '15px',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <Calendar size={18} />
                <span>Agendar examen de vista</span>
              </button>
              <a
                href="https://wa.me/523316929111"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (typeof window !== 'undefined' && (window as any).fbq) (window as any).fbq('track', 'Lead');
                }}
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  color: '#16a34a',
                  fontWeight: 600,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '6px'
                }}
              >
                <span style={{ fontSize: '16px' }}>💬</span> ¿Dudas? Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        )}

      <main>
        {(currentPath === '/catalogo' || currentPath === '/armazones' || currentPath.startsWith('/marca/')) && (
          <div className="catalog-standalone-wrapper">
            <h1 className="catalog-standalone-title">
              Armazones y lentes graduados en Zapopan
            </h1>
            <FullCatalog 
              isOpen={true} 
              isStandalone={true}
              isPage={true}
              onClose={() => {
                setIsCatalogOpen(false);
                setCurrentPath('/');
                window.history.pushState(null, '', '/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              catalogData={safeJsonParse(settings.full_catalog_data)}
              initialFilter={currentPath === '/armazones' ? 'Armazones' : (catalogInitialFilter || 'Todas')}
              initialSearchQuery={catalogInitialSearchQuery}
              initialBrand={catalogInitialBrand}
              onViewProduct={(prod) => {
                setSelectedProductDetail(prod);
              }}
              onConfigureProduct={(prod) => {
                setConfiguratorProduct(prod);
              }}
              onTryOn={(prod) => {
                setTryOnProduct(prod);
                setIsTryOnOpen(true);
              }}
            />
            <section className="statement-banner-section" style={{ marginTop: '0' }}>
              <div className="statement-block">
                <span className="statement-eyebrow">Garantía Lensique</span>
                <p className="statement-headline">Tu visión perfecta, garantizada.</p>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '20px' }}>
                    <div style={{ textAlign: 'center', maxWidth: '200px' }}>
                        <Shield size={32} color="#9a7b3e" style={{ margin: '0 auto 10px' }} />
                        <h4 style={{ fontWeight: 600 }}>Garantía de adaptación</h4>
                        <p style={{ fontSize: '14px', color: '#515154' }}>30 días para adaptarte a tu graduación.</p>
                    </div>
                </div>
                <button className="btn btn-wp-primary" onClick={() => handleOpenBooking()} style={{ marginTop: '30px' }}>Agendar cita</button>
              </div>
            </section>
          </div>
        )}

        {currentPath === '/cotizador' && (
          <div style={{ paddingTop: '80px', backgroundColor: '#f8fafc', paddingBottom: '80px' }}>
            <h1 style={{ fontSize: '36px', fontWeight: 700, color: '#1d1d1f', margin: '0 20px 40px', textAlign: 'center' }}>Cotiza tus micas en menos de un minuto</h1>
            <div style={{ maxWidth: '1100px', margin: '0 auto', background: 'var(--bg, #f1ede5)', height: '90vh', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.15)' }}>
              <iframe 
                src={`/asesor_zeiss.html?v=2.0.0${new URLSearchParams(window.location.search).get('tipo') ? `&initialType=${encodeURIComponent(new URLSearchParams(window.location.search).get('tipo')!)}` : ''}${new URLSearchParams(window.location.search).get('montaje') ? `&montaje=${encodeURIComponent(new URLSearchParams(window.location.search).get('montaje')!)}` : ''}`}
                title="Asesor Visual ZEISS"
                style={{ width: '100%', height: '100%', border: 'none', borderRadius: 'inherit' }}
              />
            </div>
          </div>
        )}

        {currentPath === '/lentes-de-contacto' && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <ContactLensServicePage
              onNavigateToCatalog={(cat) => {
                setCatalogInitialFilter('Lentes de Contacto');
                setIsCatalogOpen(true);
                setCurrentPath('/catalogo');
                window.history.pushState(null, '', '/catalogo?tipo=contacto');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenWhatsApp={(msg) => {
                const cleanPhone = (settings.contact_whatsapp || '523316929111').replace(/\D/g, '');
                window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg || 'Hola, tengo dudas sobre lentes de contacto')}`, '_blank', 'noopener,noreferrer');
              }}
              onBookExam={() => handleOpenBooking('Valoración de Lentes de Contacto')}
              onViewProduct={(product) => setSelectedProductDetail(product)}
              featuredProducts={safeJsonParse(settings.featured_contact_lenses).length > 0 ? safeJsonParse(settings.featured_contact_lenses) : safeJsonParse(settings.full_catalog_data).filter((p: any) => String(p.category || '').toLowerCase().includes('contacto'))}
              contactWhatsapp={settings.contact_whatsapp}
            />
          </React.Suspense>
        )}

        {currentPath === '/blog' && (
          <div style={{ paddingTop: '80px', backgroundColor: '#f8fafc', paddingBottom: '80px' }}>
            <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
              <BlogList />
            </React.Suspense>
          </div>
        )}

        
        {currentPath === '/micas' && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <MicasZeissPage />
          </React.Suspense>
        )}

        {currentPath === '/nosotros' && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <AboutUsPage
              onOpenBooking={handleOpenBooking}
              onOpenCatalog={(filter = 'Todas') => {
                setCatalogInitialFilter(filter);
                setIsCatalogOpen(true);
                setCurrentPath('/catalogo');
                window.history.pushState(null, '', filter === 'Todas' ? '/catalogo' : `/catalogo?tipo=${slugify(filter)}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              contactWhatsapp={settings.contact_whatsapp}
              contactLocation={settings.contact_location}
              aboutTitle={settings.about_title}
              aboutText={settings.about_text}
            />
          </React.Suspense>
        )}

        {currentPath.startsWith('/blog/') && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <BlogPost slug={currentPath.replace('/blog/', '')} />
          </React.Suspense>
        )}

        {(currentPath === '/seguimiento' || currentPath.startsWith('/p/')) && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <OrderTracking
              currentPath={currentPath}
              contactWhatsapp={settings.contact_whatsapp}
              onNavigate={(path) => {
                setCurrentPath(path);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </React.Suspense>
        )}

        {currentPath === '/examen-de-la-vista' && (
          <React.Suspense fallback={<div style={{ minHeight: '600px' }} />}>
            <ExamenVistaPage
              onOpenBooking={handleOpenBooking}
              onOpenCatalog={() => {
                setCatalogInitialFilter('Todas');
                setIsCatalogOpen(true);
                setCurrentPath('/catalogo');
                window.history.pushState(null, '', '/catalogo');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenCotizador={() => {
                setCurrentPath('/cotizador');
                window.history.pushState(null, '', '/cotizador');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              contactWhatsapp={settings.contact_whatsapp}
              contactLocation={settings.contact_location}
            />
          </React.Suspense>
        )}

        {currentPath === '/cotiza-tus-lentes' && (
          <React.Suspense fallback={<div style={{ minHeight: '100dvh', background: '#ffffff' }} />}>
            <CotizaWhatsAppPage
              onNavigateHome={() => {
                const search = window.location.search || '';
                setIsCatalogOpen(false);
                setCurrentPath('/');
                window.history.pushState(null, '', `/${search}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </React.Suspense>
        )}

        {!['/catalogo', '/armazones', '/cotizador', '/lentes-de-contacto', '/cotiza-tus-lentes', '/blog', '/micas', '/nosotros', '/seguimiento', '/examen-de-la-vista'].some(p => currentPath === p || currentPath.startsWith('/blog/') || currentPath.startsWith('/p/') || currentPath.startsWith('/marca/')) && (
          <div>
            {(() => {
              const validStaticRoutes = ['/', '/catalogo', '/armazones', '/lentes-de-contacto', '/cotiza-tus-lentes', '/micas', '/cotizador', '/nosotros', '/agendar-cita', '/devoluciones', '/blog', '/pago/exito', '/garantias', '/faq', '/aviso-de-privacidad', '/privacidad', '/terminos', '/terminos-y-condiciones', '/cookies', '/politica-de-cookies', '/seguimiento', '/examen-de-la-vista'];
              const isDynamicRoute = currentPath.startsWith('/producto/') || currentPath.startsWith('/marca/') || currentPath.startsWith('/blog/') || currentPath.startsWith('/p/');
              const is404Title = typeof document !== 'undefined' && document.title.includes('404');
              const is404 = (!validStaticRoutes.includes(currentPath) && !isDynamicRoute) || is404Product || ((currentPath.startsWith('/producto/') || currentPath.startsWith('/marca/')) && is404Title);
              
              return (
                <>
                  {is404 && (
                    <div style={{ paddingTop: '160px', paddingBottom: '160px', textAlign: 'center', backgroundColor: '#f8f6f2', minHeight: '80vh' }}>
                      <h1 style={{ fontSize: '32px', fontWeight: 700, margin: '0 0 12px', color: '#1b2436' }}>Página no encontrada</h1>
                      <p style={{ fontSize: '16px', color: '#666', margin: '0 0 28px' }}>El enlace no existe o cambió.</p>
                      <a href="/catalogo" className="btn btn-primary" style={{ marginRight: '10px' }} onClick={(e) => {
                        e.preventDefault();
                        setCatalogInitialFilter('Todas');
                        setIsCatalogOpen(true);
                        setCurrentPath('/catalogo');
                        window.history.pushState(null, '', '/catalogo');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}>Ir al catálogo</a>
                      <a href="/blog" className="btn btn-primary">Ir al blog</a>
                    </div>
                  )}
                  {!is404 && (
              <div className="home-ed-wrapper">
          {/* 1. Editorial Split Hero — Real Photography Protagonist (Photo slot: home-hero) */}
          <section className="home-ed-hero" data-photo-slot="home-hero">
            <div className="home-ed-hero-copy">
              <span className="home-ed-eyebrow">Óptica clínica · Zapopan, Jalisco</span>
              <h1 className="home-ed-hero-title">{settings.hero_title}</h1>
              <h2 className="home-ed-hero-subtitle">{settings.hero_subtitle}</h2>
              <div className="home-ed-hero-actions">
                <button
                  type="button"
                  className="home-ed-btn-primary"
                  onClick={() => handleOpenBooking('Examen de la Vista')}
                >
                  <Calendar size={16} aria-hidden="true" />
                  <span>Agenda tu examen</span>
                </button>
                <button
                  type="button"
                  className="home-ed-link-secondary"
                  onClick={() => {
                    setCatalogInitialFilter('Todas');
                    setIsCatalogOpen(true);
                    setCurrentPath('/catalogo');
                    window.history.pushState(null, '', '/catalogo');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Ver Catálogo
                </button>
              </div>
              <div className="home-ed-hero-scroll-link">
                <a href="#populares" onClick={(e) => { e.preventDefault(); document.getElementById('populares')?.scrollIntoView({behavior: 'smooth'})}}>
                  Descubre nuestra colección &gt;
                </a>
              </div>
            </div>

            <div className="home-ed-hero-media">
              <picture>
                <source srcSet="/hero-mobile-640.webp 640w, /hero-mobile.webp 1080w" sizes="(max-width: 1024px) 100vw, 54vw" type="image/webp" media="(max-width: 768px)" width="640" height="800" />
                <img
                  src="/hero-desktop.webp"
                  alt="Persona probándose lentes en Óptica Lensique"
                  className="home-ed-hero-img"
                  loading="eager"
                  decoding="sync"
                  fetchPriority="high"
                  width="1920"
                  height="1080"
                />
              </picture>
            </div>
          </section>

        {/* 2. Clinical Specification Strip */}
        <section className="home-ed-specs-bar" aria-label="Garantías y servicios">
          <div className="home-ed-specs-inner">
            <div className="home-ed-spec-item">Examen de vista</div>
            <div className="home-ed-spec-dot" aria-hidden="true"></div>
            <div className="home-ed-spec-item">Micas de alta calidad</div>
            <div className="home-ed-spec-dot" aria-hidden="true"></div>
            <div className="home-ed-spec-item">Envíos a todo México</div>
            <div className="home-ed-spec-dot" aria-hidden="true"></div>
            <div className="home-ed-spec-item">Garantía de adaptación</div>
          </div>
        </section>

        {/* En ESCRITORIO / TABLET (≥ 768px) */}
        {!isMobileViewport && (
          <>
            <section id="populares" className="wp-carousel-section">
              <div className="wp-section-header">
                <div>
                  <span className="home-ed-eyebrow">Curaduría óptica</span>
                  <h2 className="wp-section-title">Colección destacada</h2>
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button className="slider-arrow-btn" aria-label="Desplazar Izquierda" onClick={() => scrollPopulares('left')}><ChevronLeft size={20} /></button>
                  <button className="slider-arrow-btn" aria-label="Desplazar Derecha" onClick={() => scrollPopulares('right')}><ChevronRight size={20} /></button>
                </div>
              </div>
              
              <div className="wp-slider" ref={sliderRef}>
                {safeJsonParse(settings.featured_products).slice(0, 20).map((product: any) => (
                  <ProductCard 
                    key={product.id}
                    product={product}
                    fallbackImage={heroImg}
                    onClick={() => setSelectedProductDetail(product)}
                  />
                ))}
              </div>
            </section>

            {safeJsonParse(settings.featured_contact_lenses).length > 0 && (
              <section id="lentes-contacto" className="wp-carousel-section">
                <div className="wp-section-header">
                  <div>
                    <span className="home-ed-eyebrow">Lentes de contacto</span>
                    <h2 className="wp-section-title">Claridad sin límites</h2>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button className="slider-arrow-btn" aria-label="Desplazar Izquierda" onClick={() => scrollContact('left')}><ChevronLeft size={20} /></button>
                    <button className="slider-arrow-btn" aria-label="Desplazar Derecha" onClick={() => scrollContact('right')}><ChevronRight size={20} /></button>
                  </div>
                </div>
                
                <div className="wp-slider" ref={contactSliderRef}>
                  {safeJsonParse(settings.full_catalog_data)
                    .filter((p: any) => String(p.category || '').toLowerCase().includes('contacto'))
                    .slice(0, 6)
                    .map((product: any) => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        fallbackImage={contactLensesImg}
                        onClick={() => { setSelectedProductDetail(product); }}
                      />
                  ))}
                </div>

                {/* Editorial Split — Contact Lens Guide (Photo slot: home-lentes-contacto-guia) */}
                <div className="home-ed-quiz-split" data-photo-slot="home-lentes-contacto-guia">
                  <div className="home-ed-quiz-inner">
                    <div className="home-ed-quiz-media">
                      <img
                        src={contactLensHeroWebp}
                        alt="Adaptación de lentes de contacto en Óptica Lensique"
                        loading="lazy"
                        decoding="async"
                        width="800"
                        height="500"
                      />
                    </div>
                    <div className="home-ed-quiz-body">
                      <span className="home-ed-eyebrow">Asesoría en línea</span>
                      <h3 className="home-ed-quiz-title">¿No estás seguro de cómo elegir tus lentes de contacto?</h3>
                      <p className="home-ed-quiz-desc">Nuestra guía interactiva te ayudará a encontrar el par perfecto basado en tu receta, tus necesidades visuales y la frecuencia de uso que prefieras.</p>
                      <button
                        type="button"
                        className="home-ed-btn-primary"
                        onClick={() => { setIsContactQuizOpen(true); }}
                      >
                        Iniciar guía interactiva
                      </button>
                    </div>
                  </div>
                </div>
              </section> 
            )}
          </>
        )}

        {/* En MÓVIL (< 768px): Exactamente 2 filas deslizables (Armazones y Lentes de contacto) */}
        {isMobileViewport && (
          <section id="populares" className="home-collections-section">
            {homeCollections.map((col) => (
              <CollectionRow
                key={col.id}
                id={col.id}
                title={col.title}
                href={col.href}
                products={col.items}
                minItems={1}
                fallbackImage={col.fallbackImage}
                onSeeAll={() => handleSeeAllCollection(col)}
                onSelectProduct={(prod) => setSelectedProductDetail(prod)}
              />
            ))}

            <div className="home-ed-quiz-split" data-photo-slot="home-lentes-contacto-guia">
              <div className="home-ed-quiz-inner">
                <div className="home-ed-quiz-media">
                  <img
                    src={contactLensHeroWebp}
                    alt="Adaptación de lentes de contacto en Óptica Lensique"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="500"
                  />
                </div>
                <div className="home-ed-quiz-body">
                  <span className="home-ed-eyebrow">Asesoría en línea</span>
                  <h3 className="home-ed-quiz-title">¿No estás seguro de cómo elegir tus lentes de contacto?</h3>
                  <p className="home-ed-quiz-desc">Nuestra guía interactiva te ayudará a encontrar el par perfecto basado en tu receta, tus necesidades visuales y la frecuencia de uso que prefieras.</p>
                  <button
                    type="button"
                    className="home-ed-btn-primary"
                    onClick={() => { setIsContactQuizOpen(true); }}
                  >
                    Iniciar guía interactiva
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Asymmetric Editorial Services Gallery (Photo slots: equipo-examen, consultorio, armazones-tienda, lentes-contacto) */}
        <section id="servicios" className="home-ed-services">
          <div className="home-ed-services-container">
            <div className="home-ed-services-head">
              <div>
                <span className="home-ed-eyebrow">Atención clínica y óptica</span>
                <h2 className="home-ed-serif-h2">Lo que encuentras en Lensique</h2>
              </div>
              <p className="home-ed-services-lead">
                Consultorio equipado, respaldo de oftalmólogo certificado y selección curada de armazones y lentes de contacto en Zapopan.
              </p>
            </div>

            <div ref={servicesSliderRef}>
              {/* Row 1: Asymmetric 7 / 5 */}
              <div className="home-ed-gallery-row home-ed-gallery-row--wide-left">
                <button
                  type="button"
                  className="home-ed-service-feature"
                  data-photo-slot="home-equipo-examen"
                  onClick={() => setIsTriageOpen(true)}
                >
                  <div className="home-ed-service-photo home-ed-service-photo--landscape">
                    <img
                      src={homeEquipoExamenImg}
                      alt="Examen de la vista con equipo digital en Óptica Lensique"
                      width="1120"
                      height="700"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="home-ed-service-meta">
                    <div className="home-ed-service-left">
                      <span className="home-ed-service-num">01</span>
                      <span className="home-ed-service-name">Examen de la vista</span>
                    </div>
                    <span className="home-ed-service-arrow">Explorar &rarr;</span>
                  </div>
                  <p className="home-ed-service-caption">
                    Evaluación precisa con equipo digital de última generación y graduación validada por especialista.
                  </p>
                </button>

                <button
                  type="button"
                  className="home-ed-service-feature"
                  data-photo-slot="home-consultorio"
                  onClick={() => setIsTriageOpen(true)}
                >
                  <div className="home-ed-service-photo home-ed-service-photo--portrait">
                    <img
                      src={homeConsultorioImg}
                      alt="Consultorio de consulta médica oftalmológica en Lensique"
                      width="800"
                      height="960"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="home-ed-service-meta">
                    <div className="home-ed-service-left">
                      <span className="home-ed-service-num">02</span>
                      <span className="home-ed-service-name">Consulta Médica</span>
                    </div>
                    <span className="home-ed-service-arrow">Explorar &rarr;</span>
                  </div>
                  <p className="home-ed-service-caption">
                    Atención clínica integral con oftalmólogo certificado para el cuidado de tu salud ocular.
                  </p>
                </button>
              </div>

              {/* Row 2: Mirrored Asymmetric 5 / 7 */}
              <div className="home-ed-gallery-row home-ed-gallery-row--wide-right">
                <button
                  type="button"
                  className="home-ed-service-feature"
                  data-photo-slot="home-armazones-tienda"
                  onClick={() => {
                    setCatalogInitialFilter('Armazones');
                    setIsCatalogOpen(true);
                    setCurrentPath('/catalogo');
                    window.history.pushState(null, '', '/catalogo?tipo=armazones');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <div className="home-ed-service-photo home-ed-service-photo--portrait">
                    <img
                      src={homeArmazonesTiendaImg}
                      alt="Exhibición de armazones de diseñador en Óptica Lensique"
                      width="800"
                      height="960"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="home-ed-service-meta">
                    <div className="home-ed-service-left">
                      <span className="home-ed-service-num">03</span>
                      <span className="home-ed-service-name">Armazones</span>
                    </div>
                    <span className="home-ed-service-arrow">Explorar &rarr;</span>
                  </div>
                  <p className="home-ed-service-caption">
                    Modelos de diseñador y materiales ligeros seleccionados por proporción y durabilidad.
                  </p>
                </button>

                <button
                  type="button"
                  className="home-ed-service-feature"
                  data-photo-slot="home-lentes-contacto"
                  onClick={() => {
                    setCurrentPath('/lentes-de-contacto');
                    window.history.pushState(null, '', '/lentes-de-contacto');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <div className="home-ed-service-photo home-ed-service-photo--landscape">
                    <img
                      src={contactLensHeroWebp}
                      alt="Lentes de contacto originales con adaptación profesional"
                      width="1120"
                      height="700"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="home-ed-service-meta">
                    <div className="home-ed-service-left">
                      <span className="home-ed-service-num">04</span>
                      <span className="home-ed-service-name">Lentes de contacto</span>
                    </div>
                    <span className="home-ed-service-arrow">Explorar &rarr;</span>
                  </div>
                  <p className="home-ed-service-caption">
                    Marcas originales para miopía, astigmatismo y presbicia con validación por especialista.
                  </p>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 5. ZEISS Editorial Chapter — Solid Deep Navy #16223f */}
        <section id="calidad-micas" className="home-ed-zeiss">
          <div className="home-ed-zeiss-container">
            <div className="home-ed-zeiss-sticky">
              <span className="home-ed-eyebrow home-ed-eyebrow--dark">Calidad y precisión óptica</span>
              <h2 className="home-ed-serif-h2 home-ed-serif-h2--dark">
                ¿Por qué importa la calidad de tus micas?
              </h2>
              <p className="home-ed-zeiss-desc">
                No todas las micas son iguales. Unas buenas micas te dan visión más nítida, menos reflejos molestos, protección contra la luz azul y mayor durabilidad ante el uso diario.
              </p>
              <p className="home-ed-zeiss-backing">
                Por eso trabajamos con micas <strong>ZEISS</strong>, tecnología óptica alemana de precisión diseñada para ofrecer máxima transparencia y confort visual.
              </p>
              <a
                href="/micas#cotizador-micas"
                className="home-ed-btn-primary home-ed-btn-primary--light"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPath('/micas');
                  window.history.pushState(null, '', '/micas#cotizador-micas');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  setTimeout(() => {
                    const el = document.getElementById('cotizador-micas');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
              >
                Elegir mis micas
              </a>
              <p className="home-ed-zeiss-credit">
                Imágenes y marca ZEISS usadas con autorización. © Carl Zeiss.
              </p>
            </div>

            <div className="home-ed-zeiss-index">
              {[
                { num: '01', title: 'ZEISS BlueGuard', desc: 'Filtra la luz azul de pantallas; menos fatiga visual.', img: zeissBlueGuardImg },
                { num: '02', title: 'ZEISS PhotoFusion X', desc: 'Fotocromático: se oscurece al sol y se aclara en interiores.', img: zeissPhotoFusionImg },
                { num: '03', title: 'ZEISS DuraVision', desc: 'Antirreflejante premium: más nitidez, menos reflejos, más resistencia.', img: zeissDuraVisionImg },
                { num: '04', title: 'ZEISS Progresivo', desc: 'Visión clara en todo lugar, adaptada a tu edad y tu día digital.', img: zeissSmartLifeImg },
                { num: '05', title: 'ZEISS UVProtect', desc: 'Protección UV total en lentes transparentes.', img: zeissUVProtectImg }
              ].map((item) => (
                <div key={item.num} className="home-ed-zeiss-row">
                  <span className="home-ed-zeiss-num">{item.num}</span>
                  <div>
                    <h3 className="home-ed-zeiss-row-title">{item.title}</h3>
                    <p className="home-ed-zeiss-row-desc">{item.desc}</p>
                  </div>
                  <div className="home-ed-zeiss-thumb">
                    <img src={item.img} alt={item.title} loading="lazy" decoding="async" width="264" height="172" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>





























































































































































































































































        









        

        <LazySection minHeight={360}>
          <GoogleReviewsSection />
        </LazySection>

        <LazySection minHeight={620}>
          <FAQSection
            onOpenCatalog={() => {
              setCatalogInitialFilter('Todas');
              setIsCatalogOpen(true);
              setCurrentPath('/catalogo');
              window.history.pushState(null, '', '/catalogo');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(path) => {
              setIsCatalogOpen(false);
              setCurrentPath(path);
              window.history.pushState(null, '', path);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenReturns={() => {
              setSelectedInfoPage(returnsData);
              window.history.pushState({}, '', '/devoluciones');
            }}
          />
        </LazySection>

        {/* 8. Editorial Location & Real Clinic Showcase (Photo slot: home-tienda-showroom) */}
        <section id="contacto" className="home-ed-location">
          <div className="home-ed-location-grid">
            <div className="home-ed-location-info">
              <span className="home-ed-eyebrow">Ubicación · Chapalita, Zapopan</span>
              <h2 className="home-ed-serif-h2">Visítanos hoy mismo</h2>

              <div className="home-ed-location-list">
                <div className="home-ed-location-row">
                  <span className="home-ed-location-label">Dirección</span>
                  <p className="home-ed-location-value">
                    {settings.contact_location || 'Av. Guadalupe 1296, Jardines de San Ignacio, 45040 Zapopan, Jal.'}
                  </p>
                </div>

                <div className="home-ed-location-row">
                  <span className="home-ed-location-label">WhatsApp</span>
                  <p className="home-ed-location-value">
                    {formatWhatsappNumber(settings.contact_whatsapp)}
                  </p>
                </div>

                <div className="home-ed-location-row">
                  <span className="home-ed-location-label">Horarios</span>
                  <p className="home-ed-location-value">
                    Lunes a Viernes: 10:00 AM - 8:00 PM<br />
                    Sábados: 10:00 AM - 5:00 PM
                  </p>
                </div>
              </div>

              <div className="home-ed-location-actions">
                <button
                  type="button"
                  className="home-ed-btn-primary"
                  onClick={() => handleOpenBooking()}
                >
                  Agendar Cita
                </button>
                <a
                  href="https://www.google.com/maps/place/%C3%93ptica+Lensique/@20.6662272,-103.4069055,981m/data=!3m1!1e3!4m6!3m5!1s0x8428af9d3c6568e9:0x7110d24fa99f3680!8m2!3d20.6662272!4d-103.4043306!16s%2Fg%2F11yg0p0y92"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-ed-link-secondary"
                >
                  Ver en Google Maps
                </a>
              </div>
            </div>

            <div className="home-ed-location-visuals">
              <div className="home-ed-showroom-photo" data-photo-slot="home-tienda-showroom">
                <img
                  src={homeShowroomTiendaImg}
                  alt="Interior y showroom de Óptica Lensique en Zapopan"
                  width="1200"
                  height="750"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="home-ed-map-frame-wrap">
                <iframe
                  title="Ubicación de Óptica Lensique en Zapopan"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3733.3776262453664!2d-103.4009712850734!3d20.65431698620248!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428ae7d4a46a489%3A0x6b8f75c6c06b29f!2sAv.%20Guadalupe%201296%2C%20Chapalita%2C%2044500%20Guadalajara%2C%20Jal.%2C%20Mexico!5e0!3m2!1sen!2sus!4v1711949100000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="home-ed-map-frame"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

          {selectedServiceInfo && (
            <React.Suspense fallback={null}>
              <ServiceDetailsPage
                isOpen={!!selectedServiceInfo}
                onClose={() => setSelectedServiceInfo(null)}
                service={selectedServiceInfo}
              />
            </React.Suspense>
          )}

          {selectedInfoPage && (
            <React.Suspense fallback={null}>
              <InfoPage
                isOpen={!!selectedInfoPage}
                onClose={() => {
                  setSelectedInfoPage(null);
                  if (['/devoluciones', '/aviso-de-privacidad', '/privacidad', '/terminos', '/terminos-y-condiciones', '/cookies', '/politica-de-cookies'].includes(window.location.pathname)) {
                    window.history.pushState({}, '', '/');
                  }
                }}
                data={selectedInfoPage}
              />
            </React.Suspense>
          )}

                  </div>
            )}
                </>
              );
            })()}
          </div>
        )}

      </main>

      {currentPath !== '/cotiza-tus-lentes' && (
        <a 
          href={`https://wa.me/${(settings.contact_whatsapp || '523316929111').replace(/\D/g, '')}?text=${encodeURIComponent('Hola, me interesa agendar una cita.')}`} 
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contactar por WhatsApp"
          onClick={() => { import('./lib/analytics').then(({ trackLead }) => trackLead()); }}
        >
          <svg viewBox="0 0 448 512" width="32" height="32" className="wa-svg" style={{ flexShrink: 0 }}>
            <path fill="#ffffff" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.7 17.4 69.4 26.5 106.3 26.5h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.3-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.4-8.6-44.6-27.4-16.4-14.7-27.5-32.8-30.7-38.4-3.2-5.6-.3-8.6 2.5-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.5 5.5-9.2 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.6 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
          </svg>
        </a>
      )}

      {currentPath !== '/catalogo' && currentPath !== '/cotiza-tus-lentes' && !currentPath.startsWith('/marca/') && (
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-main-grid">
              <div className="footer-links-wrapper">
                <div className="footer-col">
                  <h3>Productos</h3>
                  <a href="/catalogo" onClick={(e) => { 
                    e.preventDefault(); 
                    setCatalogInitialFilter('Armazones'); 
                    setIsCatalogOpen(true); 
                    setCurrentPath('/catalogo'); 
                    window.history.pushState(null, '', '/catalogo?tipo=armazones'); 
                    window.scrollTo({ top: 0, behavior: 'smooth' }); 
                  }}>Lentes oftálmicos</a>
                  <a href="/micas">Micas monofocales</a>
                  <a href="/micas">Micas progresivas</a>
                  <a href="/lentes-de-contacto" onClick={(e) => { e.preventDefault(); setCurrentPath('/lentes-de-contacto'); window.history.pushState(null, '', '/lentes-de-contacto'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Lentes de contacto</a>
                </div>
                
                <div className="footer-col">
                  <h3>Servicios</h3>
                  <a href="/examen-de-la-vista" onClick={(e) => { e.preventDefault(); setCurrentPath('/examen-de-la-vista'); window.history.pushState(null, '', '/examen-de-la-vista'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Examen de la vista</a>
                  <a href="#consulta" onClick={(e) => { e.preventDefault(); handleOpenBooking('Consulta Oftalmológica'); }}>Consulta Médica</a>
                  <a href="#micas" onClick={(e) => { e.preventDefault(); document.getElementById('micas')?.scrollIntoView({ behavior: 'smooth' }); }}>Actualización de micas</a>
                  
                  <h3 className="mt-8">Tiendas</h3>
                  <a href="https://share.google/oJONuX5T6QTj6xwPI" target="_blank" rel="noopener noreferrer">Encuentra una sucursal</a>
                </div>

                <div className="footer-col">
                  <h3>Nosotros</h3>
                    <a href="/blog">Blog</a>
                  <a href="/nosotros">Nuestra historia</a>
                  <a href="https://share.google/oJONuX5T6QTj6xwPI" target="_blank" rel="noopener noreferrer">Reseñas de clientes</a>
                  <h3 className="mt-8">Legal</h3>
                  <a id="footer-privacy-link" href="/aviso-de-privacidad" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(privacyData); window.history.pushState({}, '', '/aviso-de-privacidad'); }}>Aviso de Privacidad</a>
                    <a href="/devoluciones" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(returnsData); window.history.pushState({}, '', '/devoluciones'); }}>Devoluciones y Garantías</a>
                  <a href="/terminos" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(termsData); window.history.pushState({}, '', '/terminos'); }}>Términos y Condiciones</a>
                  <a href="/cookies" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(cookiesData); window.history.pushState({}, '', '/cookies'); }}>Política de Cookies</a>
                </div>

                <div className="footer-col">
                  <h3>Soporte</h3>
                  <a 
                    href="/seguimiento" 
                    onClick={(e) => { 
                      e.preventDefault(); 
                      setCurrentPath('/seguimiento'); 
                      window.history.pushState({}, '', '/seguimiento'); 
                      window.scrollTo({ top: 0, behavior: 'smooth' }); 
                    }}
                  >
                    Rastrea tu pedido
                  </a>
                  <a href="#garantia" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(warrantyData); }}>Garantías</a>
                  <a href="#faq" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(faqData); }}>Preguntas Frecuentes</a>
                  <a href="#facturacion" onClick={(e) => { e.preventDefault(); import('./lib/analytics').then(({ trackLead }) => trackLead()); alert('Para solicitar tu factura, envíanos tu Constancia de Situación Fiscal (CSF) por WhatsApp.'); window.open(`https://wa.me/${(settings.contact_whatsapp || '523316929111').replace(/\D/g, '')}?text=Hola,%20me%20gustar%C3%ADa%20solicitar%20mi%20factura.%20Aqu%C3%AD%20env%C3%ADo%20mi%20Constancia%20de%20Situaci%C3%B3n%20Fiscal.`, '_blank'); }}>Facturación</a>
                </div>
              </div>

              <div className="footer-support-block">
                <h3 className="support-title">¿Necesitas ayuda?</h3>
                <p className="support-text">
                  Estamos aquí para ayudarte. Revisa nuestras preguntas frecuentes o contáctanos directamente.
                </p>
                <div className="support-actions">
                  <a href="#faq" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(faqData); }} className="support-action-item" aria-label="Preguntas frecuentes">
                    <div className="support-icon-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                    </div>
                    <span>FAQ</span>
                  </a>
                  <a href={`https://wa.me/${(settings.contact_whatsapp || '523316929111').replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="support-action-item" aria-label="Contactar por WhatsApp" onClick={() => { import('./lib/analytics').then(({ trackLead }) => trackLead()); }}>
                    <div className="support-icon-circle">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                    </div>
                    <span>Chat</span>
                  </a>
                </div>
                
                <div className="social-icons">
                  <a href="https://www.instagram.com/thelensique/" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en Instagram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  </a>
                  <a href="https://www.facebook.com/profile.php?id=61579352515332" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en Facebook">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="footer-bottom">
              <div className="footer-bottom-left">
                <span className="footer-region">🇲🇽 México</span>
                <span>&copy; {new Date().getFullYear()} Óptica Lensique.</span>
              </div>
              <div className="footer-bottom-links">
                <a href="/aviso-de-privacidad" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(privacyData); window.history.pushState({}, '', '/aviso-de-privacidad'); }}>Aviso de Privacidad</a>
                <a href="/terminos" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(termsData); window.history.pushState({}, '', '/terminos'); }}>Términos y Condiciones</a>
                <a href="/cookies" onClick={(e) => { e.preventDefault(); setSelectedInfoPage(cookiesData); window.history.pushState({}, '', '/cookies'); }}>Política de Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default AppWrapper;
