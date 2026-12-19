export const POS_API_BASE: string = (
  (import.meta.env.VITE_POS_API_URL as string | undefined) ||
  'https://lensique-pos.onrender.com'
).replace(/\/$/, '');
