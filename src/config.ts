import { SiteConfig } from './types';

export const siteConfig: SiteConfig = {
  shortName: "Dr. Omar Pajares",
  doctorName: "Dr. Omar Pajares Tequen",
  title: "Médico Fisiatra — Esp. Rodilla, Hernia Discal Lumbar y Medicina Regenerativa",
  tagline: "Recupera tu movilidad sin cirugía ni quirófano",
  cmp: "",
  rne: "",
  whatsappNumber: "51932388579",
  whatsappLink: "https://wa.link/xy09a1",
  email: "proloterapiaperu@gmail.com",
  address: "Av. Gregorio Escobedo 788, Of. 304",
  district: "Jesús María, Lima - Perú",
  mapsQuery: "Av. Gregorio Escobedo 788, Jesús María, Lima, Perú",
  instagram: "https://www.instagram.com/dr_omar_pajares?igsh=bnNlMDJ3b3I4cjZx&utm_source=qr",
  instagramHandle: "@dr_omar_pajares",
  facebook: "https://www.facebook.com/share/1CmaY43CfT/?mibextid=wwXIfr",
  facebookHandle: "Dr. Omar Pajares",
  tiktok: "https://www.tiktok.com/@dr.omarpajares?_r=1&_t=ZS-97tohTlZich",
  tiktokHandle: "@dr.omarpajares",
  consultaCosto: 200,
  consultaMoneda: "S/",
  horario: [
    { dia: "Lunes a Viernes", horas: "9:00 a.m. – 7:00 p.m." },
    { dia: "Sábados", horas: "9:00 a.m. – 1:00 p.m." }
  ],
  url: "https://www.dromarpajares.com"
};

export function getWhatsappLink(message?: string): string {
  if (message) {
    // api.whatsapp.com and wa.me are Universal Links recognized by iOS & Android to launch native WhatsApp
    return `https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}&text=${encodeURIComponent(message)}`;
  }
  return siteConfig.whatsappLink || `https://wa.link/xy09a1`;
}

// Utility to open WhatsApp links safely across TikTok, Instagram, Facebook, and mobile webviews without getting blocked by in-app browser restrictions
export function openWhatsappUrl(url: string) {
  if (!url) return;
  const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '') : '';
  
  // Broad detection for TikTok, Instagram, Facebook, Snapchat, and generic in-app webviews
  const isInApp = /TikTok|trill|musical_ly|Bytedance|Instagram|FBAN|FBAV|Twitter|Snapchat|WV|WebView|ByteLocale|ByteFullApp/i.test(ua);

  // In TikTok and in-app browsers, window.open gets blocked by webview pop-up restrictions.
  // Direct location change seamlessly hands off to the native WhatsApp app via Universal Links / Deep Linking.
  if (isInApp) {
    window.location.href = url;
    return;
  }

  try {
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win || win.closed || typeof win.closed === 'undefined') {
      window.location.href = url;
    }
  } catch {
    window.location.href = url;
  }
}
