export type AtlobRoute =
  | '/'
  | '/diagnosticos'
  | '/servicios'
  | '/panel'
  | '/metodologia'
  | '/cotizacion'
  | '/politica-de-privacidad';

export interface RouteMeta {
  path: AtlobRoute;
  navLabel: string;
  title: string;
  description: string;
}

export const NAV_ROUTES: RouteMeta[] = [
  {
    path: '/',
    navLabel: 'Inicio',
    title: 'ATLOB Consultores | Estudio Contable, Tributario y Laboral en Huancayo y todo el Perú',
    description:
      'Información ordenada y decisiones mejor sustentadas. Asesoría contable, tributaria, laboral y de gestión empresarial en Huancayo con atención presencial coordinada y remota a todo el Perú.',
  },
  {
    path: '/diagnosticos',
    navLabel: 'Diagnósticos',
    title: 'Diagnósticos Empresariales desde S/ 35 | ATLOB Consultores',
    description:
      'Conoce el estado real de tu empresa con nuestros diagnósticos Express (S/ 35), Operativo (S/ 65) e Integral Acotado (S/ 99). Revisión técnica preliminar en Huancayo y todo el Perú.',
  },
  {
    path: '/servicios',
    navLabel: 'Servicios',
    title: 'Portafolio de Servicios Contables y Laborales | ATLOB Consultores',
    description:
      'Servicios recurrentes de contabilidad SIRE/PLE y planillas PLAME/AFPNet, además de fiscalizaciones SUNAT/SUNAFIL, regularizaciones, auditoría interna y finanzas gerenciales.',
  },
  {
    path: '/panel',
    navLabel: 'Panel',
    title: 'Panel Ejecutivo Interactivo | ATLOB Consultores',
    description:
      'Demostración de tablero gerencial por proyecto: Ventas vs. Gastos, Conciliación POS–Bancos y Control de Obligaciones SUNAT sobre datos contables reales.',
  },
  {
    path: '/metodologia',
    navLabel: 'Metodología',
    title: 'Cómo Trabajamos | Metodología ATLOB Consultores',
    description:
      'Proceso auditable en 5 etapas desde la orientación inicial sin costo hasta el seguimiento periódico, con usuarios secundarios autorizados y sin solicitar tu Clave SOL principal.',
  },
  {
    path: '/cotizacion',
    navLabel: 'Cotización',
    title: 'Pre-Cotizador Rápido | ATLOB Consultores',
    description:
      'Configura tu resumen en 3 pasos según necesidad, régimen tributario y volumen mensual y coordina directamente por WhatsApp al +51 940 781 298.',
  },
];

export const PRIVACY_ROUTE_META: RouteMeta = {
  path: '/politica-de-privacidad',
  navLabel: 'Política de Privacidad',
  title: 'Política de Privacidad (Ley N.° 29733) | ATLOB Consultores',
  description:
    'Política de Privacidad y Protección de Datos Personales de ATLOB Consultores conforme a la Ley N.° 29733 del Perú y derechos ARCO.',
};

export const ALL_ROUTES_MAP: Record<AtlobRoute, RouteMeta> = {
  '/': NAV_ROUTES[0],
  '/diagnosticos': NAV_ROUTES[1],
  '/servicios': NAV_ROUTES[2],
  '/panel': NAV_ROUTES[3],
  '/metodologia': NAV_ROUTES[4],
  '/cotizacion': NAV_ROUTES[5],
  '/politica-de-privacidad': PRIVACY_ROUTE_META,
};

export function normalizeRoutePath(rawUrl: string): AtlobRoute {
  const cleanPath = (rawUrl.split('?')[0].split('#')[0] || '/').replace(/\/+$/, '') || '/';
  if (cleanPath in ALL_ROUTES_MAP) {
    return cleanPath as AtlobRoute;
  }
  return '/';
}

export function getRouteMeta(rawUrl: string): RouteMeta {
  return ALL_ROUTES_MAP[normalizeRoutePath(rawUrl)];
}
