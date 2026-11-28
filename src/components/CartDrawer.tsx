import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, CreditCard, ShoppingBag, MapPin, Clock, Check, ChevronLeft, ShieldCheck, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { useCart, isKitItem, isContactLensItem } from '../context/CartContext';
import { resolveImageUrl } from '../App';
import { parseCartItemDisplay } from '../lib/format';
import { priceWithMP } from './ContactLensConfiguratorModal';
import logo from '../assets/logo.png';
import solutionImg from '../assets/contact_lens/solution.jpg';

const API_BASE = typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:3000' : 'https://lensique-pos.onrender.com';

const DEFAULT_CARE_KIT = {
  id: 1446,
  name: 'Kit de cuidado (solución + estuche)',
  price_incl_tax: 150,
  image_url: solutionImg
};

interface CartDrawerProps {
  onOpenConfigurator?: (product: any, section?: string) => void;
}

function getCartSessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let id = sessionStorage.getItem('lensique_cart_session_id');
    if (!id) {
      id = `cart_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      sessionStorage.setItem('lensique_cart_session_id', id);
    }
    return id;
  } catch (e) {
    return `cart_${Date.now()}`;
  }
}

export function CartDrawer({ onOpenConfigurator }: CartDrawerProps = {}) {
  const { items, isCartOpen, setIsCartOpen, removeItem, updateQuantity, setCartItems, total, clearCart, addItem } = useCart();
  const [careKit, setCareKit] = useState<{ id: number; name: string; price_incl_tax: number; image_url?: string } | null>(DEFAULT_CARE_KIT);
  const cartSessionIdRef = React.useRef<string>(getCartSessionId());

  useEffect(() => {
    fetch(`${API_BASE}/api/website/care-kit`)
      .then(res => res.json())
      .then(data => {
        if (data && data.enabled && data.product) {
          setCareKit({
            ...data.product,
            image_url: data.product.image_url || solutionImg
          });
        } else if (data && data.enabled === false) {
          setCareKit(null);
        }
      })
      .catch(() => {
        // Keeps DEFAULT_CARE_KIT fallback on network error/cold start
      });
  }, []);

  const hasContactLens = items.some(isContactLensItem);
  const hasKit = items.some(isKitItem);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'MERCADOPAGO' | 'PAYPAL'>('MERCADOPAGO');
  const [paypalClientId, setPaypalClientId] = useState<string>('');
  const [paypalSdkReady, setPaypalSdkReady] = useState(false);
  const currentPaypalCheckoutIdRef = React.useRef<number | null>(null);
  const [isConnectingMp, setIsConnectingMp] = useState(false);
  const [paypalNotice, setPaypalNotice] = useState<{ type: 'cancelled' | 'popup_blocked' | 'info'; message: string } | null>(null);
  const mpTimeoutRef = React.useRef<any>(null);
  const paypalButtonsRef = React.useRef<any>(null);
  
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'STORE_PICKUP' | 'HOME_DELIVERY'>('STORE_PICKUP');
  const [addressDetails, setAddressDetails] = useState({
    street: '',
    exterior: '',
    interior: '',
    colony: '',
    zip: '',
    city: '',
    state: '',
    references: ''
  });
  const [formError, setFormError] = useState('');
  const [zipError, setZipError] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [priceNotice, setPriceNotice] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/checkout/paypal/client-id`)
      .then(res => res.json())
      .then(data => {
        if (data && data.clientId) {
          setPaypalClientId(data.clientId);
        }
      })
      .catch(err => console.warn('Could not load PayPal client ID:', err));
  }, []);

  useEffect(() => {
    if (!paypalClientId || typeof window === 'undefined') return;

    if ((window as any).paypal) {
      setPaypalSdkReady(true);
      return;
    }

    const scriptId = 'paypal-sdk-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://www.paypal.com/sdk/js?client-id=${paypalClientId}&currency=MXN&components=buttons&enable-funding=card`;
      script.async = true;
      script.onload = () => setPaypalSdkReady(true);
      script.onerror = () => console.error('Error cargando PayPal SDK script');
      document.body.appendChild(script);
    } else {
      script.addEventListener('load', () => setPaypalSdkReady(true));
    }
  }, [paypalClientId]);

  // Limpieza integral cuando se cierra el drawer o se cancela el checkout
  useEffect(() => {
    if (!showCheckoutForm || !isCartOpen) {
      if (mpTimeoutRef.current) {
        clearTimeout(mpTimeoutRef.current);
        mpTimeoutRef.current = null;
      }
      setIsConnectingMp(false);
      setIsProcessing(false);
      setPaymentError('');
      setPaypalNotice(null);
      if (paypalButtonsRef.current) {
        try { paypalButtonsRef.current.close?.(); } catch (e) {}
        paypalButtonsRef.current = null;
      }
      const container = document.getElementById('paypal-button-container');
      if (container) container.innerHTML = '';
    }
  }, [showCheckoutForm, isCartOpen]);

  useEffect(() => {
    return () => {
      if (mpTimeoutRef.current) {
        clearTimeout(mpTimeoutRef.current);
        mpTimeoutRef.current = null;
      }
      if (paypalButtonsRef.current) {
        try { paypalButtonsRef.current.close?.(); } catch (e) {}
        paypalButtonsRef.current = null;
      }
    };
  }, []);

  // Cambio limpio de método de pago (Mercado Pago <-> PayPal)
  const handleSelectPaymentMethod = (method: 'MERCADOPAGO' | 'PAYPAL') => {
    if (method === selectedPaymentMethod) return;

    // 1. Limpiar estados de carga y temporizadores
    setIsProcessing(false);
    setIsConnectingMp(false);
    if (mpTimeoutRef.current) {
      clearTimeout(mpTimeoutRef.current);
      mpTimeoutRef.current = null;
    }

    // 2. Limpiar errores y notificaciones previas
    setPaymentError('');
    setPaypalNotice(null);
    setFormError('');

    // 3. Desmontar widget de PayPal inmediatamente si cambiamos a Mercado Pago
    if (method === 'MERCADOPAGO') {
      if (paypalButtonsRef.current) {
        try {
          paypalButtonsRef.current.close?.();
        } catch (e) {}
        paypalButtonsRef.current = null;
      }
      const container = document.getElementById('paypal-button-container');
      if (container) {
        container.innerHTML = '';
      }
    }

    setSelectedPaymentMethod(method);
  };

  const handleInputFocus = (e: React.FocusEvent<HTMLElement>) => {
    setTimeout(() => {
      try {
        e.target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      } catch(err) {}
    }, 300);
  };
  
  const [shippingQuote, setShippingQuote] = useState<{ cost: number, zone: string, transitDays: number } | null>(null);
  const [shippingQuoteLoading, setShippingQuoteLoading] = useState(false);
  const [shippingQuoteError, setShippingQuoteError] = useState('');
  
  const isFreeShipping = total > 2500;
  const shippingCost = deliveryMethod === 'HOME_DELIVERY' ? (isFreeShipping ? 0 : (shippingQuote?.cost ?? 150)) : 0;
  const finalTotal = total + shippingCost;

  const msiMonths = finalTotal >= 4000 ? 6 : (finalTotal >= 2500 ? 3 : 0);
  const msiMonthly = msiMonths > 0 ? Math.round(finalTotal / msiMonths) : 0;

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setShowCheckoutForm(false);
      setPriceNotice(null);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  // Cotizar envío por código postal
  useEffect(() => {
    const fetchShippingQuote = async () => {
      if (deliveryMethod !== 'HOME_DELIVERY') {
        setShippingQuote(null);
        setShippingQuoteError('');
        return;
      }
      
      const zipClean = addressDetails.zip.replace(/\D/g, '');
      if (zipClean.length !== 5) {
        setShippingQuote(null);
        setShippingQuoteError('Ingresa un CP válido para cotizar');
        return;
      }
      
      setShippingQuoteLoading(true);
      setShippingQuoteError('');
      try {
        const res = await fetch('https://lensique-pos.onrender.com/api/checkout/shipping-quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ zip: zipClean, subtotal: total })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Error cotizando envío');
        setShippingQuote({ cost: isFreeShipping ? 0 : data.cost, zone: data.zone, transitDays: data.transitDays });
      } catch (err: any) {
        setShippingQuote(null);
        setShippingQuoteError(err.message);
      } finally {
        setShippingQuoteLoading(false);
      }
    };
    
    const timeout = setTimeout(fetchShippingQuote, 500);
    return () => clearTimeout(timeout);
  }, [deliveryMethod, addressDetails.zip, total, isFreeShipping]);

  // Rescate de Carritos Abandonados: Guardar automáticamente datos de contacto al escribirlos en Paso 2
  useEffect(() => {
    if (!showCheckoutForm || items.length === 0) return;
    const nameClean = buyerName.trim();
    const phoneClean = buyerPhone.replace(/\D/g, '');
    if (nameClean.length < 3 || phoneClean.length !== 10) return;

    const timer = setTimeout(() => {
      fetch(`${API_BASE}/api/abandoned-carts/track`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId: cartSessionIdRef.current,
          buyerInfo: {
            name: nameClean,
            phone: phoneClean,
            email: buyerEmail.trim(),
            deliveryMethod,
            shippingAddress: deliveryMethod === 'HOME_DELIVERY' ? addressDetails : null
          },
          cart: items,
          total: finalTotal
        })
      }).catch(() => {
        // Silencioso: el tracking nunca interrumpe la experiencia del cliente
      });
    }, 1200);

    return () => clearTimeout(timer);
  }, [showCheckoutForm, buyerName, buyerPhone, buyerEmail, deliveryMethod, addressDetails, items, finalTotal]);

  // Cálculo de fechas hábiles de entrega
  let finalMaxDeliveryDays = items.length > 0 ? Math.max(...items.map(i => {
    if (i.maxDeliveryDays && i.maxDeliveryDays > 0) return i.maxDeliveryDays;
    const isCL = (i.type as any) === 'contact_lens' || Boolean((i as any).contactLensConfig) || String(i.product?.category || '').toLowerCase().includes('contacto');
    return isCL ? 5 : 4;
  })) : 4;

  let minDelDays = items.length > 0 ? Math.max(...items.map(i => {
    if ((i as any).minDeliveryDays && (i as any).minDeliveryDays > 0) return (i as any).minDeliveryDays;
    const isCL = (i.type as any) === 'contact_lens' || Boolean((i as any).contactLensConfig) || String(i.product?.category || '').toLowerCase().includes('contacto');
    return isCL ? 3 : 2;
  })) : 2;

  if (deliveryMethod === 'HOME_DELIVERY' && shippingQuote?.transitDays) {
    finalMaxDeliveryDays += shippingQuote.transitDays;
    minDelDays += Math.max(1, shippingQuote.transitDays - 2);
  } else if (deliveryMethod === 'HOME_DELIVERY') {
    finalMaxDeliveryDays += 5;
    minDelDays += 3;
  }
  
  function addBizDays(start: Date, days: number): Date {
    const d = new Date(start.getTime());
    let added = 0;
    while (added < days) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) added++;
    }
    return d;
  }
  const today = new Date();
  const dMin = addBizDays(today, minDelDays);
  const dMax = addBizDays(today, finalMaxDeliveryDays);
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  
  let deliveryDaysRange = '';
  if (dMin.getDate() === dMax.getDate() && dMin.getMonth() === dMax.getMonth()) {
    deliveryDaysRange = `el ${dMin.getDate()} de ${months[dMin.getMonth()]}`;
  } else if (dMin.getMonth() === dMax.getMonth()) {
    deliveryDaysRange = `del ${dMin.getDate()} al ${dMax.getDate()} de ${months[dMax.getMonth()]}`;
  } else {
    deliveryDaysRange = `del ${dMin.getDate()} de ${months[dMin.getMonth()]} al ${dMax.getDate()} de ${months[dMax.getMonth()]}`;
  }
  const maxDelStr = deliveryMethod === 'STORE_PICKUP' ? `Listo ${deliveryDaysRange}` : `Llega ${deliveryDaysRange}`;

  // ============================================================
  // RE-COTIZAR CONTRA PRECIO VIGENTE DEL CATÁLOGO
  // ============================================================
  const recotizarCarrito = async (): Promise<{ updatedItems: typeof items; changed: boolean }> => {
    let catalog: any[] = [];
    try {
      if ((window as any).__fullCatalogData && Array.isArray((window as any).__fullCatalogData) && (window as any).__fullCatalogData.length > 0) {
        catalog = (window as any).__fullCatalogData;
      } else {
        const res = await fetch('/content.json');
        if (res.ok) {
          const text = await res.text();
          const clean = text.charCodeAt(0) === 0xFEFF ? text.slice(1) : text;
          const data = JSON.parse(clean);
          catalog = data.full_catalog_data || data.featured_products || [];
          (window as any).__fullCatalogData = catalog;
        }
      }
    } catch (err) {
      console.warn('No se pudo cargar el catálogo para re-cotizar:', err);
    }

    if (!catalog || catalog.length === 0) {
      return { updatedItems: items, changed: false };
    }

    let changed = false;
    const updatedItems = items.map(item => {
      const prodId = item.product?.id;
      const prodSku = item.product?.sku;
      const prodName = String(item.product?.name || item.title || '').trim().toLowerCase();

      const catalogProd = catalog.find(p => 
        (prodId && p.id === prodId) || 
        (prodSku && p.sku && p.sku === prodSku) ||
        (prodName && String(p.name || '').trim().toLowerCase() === prodName)
      );

      if (!catalogProd) return item;

      const liveBasePrice = Number(catalogProd.price_incl_tax || catalogProd.price || 0);
      if (!liveBasePrice || liveBasePrice <= 0) return item;

      let targetUnitPrice = item.unit_price;

      if (item.type === 'frame_with_lenses') {
        const pvp = Number(item.lensConfig?.pvp || 0);
        targetUnitPrice = pvp + liveBasePrice;
      } else if (item.lensConfig && item.lensConfig.quantityOD !== undefined) {
        // Lentes de contacto: precio unitario directo del catálogo/POS
        targetUnitPrice = liveBasePrice;
      } else {
        // Armazón o producto individual
        targetUnitPrice = liveBasePrice;
      }

      if (Math.round(targetUnitPrice) !== Math.round(item.unit_price)) {
        changed = true;
        return {
          ...item,
          unit_price: targetUnitPrice,
          product: { ...item.product, price_incl_tax: liveBasePrice, price: liveBasePrice }
        };
      }
      return item;
    });

    return { updatedItems, changed };
  };

  // Re-cotizar automáticamente al abrir el checkout
  useEffect(() => {
    if (showCheckoutForm && items.length > 0) {
      recotizarCarrito().then(({ updatedItems, changed }) => {
        if (changed) {
          setCartItems(updatedItems);
          setPriceNotice('El precio se actualizó al vigente.');
        }
      });
    }
  }, [showCheckoutForm]);

  // Montar botones de PayPal cuando el usuario seleccione PayPal en el Paso 2
  useEffect(() => {
    // Si no está en formulario de checkout o el método seleccionado NO es PayPal, limpiar y salir
    if (!showCheckoutForm || selectedPaymentMethod !== 'PAYPAL') {
      if (paypalButtonsRef.current) {
        try { paypalButtonsRef.current.close?.(); } catch (e) {}
        paypalButtonsRef.current = null;
      }
      const container = document.getElementById('paypal-button-container');
      if (container) container.innerHTML = '';
      return;
    }

    if (!paypalSdkReady || !(window as any).paypal) {
      return;
    }

    const container = document.getElementById('paypal-button-container');
    if (!container) return;
    container.innerHTML = '';

    if (paypalButtonsRef.current) {
      try { paypalButtonsRef.current.close?.(); } catch (e) {}
      paypalButtonsRef.current = null;
    }

    try {
      const buttons = (window as any).paypal.Buttons({
        style: {
          layout: 'vertical',
          color: 'gold',
          shape: 'rect',
          label: 'paypal'
        },
        onClick: (data: any, actions: any) => {
          setPaymentError('');
          setPaypalNotice(null);
          setFormError('');

          if (!buyerName.trim() || !buyerPhone.trim()) {
            setFormError('Nombre y teléfono son obligatorios.');
            return actions.reject();
          }
          const phoneClean = buyerPhone.replace(/\D/g, '');
          if (phoneClean.length !== 10) {
            setFormError('El teléfono debe tener 10 dígitos.');
            return actions.reject();
          }
          if (buyerEmail.trim() && !/^\S+@\S+\.\S+$/.test(buyerEmail)) {
            setFormError('Ingresa un correo electrónico válido.');
            return actions.reject();
          }
          if (deliveryMethod === 'HOME_DELIVERY' && (!addressDetails.street || !addressDetails.exterior || !addressDetails.colony || !addressDetails.zip || !addressDetails.city || !addressDetails.state)) {
            setFormError('Por favor completa todos los campos requeridos de la dirección de envío.');
            return actions.reject();
          }

          return actions.resolve();
        },
        createOrder: async () => {
          if (!buyerName.trim() || !buyerPhone.trim()) {
            setFormError('Nombre y teléfono son obligatorios.');
            throw new Error('Nombre y teléfono son obligatorios.');
          }
          const phoneClean = buyerPhone.replace(/\D/g, '');
          if (phoneClean.length !== 10) {
            setFormError('El teléfono debe tener 10 dígitos.');
            throw new Error('El teléfono debe tener 10 dígitos.');
          }
          if (buyerEmail.trim() && !/^\S+@\S+\.\S+$/.test(buyerEmail)) {
            setFormError('Ingresa un correo electrónico válido.');
            throw new Error('Ingresa un correo electrónico válido.');
          }
          if (deliveryMethod === 'HOME_DELIVERY' && (!addressDetails.street || !addressDetails.exterior || !addressDetails.colony || !addressDetails.zip || !addressDetails.city || !addressDetails.state)) {
            setFormError('Por favor completa todos los campos requeridos de la dirección de envío.');
            throw new Error('Dirección de envío incompleta.');
          }
          setFormError('');
          setIsProcessing(true);
          setPaymentError('');
          setPaypalNotice(null);

          try {
            localStorage.setItem('lensique_last_order_delivery', maxDelStr);
            localStorage.setItem('lensique_last_order_delivery_method', deliveryMethod);
            if (deliveryMethod === 'HOME_DELIVERY') {
              const fullAddress = `${addressDetails.street} ${addressDetails.exterior} ${addressDetails.interior ? `Int. ${addressDetails.interior}` : ''}, ${addressDetails.colony}, C.P. ${addressDetails.zip}, ${addressDetails.city}, ${addressDetails.state}${addressDetails.references ? ` (Ref: ${addressDetails.references})` : ''}`.trim();
              localStorage.setItem('lensique_last_order_shipping_address', fullAddress);
            }
            localStorage.setItem('lensique_last_order_items', JSON.stringify(items));
            localStorage.setItem('lensique_last_order_total', finalTotal.toString());

            const res = await fetch(`${API_BASE}/api/checkout/paypal/create-order`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sessionId: cartSessionIdRef.current,
                amount: finalTotal,
                cart: items,
                estimatedDelivery: maxDelStr,
                buyerInfo: {
                  name: buyerName.trim(),
                  phone: phoneClean,
                  email: buyerEmail.trim(),
                  deliveryMethod,
                  shippingAddress: deliveryMethod === 'HOME_DELIVERY' ? addressDetails : null
                }
              })
            });

            const data = await res.json();
            if (!res.ok || !data.orderID) {
              throw new Error(data.error || 'No se pudo iniciar el pedido con PayPal');
            }
            currentPaypalCheckoutIdRef.current = data.checkoutId;
            return data.orderID;
          } catch (err: any) {
            setIsProcessing(false);
            setPaymentError(err.message || 'Error al conectar con PayPal');
            throw err;
          }
        },
        onApprove: async (data: any) => {
          setIsProcessing(true);
          setPaymentError('');
          setPaypalNotice(null);
          try {
            const checkoutId = currentPaypalCheckoutIdRef.current;
            const res = await fetch(`${API_BASE}/api/checkout/paypal/capture-order`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                orderID: data.orderID,
                checkoutId: checkoutId
              })
            });

            const resData = await res.json();
            if (!res.ok || !resData.success) {
              throw new Error(resData.error || 'No se pudo confirmar la transacción');
            }

            window.location.href = resData.redirectUrl || `/pago/exito?ref=${checkoutId}`;
          } catch (err: any) {
            setIsProcessing(false);
            setPaymentError(err.message || 'Error al validar el pago con el servidor');
          }
        },
        onError: (err: any) => {
          console.warn('PayPal onError:', err);
          setIsProcessing(false);

          const errString = String(err?.message || err || '').toLowerCase();
          const isPopupBlocked = errString.includes('popup') || 
                                 errString.includes('window') || 
                                 errString.includes('blocked') || 
                                 errString.includes('pop-up') ||
                                 errString.includes('closed before');

          if (isPopupBlocked) {
            setPaymentError('');
            setPaypalNotice({
              type: 'popup_blocked',
              message: 'Tu navegador bloqueó la ventana de PayPal. Permite las ventanas emergentes para este sitio y vuelve a intentar.'
            });
          } else {
            setPaypalNotice(null);
            setPaymentError('Hubo un inconveniente al conectar con PayPal. Puedes intentar de nuevo o seleccionar Mercado Pago.');
          }
        },
        onCancel: () => {
          setIsProcessing(false);
          setPaymentError('');
          setPaypalNotice({
            type: 'cancelled',
            message: 'Cancelaste el pago con PayPal. Puedes intentar de nuevo o elegir otro método.'
          });
        }
      });

      paypalButtonsRef.current = buttons;

      buttons.render('#paypal-button-container').catch((err: any) => {
        console.warn('PayPal button render catch:', err);
      });
    } catch (e) {
      console.error('Failed to create PayPal buttons:', e);
    }

    return () => {
      if (paypalButtonsRef.current) {
        try { paypalButtonsRef.current.close?.(); } catch (e) {}
        paypalButtonsRef.current = null;
      }
      const cont = document.getElementById('paypal-button-container');
      if (cont) cont.innerHTML = '';
    };
  }, [showCheckoutForm, selectedPaymentMethod, paypalSdkReady, finalTotal, buyerName, buyerPhone, buyerEmail, deliveryMethod, addressDetails, items, maxDelStr]);

  // ============================================================
  // PAGAR ONLINE (MERCADO PAGO) CON MANEJO SUAVE DE PRECIOS
  // ============================================================
  const payOnline = async () => {
    setPaymentError('');
    setZipError('');
    if (items.length === 0) return;

    const missingRxItem = items.find(i => i.type === 'frame_with_lenses' && (!i.lensConfig || !i.lensConfig.rxMethod));
    if (missingRxItem) {
      setPaymentError(`El producto "${missingRxItem.title}" requiere que selecciones un método de graduación.`);
      return;
    }
    
    // Si estamos en Paso 1, validar CP y pasar a la vista amplia de checkout
    if (!showCheckoutForm) {
      if (deliveryMethod === 'HOME_DELIVERY') {
        const zipClean = addressDetails.zip.replace(/\D/g, '');
        if (zipClean.length !== 5) {
          setZipError('Ingresa un código postal válido de 5 dígitos.');
          return;
        }
        if (!isFreeShipping && (shippingQuoteError || shippingQuote === null)) {
          setZipError('No se ha podido calcular el envío para ese CP. Por favor verifica e intenta de nuevo.');
          return;
        }
      }
      import('../lib/analytics').then(({ trackBeginCheckout }) => trackBeginCheckout(finalTotal, items));
      setShowCheckoutForm(true);
      return;
    }
    
    // Validación de formulario en Paso 2
    if (!buyerName.trim() || !buyerPhone.trim()) {
      setFormError('Nombre y teléfono son obligatorios.');
      return;
    }
    const phoneClean = buyerPhone.replace(/\D/g, '');
    if (phoneClean.length !== 10) {
      setFormError('El teléfono debe tener 10 dígitos.');
      return;
    }
    if (buyerEmail.trim() && !/^\S+@\S+\.\S+$/.test(buyerEmail)) {
      setFormError('Ingresa un correo electrónico válido.');
      return;
    }
    
    if (deliveryMethod === 'HOME_DELIVERY' && (!addressDetails.street || !addressDetails.exterior || !addressDetails.colony || !addressDetails.zip || !addressDetails.city || !addressDetails.state)) {
      setFormError('Por favor completa todos los campos requeridos de la dirección de envío.');
      return;
    }
    
    setFormError('');
    setPaypalNotice(null);
    setPaymentError('');

    if (mpTimeoutRef.current) {
      clearTimeout(mpTimeoutRef.current);
      mpTimeoutRef.current = null;
    }

    try {
      setIsProcessing(true);
      setIsConnectingMp(true);

      // Timeout de aviso claro a los 8.5 segundos si la conexión tarda demasiado
      mpTimeoutRef.current = setTimeout(() => {
        setIsConnectingMp(false);
        setIsProcessing(false);
        setPaymentError('Tardó más de lo normal. Revisa tu conexión e intenta de nuevo.');
      }, 8500);

      localStorage.setItem('lensique_last_order_delivery', maxDelStr);
      localStorage.setItem('lensique_last_order_delivery_method', deliveryMethod);
      if (deliveryMethod === 'HOME_DELIVERY') {
        const fullAddress = `${addressDetails.street} ${addressDetails.exterior} ${addressDetails.interior ? `Int. ${addressDetails.interior}` : ''}, ${addressDetails.colony}, C.P. ${addressDetails.zip}, ${addressDetails.city}, ${addressDetails.state}${addressDetails.references ? ` (Ref: ${addressDetails.references})` : ''}`.trim();
        localStorage.setItem('lensique_last_order_shipping_address', fullAddress);
      }
      localStorage.setItem('lensique_last_order_items', JSON.stringify(items));
      localStorage.setItem('lensique_last_order_total', finalTotal.toString());

      const res = await fetch('https://lensique-pos.onrender.com/api/checkout/preference', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          sessionId: cartSessionIdRef.current,
          amount: finalTotal, 
          cart: items,
          estimatedDelivery: maxDelStr,
          buyerInfo: {
            name: buyerName.trim(),
            phone: phoneClean,
            email: buyerEmail.trim(),
            deliveryMethod,
            shippingAddress: deliveryMethod === 'HOME_DELIVERY' ? addressDetails : null
          }
        })
      });
      const responseText = await res.text();
      let responseData: any;
      try {
        responseData = JSON.parse(responseText);
      } catch (err) {
        if (mpTimeoutRef.current) {
          clearTimeout(mpTimeoutRef.current);
          mpTimeoutRef.current = null;
        }
        console.error("Non-JSON response from server:", responseText);
        setPaymentError('El servidor está iniciando o tardó en responder. Por favor intenta de nuevo.');
        setIsConnectingMp(false);
        setIsProcessing(false);
        return;
      }
      
      if (responseData && responseData.init_point) {
        if (mpTimeoutRef.current) {
          clearTimeout(mpTimeoutRef.current);
          mpTimeoutRef.current = null;
        }
        // Mantenemos el estado de carga activo hasta que ocurra la redirección completa
        setIsConnectingMp(true);
        setIsProcessing(true);
        window.location.href = responseData.init_point;
        return;
      }

      // MANEJO SUAVE DE CAMBIO DE PRECIO (Sin alerta roja que asuste)
      const errorStr = String(responseData?.error || '');
      const isPriceMismatch = errorStr.toLowerCase().includes('precio') ||
                              errorStr.toLowerCase().includes('catálogo') ||
                              errorStr.toLowerCase().includes('coincide') ||
                              errorStr.toLowerCase().includes('cambiado');

      if (isPriceMismatch) {
        const { updatedItems, changed } = await recotizarCarrito();
        setPaymentError('');
        setPriceNotice('El precio se actualizó al vigente.');

        if (changed) {
          setCartItems(updatedItems);
          localStorage.setItem('lensique_cart', JSON.stringify(updatedItems));

          const newSubtotal = updatedItems.reduce((acc, it) => acc + (it.unit_price * it.quantity), 0);
          const newIsFreeShipping = newSubtotal > 2500;
          const newShippingCost = deliveryMethod === 'HOME_DELIVERY' ? (newIsFreeShipping ? 0 : (shippingQuote?.cost ?? 150)) : 0;
          const newFinalTotal = newSubtotal + newShippingCost;

          localStorage.setItem('lensique_last_order_items', JSON.stringify(updatedItems));
          localStorage.setItem('lensique_last_order_total', newFinalTotal.toString());

          // Re-intentar automáticamente sin frenar la compra
          try {
            const retryRes = await fetch('https://lensique-pos.onrender.com/api/checkout/preference', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                sessionId: cartSessionIdRef.current,
                amount: newFinalTotal,
                cart: updatedItems,
                estimatedDelivery: maxDelStr,
                buyerInfo: {
                  name: buyerName.trim(),
                  phone: phoneClean,
                  email: buyerEmail.trim(),
                  deliveryMethod,
                  shippingAddress: deliveryMethod === 'HOME_DELIVERY' ? addressDetails : null
                }
              })
            });
            const retryText = await retryRes.text();
            let retryData: any;
            try { retryData = JSON.parse(retryText); } catch(e) {}
            if (retryData && retryData.init_point) {
              window.location.href = retryData.init_point;
              return;
            }
          } catch(retryErr) {
            console.warn('Reintento con nuevo precio falló:', retryErr);
          }
        }
        setIsProcessing(false);
        return;
      }

      setPaymentError(responseData.error || 'No se pudo iniciar el pago. Intenta de nuevo.');
      setIsProcessing(false);
    } catch (e: any) {
      if (mpTimeoutRef.current) {
        clearTimeout(mpTimeoutRef.current);
        mpTimeoutRef.current = null;
      }
      setIsConnectingMp(false);
      setIsProcessing(false);
      setPaymentError('Tardó más de lo normal o hubo un problema de conexión. Revisa tu conexión e intenta de nuevo.');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* ============================================================ */}
          {/* PASO 2 — VISTA DE CHECKOUT AMPLIA (2 COLUMNAS)                */}
          {/* ============================================================ */}
          {showCheckoutForm ? (
            <motion.div
              className="lsq-checkout-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header de la página de checkout */}
              <header className="lsq-checkout-topbar">
                <div className="lsq-checkout-topbar-inner">
                  <div className="lsq-checkout-brand">
                    <img 
                      src={logo} 
                      alt="Lensique" 
                      className="logo-img"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/logo.png';
                      }}
                      style={{ height: '28px', width: 'auto', display: 'block', objectFit: 'contain' }}
                    />
                    <span className="lsq-checkout-brand-badge">Paso 2 · Datos y pago</span>
                  </div>
                  <div className="lsq-checkout-actions">
                    <button 
                      className="lsq-checkout-back-btn" 
                      onClick={() => setShowCheckoutForm(false)}
                      title="Volver al carrito"
                    >
                      <ChevronLeft size={16} /> <span>Volver</span>
                    </button>
                    <button 
                      className="cart-close-btn"
                      aria-label="Cerrar checkout"
                      onClick={() => { setShowCheckoutForm(false); setIsCartOpen(false); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', color: '#64748b', display: 'flex', alignItems: 'center' }}
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
                <div className="lsq-checkout-step-mobile">
                  <span>Paso 2 de 2 · Datos y pago</span>
                </div>
              </header>

              {/* Contenedor amplio de 2 columnas */}
              <div className="lsq-checkout-container">
                {/* COLUMNA IZQUIERDA (ANCHA): Tus datos y Dirección de envío */}
                <div className="lsq-checkout-main">
                  {/* Aviso suave de precio vigente (gris/azul, nunca rojo) */}
                  {priceNotice && (
                    <div className="lsq-checkout-notice-soft">
                      <span>ℹ️</span> <span>{priceNotice}</span>
                    </div>
                  )}

                  {/* Error de validación de formulario */}
                  {formError && (
                    <div style={{ padding: '12px 16px', background: '#fef2f2', border: '1px solid #fecaca', color: '#ef4444', borderRadius: '12px', fontSize: '13px', fontWeight: 500 }}>
                      ⚠️ {formError}
                    </div>
                  )}

                  {/* TARJETA 1: TUS DATOS */}
                  <div className="lsq-checkout-card">
                    <div className="lsq-checkout-card-header">
                      <h2 className="lsq-checkout-card-title">1. Tus datos de contacto</h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div className="lsq-checkout-field">
                        <label htmlFor="checkout-buyer-name" className="lsq-checkout-label">Nombre completo *</label>
                        <input 
                          id="checkout-buyer-name"
                          name="buyerName"
                          type="text" 
                          value={buyerName} 
                          onChange={e => setBuyerName(e.target.value)} 
                          onFocus={handleInputFocus}
                          placeholder="Ej. Juan Pérez González"
                          className="lsq-checkout-input"
                          aria-label="Nombre completo"
                        />
                      </div>

                      <div className="lsq-checkout-grid-2">
                        <div className="lsq-checkout-field">
                          <label htmlFor="checkout-buyer-phone" className="lsq-checkout-label">Teléfono / WhatsApp *</label>
                          <input 
                            id="checkout-buyer-phone"
                            name="buyerPhone"
                            type="tel" 
                            value={buyerPhone} 
                            onChange={e => setBuyerPhone(e.target.value)} 
                            onFocus={handleInputFocus}
                            placeholder="10 dígitos"
                            maxLength={10}
                            className="lsq-checkout-input"
                            aria-label="Teléfono o WhatsApp"
                          />
                        </div>

                        <div className="lsq-checkout-field">
                          <label htmlFor="checkout-buyer-email" className="lsq-checkout-label">Correo electrónico (opcional)</label>
                          <input 
                            id="checkout-buyer-email"
                            name="buyerEmail"
                            type="email" 
                            value={buyerEmail} 
                            onChange={e => setBuyerEmail(e.target.value)} 
                            onFocus={handleInputFocus}
                            placeholder="ejemplo@correo.com"
                            className="lsq-checkout-input"
                            aria-label="Correo electrónico"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* TARJETA 2: DIRECCIÓN O MÉTODO DE ENTREGA */}
                  <div className="lsq-checkout-card">
                    <div className="lsq-checkout-card-header">
                      <h2 className="lsq-checkout-card-title">2. Método de entrega y dirección</h2>
                      <span style={{ fontSize: '12.5px', color: '#64748b' }}>
                        {deliveryMethod === 'STORE_PICKUP' ? 'Recoger en tienda' : 'Envío a domicilio'}
                      </span>
                    </div>

                    {/* Selector de método en Paso 2 para facilidad del usuario */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                      <label 
                        onClick={() => setDeliveryMethod('STORE_PICKUP')}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '12px 14px', borderRadius: '10px', cursor: 'pointer',
                          border: deliveryMethod === 'STORE_PICKUP' ? '2px solid #16223f' : '1px solid #e2e8f0',
                          background: deliveryMethod === 'STORE_PICKUP' ? '#f8fafc' : '#fff',
                          transition: 'all 0.15s'
                        }}
                      >
                        <input type="radio" checked={deliveryMethod === 'STORE_PICKUP'} onChange={() => setDeliveryMethod('STORE_PICKUP')} style={{ display: 'none' }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '13.5px', fontWeight: deliveryMethod === 'STORE_PICKUP' ? 700 : 500, color: '#0f172a' }}>Recoger en tienda</div>
                          <div style={{ fontSize: '11.5px', color: '#64748b' }}>Sin costo · Zapopan</div>
                        </div>
                        <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryMethod === 'STORE_PICKUP' ? 'none' : '2px solid #cbd5e1', background: deliveryMethod === 'STORE_PICKUP' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {deliveryMethod === 'STORE_PICKUP' && <Check size={12} color="#fff" />}
                        </div>
                      </label>

                      <label 
                        onClick={() => setDeliveryMethod('HOME_DELIVERY')}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '12px 14px', borderRadius: '10px', cursor: 'pointer',
                          border: deliveryMethod === 'HOME_DELIVERY' ? '2px solid #16223f' : '1px solid #e2e8f0',
                          background: deliveryMethod === 'HOME_DELIVERY' ? '#f8fafc' : '#fff',
                          transition: 'all 0.15s'
                        }}
                      >
                        <input type="radio" checked={deliveryMethod === 'HOME_DELIVERY'} onChange={() => setDeliveryMethod('HOME_DELIVERY')} style={{ display: 'none' }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '13.5px', fontWeight: deliveryMethod === 'HOME_DELIVERY' ? 700 : 500, color: '#0f172a' }}>Envío a domicilio</div>
                          <div style={{ fontSize: '11.5px', color: isFreeShipping ? '#16a34a' : '#64748b', fontWeight: isFreeShipping ? 600 : 400 }}>
                            {isFreeShipping ? 'Gratis' : (shippingCost > 0 ? `$${shippingCost}` : 'desde $150')}
                          </div>
                        </div>
                        <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryMethod === 'HOME_DELIVERY' ? 'none' : '2px solid #cbd5e1', background: deliveryMethod === 'HOME_DELIVERY' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {deliveryMethod === 'HOME_DELIVERY' && <Check size={12} color="#fff" />}
                        </div>
                      </label>
                    </div>

                    {deliveryMethod === 'HOME_DELIVERY' ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                        <div className="lsq-checkout-grid-3">
                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-street" className="lsq-checkout-label">Calle *</label>
                            <input 
                              id="checkout-address-street"
                              name="street"
                              type="text" 
                              value={addressDetails.street} 
                              onChange={e => setAddressDetails({...addressDetails, street: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Nombre de la calle"
                              className="lsq-checkout-input"
                              aria-label="Nombre de la calle"
                            />
                          </div>

                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-exterior" className="lsq-checkout-label">Núm. Exterior *</label>
                            <input 
                              id="checkout-address-exterior"
                              name="exterior"
                              type="text" 
                              value={addressDetails.exterior} 
                              onChange={e => setAddressDetails({...addressDetails, exterior: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Ej. 123"
                              className="lsq-checkout-input"
                              aria-label="Número exterior"
                            />
                          </div>

                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-interior" className="lsq-checkout-label">Núm. Interior</label>
                            <input 
                              id="checkout-address-interior"
                              name="interior"
                              type="text" 
                              value={addressDetails.interior} 
                              onChange={e => setAddressDetails({...addressDetails, interior: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Opcional"
                              className="lsq-checkout-input"
                              aria-label="Número interior"
                            />
                          </div>
                        </div>

                        <div className="lsq-checkout-grid-2">
                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-colony" className="lsq-checkout-label">Colonia *</label>
                            <input 
                              id="checkout-address-colony"
                              name="colony"
                              type="text" 
                              value={addressDetails.colony} 
                              onChange={e => setAddressDetails({...addressDetails, colony: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Colonia o fraccionamiento"
                              className="lsq-checkout-input"
                              aria-label="Colonia o fraccionamiento"
                            />
                          </div>

                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-zip" className="lsq-checkout-label">Código Postal *</label>
                            <input 
                              id="checkout-address-zip"
                              name="zip"
                              type="text" 
                              value={addressDetails.zip} 
                              onChange={e => {
                                setAddressDetails({...addressDetails, zip: e.target.value});
                                setZipError('');
                              }} 
                              onFocus={handleInputFocus}
                              placeholder="5 dígitos"
                              maxLength={5}
                              className="lsq-checkout-input"
                              aria-label="Código Postal"
                            />
                            {zipError && (
                              <span style={{ fontSize: '11.5px', color: '#ef4444', marginTop: '2px' }}>{zipError}</span>
                            )}
                          </div>
                        </div>

                        <div className="lsq-checkout-grid-2">
                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-city" className="lsq-checkout-label">Ciudad o Municipio *</label>
                            <input 
                              id="checkout-address-city"
                              name="city"
                              type="text" 
                              value={addressDetails.city} 
                              onChange={e => setAddressDetails({...addressDetails, city: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Ej. Guadalajara"
                              className="lsq-checkout-input"
                              aria-label="Ciudad o Municipio"
                            />
                          </div>

                          <div className="lsq-checkout-field">
                            <label htmlFor="checkout-address-state" className="lsq-checkout-label">Estado *</label>
                            <input 
                              id="checkout-address-state"
                              name="state"
                              type="text" 
                              value={addressDetails.state} 
                              onChange={e => setAddressDetails({...addressDetails, state: e.target.value})} 
                              onFocus={handleInputFocus}
                              placeholder="Ej. Jalisco"
                              className="lsq-checkout-input"
                              aria-label="Estado"
                            />
                          </div>
                        </div>

                        <div className="lsq-checkout-field">
                          <label htmlFor="checkout-address-references" className="lsq-checkout-label">Referencias para la entrega (opcional)</label>
                          <input 
                            id="checkout-address-references"
                            name="references"
                            type="text" 
                            value={addressDetails.references || ''} 
                            onChange={e => setAddressDetails({...addressDetails, references: e.target.value})} 
                            onFocus={handleInputFocus}
                            placeholder="Ej. Entre calles o color del portón"
                            className="lsq-checkout-input"
                            aria-label="Referencias para la entrega"
                          />
                        </div>
                      </div>
                    ) : (
                      <div style={{ padding: '16px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '14px', fontWeight: 600, color: '#0f172a', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <MapPin size={17} color="#16223f" /> Sucursal Óptica Lensique
                        </div>
                        <p style={{ fontSize: '13px', color: '#475569', margin: '0 0 8px 0', lineHeight: 1.5 }}>
                          Av. Guadalupe 1296, Jardines de San Ignacio, Zapopan, Jal. (C.P. 45040).
                        </p>
                        <p style={{ fontSize: '12px', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
                          Te notificaremos por WhatsApp y correo electrónico cuando tu graduación esté montada y lista para recoger (estimado: {deliveryDaysRange}).
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* COLUMNA DERECHA (FIJA / STICKY): Resumen del pedido y botón Pagar */}
                <aside className="lsq-checkout-sidebar">
                  <div className="lsq-checkout-summary-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #f1f5f9' }}>
                      <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#64748b', textTransform: 'uppercase' }}>
                        Resumen del pedido
                      </span>
                      <button 
                        onClick={() => setShowCheckoutForm(false)} 
                        style={{ background: 'none', border: 'none', fontSize: '12px', color: '#2563eb', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontWeight: 500 }}
                      >
                        Modificar
                      </button>
                    </div>

                    {/* Lista de productos */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '16px' }}>
                      {items.map(it => {
                        const itDisplay = parseCartItemDisplay(it.title, it.lensConfig);
                        return (
                          <div key={it.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                            {it.image && (
                              <img 
                                src={isKitItem(it) ? solutionImg : resolveImageUrl(it.image, '')} 
                                alt={itDisplay.title} 
                                style={{ width: '48px', height: '48px', objectFit: isKitItem(it) ? 'cover' : 'contain', background: '#f8fafc', borderRadius: '8px', flexShrink: 0, border: '1px solid #e2e8f0', padding: '2px' }} 
                                onError={(e) => {
                                  if (isKitItem(it)) e.currentTarget.src = solutionImg;
                                }}
                              />
                            )}
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#0f172a', lineHeight: 1.3 }}>
                                {it.quantity > 1 ? `${it.quantity}x ` : ''}{itDisplay.title}
                              </div>
                              {itDisplay.color && (
                                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px', lineHeight: 1.35, fontWeight: 500 }}>
                                  {itDisplay.color}
                                </div>
                              )}
                              {it.lensConfig?.etiqueta && (
                                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px', lineHeight: 1.35 }}>
                                  Micas · {it.lensConfig.etiqueta.replace(/\bzeiss\s*·?\s*/gi, '').trim()} · índice {it.lensConfig.indice} · {it.lensConfig.tipoFab || 'estándar'}
                                </div>
                              )}
                            </div>
                            <div style={{ fontSize: '14px', fontWeight: 700, color: '#0f172a', flexShrink: 0, paddingTop: '2px' }}>
                              ${Math.round(it.unit_price * it.quantity).toLocaleString('es-MX')}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Desglose de totales */}
                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '14px', marginBottom: '14px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13.5px', color: '#475569' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Subtotal</span>
                        <span style={{ fontWeight: 600, color: '#0f172a' }}>${Math.round(total).toLocaleString('es-MX')}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, color: '#0f172a', lineHeight: 1.35, fontSize: '13.5px' }}>
                            {deliveryMethod === 'HOME_DELIVERY' ? 'Envío a domicilio' : 'Recoger en tienda'}
                          </div>
                          <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px', lineHeight: 1.3 }}>
                            {deliveryMethod === 'HOME_DELIVERY' 
                              ? `Llega ${deliveryDaysRange}` 
                              : `Listo ${deliveryDaysRange}`}
                          </div>
                        </div>
                        <span style={{ fontWeight: 700, whiteSpace: 'nowrap', fontSize: '13.5px', color: (deliveryMethod === 'STORE_PICKUP' || isFreeShipping) ? '#16a34a' : '#0f172a' }}>
                          {deliveryMethod === 'STORE_PICKUP' ? 'Sin costo' : (isFreeShipping ? 'Gratis' : `$${shippingCost}`)}
                        </span>
                      </div>
                    </div>

                    {/* Total grande */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', paddingTop: '14px', borderTop: '1px solid #e2e8f0', marginBottom: msiMonths > 0 ? '12px' : '18px' }}>
                      <span style={{ fontSize: '15px', color: '#64748b', fontWeight: 600 }}>Total</span>
                      <span className="tabular-nums" style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
                        ${Math.round(finalTotal).toLocaleString('es-MX')}
                      </span>
                    </div>

                    {/* Mensualidad destacada: bloque verde */}
                    {msiMonths > 0 && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: '#ecfdf5',
                        border: '1px solid #a7f3d0',
                        borderRadius: '12px',
                        padding: '12px 16px',
                        marginBottom: '16px'
                      }}>
                        <div>
                          <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.08em', color: '#047857', textTransform: 'uppercase' }}>
                            PÁGALO A MESES
                          </div>
                          <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#065f46', marginTop: '1px' }}>
                            {msiMonths} meses sin intereses
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '19px', fontWeight: 800, color: '#047857', lineHeight: 1.1 }}>
                            ${msiMonthly.toLocaleString('es-MX')}
                            <span style={{ fontSize: '12px', fontWeight: 500, color: '#065f46', marginLeft: '2px' }}>/mes</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Selector de Método de Pago */}
                    <div style={{ marginBottom: '18px' }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                        Elige tu método de pago
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        {/* Opción Mercado Pago */}
                        <div
                          onClick={() => handleSelectPaymentMethod('MERCADOPAGO')}
                          style={{
                            border: selectedPaymentMethod === 'MERCADOPAGO' ? '2px solid #16223f' : '1px solid #e2e8f0',
                            background: selectedPaymentMethod === 'MERCADOPAGO' ? '#f8fafc' : '#ffffff',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '78px'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a' }}>Mercado Pago</span>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: selectedPaymentMethod === 'MERCADOPAGO' ? 'none' : '2px solid #cbd5e1', background: selectedPaymentMethod === 'MERCADOPAGO' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {selectedPaymentMethod === 'MERCADOPAGO' && <Check size={12} color="#fff" />}
                            </div>
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px', lineHeight: 1.35 }}>
                            Tarjetas · <b>3, 6 MSI</b> · OXXO · SPEI
                          </div>
                        </div>

                        {/* Opción PayPal */}
                        <div
                          onClick={() => handleSelectPaymentMethod('PAYPAL')}
                          style={{
                            border: selectedPaymentMethod === 'PAYPAL' ? '2px solid #16223f' : '1px solid #e2e8f0',
                            background: selectedPaymentMethod === 'PAYPAL' ? '#f8fafc' : '#ffffff',
                            borderRadius: '12px',
                            padding: '12px 14px',
                            cursor: 'pointer',
                            transition: 'all 0.15s ease',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '78px'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontSize: '13.5px', fontWeight: 700, color: '#0f172a' }}>PayPal</span>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: selectedPaymentMethod === 'PAYPAL' ? 'none' : '2px solid #cbd5e1', background: selectedPaymentMethod === 'PAYPAL' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {selectedPaymentMethod === 'PAYPAL' && <Check size={12} color="#fff" />}
                            </div>
                          </div>
                          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '6px', lineHeight: 1.35 }}>
                            Saldo PayPal · Tarjeta sin cuenta (Guest)
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Aviso neutro de PayPal (cancelación o popup bloqueado) */}
                    {selectedPaymentMethod === 'PAYPAL' && paypalNotice && (
                      paypalNotice.type === 'popup_blocked' ? (
                        <div style={{
                          padding: '14px',
                          background: '#fffbeb',
                          border: '1px solid #fde68a',
                          borderRadius: '12px',
                          marginBottom: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '10px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                            <span style={{ fontSize: '17px', lineHeight: 1 }}>🛡️</span>
                            <div>
                              <div style={{ fontSize: '13px', fontWeight: 700, color: '#92400e', marginBottom: '3px' }}>
                                Ventana emergente bloqueada
                              </div>
                              <div style={{ fontSize: '12.5px', color: '#78350f', lineHeight: 1.45 }}>
                                Tu navegador bloqueó la ventana de PayPal. Permite las ventanas emergentes para este sitio y vuelve a intentar.
                              </div>
                              <div style={{ fontSize: '11.5px', color: '#92400e', marginTop: '6px', background: 'rgba(254, 243, 199, 0.7)', padding: '6px 10px', borderRadius: '6px' }}>
                                💡 En la barra de direcciones de tu navegador, haz clic en el ícono de ventana emergente y selecciona <b>"Permitir siempre"</b>.
                              </div>
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap', paddingTop: '4px', borderTop: '1px solid #fef3c7' }}>
                            <button
                              type="button"
                              onClick={() => handleSelectPaymentMethod('MERCADOPAGO')}
                              style={{
                                padding: '7px 14px',
                                background: '#16223f',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer'
                              }}
                            >
                              Pagar con Mercado Pago
                            </button>
                            <span style={{ fontSize: '11.5px', color: '#78350f' }}>o presiona el botón amarillo para reintentar</span>
                          </div>
                        </div>
                      ) : (
                        <div style={{
                          padding: '12px 14px',
                          background: '#f8fafc',
                          border: '1px solid #cbd5e1',
                          borderRadius: '12px',
                          marginBottom: '14px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155', fontWeight: 500 }}>
                            <span style={{ fontSize: '15px' }}>ℹ️</span>
                            <span>{paypalNotice.message}</span>
                          </div>
                          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                            <button
                              type="button"
                              onClick={() => handleSelectPaymentMethod('MERCADOPAGO')}
                              style={{
                                padding: '6px 14px',
                                background: '#16223f',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer'
                              }}
                            >
                              Pagar con Mercado Pago
                            </button>
                            <span style={{ fontSize: '11.5px', color: '#64748b' }}>o haz clic abajo para reintentar con PayPal</span>
                          </div>
                        </div>
                      )
                    )}

                    {/* Mensaje de error de pago con opción clara de reintentar */}
                    {paymentError && (
                      <div style={{
                        padding: '12px 14px',
                        background: '#fef2f2',
                        color: '#991b1b',
                        borderRadius: '12px',
                        fontSize: '12.5px',
                        marginBottom: '14px',
                        border: '1px solid #fecaca',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                          <AlertCircle size={16} color="#dc2626" style={{ flexShrink: 0 }} />
                          <span>{paymentError}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                          {selectedPaymentMethod === 'MERCADOPAGO' ? (
                            <button
                              type="button"
                              onClick={payOnline}
                              style={{
                                alignSelf: 'flex-start',
                                padding: '6px 14px',
                                background: '#dc2626',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px'
                              }}
                            >
                              <RefreshCw size={13} />
                              <span>Reintentar pago</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSelectPaymentMethod('MERCADOPAGO')}
                              style={{
                                alignSelf: 'flex-start',
                                padding: '6px 14px',
                                background: '#16223f',
                                color: '#ffffff',
                                border: 'none',
                                borderRadius: '8px',
                                fontSize: '12px',
                                fontWeight: 600,
                                cursor: 'pointer'
                              }}
                            >
                              Pagar con Mercado Pago
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Botón según método seleccionado */}
                    {selectedPaymentMethod === 'MERCADOPAGO' ? (
                      <div>
                        <button 
                          type="button"
                          onClick={payOnline}
                          disabled={isConnectingMp || isProcessing}
                          style={{ 
                            width: '100%', 
                            padding: '16px 20px', 
                            background: isConnectingMp ? '#0f172a' : '#16223f', 
                            color: '#fff', 
                            border: 'none', 
                            borderRadius: '14px', 
                            fontWeight: 700, 
                            fontSize: isConnectingMp ? '13.5px' : '15px', 
                            cursor: isConnectingMp ? 'wait' : 'pointer',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '10px',
                            transition: 'all 0.2s ease',
                            boxShadow: '0 4px 14px rgba(22, 34, 63, 0.18)',
                            opacity: isConnectingMp ? 0.95 : 1
                          }}
                        >
                          {isConnectingMp ? (
                            <>
                              <Loader2 size={18} className="lsq-spin" style={{ flexShrink: 0 }} />
                              <span>Conectando con Mercado Pago… no cierres esta ventana</span>
                            </>
                          ) : (
                            <>
                              <CreditCard size={18} />
                              <span>Pagar con Mercado Pago</span>
                            </>
                          )}
                        </button>

                        {isConnectingMp && (
                          <div style={{
                            marginTop: '10px',
                            padding: '12px 14px',
                            background: '#eff6ff',
                            border: '1px solid #bfdbfe',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            fontSize: '12.5px',
                            color: '#1e40af',
                            lineHeight: 1.4,
                            textAlign: 'left'
                          }}>
                            <Loader2 size={16} className="lsq-spin" style={{ flexShrink: 0, color: '#2563eb' }} />
                            <span>Estamos preparando tu sesión de pago seguro. Serás redirigido a Mercado Pago en unos segundos...</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div style={{ minHeight: '110px' }}>
                        {!paypalSdkReady && (
                          <div style={{ padding: '16px', textAlign: 'center', color: '#64748b', fontSize: '13px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                            <Loader2 size={16} className="lsq-spin" />
                            <span>Cargando opciones de pago seguro con PayPal...</span>
                          </div>
                        )}
                        <div id="paypal-button-container" style={{ width: '100%' }} />
                      </div>
                    )}

                    {/* Sello de confianza, métodos aceptados y garantías (diseño minimalista y limpio) */}
                    <div style={{
                      marginTop: '16px',
                      padding: '12px 14px',
                      background: '#f8fafc',
                      border: '1px solid #f1f5f9',
                      borderRadius: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      textAlign: 'center'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                        <ShieldCheck size={15} color="#0f172a" />
                        <span>Pago seguro y cifrado SSL de 256 bits</span>
                      </div>

                      <div style={{ fontSize: '11.5px', color: '#64748b', lineHeight: 1.4 }}>
                        Aceptamos Visa · Mastercard · AMEX · hasta 6 Meses Sin Intereses · PayPal · OXXO · SPEI
                      </div>

                      <div style={{ fontSize: '11px', color: '#64748b', lineHeight: 1.4, paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                        Garantía de 30 días con validación por optometrista.{' '}
                        <a href="/devoluciones" target="_blank" rel="noopener noreferrer" style={{ color: '#0f172a', fontWeight: 600, textDecoration: 'underline' }}>
                          Ver política
                        </a>
                      </div>

                      <div style={{ fontSize: '11px', color: '#4b5563', lineHeight: 1.35 }}>
                        Al pagar aceptas nuestro{' '}
                        <a 
                          href="#privacidad" 
                          onClick={(e) => { 
                            e.preventDefault(); 
                            setShowCheckoutForm(false); 
                            setIsCartOpen(false); 
                            document.getElementById('footer-privacy-link')?.click(); 
                          }} 
                          style={{ color: '#64748b', textDecoration: 'underline' }}
                        >
                          Aviso de Privacidad
                        </a>.
                      </div>
                    </div>

                    <button 
                      onClick={() => setShowCheckoutForm(false)}
                      style={{ 
                        width: '100%', 
                        padding: '10px', 
                        background: 'transparent', 
                        color: '#64748b', 
                        border: 'none', 
                        fontSize: '13px', 
                        cursor: 'pointer', 
                        marginTop: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '4px',
                        transition: 'color 0.15s'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#0f172a')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#64748b')}
                    >
                      <ChevronLeft size={15} /> Volver al carrito
                    </button>
                  </div>
                </aside>
              </div>
            </motion.div>
          ) : (
            /* ============================================================ */
            /* PASO 1 — PANEL LATERAL ANGOSTO (~400px)                      */
            /* ============================================================ */
            <>
              <motion.div 
                className="cart-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                style={{
                  position: 'fixed',
                  top: 0, left: 0, right: 0, bottom: 0,
                  background: 'rgba(0,0,0,0.5)',
                  zIndex: 999999
                }}
              />
              <motion.div
                className="cart-drawer-panel"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                style={{
                  position: 'fixed',
                  top: 0, right: 0, bottom: 0,
                  width: '100%',
                  maxWidth: '400px',
                  background: '#fff',
                  zIndex: 1000000,
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
                  boxSizing: 'border-box' as const,
                  overflow: 'hidden',
                  fontFamily: 'var(--font-body, system-ui, sans-serif)'
                }}
              >
                {/* Header del carrito con barra de progreso de 2 segmentos */}
                <div style={{ padding: '16px 20px', borderBottom: '1px solid #e2e8f0', flexShrink: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShoppingBag size={20} color="#0f172a" />
                      <div style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>Tu Carrito</div>
                      {items.length > 0 && (
                        <span style={{ fontSize: '11px', background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '10px', fontWeight: 600 }}>
                          {items.reduce((acc, i) => acc + i.quantity, 0)}
                        </span>
                      )}
                    </div>
                    <button 
                      className="cart-close-btn"
                      aria-label="Cerrar carrito"
                      onClick={() => setIsCartOpen(false)} 
                      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <X size={22} color="#64748b" />
                    </button>
                  </div>

                  {/* Barra de progreso de 2 segmentos */}
                  {items.length > 0 && (
                    <div style={{ marginTop: '12px' }}>
                      <div style={{ display: 'flex', gap: '6px', height: '4px', marginBottom: '8px' }}>
                        <div style={{ flex: 1, height: '100%', borderRadius: '2px', background: '#16223f' }} />
                        <div style={{ flex: 1, height: '100%', borderRadius: '2px', background: '#e2e8f0' }} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11.5px' }}>
                        <span style={{ fontWeight: 700, color: '#0f172a' }}>
                          1. Entrega
                        </span>
                        <span style={{ fontWeight: 500, color: '#4b5563' }}>
                          2. Datos y pago
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Cuerpo del carrito (scroll vertical) */}
                <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', padding: '20px' }}>
                  {items.length === 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b', gap: '12px', padding: '40px 0' }}>
                      <ShoppingBag size={48} opacity={0.3} />
                      <p style={{ margin: 0, fontSize: '15px' }}>Tu carrito está vacío</p>
                      <button onClick={() => setIsCartOpen(false)} style={{ padding: '10px 20px', background: '#16223f', color: '#fff', border: 'none', borderRadius: '30px', fontWeight: 600, cursor: 'pointer', marginTop: '8px', fontSize: '13.5px' }}>
                        Explorar productos
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {/* Lista de artículos: UNA sola tarjeta por artículo */}
                      {items.map((item) => {
                        const itemDisplay = parseCartItemDisplay(item.title, item.lensConfig);
                        return (
                          <div 
                            key={item.id} 
                            style={{ 
                              display: 'flex', 
                              gap: '12px', 
                              background: '#ffffff', 
                              border: '1px solid #e2e8f0', 
                              borderRadius: '12px', 
                              padding: '14px',
                              boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
                            }}
                          >
                            {item.image && (
                              <div style={{ width: '68px', height: '68px', borderRadius: '8px', background: '#f8fafc', overflow: 'hidden', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #f1f5f9' }}>
                                <img 
                                  src={isKitItem(item) ? solutionImg : resolveImageUrl(item.image, '')} 
                                  alt={itemDisplay.title} 
                                  style={{ width: '100%', height: '100%', objectFit: isKitItem(item) ? 'cover' : 'contain' }} 
                                  onError={(e) => {
                                    if (isKitItem(item)) e.currentTarget.src = solutionImg;
                                  }}
                                />
                              </div>
                            )}
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                              <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#0f172a', margin: '0 0 2px 0', lineHeight: 1.3 }}>
                                {itemDisplay.title}
                              </div>
                              {itemDisplay.color && (
                                <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.35, margin: '1px 0', fontWeight: 500 }}>
                                  {itemDisplay.color}
                                </div>
                              )}
                            
                            {/* Línea puntual de mica en gris */}
                            {item.lensConfig && item.lensConfig.etiqueta && (
                              <div style={{ fontSize: '12px', color: '#64748b', lineHeight: 1.35, margin: '1px 0' }}>
                                Micas · {item.lensConfig.etiqueta.replace(/\bzeiss\s*·?\s*/gi, '').trim()} · índice {item.lensConfig.indice} · {item.lensConfig.tipoFab || 'estándar'}
                                {(item.lensConfig.esfera || item.lensConfig.cilindro) ? ' · Rx incl.' : ''}
                                {(item.lensConfig.montaje && item.lensConfig.montaje !== 'completo') ? ` · Montaje: ${item.lensConfig.montaje === 'al_aire' ? 'Al aire' : 'Semi al aire'}` : (item.product?.montaje && item.product.montaje !== 'completo' ? ` · Montaje: ${item.product.montaje === 'al_aire' ? 'Al aire' : 'Semi al aire'}` : '')}
                              </div>
                            )}

                            {/* Aviso sutil de falta de graduación */}
                            {item.type === 'frame_with_lenses' && (!item.lensConfig || !item.lensConfig.rxMethod) && (
                              <div 
                                onClick={() => {
                                  if (onOpenConfigurator && item.product) {
                                    setIsCartOpen(false);
                                    onOpenConfigurator(item.product, '3');
                                  }
                                }}
                                style={{ fontSize: '11.5px', color: '#b91c1c', marginTop: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                              >
                                <span>⚠️ Falta elegir graduación ·</span>
                                <span style={{ textDecoration: 'underline', fontWeight: 600 }}>Elegir ahora &rarr;</span>
                              </div>
                            )}

                            {/* Nota de receta como texto chico */}
                            {item.lensConfig && item.lensConfig.prescriptionPending && (
                              <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span>📋</span>
                                <span>Receta pendiente — la envías por WhatsApp</span>
                              </div>
                            )}

                            {/* Fila inferior: stepper o cantidad fija · precio · eliminar */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '8px', borderTop: '1px solid #f8fafc' }}>
                              {isKitItem(item) ? (
                                <span style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', background: '#f1f5f9', padding: '4px 8px', borderRadius: '6px' }}>
                                  Cantidad: 1
                                </span>
                              ) : (
                                <div style={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '6px', background: '#f8fafc' }}>
                                  <button 
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)} 
                                    style={{ minWidth: '36px', minHeight: '36px', width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700 }}
                                    aria-label="Disminuir cantidad"
                                  >
                                    -
                                  </button>
                                  <span style={{ fontSize: '12.5px', fontWeight: 600, width: '22px', textAlign: 'center', color: '#0f172a' }}>
                                    {item.quantity}
                                  </span>
                                  <button 
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)} 
                                    style={{ minWidth: '36px', minHeight: '36px', width: '36px', height: '36px', background: 'none', border: 'none', cursor: 'pointer', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700 }}
                                    aria-label="Aumentar cantidad"
                                  >
                                    +
                                  </button>
                                </div>
                              )}

                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <span style={{ fontWeight: 700, fontSize: '15px', color: '#0f172a' }}>
                                  ${Math.round(item.unit_price * item.quantity).toLocaleString('es-MX')}
                                </span>
                                <button 
                                  onClick={() => removeItem(item.id)} 
                                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                  title="Eliminar producto"
                                  aria-label="Eliminar producto"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                      {/* Sugerencia de kit de cuidado opcional */}
                      {hasContactLens && !hasKit && careKit && (
                        <div style={{
                          padding: '12px 14px',
                          background: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                          marginTop: '8px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                            <img
                              src={solutionImg}
                              alt="Kit de cuidado (solución + estuche)"
                              style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '10px', border: '1px solid #e2e8f0', flexShrink: 0 }}
                              onError={(e) => { e.currentTarget.src = solutionImg; }}
                            />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a', lineHeight: 1.35 }}>
                                ¿Gustas añadir el kit de cuidado (solución + estuche)?
                              </div>
                              <div style={{ fontSize: '12.5px', color: '#16a34a', marginTop: '2px', fontWeight: 700 }}>
                                +${Number(careKit.price_incl_tax).toLocaleString('es-MX')}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              addItem({
                                type: 'care_kit',
                                concept_type: 'ACCESSORY',
                                isCareKit: true,
                                title: careKit.name || 'Kit de cuidado (solución + estuche)',
                                quantity: 1,
                                unit_price: Number(careKit.price_incl_tax),
                                product: careKit,
                                image: solutionImg,
                                estimatedDeliveryStr: 'Entrega con tus lentes de contacto'
                              });
                            }}
                            style={{
                              background: '#16223f',
                              color: '#ffffff',
                              border: 'none',
                              padding: '9px 16px',
                              borderRadius: '10px',
                              fontSize: '12.5px',
                              fontWeight: 700,
                              cursor: 'pointer',
                              flexShrink: 0,
                              boxShadow: '0 2px 6px rgba(22, 34, 63, 0.15)',
                              transition: 'transform 0.1s ease'
                            }}
                          >
                            Agregar
                          </button>
                        </div>
                      )}

                      {/* Sección: ¿Cómo quieres recibir tu pedido? */}
                      <div style={{ marginTop: '14px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px' }}>
                          ¿Cómo lo recibes?
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <label 
                            onClick={() => setDeliveryMethod('STORE_PICKUP')}
                            style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '12px', 
                              padding: '12px 14px', 
                              border: deliveryMethod === 'STORE_PICKUP' ? '2px solid #16223f' : '1px solid #e2e8f0', 
                              borderRadius: '10px', 
                              background: deliveryMethod === 'STORE_PICKUP' ? '#f8fafc' : '#fff', 
                              cursor: 'pointer', 
                              transition: 'all 0.15s' 
                            }}
                          >
                            <input type="radio" name="deliveryMethodStep1" value="STORE_PICKUP" checked={deliveryMethod === 'STORE_PICKUP'} onChange={() => setDeliveryMethod('STORE_PICKUP')} style={{ display: 'none' }} />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '14px', fontWeight: deliveryMethod === 'STORE_PICKUP' ? 700 : 500, color: '#0f172a' }}>Recoger en tienda</div>
                              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>Sin costo · Zapopan</div>
                            </div>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryMethod === 'STORE_PICKUP' ? 'none' : '2px solid #cbd5e1', background: deliveryMethod === 'STORE_PICKUP' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {deliveryMethod === 'STORE_PICKUP' && <Check size={12} color="#fff" />}
                            </div>
                          </label>

                          <label 
                            onClick={() => setDeliveryMethod('HOME_DELIVERY')}
                            style={{ 
                              display: 'flex', 
                              alignItems: 'center', 
                              gap: '12px', 
                              padding: '12px 14px', 
                              border: deliveryMethod === 'HOME_DELIVERY' ? '2px solid #16223f' : '1px solid #e2e8f0', 
                              borderRadius: '10px', 
                              background: deliveryMethod === 'HOME_DELIVERY' ? '#f8fafc' : '#fff', 
                              cursor: 'pointer', 
                              transition: 'all 0.15s' 
                            }}
                          >
                            <input type="radio" name="deliveryMethodStep1" value="HOME_DELIVERY" checked={deliveryMethod === 'HOME_DELIVERY'} onChange={() => setDeliveryMethod('HOME_DELIVERY')} style={{ display: 'none' }} />
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '14px', fontWeight: deliveryMethod === 'HOME_DELIVERY' ? 700 : 500, color: '#0f172a' }}>Envío a domicilio</div>
                              <div style={{ fontSize: '12px', color: isFreeShipping ? '#16a34a' : '#64748b', fontWeight: isFreeShipping ? 600 : 400, marginTop: '2px' }}>
                                {isFreeShipping ? 'Gratis' : (shippingCost > 0 ? `$${shippingCost}` : 'desde $150')}
                              </div>
                            </div>
                            <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: deliveryMethod === 'HOME_DELIVERY' ? 'none' : '2px solid #cbd5e1', background: deliveryMethod === 'HOME_DELIVERY' ? '#16223f' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {deliveryMethod === 'HOME_DELIVERY' && <Check size={12} color="#fff" />}
                            </div>
                          </label>
                        </div>

                        {deliveryMethod === 'HOME_DELIVERY' && (
                          <div style={{ marginTop: '10px', padding: '12px', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <label htmlFor="checkout-step1-zip" style={{ fontSize: '12px', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                              Código Postal de entrega *
                            </label>
                            <input 
                              id="checkout-step1-zip"
                              name="step1Zip"
                              type="text" 
                              value={addressDetails.zip} 
                              onChange={e => {
                                setAddressDetails({...addressDetails, zip: e.target.value});
                                setZipError('');
                              }} 
                              onFocus={handleInputFocus} 
                              placeholder="Ej. 45040"
                              maxLength={5}
                              aria-label="Código Postal de entrega"
                              style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', border: '1px solid #cbd5e1', borderRadius: '8px', fontSize: '14px', outline: 'none', background: '#fff' }} 
                            />
                            {zipError && (
                              <div style={{ color: '#ef4444', fontSize: '11.5px', marginTop: '6px', fontWeight: 500 }}>
                                {zipError}
                              </div>
                            )}
                            {shippingQuoteError && !zipError && !isFreeShipping && (
                              <div style={{ color: '#ef4444', fontSize: '11.5px', marginTop: '6px', fontWeight: 500 }}>
                                {shippingQuoteError}
                              </div>
                            )}
                            {isFreeShipping && addressDetails.zip.replace(/\D/g, '').length === 5 && (
                              <div style={{ color: '#16a34a', fontSize: '11.5px', marginTop: '6px', fontWeight: 600 }}>
                                ✓ Envío gratis aplicado
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer fijo del Paso 1 (Totales + MSI destacado + Garantía + CTA) */}
                {items.length > 0 && (
                  <div style={{ 
                    padding: '16px 20px', 
                    background: '#ffffff', 
                    borderTop: '1px solid #e2e8f0', 
                    boxSizing: 'border-box' as const, 
                    flexShrink: 0, 
                    paddingBottom: 'calc(16px + env(safe-area-inset-bottom))' 
                  }}>
                    {(!isFreeShipping && deliveryMethod === 'HOME_DELIVERY' && shippingCost > 0) && (
                      <div style={{ marginBottom: '8px', fontSize: '13px', color: '#475569' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>Subtotal</span>
                          <span>${Math.round(total).toLocaleString('es-MX')}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                          <span>Envío a domicilio</span>
                          <span>${shippingCost}</span>
                        </div>
                        <div style={{ borderTop: '1px solid #f1f5f9', margin: '6px 0' }} />
                      </div>
                    )}

                    {/* Total grande */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: msiMonths > 0 ? '10px' : '14px' }}>
                      <span style={{ fontSize: '15px', color: '#64748b', fontWeight: 600 }}>Total</span>
                      <span className="tabular-nums" style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a' }}>
                        ${Math.round(finalTotal).toLocaleString('es-MX')}
                      </span>
                    </div>

                    {/* Mensualidad destacada: bloque verde */}
                    {msiMonths > 0 && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: '#ecfdf5',
                        border: '1px solid #a7f3d0',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        marginBottom: '12px'
                      }}>
                        <div>
                          <div style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em', color: '#047857', textTransform: 'uppercase' }}>
                            PÁGALO A MESES
                          </div>
                          <div style={{ fontSize: '12px', fontWeight: 600, color: '#065f46', marginTop: '1px' }}>
                            {msiMonths} meses sin intereses
                          </div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '17px', fontWeight: 800, color: '#047857', lineHeight: 1.1 }}>
                            ${msiMonthly.toLocaleString('es-MX')}
                            <span style={{ fontSize: '11px', fontWeight: 500, color: '#065f46', marginLeft: '2px' }}>/mes</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Garantía en una sola línea */}
                    <div style={{ textAlign: 'center', fontSize: '11.5px', color: '#64748b', marginBottom: '10px', lineHeight: 1.35 }}>
                      🔒 Garantía 30 días · validación por optometrista.{' '}
                      <a href="/devoluciones" target="_blank" rel="noopener noreferrer" style={{ color: '#0f172a', textDecoration: 'underline' }}>
                        Ver política
                      </a>
                    </div>

                    {/* WhatsApp como link discreto */}
                    <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                      <a 
                        href="https://wa.me/523316929111?text=Hola,%20tengo%20una%20duda%20con%20mi%20pedido%20de%20lentes." 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ fontSize: '12.5px', color: '#047857', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 500 }}
                      >
                        <span style={{ color: '#25d366', fontSize: '14px' }}>💬</span>
                        <span>¿Dudas con tu graduación? <u>Escríbenos por WhatsApp</u></span>
                      </a>
                    </div>

                    {paymentError && (
                      <div style={{ padding: '10px 12px', background: '#fef2f2', color: '#b91c1c', borderRadius: '8px', fontSize: '12px', marginBottom: '10px' }}>
                        ⚠️ {paymentError}
                      </div>
                    )}

                    {/* Métodos de pago aceptados - limpio y minimalista */}
                    <div style={{ textAlign: 'center', fontSize: '11px', color: '#64748b', marginBottom: '12px', letterSpacing: '0.02em' }}>
                      Aceptamos tarjetas de crédito y débito (hasta 6 Meses Sin Intereses) · PayPal · OXXO · SPEI
                    </div>

                    {/* Botón Continuar (Paso 1 = Azul Marino) */}
                    <button 
                      onClick={payOnline}
                      disabled={isProcessing}
                      style={{ 
                        width: '100%', 
                        padding: '14px', 
                        background: isProcessing ? '#94a3b8' : '#16223f', 
                        color: '#fff', 
                        border: 'none', 
                        borderRadius: '50px', 
                        fontWeight: 600, 
                        fontSize: '15px', 
                        cursor: isProcessing ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'background 0.2s'
                      }}
                    >
                      <CreditCard size={18} />
                      {isProcessing ? 'Procesando...' : 'Continuar al pago'}
                    </button>

                    {/* Seguir comprando */}
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      style={{ width: '100%', padding: '8px', background: 'transparent', color: '#64748b', border: 'none', fontSize: '13px', cursor: 'pointer', marginTop: '4px', textDecoration: 'underline' }}
                    >
                      Seguir comprando
                    </button>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </>
      )}
    </AnimatePresence>
  );
}
