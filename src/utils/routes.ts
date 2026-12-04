export interface RevistaSeoSummary {
  slug: string;
  title: string;
  subtitle: string;
}

export const REVISTA_ARTICLE_META: readonly RevistaSeoSummary[] = [
  {
    slug: 'devoluciones-ventas-niif-15-pcge',
    title:
      'Tratamiento contable de devoluciones de ventas estimadas bajo NIIF 15 y su impacto en PCGE',
    subtitle:
      'Guía práctica sobre contraprestación variable (párrafos B20–B27 de NIIF 15), pasivos por reembolso, activo por derecho a recuperar mercaderías y conciliación con el IGV e Impuesto a la Renta.',
  },
  {
    slug: 'reparos-sunat-depreciacion-activo-fijo',
    title:
      'Cómo evitar reparos de SUNAT en la depreciación de activos fijos y sustento del costo computable',
    subtitle:
      'Análisis de requisitos sustanciales y formales bajo la Ley del Impuesto a la Renta, contabilización obligatoria en libros, tasas máximas reglamentarias y expediente de defensa.',
  },
  {
    slug: 'provision-gratificaciones-cts-plame',
    title:
      'Provisión mensual de Gratificaciones y CTS: registro contable PCGE y conciliación con PLAME',
    subtitle:
      'Metodología para devengar mes a mes los beneficios sociales bajo NIC 19, evitando distorsiones en el resultado operativo y contingencias inspectivas ante SUNAFIL.',
  },
] as const;

export type StaticAtlobRoute =
  | '/'
  | '/diagnosticos'
  | '/servicios'
  | '/revista'
  | '/software'
  | '/metodologia'
  | '/cotizacion'
  | '/politica-de-privacidad'
  | '/terminos-y-condiciones'
  | '/libro-de-reclamaciones'
  | '/404';

export type AtlobRoute = StaticAtlobRoute | `/revista/${string}`;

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
    title: 'Diagnósticos Empresariales desde S/ 35 (Incluye IGV) | ATLOB Consultores',
    description:
      'Conoce el estado real de tu empresa con nuestros diagnósticos Express (S/ 35), Operativo (S/ 65) e Integral Acotado (S/ 99). Precios totales con IGV incluido en Huancayo y todo el Perú.',
  },
  {
    path: '/servicios',
    navLabel: 'Servicios',
    title: 'Portafolio de Servicios Contables y Laborales | ATLOB Consultores',
    description:
      'Servicios recurrentes de contabilidad SIRE/PLE y planillas PLAME/AFPNet, además de fiscalizaciones SUNAT/SUNAFIL, regularizaciones, auditoría interna y finanzas gerenciales.',
  },
  {
    path: '/revista',
    navLabel: 'Revista',
    title: 'Revista Técnica Contable, Tributaria y Laboral | ATLOB Consultores',
    description:
      'Artículos técnicos con base normativa peruana, casos prácticos numéricos y asientos contables PCGE sobre NIIF 15, SUNAT, depreciación, PLAME y beneficios sociales.',
  },
  {
    path: '/software',
    navLabel: 'Software',
    title: 'Software Propio y Sistemas a Medida | ATLOB Consultores',
    description:
      'Ecosistema propio de ATLOB Consultores: ATLOB Buzón, ATLOB Sync SIRE, ATLOB ERP, Panel Ejecutivo BI y desarrollo de sistemas y automatizaciones a medida.',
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
    title: 'Contacto Directo y Pre-Cotizador | ATLOB Consultores',
    description:
      'Conversa directo con un especialista contable, tributario o laboral en un solo paso por WhatsApp al +51 940 781 298. Orientación comercial inicial sin costo.',
  },
];

export const PRIVACY_ROUTE_META: RouteMeta = {
  path: '/politica-de-privacidad',
  navLabel: 'Política de Privacidad',
  title: 'Política de Privacidad (Ley N.° 29733 y D.S. N.° 016-2024-JUS) | ATLOB Consultores',
  description:
    'Política de Privacidad y Protección de Datos Personales de ATLOB Consultores conforme a la Ley N.° 29733, el D.S. N.° 016-2024-JUS y ejercicio gratuito de derechos ARCO.',
};

export const TERMS_ROUTE_META: RouteMeta = {
  path: '/terminos-y-condiciones',
  navLabel: 'Términos y Condiciones',
  title: 'Términos y Condiciones del Servicio | ATLOB Consultores',
  description:
    'Términos y condiciones de uso, alcance de los Diagnósticos Técnicos Preliminares, propiedad intelectual de la Revista ATLOB y política de seguridad con usuarios secundarios SOL.',
};

export const COMPLAINTS_ROUTE_META: RouteMeta = {
  path: '/libro-de-reclamaciones',
  navLabel: 'Libro de Reclamaciones',
  title: 'Libro de Reclamaciones Virtual (Ley N.° 29571 · INDECOPI) | ATLOB Consultores',
  description:
    'Hoja de reclamación virtual de ATLOB Consultores conforme al Código de Protección y Defensa del Consumidor (Ley N.° 29571) y Reglamento del Libro de Reclamaciones de INDECOPI.',
};

export const NOT_FOUND_ROUTE_META: RouteMeta = {
  path: '/404',
  navLabel: 'Página no encontrada',
  title: 'Página no disponible (404) | ATLOB Consultores',
  description:
    'La página que buscas no está disponible. Regresa al inicio, explora nuestros servicios contables o consulta la Revista Técnica ATLOB.',
};

export const ALL_ROUTES_MAP: Record<StaticAtlobRoute, RouteMeta> = {
  '/': NAV_ROUTES[0],
  '/diagnosticos': NAV_ROUTES[1],
  '/servicios': NAV_ROUTES[2],
  '/revista': NAV_ROUTES[3],
  '/software': NAV_ROUTES[4],
  '/metodologia': NAV_ROUTES[5],
  '/cotizacion': NAV_ROUTES[6],
  '/politica-de-privacidad': PRIVACY_ROUTE_META,
  '/terminos-y-condiciones': TERMS_ROUTE_META,
  '/libro-de-reclamaciones': COMPLAINTS_ROUTE_META,
  '/404': NOT_FOUND_ROUTE_META,
};

const KNOWN_BASE_PREFIXES = ['/WebAtlob-Consultores', '/webatlob-consultores'];

function stripBasePrefix(pathname: string, baseUrl?: string): string {
  let path = pathname || '/';

  const candidates: string[] = [];
  if (baseUrl && baseUrl !== '/' && baseUrl !== './') {
    candidates.push(baseUrl.replace(/\/+$/, ''));
  }
  const envBase =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';
  if (envBase && envBase !== '/' && envBase !== './') {
    candidates.push(envBase.replace(/\/+$/, ''));
  }
  candidates.push(...KNOWN_BASE_PREFIXES);

  for (const prefix of candidates) {
    if (!prefix) continue;
    if (path.toLowerCase() === prefix.toLowerCase() || path.toLowerCase() === `${prefix.toLowerCase()}/`) {
      return '/';
    }
    if (path.toLowerCase().startsWith(`${prefix.toLowerCase()}/`)) {
      path = path.slice(prefix.length);
      return path || '/';
    }
  }

  // Automatic GitHub Pages repository subpath detection (e.g. https://<user>.github.io/<repo-name>/...)
  if (
    typeof window !== 'undefined' &&
    window.location?.hostname?.endsWith('github.io')
  ) {
    const segments = path.split('/').filter(Boolean);
    if (segments.length >= 1) {
      const firstSegPath = `/${segments[0]}`;
      if (
        !(firstSegPath in ALL_ROUTES_MAP) &&
        segments[0] !== 'revista' &&
        segments[0] !== 'panel'
      ) {
        const rest = segments.slice(1).join('/');
        return rest ? `/${rest}` : '/';
      }
    }
  }

  return path || '/';
}

export function isLegacyPanelPath(rawUrl: string, baseUrl?: string): boolean {
  const withoutQuery = rawUrl.split('?')[0].split('#')[0] || '/';
  const stripped = stripBasePrefix(withoutQuery, baseUrl);
  const cleanPath = stripped.replace(/\/+$/, '') || '/';
  return cleanPath === '/panel';
}

export function extractRevistaSlug(route: string): string | null {
  const clean = route.replace(/\/+$/, '');
  if (!clean.startsWith('/revista/')) return null;
  const slug = clean.slice('/revista/'.length).trim();
  return slug || null;
}

export function buildRevistaArticlePath(slug: string): `/revista/${string}` {
  return `/revista/${slug.trim()}`;
}

export function normalizeRoutePath(rawUrl: string, baseUrl?: string): AtlobRoute {
  const withoutQuery = rawUrl.split('?')[0].split('#')[0] || '/';
  const stripped = stripBasePrefix(withoutQuery, baseUrl);
  const cleanPath = stripped.replace(/\/+$/, '') || '/';

  if (cleanPath === '/panel') {
    return '/software';
  }

  if (cleanPath in ALL_ROUTES_MAP) {
    return cleanPath as StaticAtlobRoute;
  }

  if (cleanPath.startsWith('/revista/')) {
    const slug = extractRevistaSlug(cleanPath);
    if (slug && REVISTA_ARTICLE_META.some((article) => article.slug === slug)) {
      return `/revista/${slug}`;
    }
    return '/404';
  }

  return '/404';
}

export function buildRouteHref(
  route: AtlobRoute,
  baseUrl: string = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
): string {
  let effectiveBase = baseUrl;

  if (!effectiveBase || effectiveBase === './') {
    if (
      typeof window !== 'undefined' &&
      window.location?.hostname?.endsWith('github.io')
    ) {
      const segments = window.location.pathname.split('/').filter(Boolean);
      if (segments.length >= 1) {
        const firstSegPath = `/${segments[0]}`;
        if (!(firstSegPath in ALL_ROUTES_MAP) && segments[0] !== 'revista') {
          effectiveBase = `/${segments[0]}/`;
        } else {
          effectiveBase = '/';
        }
      } else {
        effectiveBase = '/';
      }
    } else {
      effectiveBase = '/';
    }
  }

  const normalizedBase = effectiveBase.endsWith('/') ? effectiveBase : `${effectiveBase}/`;
  if (route === '/') {
    return normalizedBase;
  }
  return `${normalizedBase}${route.replace(/^\/+/, '')}`;
}

export function getRouteMeta(rawUrl: string): RouteMeta {
  const normalized = normalizeRoutePath(rawUrl);
  if (normalized.startsWith('/revista/')) {
    const slug = extractRevistaSlug(normalized);
    const article = REVISTA_ARTICLE_META.find((a) => a.slug === slug);
    if (article) {
      return {
        path: normalized,
        navLabel: 'Revista',
        title: `${article.title} | Revista ATLOB Consultores`,
        description: article.subtitle,
      };
    }
  }
  return ALL_ROUTES_MAP[normalized as StaticAtlobRoute] ?? NOT_FOUND_ROUTE_META;
}
