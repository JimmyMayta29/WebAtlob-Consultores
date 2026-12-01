export interface ValuePillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
  keyControl: string;
  span: 'wide' | 'narrow';
}

export interface DiagnosticPlan {
  id: 'express' | 'operativo' | 'integral';
  name: string;
  pricePen: number;
  turnaround: string;
  scopePeriod: string;
  recommended?: boolean;
  audience: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
}

export interface ServiceItem {
  id: string;
  category: 'recurrentes' | 'especializados';
  number: string;
  title: string;
  subtitle: string;
  description: string;
  scopePoints: string[];
  deliverableTag: string;
  featured?: boolean;
}

export interface MonthlyCashPoint {
  month: string;
  sales: number;
  expenses: number;
  igvEstimate: number;
}

export interface PosReconciliationRow {
  id: string;
  channel: string;
  bank: string;
  date: string;
  posAmount: number;
  bankDeposit: number;
  status: 'Conciliado' | 'En tránsito' | 'Observado';
}

export interface SunatObligationRow {
  id: string;
  obligation: string;
  period: string;
  dueDate: string;
  channel: string;
  status: 'Presentado con constancia' | 'En revisión preliminar' | 'Programado';
  receiptCode: string;
}

export interface WorkflowStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  output: string;
}

export type ServiceFaqCategory = 'gestion' | 'seguridad' | 'alcances';

export interface ServiceFaqItem {
  id: string;
  number: string;
  category: ServiceFaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
  highlightNote?: string;
}

export interface SocialLinkItem {
  id: 'facebook' | 'tiktok' | 'youtube';
  name: string;
  handle: string;
  description: string;
  url: string;
}

export interface DirectContactTopic {
  id: 'diagnostico' | 'contabilidad' | 'planillas' | 'regularizacion' | 'finanzas';
  label: string;
  whatsappContext: string;
}

export const WHATSAPP_NUMBER = '51940781298';
export const WHATSAPP_DISPLAY = '+51 940 781 298';

/**
 * Redes Sociales Oficiales de ATLOB Consultores.
 * Actualiza las URLs y handles aquí para reflejarlos automáticamente en Contacto y Footer.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '/Altoconsultores',
    description: 'Novedades, alertas tributarias y contacto',
    url: 'https://www.facebook.com/Altoconsultores',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@atlobconsultores',
    description: 'Tips diarios, casos prácticos y cultura ATLOB',
    url: 'https://www.tiktok.com/@atlobconsultores',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@atlobconsultores',
    description: 'Guías paso a paso y demostraciones de nuestro ecosistema',
    url: 'https://www.youtube.com/@atlobconsultores',
  },
];

export const DIRECT_CONTACT_TOPICS: DirectContactTopic[] = [
  {
    id: 'diagnostico',
    label: 'Diagnóstico (desde S/ 35)',
    whatsappContext: 'un Diagnóstico Empresarial (desde S/ 35)',
  },
  {
    id: 'contabilidad',
    label: 'Contabilidad Mensual',
    whatsappContext: 'el servicio de Contabilidad y Tributación Mensual',
  },
  {
    id: 'planillas',
    label: 'Planillas y Laboral',
    whatsappContext: 'el servicio de Planillas y Gestión Laboral',
  },
  {
    id: 'regularizacion',
    label: 'Fiscalización / SUNAT',
    whatsappContext: 'atención de Fiscalización, Buzón SOL o Regularización ante SUNAT',
  },
  {
    id: 'finanzas',
    label: 'Finanzas y Panel BI',
    whatsappContext: 'asesoría en Finanzas Gerenciales o implementación de Panel Ejecutivo BI',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    number: '01',
    title: 'Cumplimiento verificable',
    summary:
      'Cada declaración, libro electrónico y obligación laboral se respalda con constancias ordenadas y controles previos al vencimiento.',
    detail:
      'Operamos con calendarios por último dígito de RUC, revisiones preliminares compartidas antes de presentar y archivo digital auditable.',
    keyControl: 'Trazabilidad documental por periodo',
    span: 'wide',
  },
  {
    number: '02',
    title: 'Información para decidir',
    summary:
      'Convertimos los registros contables en lecturas ejecutivas sobre márgenes, carga tributaria y flujo de caja real.',
    detail:
      'Sin reportes indescifrables: entregamos resúmenes concretos que sustentan decisiones de inversión, crédito y ordenamiento interno.',
    keyControl: 'Lectura gerencial mensual',
    span: 'narrow',
  },
  {
    number: '03',
    title: 'Atención ajustada al negocio',
    summary:
      'Acompañamiento estructurado para personas naturales con negocio, MYPE y empresas en consolidación en todo el Perú.',
    detail:
      'Coordinación presencial en Huancayo y operativa remota ágil a nivel nacional, adaptada al régimen tributario y volumen real de comprobantes.',
    keyControl: 'Huancayo presencial · Remoto nacional',
    span: 'narrow',
  },
  {
    number: '04',
    title: 'Seguridad y transparencia',
    summary:
      'Trabajamos exclusivamente con usuarios secundarios autorizados. Nunca solicitamos tu Clave SOL principal.',
    detail:
      'Alcances, entregables y honorarios definidos por escrito desde el primer día, sin cobros imprevistos ni promesas fuera de contrato.',
    keyControl: 'Cero Clave SOL principal · Sin costos ocultos',
    span: 'wide',
  },
];

export const DIAGNOSTIC_PLANS: DiagnosticPlan[] = [
  {
    id: 'express',
    name: 'EXPRESS',
    pricePen: 35,
    turnaround: '1 día hábil',
    scopePeriod: '1 periodo',
    audience: 'Validación puntual inmediata',
    summary:
      'Revisión técnica rápida de un periodo reciente para detectar inconsistencias críticas de declaración o estado tributario.',
    deliverables: [
      'Verificación de declaraciones y constancias del periodo',
      'Revisión preliminar de consistencia Compras / Ventas',
      'Resumen ejecutivo escrito con hallazgos prioritarios',
      'Sesión breve de devolución y recomendaciones iniciales',
    ],
    idealFor: 'Personas naturales con negocio o MYPE que necesitan claridad inmediata sobre el último mes.',
  },
  {
    id: 'operativo',
    name: 'OPERATIVO',
    pricePen: 65,
    turnaround: '1–2 días hábiles',
    scopePeriod: 'hasta 3 periodos',
    audience: 'Control trimestral y continuidad',
    summary:
      'Evaluación contable, tributaria y laboral acotada de hasta tres periodos para identificar desvíos recurrentes antes de un cierre.',
    deliverables: [
      'Revisión cruzada de hasta 3 periodos declarados (IGV/Renta)',
      'Validación de estado SIRE/PLE y obligaciones de planilla',
      'Mapa de alertas y observaciones con nivel de prioridad',
      'Hoja de ruta recomendada para regularización o gestión mensual',
    ],
    idealFor: 'Empresas en operación que buscan validar el trabajo actual o cambiar de estudio contable con orden.',
  },
  {
    id: 'integral',
    name: 'INTEGRAL ACOTADO',
    pricePen: 99,
    turnaround: 'hasta 72 horas',
    scopePeriod: 'hasta 6 periodos',
    recommended: true,
    audience: 'Radiografía técnica semestral',
    summary:
      'Revisión preliminar profunda de hasta seis periodos integrando frentes contable, tributario y laboral con plan de acción estructurado.',
    deliverables: [
      'Análisis preliminar integral de hasta 6 periodos (tributario, contable y laboral)',
      'Contraste de comprobantes electrónicos, declaraciones y cumplimiento PLAME/AFPNet',
      'Informe técnico acotado de brechas, contingencias y orden documentario',
      'Reunión ejecutiva de sustentación y propuesta de ordenamiento',
    ],
    idealFor: 'MYPE y empresas con movimiento sostenido que requieren sustento sólido antes de crecer o reestructurar.',
  },
];

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'contabilidad-tributacion',
    category: 'recurrentes',
    number: '01',
    title: 'Contabilidad y Tributación Mensual',
    subtitle: 'SIRE / PLE · IGV y Renta · Conciliaciones y Constancias',
    description:
      'Gestión integral del ciclo contable y tributario mensual con validaciones previas al vencimiento para evitar multas e inconsistencias ante SUNAT.',
    scopePoints: [
      'Gestión y validación mensual de registros electrónicos SIRE / PLE',
      'Determinación sustentada de IGV y pagos a cuenta de Impuesto a la Renta',
      'Conciliaciones bancarias y control documentario por periodo',
      'Envío de preliminares para aprobación y entrega ordenada de constancias',
    ],
    deliverableTag: 'Cierre mensual con constancias verificables',
    featured: true,
  },
  {
    id: 'planillas-laboral',
    category: 'recurrentes',
    number: '02',
    title: 'Planillas y Gestión Laboral',
    subtitle: 'T-Registro · PLAME · AFPNet · Alertas Preventivas',
    description:
      'Administración ordenada de obligaciones laborales para mantener el cumplimiento de tu equipo y reducir contingencias ante SUNAFIL.',
    scopePoints: [
      'Altas, modificaciones y bajas oportunas en T-Registro',
      'Cálculo de remuneraciones, emisión de boletas y declaración PLAME',
      'Declaración y control de aportes previsionales en AFPNet y ONP',
      'Alertas de vencimientos, beneficios sociales, gratificaciones y CTS',
    ],
    deliverableTag: 'Control laboral mensual sin sobresaltos',
    featured: true,
  },
  {
    id: 'fiscalizaciones-descargos',
    category: 'especializados',
    number: '01',
    title: 'Fiscalizaciones y Descargos',
    subtitle: 'SUNAT · SUNAFIL · Atención Técnica de Requerimientos',
    description:
      'Respuesta técnica documentada ante cartas inductivas, esquelas de citación y procedimientos de fiscalización tributaria o laboral.',
    scopePoints: [
      'Evaluación del requerimiento y armado de expediente probatorio',
      'Sustentación técnica de observaciones y elaboración de descargos',
      'Acompañamiento ordenado durante plazos de respuesta',
    ],
    deliverableTag: 'Expediente sustentado',
    featured: true,
  },
  {
    id: 'regularizaciones-anteriores',
    category: 'especializados',
    number: '02',
    title: 'Regularizaciones Anteriores',
    subtitle: 'Periodos Pendientes · Rectificatorias · Puesta al Día',
    description:
      'Ordenamiento y reconstrucción contable de periodos atrasados u omitidos para recuperar la tranquilidad operativa y tributaria.',
    scopePoints: [
      'Levantamiento de brechas en declaraciones y libros omitidos',
      'Cálculo de regularizaciones, gradualidad y rectificatorias',
      'Entrega de archivo histórico ordenado para continuidad mensual',
    ],
    deliverableTag: 'Recuperación de orden fiscal',
  },
  {
    id: 'auditoria-revision-interna',
    category: 'especializados',
    number: '03',
    title: 'Auditoría y Revisión Interna',
    subtitle: 'Controles Internos · Evaluación de Contingencias',
    description:
      'Revisión independiente de procesos contables, comprobantes y controles internos para detectar fugas, errores de registro o riesgos latentes.',
    scopePoints: [
      'Evaluación de circuitos de compras, ventas, caja e inventarios',
      'Identificación de contingencias tributarias y debilidades de control',
      'Informe de recomendaciones priorizadas para gerencia',
    ],
    deliverableTag: 'Matriz de riesgos y mejoras',
  },
  {
    id: 'finanzas-gerencia',
    category: 'especializados',
    number: '04',
    title: 'Finanzas y Gerencia',
    subtitle: 'Ratios · Flujo de Caja · Proyecciones Financieras',
    description:
      'Herramientas de análisis financiero aplicadas para proyectar liquidez, evaluar rentabilidad por línea y respaldar decisiones de financiamiento.',
    scopePoints: [
      'Lectura de ratios de liquidez, endeudamiento y rentabilidad',
      'Construcción de flujo de caja proyectado y control de capital de trabajo',
      'Escenarios financieros para expansión, crédito o reestructuración',
    ],
    deliverableTag: 'Sustento financiero gerencial',
    featured: true,
  },
];

export const DASHBOARD_MONTHLY_SERIES: MonthlyCashPoint[] = [
  { month: 'Abr', sales: 84200, expenses: 61400, igvEstimate: 4104 },
  { month: 'May', sales: 91600, expenses: 64900, igvEstimate: 4806 },
  { month: 'Jun', sales: 88900, expenses: 63200, igvEstimate: 4626 },
  { month: 'Jul', sales: 104500, expenses: 71800, igvEstimate: 5886 },
  { month: 'Ago', sales: 98300, expenses: 68100, igvEstimate: 5436 },
  { month: 'Sep', sales: 112400, expenses: 74600, igvEstimate: 6804 },
];

export const POS_RECONCILIATION_ROWS: PosReconciliationRow[] = [
  {
    id: 'rec-1',
    channel: 'Niubiz POS Tienda Central',
    bank: 'BCP Cta. Cte. Soles',
    date: '28 Sep',
    posAmount: 18450.0,
    bankDeposit: 18450.0,
    status: 'Conciliado',
  },
  {
    id: 'rec-2',
    channel: 'Izipay Web / Links de Pago',
    bank: 'BBVA Empresas',
    date: '29 Sep',
    posAmount: 12680.5,
    bankDeposit: 12680.5,
    status: 'Conciliado',
  },
  {
    id: 'rec-3',
    channel: 'Yape / Plin Recaudación',
    bank: 'BCP Cta. Cte. Soles',
    date: '30 Sep',
    posAmount: 9420.0,
    bankDeposit: 8890.0,
    status: 'En tránsito',
  },
  {
    id: 'rec-4',
    channel: 'Niubiz POS Sucursal',
    bank: 'Interbank Empresas',
    date: '30 Sep',
    posAmount: 6340.0,
    bankDeposit: 6115.0,
    status: 'Observado',
  },
];

export const SUNAT_OBLIGATIONS: SunatObligationRow[] = [
  {
    id: 'sun-1',
    obligation: 'SIRE Registro de Ventas y Compras',
    period: '2026-09',
    dueDate: '14 Oct',
    channel: 'Portal SIRE SUNAT',
    status: 'Presentado con constancia',
    receiptCode: 'CONST-904821',
  },
  {
    id: 'sun-2',
    obligation: 'PDT 621 — IGV / Renta Mensual',
    period: '2026-09',
    dueDate: '16 Oct',
    channel: 'Declara Fácil',
    status: 'Presentado con constancia',
    receiptCode: 'ORD-7821904',
  },
  {
    id: 'sun-3',
    obligation: 'Planilla Electrónica PLAME',
    period: '2026-09',
    dueDate: '16 Oct',
    channel: 'SUNAT Operaciones en Línea',
    status: 'En revisión preliminar',
    receiptCode: 'PRE-202609',
  },
  {
    id: 'sun-4',
    obligation: 'Declaración y Pago AFPNet',
    period: '2026-09',
    dueDate: '07 Oct',
    channel: 'AFPNet',
    status: 'Presentado con constancia',
    receiptCode: 'TKT-441092',
  },
  {
    id: 'sun-5',
    obligation: 'Control de Detracciones y Autodetracciones',
    period: '2026-10',
    dueDate: '06 Nov',
    channel: 'Banco de la Nación',
    status: 'Programado',
    receiptCode: 'PROG-202610',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    title: 'Orientación inicial sin costo',
    subtitle: 'Primer contacto directo',
    description:
      'Escuchamos la situación actual de tu negocio, régimen tributario y urgencias inmediatas para definir si conviene iniciar con un diagnóstico acotado o un servicio recurrente.',
    output: 'Claridad inicial sobre el punto de partida',
  },
  {
    step: '02',
    title: 'Evaluación y propuesta',
    subtitle: 'Alcance técnico transparente',
    description:
      'Revisamos el volumen operativo y las necesidades reales para presentar una propuesta formal con entregables, cronograma y honorarios claros sin costos ocultos.',
    output: 'Propuesta económica y operativa detallada',
  },
  {
    step: '03',
    title: 'Acuerdo de servicio',
    subtitle: 'Contrato claro y acceso seguro',
    description:
      'Formalizamos responsabilidades, confidencialidad y plazos mediante contrato. Configuramos usuarios secundarios autorizados sin solicitar tu Clave SOL principal.',
    output: 'Contrato firmado y protocolo de accesos',
  },
  {
    step: '04',
    title: 'Ejecución y control',
    subtitle: 'Preliminares y constancias',
    description:
      'Ejecutamos registros, conciliaciones, planillas y declaraciones enviando reportes preliminares previos al vencimiento y archivando cada constancia oficial.',
    output: 'Cumplimiento verificable mes a mes',
  },
  {
    step: '05',
    title: 'Seguimiento periódico',
    subtitle: 'Información para decidir',
    description:
      'Revisamos resultados, indicadores y alertas preventivas de manera periódica para que tu gestión contable acompañe el crecimiento real de la empresa.',
    output: 'Control continuo y alertas oportunas',
  },
];

export const QUOTE_NEEDS = [
  { id: 'diagnostico', label: 'Diagnóstico empresarial (Express / Operativo / Integral)' },
  { id: 'contabilidad', label: 'Contabilidad y Tributación Mensual' },
  { id: 'planillas', label: 'Planillas y Gestión Laboral' },
  { id: 'regularizacion', label: 'Regularización de periodos / Fiscalización' },
  { id: 'finanzas', label: 'Finanzas, flujo de caja y auditoría interna' },
  { id: 'panel', label: 'Dashboard gerencial / proyecto tecnológico adicional' },
] as const;

export const QUOTE_REGIMES = [
  { id: 'nrus', label: 'NRUS / Persona natural con negocio' },
  { id: 'rer', label: 'Régimen Especial de Renta (RER)' },
  { id: 'rmt', label: 'Régimen MYPE Tributario (RMT)' },
  { id: 'rg', label: 'Régimen General (RG)' },
  { id: 'constitucion', label: 'Por definir / Empresa en constitución' },
] as const;

export const QUOTE_VOLUMES = [
  { id: 'hasta-50', label: 'Hasta 50 comprobantes / mes' },
  { id: '51-200', label: '51 a 200 comprobantes / mes' },
  { id: '201-500', label: '201 a 500 comprobantes / mes' },
  { id: 'mas-500', label: 'Más de 500 comprobantes / mes' },
] as const;

export const QUOTE_PAYROLL_SIZES = [
  { id: 'sin-planilla', label: 'Sin planilla actualmente' },
  { id: '1-5', label: '1 a 5 trabajadores' },
  { id: '6-20', label: '6 a 20 trabajadores' },
  { id: 'mas-20', label: 'Más de 20 trabajadores' },
] as const;

export const QUOTE_MODALITIES = [
  { id: 'remota', label: 'Atención remota (todo el Perú)' },
  { id: 'huancayo', label: 'Presencial coordinada en Huancayo' },
] as const;

export interface LegalEntityInfo {
  tradeName: string;
  legalName: string;
  ruc: string;
  fiscalAddress: string;
  city: string;
  country: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  responseDaysBusiness: number;
}

export const LEGAL_ENTITY: LegalEntityInfo = {
  tradeName: 'ATLOB Consultores',
  legalName: 'ATLOB CONSULTORES CONTABLES Y EMPRESARIALES',
  ruc: '20612489512',
  fiscalAddress: 'Huancayo, Junín – Atención presencial previa coordinación y remota a nivel nacional',
  city: 'Huancayo – Junín',
  country: 'Perú',
  email: 'contacto@atlobconsultores.pe',
  phoneDisplay: '+51 940 781 298',
  whatsappNumber: '51940781298',
  responseDaysBusiness: 15,
};

export const PRIVACY_SECTIONS = [
  {
    title: '1. Marco legal aplicable y responsable del tratamiento (Ley N.° 29733 y D.S. N.° 016-2024-JUS)',
    body: 'ATLOB Consultores, firma de asesoría contable, tributaria, laboral y de gestión empresarial con sede en Huancayo y atención remota a todo el Perú, garantiza la confidencialidad, integridad y protección de los datos personales proporcionados a través de este sitio web, en cumplimiento estricto de la Ley N.° 29733 — Ley de Protección de Datos Personales del Perú — y su Nuevo Reglamento aprobado mediante Decreto Supremo N.° 016-2024-JUS.',
  },
  {
    title: '2. Datos recopilados, finalidad y legitimación',
    body: 'A través del módulo de Contacto Directo, el Libro de Reclamaciones Virtual y los canales oficiales de orientación por WhatsApp (+51 940 781 298), recopilamos únicamente los datos de identificación y contacto estrictamente necesarios (nombre o razón social, documento de identidad cuando aplique por mandato de INDECOPI, correo electrónico, teléfono y consulta técnica). Estos datos se tratan exclusivamente para brindar orientación inicial, emitir propuestas técnicas o atender hojas de reclamación conforme a ley.',
  },
  {
    title: '3. Política estricta sobre credenciales tributarias (Cero Clave SOL principal)',
    body: 'ATLOB Consultores nunca solicita, recopila ni almacena la Clave SOL principal de sus clientes o prospectos mediante formularios web, correos ni mensajería instantánea. Toda gestión operativa ante SUNAT, SUNAFIL, AFPNet o PLAME bajo contrato se ejecuta exclusivamente mediante usuarios secundarios autorizados con privilegios acotados, garantizando trazabilidad y control absoluto del titular.',
  },
  {
    title: '4. Flujo transfronterizo de datos y servicios de infraestructura en la nube',
    body: 'En cumplimiento del deber de transparencia del D.S. N.° 016-2024-JUS, informamos que este sitio web utiliza infraestructura de alojamiento web estático y distribución de contenidos en la nube (GitHub Pages / servidores internacionales con estándares ISO/IEC 27001), lo que puede implicar flujo transfronterizo técnico de metadatos de navegación únicamente para garantizar la disponibilidad, seguridad y entrega del portal.',
  },
  {
    title: '5. Gestión y notificación de incidentes de seguridad (Plazo 48 horas)',
    body: 'De conformidad con el Nuevo Reglamento de la Ley de Protección de Datos Personales (D.S. N.° 016-2024-JUS), ATLOB Consultores aplica medidas técnicas de sanitización, cifrado en tránsito (HTTPS) y control de accesos. Ante cualquier incidente de seguridad que afecte significativamente datos personales bajo nuestra custodia, nos comprometemos a notificar a la Autoridad Nacional de Protección de Datos Personales (ANPDP) dentro del plazo máximo de 48 horas y a los titulares afectados conforme a la normativa vigente.',
  },
  {
    title: '6. Ejercicio gratuito de Derechos ARCO y portabilidad',
    body: 'Como titular de tus datos personales, puedes ejercer de forma totalmente gratuita tus derechos de Acceso, Rectificación, Cancelación, Oposición (ARCO) y portabilidad, así como revocar tu consentimiento en cualquier momento, enviando tu solicitud a contacto@atlobconsultores.pe o a nuestro canal oficial de WhatsApp +51 940 781 298.',
  },
];

export const TERMS_SECTIONS = [
  {
    title: '1. Naturaleza e identificación del servicio',
    body: 'El presente portal web es operado por ATLOB Consultores (Huancayo – Perú), firma dedicada a la prestación de servicios profesionales de contabilidad, tributación, gestión de planillas laborales, auditoría preventiva y consultoría financiera para personas naturales con negocio, MYPE y empresas en todo el Perú.',
  },
  {
    title: '2. Alcance de los Diagnósticos Técnicos Preliminares (Express, Operativo e Integral Acotado)',
    body: 'Los Diagnósticos Empresariales publicados con precios totales de S/ 35, S/ 65 y S/ 99 (incluyen IGV conforme al Art. 4.1 del Código de Protección y Defensa del Consumidor — Ley N.° 29571) constituyen revisiones técnicas preliminares y acotadas al número de periodos indicados en cada plan. No equivalen a una auditoría financiera o tributaria integral, ni incluyen la elaboración de declaraciones rectificatorias, reconstrucción contable histórica o representación legal ante SUNAT/SUNAFIL, servicios que se cotizan y contratan por separado según los hallazgos.',
  },
  {
    title: '3. Política de seguridad operativa y Usuarios Secundarios SOL',
    body: 'Es política institucional inquebrantable de ATLOB Consultores no solicitar ni recibir la Clave SOL principal del contribuyente. Para la ejecución de servicios contratados, el cliente se compromete a habilitar un usuario secundario en SUNAT Operaciones en Línea con los perfiles estrictamente necesarios para el cumplimiento del encargo.',
  },
  {
    title: '4. Propiedad intelectual y carácter referencial de la Revista Técnica ATLOB',
    body: 'Los artículos, análisis normativos, cuadros comparativos y asientos contables PCGE publicados en la sección "Revista ATLOB" son propiedad intelectual de ATLOB Consultores y tienen carácter estrictamente académico, didáctico e informativo. Su lectura o exportación a hojas de cálculo no constituye asesoría vinculante para un caso particular sin la evaluación previa de la documentación fuente de cada contribuyente.',
  },
  {
    title: '5. Condiciones de contratación, confidencialidad y jurisdicción',
    body: 'Toda prestación de servicios recurrentes o especializados se formaliza mediante propuesta aprobada y acuerdo escrito que detalla entregables, cronograma, responsabilidades de entrega de información por parte del cliente y honorarios. Cualquier controversia derivada del uso de este portal se rige por las leyes de la República del Perú y la competencia de las autoridades y tribunales correspondientes.',
  },
];

export const SERVICES_FAQS: ServiceFaqItem[] = [
  {
    id: 'clave-sol-secundario',
    number: '01',
    category: 'seguridad',
    categoryLabel: 'Seguridad y control',
    question: '¿Necesitan mi Clave SOL principal para llevar mi contabilidad o planillas?',
    answer:
      'No. En ATLOB Consultores nunca solicitamos ni almacenamos la Clave SOL principal de nuestros clientes. Para ejecutar registros SIRE/PLE, declaraciones de IGV/Renta o planillas PLAME configuramos junto contigo un usuario secundario autorizado con permisos acotados al alcance contratado.',
    highlightNote:
      'El titular mantiene el control total de sus credenciales y puede auditar o revocar accesos en cualquier momento.',
  },
  {
    id: 'diagnostico-vs-recurrente',
    number: '02',
    category: 'alcances',
    categoryLabel: 'Alcances y plazos',
    question: '¿Cuál es la diferencia entre un Diagnóstico previo y un Servicio Recurrente?',
    answer:
      'El Diagnóstico (Express S/ 35, Operativo S/ 65 o Integral Acotado S/ 99) es una revisión técnica preliminar de 1 a 6 periodos orientada a detectar hallazgos, brechas y prioridades antes de tomar decisiones. El Servicio Recurrente cubre la operación mensual continua: validaciones previas al vencimiento, declaraciones, conciliaciones, planillas y archivo verificable de constancias.',
    highlightNote:
      'El diagnóstico es una revisión preliminar acotada; no equivale a una auditoría integral ni incluye rectificaciones o representación.',
  },
  {
    id: 'cobertura-huancayo-peru',
    number: '03',
    category: 'gestion',
    categoryLabel: 'Gestión mensual',
    question: '¿Atienden únicamente en Huancayo o también a empresas en otras ciudades del Perú?',
    answer:
      'Combinamos atención presencial coordinada en Huancayo con operativa remota estructurada para personas naturales con negocio, MYPE y empresas en cualquier departamento del Perú. Todo el intercambio documental, validaciones preliminares y reportes mensuales se gestionan con trazabilidad digital ordenada.',
  },
  {
    id: 'verificacion-constancias-sunat',
    number: '04',
    category: 'seguridad',
    categoryLabel: 'Seguridad y control',
    question: '¿Cómo confirmo que mis declaraciones y libros ante SUNAT se presentan a tiempo?',
    answer:
      'Trabajamos con calendarios por último dígito de RUC. Antes de cada vencimiento te compartimos el cálculo preliminar de impuestos y planilla para tu conformidad, y tras la presentación archivamos y entregamos cada constancia oficial (SIRE/PLE, PDT 621, PLAME y AFPNet) organizada por periodo.',
  },
  {
    id: 'fiscalizaciones-sunat-sunafil',
    number: '05',
    category: 'alcances',
    categoryLabel: 'Alcances y plazos',
    question: '¿Cómo funciona la atención ante cartas inductivas, fiscalizaciones SUNAT o SUNAFIL?',
    answer:
      'Se atiende como servicio especializado bajo alcance escrito. Primero evaluamos el requerimiento y los plazos legales vigentes, luego armamos el expediente probatorio con respaldo contable y laboral, y elaboramos los descargos técnicos correspondientes para presentarlos dentro del término oficial.',
  },
  {
    id: 'regularizacion-cambio-estudio',
    number: '06',
    category: 'gestion',
    categoryLabel: 'Gestión mensual',
    question: '¿Pueden regularizar meses atrasados o recibir mi contabilidad desde otro estudio?',
    answer:
      'Sí. Iniciamos con un levantamiento técnico para identificar declaraciones omitidas, libros pendientes o diferencias de arrastre. Con esa radiografía definimos el plan de puesta al día (incluyendo gradualidad y rectificatorias cuando corresponda) y luego pasamos a una gestión mensual ordenada.',
  },
  {
    id: 'panel-facturacion-proyecto',
    number: '07',
    category: 'alcances',
    categoryLabel: 'Alcances y plazos',
    question: '¿El Panel Ejecutivo interactivo o el Sistema de Facturación vienen incluidos en el plan mensual?',
    answer:
      'No de forma automática. Nuestra premisa técnica es la transparencia: el Panel Ejecutivo interactivo sobre datos contables reales se implementa como servicio adicional por proyecto según las necesidades gerenciales de tu empresa. El Sistema de Facturación ATLOB se encuentra actualmente en desarrollo, sujeto a validación técnica y disponibilidad progresiva.',
  },
];

