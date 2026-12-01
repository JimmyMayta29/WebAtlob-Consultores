import { EDITORIAL_PHOTOS } from '../components/EditorialImage';

export type JournalCategory = 'Contabilidad' | 'Tributario' | 'Laboral' | 'NIIF & PCGE';

export interface AccountingLine {
  code: string;
  account: string;
  debit?: number;
  credit?: number;
}

export interface AccountingEntry {
  number: string;
  title: string;
  dateLabel: string;
  lines: AccountingLine[];
  glosa: string;
  note?: string;
}

export interface JournalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  legalCallout?: {
    title: string;
    body: string;
  };
  calcTable?: {
    headers: string[];
    rows: string[][];
  };
  entries?: AccountingEntry[];
  bullets?: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  subtitle: string;
  category: JournalCategory;
  tags: string[];
  legalBasis: string;
  publishedAt: string;
  readMinutes: number;
  author: string;
  coverImage: string;
  featured?: boolean;
  relatedServiceNeedId: string;
  whatsappTopic: string;
  sections: JournalSection[];
  conclusions: string[];
}

export const JOURNAL_CATEGORIES: readonly ('Todas' | JournalCategory)[] = [
  'Todas',
  'Contabilidad',
  'Tributario',
  'Laboral',
  'NIIF & PCGE',
] as const;

export const REVISTA_ARTICLES: JournalArticle[] = [
  {
    slug: 'devoluciones-ventas-niif-15-pcge',
    title:
      'Tratamiento contable de devoluciones de ventas estimadas bajo NIIF 15 y su impacto en PCGE',
    subtitle:
      'Guía práctica sobre contraprestación variable (párrafos B20–B27 de NIIF 15), pasivos por reembolso, activo por derecho a recuperar mercaderías y conciliación con el IGV e Impuesto a la Renta.',
    category: 'NIIF & PCGE',
    tags: ['NIIF 15', 'PCGE', 'Ingresos', 'NIC 12', 'SUNAT'],
    legalBasis: 'NIIF 15 PÁRR. B20–B27 · PCGE MODIFICADO · NIC 12',
    publishedAt: '15 Nov 2026',
    readMinutes: 7,
    author: 'Equipo Técnico ATLOB Consultores',
    coverImage: EDITORIAL_PHOTOS.revistaNiif15,
    featured: true,
    relatedServiceNeedId: 'contabilidad',
    whatsappTopic:
      'la aplicación de NIIF 15, registro PCGE de devoluciones estimadas y conciliación tributaria con SUNAT',
    sections: [
      {
        id: 'criterio-normativo-niif15',
        heading: '1. Criterio normativo: Ventas con derecho a devolución (NIIF 15 B20–B27)',
        paragraphs: [
          'Cuando una empresa comercializa mercaderías otorgando al cliente el derecho de devolución parcial o total (por garantías comerciales, políticas de rotación o acuerdos mayoristas), la NIIF 15 prohíbe reconocer como ingreso el 100% de lo facturado si se espera razonablemente que una fracción retorne.',
          'Conforme a los párrafos B20 a B27 de la NIIF 15, el importe al que la entidad espera no tener derecho debe registrarse como un Pasivo por Reembolso, mientras que el costo de las existencias que se proyecta recuperar se reconoce de forma simultánea como un Activo por derecho a recuperar productos.',
        ],
        legalCallout: {
          title: 'Base Normativa · NIIF 15 (Párrafo B21)',
          body: 'Para contabilizar la transferencia de productos con derecho a devolución, una entidad reconocerá: (a) un ingreso de actividades ordinarias por los productos transferidos por el importe de la contraprestación a la que espera tener derecho; (b) un pasivo por reembolso; y (c) un activo (con el correspondiente ajuste al costo de ventas) por su derecho a recuperar los productos de los clientes.',
        },
      },
      {
        id: 'caso-practico-numerico',
        heading: '2. Caso práctico: Determinación del ingreso neto y costo ajustable',
        paragraphs: [
          'La empresa Distribuidora Andina SAC realiza ventas mayoristas en el periodo por un valor bruto de S/ 100,000 más IGV (18%), con un margen de costo de ventas del 65% (S/ 65,000). Según su historial estadístico auditable, estima un 4% de devoluciones sobre las ventas brutas y otorga descuentos comerciales en factura por S/ 2,000.',
          'A continuación se presenta la liquidación técnica del ingreso devengado bajo NIIF 15 frente a la base facturada para efectos del IGV:',
        ],
        calcTable: {
          headers: ['Concepto Técnico', 'Base Facturada (S/)', 'Reconocimiento NIIF 15 (S/)', 'Efecto Contable PCGE'],
          rows: [
            ['Ventas brutas del periodo', '100,000.00', '100,000.00', 'Base referencial inicial'],
            ['(-) Descuentos en comprobante', '-2,000.00', '-2,000.00', 'Deducción directa en factura'],
            ['(-) Devoluciones estimadas (4% s/ neto)', '0.00', '-3,920.00', 'Pasivo por reembolso (Cta. 48 / 46)'],
            ['(=) Ingreso Neto / Base Imponible', '98,000.00', '94,080.00', 'Cta. 70121 Mercaderías'],
            ['(+) IGV Facturado (18% s/ S/ 98,000)', '17,640.00', '17,640.00', 'Cta. 40111 IGV Cuenta Propia'],
            ['(=) Total Cuentas por Cobrar', '115,640.00', '115,640.00', 'Cta. 1212 Emitidas en cartera'],
          ],
        },
      },
      {
        id: 'asientos-contables-pcge',
        heading: '3. Dinámica contable PCGE (Partida doble cuadrada)',
        paragraphs: [
          'El registro en el Libro Diario requiere separar el ingreso devengado (S/ 94,080.00) de la provisión del pasivo por reembolso estimado (S/ 3,920.00), manteniendo intacta la cuenta por cobrar comercial y el IGV declarado en el Registro de Ventas SIRE.',
          'Asimismo, sobre el costo de ventas total entregado (S/ 63,700.00 neto), el 4% estimado a recuperar (S/ 2,548.00) se reclasifica como activo por derecho a recuperar existencias.',
        ],
        entries: [
          {
            number: 'ASIENTO 01',
            title: 'Reconocimiento de venta neta y pasivo por reembolso estimado (NIIF 15)',
            dateLabel: 'Periodo 2026-11',
            lines: [
              {
                code: '1212',
                account: 'Cuentas por cobrar comerciales – Emitidas en cartera',
                debit: 115640.0,
              },
              {
                code: '40111',
                account: 'Gobierno nacional – IGV Cuenta propia (18% s/ S/ 98,000)',
                credit: 17640.0,
              },
              {
                code: '4891',
                account: 'Otras provisiones – Pasivo por reembolso estimado NIIF 15 (4%)',
                credit: 3920.0,
              },
              {
                code: '70121',
                account: 'Mercaderías – Venta local terceros (Ingreso neto devengado)',
                credit: 94080.0,
              },
            ],
            glosa:
              'Por el reconocimiento de las ventas del mes descontando el 4% de devolución estimada conforme al párrafo B21 de la NIIF 15.',
            note: 'El IGV se liquida sobre los S/ 98,000.00 efectivamente facturados en el mes; el ajuste de IGV solo procede cuando se emita la Nota de Crédito electrónica real.',
          },
          {
            number: 'ASIENTO 02',
            title: 'Reconocimiento del costo de ventas y activo por recuperación de mercaderías',
            dateLabel: 'Periodo 2026-11',
            lines: [
              {
                code: '69121',
                account: 'Costo de ventas – Mercaderías terceros (96% venta firme)',
                debit: 61152.0,
              },
              {
                code: '2091',
                account: 'Mercaderías – Derecho a recuperar productos por devoluciones (4%)',
                debit: 2548.0,
              },
              {
                code: '20111',
                account: 'Mercaderías – Costo de almacén despachado',
                credit: 63700.0,
              },
            ],
            glosa:
              'Por el costo de ventas neto y el reconocimiento del activo por derecho a recuperar existencias estimadas en devolución (4% de S/ 63,700).',
          },
        ],
      },
      {
        id: 'impacto-tributario-sunat',
        heading: '4. Diferenciación tributaria: IGV, Impuesto a la Renta y NIC 12',
        paragraphs: [
          'Para la Administración Tributaria (SUNAT), las estimaciones estadísticas de devoluciones futuras no disminuyen la base imponible del mes si aún no se ha producido la devolución física ni emitido la Nota de Crédito electrónica vinculada al comprobante original.',
        ],
        bullets: [
          'Impuesto General a las Ventas (IGV): En el SIRE y PDT 621 se declara la base facturada de S/ 98,000.00. La rebaja del débito fiscal recién surtirá efecto en el periodo en que el cliente devuelva los bienes y se emita la Nota de Crédito electrónica.',
          'Impuesto a la Renta (Art. 57 LIR): La diferencia neta de S/ 1,372.00 (S/ 3,920 de menor ingreso menos S/ 2,548 de menor costo) constituye una diferencia temporaria deducible que debe controlarse en papeles de trabajo y conciliarse vía Declaración Jurada Anual.',
          'NIC 12 Impuesto a las Ganancias: Si al cierre del ejercicio la provisión por reembolso sigue abierta, corresponde reconocer el activo por impuesto diferido (29.5% en Régimen General / RMT tramo superior) en la subcuenta 3712.',
        ],
      },
    ],
    conclusions: [
      'Alinear la facturación electrónica con la NIIF 15 evita sobreestimar utilidades y distribuir dividendos sobre ventas que aún tienen riesgo real de retorno.',
      'Mantener una hoja de trabajo que concilie la cuenta 70121 (criterio NIIF) frente a las casillas del PDT 621 / SIRE (criterio tributario) previene esquelas por inconsistencias de ingresos en SUNAT.',
      'Documentar la política comercial de devoluciones y la estadística histórica sustenta tanto el registro contable como la trazabilidad ante una eventual auditoría.',
    ],
  },
  {
    slug: 'reparos-sunat-depreciacion-activo-fijo',
    title:
      'Cómo evitar reparos de SUNAT en la depreciación de activos fijos y sustento del costo computable',
    subtitle:
      'Análisis de requisitos sustanciales y formales bajo la Ley del Impuesto a la Renta, contabilización obligatoria en libros, tasas máximas reglamentarias y expediente de defensa.',
    category: 'Tributario',
    tags: ['SUNAT', 'Depreciación', 'Activos Fijos', 'NIC 16', 'Fiscalización'],
    legalBasis: 'ART. 38° Y 41° LIR · ART. 22° REGLAMENTO LIR · NIC 16',
    publishedAt: '08 Nov 2026',
    readMinutes: 6,
    author: 'Equipo Técnico ATLOB Consultores',
    coverImage: EDITORIAL_PHOTOS.revistaSunatDepreciation,
    featured: false,
    relatedServiceNeedId: 'regularizacion',
    whatsappTopic:
      'la revisión de depreciación de activos fijos, control de Libro de Activos y prevención de reparos ante SUNAT',
    sections: [
      {
        id: 'regla-contabilizacion-lir',
        heading: '1. Requisitos de deducibilidad tributaria de la depreciación',
        paragraphs: [
          'Uno de los reparos más frecuentes en las fiscalizaciones parciales y definitivas de SUNAT sobre el Impuesto a la Renta de Tercera Categoría se origina en la depreciación de maquinarias, vehículos y equipos que no cumplen concurrentemente con el requisito de contabilización y el tope porcentual anual.',
          'A diferencia de la NIC 16 —que exige depreciar en función de la vida útil económica real estimada por la gerencia—, el artículo 22° inciso b) del Reglamento de la Ley del Impuesto a la Renta condiciona la deducción de bienes distintos a edificaciones a que la depreciación se encuentre efectivamente contabilizada en los libros y registros dentro del ejercicio gravable.',
        ],
        legalCallout: {
          title: 'Base Normativa · Art. 22° inc. b) del Reglamento de la LIR',
          body: 'Las depreciaciones que resulten por aplicación de las tasas máximas se computarán a partir del mes en que los bienes sean utilizados en la generación de rentas gravadas. La depreciación aceptada tributariamente será aquella que se encuentre contabilizada dentro del ejercicio gravable en los libros y registros contables, siempre que no exceda el porcentaje máximo establecido.',
        },
      },
      {
        id: 'caso-practico-maquinaria',
        heading: '2. Caso práctico: Adquisición y puesta en marcha de maquinaria industrial',
        paragraphs: [
          'Manufacturas del Centro SAC adquiere el 15 de marzo de 2026 una máquina envasadora por S/ 114,000 más IGV, e incurre en desembolsos de transporte e instalación especializada por S/ 6,000 más IGV. La maquinaria queda instalada y entra efectivamente en producción el 01 de abril de 2026.',
          'La gerencia estima una vida útil técnica de 8 años (12.5% anual contable), mientras que el tope tributario máximo según la tabla del Reglamento de la LIR es del 10% anual. Veamos el cálculo para los 9 meses de operación efectiva en 2026 (abril a diciembre):',
        ],
        calcTable: {
          headers: ['Componente de Cálculo', 'Criterio Contable NIC 16', 'Límite Tributario LIR', 'Diferencia / Efecto'],
          rows: [
            ['Valor de compra + instalación (Costo Computable)', 'S/ 120,000.00', 'S/ 120,000.00', 'Sustentado con factura + bancarización'],
            ['Tasa de depreciación anual', '12.50% (8 años)', '10.00% (Tope LIR)', 'Exceso anual: 2.50%'],
            ['Meses de uso efectivo en 2026 (Abr–Dic)', '9 meses', '9 meses', 'Inicia desde puesta en uso real'],
            ['Depreciación del ejercicio 2026', 'S/ 11,250.00', 'S/ 9,000.00', 'Adición temporaria DJ Anual: S/ 2,250.00'],
          ],
        },
      },
      {
        id: 'asiento-depreciacion-pcge',
        heading: '3. Registro contable PCGE de la depreciación y asiento de destino',
        paragraphs: [
          'El asiento contable registra la depreciación financiera determinada bajo NIC 16 (S/ 11,250.00). La diferencia de S/ 2,250.00 sobre el límite del 10% no se elimina de la contabilidad: se adiciona vía papeles de trabajo en la Declaración Jurada Anual del Impuesto a la Renta y se recupera tributariamente en los años posteriores.',
        ],
        entries: [
          {
            number: 'ASIENTO 01',
            title: 'Provisión de depreciación del ejercicio (Abril – Diciembre 2026)',
            dateLabel: 'Cierre 2026-12',
            lines: [
              {
                code: '68412',
                account: 'Valuación y deterioro – Depreciación de maquinarias y equipos de explotación',
                debit: 11250.0,
              },
              {
                code: '39524',
                account: 'Depreciación acumulada – Maquinarias y equipos de explotación (Costo)',
                credit: 11250.0,
              },
            ],
            glosa:
              'Por la depreciación contable de la máquina envasadora correspondiente a 9 meses de operación efectiva en el ejercicio 2026.',
            note: 'En la DJ Anual Renta 2026 se adicionará temporalmente S/ 2,250.00 por exceso sobre la tasa máxima del 10% anual.',
          },
          {
            number: 'ASIENTO 02',
            title: 'Transferencia al centro de costos de producción (Clase 9)',
            dateLabel: 'Cierre 2026-12',
            lines: [
              {
                code: '92101',
                account: 'Costos indirectos de fabricación – Depreciación de planta',
                debit: 11250.0,
              },
              {
                code: '79111',
                account: 'Cargas imputables a cuentas de costos y gastos',
                credit: 11250.0,
              },
            ],
            glosa:
              'Por el destino de la depreciación del ejercicio hacia el costo de producción industrial.',
          },
        ],
      },
      {
        id: 'checklist-defensa-sunat',
        heading: '4. Checklist de sustento probatorio ante fiscalización SUNAT',
        paragraphs: [
          'Para blindar tanto el costo computable como el gasto por depreciación ante un requerimiento de fiscalización, recomendamos conservar en el archivo digital del periodo:',
        ],
        bullets: [
          'Comprobante de pago electrónico validado, guía de remisión transportista/remitente y constancia de detracción (cuando aplique al servicio de instalación).',
          'Medio de pago fehaciente (transferencia bancaria, cheque no negociable o leasing) conforme a la Ley de Bancarización (importe >= S/ 2,000 o USD 500).',
          'Acta técnica de conformidad de instalación y puesta en marcha firmada por el responsable de operaciones (acredita la fecha exacta de inicio de generación de renta).',
          'Registro de Activos Fijos (Formato 7.1) debidamente llevado y conciliado al céntimo con los saldos de las cuentas 33 y 39 del Balance de Comprobación.',
        ],
      },
    ],
    conclusions: [
      'Nunca inicies el cómputo de la depreciación tributaria con la sola fecha de emisión de la factura si el activo aún se encuentra en tránsito o pendiente de instalación.',
      'Verifica antes del cierre anual que toda depreciación a deducir esté registrada en el Libro Diario y en el Registro de Activos Fijos dentro del ejercicio.',
      'Controla en un cuadro extracontable las adiciones temporarias por diferencias de tasas entre NIC 16 y el Reglamento de la LIR para deducirlas en los ejercicios siguientes.',
    ],
  },
  {
    slug: 'provision-gratificaciones-cts-plame',
    title:
      'Provisión mensual de Gratificaciones y CTS: registro contable PCGE y conciliación con PLAME',
    subtitle:
      'Metodología para devengar mes a mes los beneficios sociales bajo NIC 19, evitando distorsiones en el resultado operativo y contingencias inspectivas ante SUNAFIL.',
    category: 'Laboral',
    tags: ['PLAME', 'Beneficios Sociales', 'CTS', 'Gratificaciones', 'SUNAFIL'],
    legalBasis: 'LEY N.° 27735 · D.S. N.° 001-97-TR · NIC 19 · PCGE',
    publishedAt: '29 Oct 2026',
    readMinutes: 6,
    author: 'Equipo Técnico ATLOB Consultores',
    coverImage: EDITORIAL_PHOTOS.revistaPlamePayroll,
    featured: false,
    relatedServiceNeedId: 'planillas',
    whatsappTopic:
      'la gestión de planillas PLAME, provisión mensual de beneficios sociales (Gratificaciones y CTS) y auditoría laboral preventiva',
    sections: [
      {
        id: 'devengo-mensual-nic19',
        heading: '1. ¿Por qué provisionar mensualmente y no solo en mayo, julio, noviembre y diciembre?',
        paragraphs: [
          'En numerosas MYPE y empresas en crecimiento se observa la práctica de registrar las Gratificaciones Legales únicamente en julio y diciembre, y la Compensación por Tiempo de Servicios (CTS) solo en mayo y noviembre cuando ocurre el desembolso bancario.',
          'Desde la perspectiva de la NIC 19 (Beneficios a los Empleados) y del principio de devengo contable, el derecho del trabajador se acumula a medida que presta sus servicios mes a mes. Omitir la provisión mensual sobreestima artificialmente la utilidad de diez meses del año y castiga severamente los estados financieros de los meses de pago.',
        ],
        legalCallout: {
          title: 'Marco Legal Laboral · Ley N.° 27735, Ley N.° 30334 y D.S. N.° 001-97-TR',
          body: 'Las gratificaciones de Fiestas Patrias y Navidad equivalen a una remuneración íntegra por semestre completo laborado (1/6 por mes calendario completo), más la Bonificación Extraordinaria del 9% (EsSalud). La CTS se devenga a razón de 1/12 de la remuneración computable (sueldo más 1/6 de gratificación) por cada mes completo laborado.',
        },
      },
      {
        id: 'caso-practico-planilla',
        heading: '2. Caso práctico: Cálculo mensual bajo Régimen Laboral General',
        paragraphs: [
          'Consideremos una planilla administrativa en el Régimen Laboral General con una remuneración computable mensual total de S/ 18,000.00 (trabajadores afiliados a EsSalud con mes completo laborado). Determinemos la provisión devengada correspondiente a un mes:',
        ],
        calcTable: {
          headers: ['Concepto Laboral Devengado', 'Fórmula Técnica', 'Importe Mensual (S/)', 'Subcuenta Pasivo PCGE'],
          rows: [
            ['Provisión Gratificación Legal (1/6)', 'S/ 18,000.00 ÷ 6', '3,000.00', '4114 Gratificaciones por pagar'],
            ['Bonificación Extraordinaria Ley 30334 (9%)', '9% × S/ 3,000.00', '270.00', '4114 / 4191 Bonificación extraordinaria'],
            ['Remuneración Computable para CTS', 'S/ 18,000.00 + S/ 3,000.00 (1/6 Grat.)', '21,000.00', 'Base de cálculo D.S. 001-97-TR'],
            ['Provisión Mensual de CTS (1/12)', 'S/ 21,000.00 ÷ 12', '1,750.00', '4151 Compensación por Tiempo de Servicios'],
            ['Total Carga Mensual de Beneficios', '3,000 + 270 + 1,750', '5,020.00', 'Impacto real en resultados del mes'],
          ],
        },
      },
      {
        id: 'asientos-pcge-planilla',
        heading: '3. Asientos contables PCGE de provisión mensual y destino',
        paragraphs: [
          'El registro mensual reconoce el gasto de personal en la cuenta 62 contra las obligaciones acumuladas en la cuenta 41. Cuando llegue la fecha legal de pago (quincena de mayo/noviembre para CTS o quincena de julio/diciembre para Gratificaciones), el desembolso cancelará directamente la cuenta 41 sin distorsionar el gasto de ese mes.',
        ],
        entries: [
          {
            number: 'ASIENTO 01',
            title: 'Provisión mensual de Gratificaciones, Bonificación Extraordinaria 9% y CTS',
            dateLabel: 'Periodo 2026-10',
            lines: [
              {
                code: '62141',
                account: 'Gastos de personal – Gratificaciones legales devengadas',
                debit: 3000.0,
              },
              {
                code: '62211',
                account: 'Otras remuneraciones – Bonificación extraordinaria Ley N.° 30334 (9%)',
                debit: 270.0,
              },
              {
                code: '62911',
                account: 'Beneficios sociales de los trabajadores – Provisión mensual CTS',
                debit: 1750.0,
              },
              {
                code: '41141',
                account: 'Remuneraciones por pagar – Gratificaciones y bonificación por pagar',
                credit: 3270.0,
              },
              {
                code: '41511',
                account: 'Beneficios sociales por pagar – CTS devengada por depositar',
                credit: 1750.0,
              },
            ],
            glosa:
              'Por la provisión mensual de beneficios sociales (1/6 de gratificación, 9% bonificación extraordinaria y 1/12 de CTS) del personal en planilla.',
            note: 'En Régimen MYPE (Pequeña Empresa acreditada en REMYPE), las tasas de Gratificación y CTS se calculan al 50% del Régimen General.',
          },
          {
            number: 'ASIENTO 02',
            title: 'Destino de la carga laboral mensual a gastos administrativos',
            dateLabel: 'Periodo 2026-10',
            lines: [
              {
                code: '94101',
                account: 'Gastos de administración – Cargas de personal y beneficios sociales',
                debit: 5020.0,
              },
              {
                code: '79111',
                account: 'Cargas imputables a cuentas de costos y gastos',
                credit: 5020.0,
              },
            ],
            glosa:
              'Por la transferencia de la provisión mensual de beneficios sociales al centro de gastos administrativos.',
          },
        ],
      },
      {
        id: 'conciliacion-plame-sunafil',
        heading: '4. Conciliación con PLAME, deducción tributaria y alertas SUNAFIL',
        paragraphs: [
          'Llevar la provisión contable al día debe ir acompañado de controles cruzados con el PDT PLAME y los plazos legales de pago:',
        ],
        bullets: [
          'Deducibilidad Tributaria (Art. 37° inc. v LIR): Las gratificaciones y beneficios que constituyan renta de quinta categoría para el trabajador son deducibles en el ejercicio en que se devengan siempre que hayan sido efectivamente pagados dentro del plazo legal o hasta antes del vencimiento de la DJ Anual del Impuesto a la Renta.',
          'Declaración en PLAME: La provisión contable se realiza mes a mes en el Libro Diario, pero en la Planilla Electrónica PLAME los conceptos 0406 (Gratificaciones) y 0312 (Bonificación Extraordinaria) se declaran en el periodo efectivo de pago (julio y diciembre).',
          'Prevención de multas SUNAFIL: No depositar la CTS hasta el 15 de mayo o 15 de noviembre, o no pagar la gratificación hasta el 15 de julio o 15 de diciembre, constituye una infracción grave en materia de relaciones laborales, además de generar intereses legales laborales automáticos.',
        ],
      },
    ],
    conclusions: [
      'Provisionar cada mes los S/ 5,020.00 (equivalentes a ~27.9% adicional sobre el sueldo bruto en Régimen General) permite proyectar el flujo de caja real y reservar liquidez antes de mayo, julio, noviembre y diciembre.',
      'Si tu empresa está inscrita en el REMYPE como Micro o Pequeña Empresa, valida la fecha de acreditación antes de aplicar el régimen laboral especial, pues el beneficio no es retroactivo a trabajadores contratados antes del registro.',
      'Concilia semestralmente el saldo acumulado de las subcuentas 4114 y 4151 con las hojas de liquidación de CTS y boletas de pago firmadas.',
    ],
  },
];
