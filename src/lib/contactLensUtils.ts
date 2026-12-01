// ==========================================
// PRECIOS Y MSI (Sin recargos adicionales sobre POS)
// ==========================================
export const MP_BASE = 0.04;
export const MSI_RATE3 = 0.0469;
export const MSI_RATE6 = 0.0769;
export const MSI_T3 = 2500;
export const MSI_T6 = 4000;

export function charm(n: number): number {
  return n;
}

export function priceWithMP(net: number): { price: number; n: number; monthly: number } {
  const n = (net >= MSI_T6) ? 6 : (net >= MSI_T3) ? 3 : 0;
  const monthly = n > 0 ? Math.round(net / n) : net;
  return { price: net, n, monthly };
}

export interface ContactLensSpecs {
  bc: string;
  dia: string;
  bcOptions: string[];
  isMultipleBc: boolean;
}

export function getContactLensSpecs(product: any): ContactLensSpecs {
  // 1. Si viene directamente del producto en POS / API
  const prodBc = product?.base_curve || product?.contact_bc || product?.bc;
  const prodDia = product?.diameter || product?.contact_dia || product?.dia;

  if (prodBc && prodDia) {
    const cleanBc = String(prodBc).trim();
    const cleanDia = String(prodDia).trim();
    return {
      bc: cleanBc,
      dia: cleanDia,
      bcOptions: [cleanBc],
      isMultipleBc: false
    };
  }

  // 2. Diccionario de respaldo por modelo de lente
  const name = String(product?.name || '').toUpperCase();
  const sku = String(product?.sku || '').toUpperCase();

  // Lunare / Soflens Stars
  if (name.includes('LUNARE') || name.includes('STARS') || sku.includes('LUNARE')) {
    return { bc: '8.7', dia: '14.1', bcOptions: ['8.7'], isMultipleBc: false };
  }
  // Acuvue Oasys Astigmatismo
  if (name.includes('OASYS') && (name.includes('ASTIGMATIS') || name.includes('TORIC'))) {
    return { bc: '8.6', dia: '14.5', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Acuvue 1 Day Moist Astigmatismo
  if (name.includes('MOIST') && (name.includes('ASTIGMATIS') || name.includes('TORIC'))) {
    return { bc: '8.5', dia: '14.5', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Acuvue Vita Toric
  if (name.includes('VITA') && (name.includes('ASTIGMATIS') || name.includes('TORIC'))) {
    return { bc: '8.6', dia: '14.5', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Acuvue Oasys 1-Day HydraLuxe
  if (name.includes('HYDRALUXE') || (name.includes('OASYS') && name.includes('1 DAY'))) {
    return { bc: '8.5', dia: '14.3', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Acuvue Oasys
  if (name.includes('OASYS') || sku.includes('OASYS')) {
    return { bc: '8.4', dia: '14.0', bcOptions: ['8.4'], isMultipleBc: false };
  }
  // 1-Day Acuvue Moist
  if (name.includes('MOIST') || sku.includes('MOIST')) {
    return { bc: '8.5', dia: '14.2', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Acuvue 2
  if (name.includes('ACUVUE 2') || sku.includes('ACUVUE2')) {
    return { bc: '8.7', dia: '14.0', bcOptions: ['8.7'], isMultipleBc: false };
  }
  // Biofinity Toric / XR Toric / Multifocal Toric
  if (name.includes('BIOFINITY') && (name.includes('TORIC') || name.includes('ASTIGMATIS'))) {
    return { bc: '8.7', dia: '14.5', bcOptions: ['8.7'], isMultipleBc: false };
  }
  // Biofinity Esférico / XR / Energys / Multifocal
  if (name.includes('BIOFINITY') || name.includes('BIOINFINITY')) {
    return { bc: '8.6', dia: '14.0', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Bausch + Lomb Ultra Toric
  if (name.includes('ULTRA') && (name.includes('TORIC') || name.includes('ASTIGMATIS'))) {
    return { bc: '8.6', dia: '14.5', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Bausch + Lomb Ultra
  if (name.includes('ULTRA')) {
    return { bc: '8.5', dia: '14.2', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Biotrue ONEday Astigmatismo
  if (name.includes('BIOTRUE') && (name.includes('ASTIGMATIS') || name.includes('TORIC'))) {
    return { bc: '8.4', dia: '14.5', bcOptions: ['8.4'], isMultipleBc: false };
  }
  // Biotrue ONEday
  if (name.includes('BIOTRUE')) {
    return { bc: '8.6', dia: '14.2', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Clariti 1 Day Toric
  if (name.includes('CLARITI') && (name.includes('TORIC') || name.includes('ASTIGMATIS'))) {
    return { bc: '8.6', dia: '14.3', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Clariti 1 Day / Multifocal
  if (name.includes('CLARITI')) {
    return { bc: '8.6', dia: '14.1', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Air Optix Night & Day
  if (name.includes('NIGHT & DAY') || name.includes('NIGHT AND DAY')) {
    return { bc: '8.6', dia: '13.8', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Air Optix Colors / Plus HydraGlyde
  if (name.includes('AIR OPTIX')) {
    return { bc: '8.6', dia: '14.2', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Dailies Total 1
  if (name.includes('DAILIES TOTAL')) {
    return { bc: '8.5', dia: '14.1', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Dailies AquaComfort Plus
  if (name.includes('DAILIES') || name.includes('DALIES')) {
    return { bc: '8.7', dia: '14.0', bcOptions: ['8.7'], isMultipleBc: false };
  }
  // Soflens 59
  if (name.includes('SOFLENS 59') || sku.includes('SOFLENS59')) {
    return { bc: '8.6', dia: '14.2', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Soflens Toric
  if (name.includes('SOFLENS') && (name.includes('TORIC') || name.includes('ASTIGMATIS'))) {
    return { bc: '8.5', dia: '14.5', bcOptions: ['8.5'], isMultipleBc: false };
  }
  // Freshlook
  if (name.includes('FRESHLOOK')) {
    return { bc: '8.6', dia: '13.8', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Biomedics 55 / Now
  if (name.includes('BIOMEDICS')) {
    return { bc: '8.6', dia: '14.2', bcOptions: ['8.6'], isMultipleBc: false };
  }
  // Optima 38
  if (name.includes('OPTIMA 38')) {
    return { bc: '8.7', dia: '14.0', bcOptions: ['8.7'], isMultipleBc: false };
  }
  // Sense / Liberti / Confiable / Lumilent
  if (name.includes('SENSE') || name.includes('LIBERTI') || name.includes('CONFIABLE') || name.includes('LUMILENT')) {
    const isT = name.includes('TORIC') || name.includes('ASTIGMATIS');
    return { bc: '8.6', dia: isT ? '14.2' : '14.0', bcOptions: ['8.6'], isMultipleBc: false };
  }

  // Fallback general estándar
  return { bc: '8.6', dia: '14.2', bcOptions: ['8.6'], isMultipleBc: false };
}
