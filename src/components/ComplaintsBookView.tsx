import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  Mail,
  MessageCircle,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { LEGAL_ENTITY } from '../data/atlobData';
import { buildWhatsAppUrl } from '../utils/atlobLogic';
import { buildRouteHref, type AtlobRoute } from '../utils/routes';
import {
  generateComplaintCode,
  getRemainingCooldownSeconds,
  isCooldownActive,
  isValidDocumentId,
  isValidEmail,
  isValidPeruPhone,
  sanitizeText,
  type PeruDocumentType,
} from '../utils/security';

interface ComplaintsBookViewProps {
  onNavigate: (route: AtlobRoute) => void;
}

interface ComplaintReceipt {
  code: string;
  registeredAt: string;
  consumerName: string;
  docType: PeruDocumentType;
  docNumber: string;
  address: string;
  phone: string;
  email: string;
  guardianName: string;
  serviceContracted: string;
  claimedAmountPen: string;
  serviceDescription: string;
  claimType: 'Reclamo' | 'Queja';
  claimDetail: string;
  consumerRequest: string;
}

export function ComplaintsBookView({ onNavigate }: ComplaintsBookViewProps) {
  const [consumerName, setConsumerName] = useState('');
  const [docType, setDocType] = useState<PeruDocumentType>('DNI');
  const [docNumber, setDocNumber] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [guardianName, setGuardianName] = useState('');

  const [serviceContracted, setServiceContracted] = useState('Diagnóstico Empresarial Preliminar');
  const [claimedAmountPen, setClaimedAmountPen] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');

  const [claimType, setClaimType] = useState<'Reclamo' | 'Queja'>('Reclamo');
  const [claimDetail, setClaimDetail] = useState('');
  const [consumerRequest, setConsumerRequest] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);

  // AntiBot invisible honeypot + rate limiting
  const [honeypotWebsite, setHoneypotWebsite] = useState('');
  const [lastSubmitMs, setLastSubmitMs] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<ComplaintReceipt | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Silent block if honeypot was filled by an automated bot
    if (honeypotWebsite.trim().length > 0) {
      return;
    }

    if (isCooldownActive(lastSubmitMs)) {
      const remaining = getRemainingCooldownSeconds(lastSubmitMs);
      setErrorMessage(
        `Por seguridad anti-spam, espera ${remaining} segundos antes de registrar una nueva hoja.`
      );
      return;
    }

    const cleanName = sanitizeText(consumerName, 140);
    const cleanDoc = sanitizeText(docNumber, 15).toUpperCase();
    const cleanAddress = sanitizeText(address, 200);
    const cleanPhone = sanitizeText(phone, 24);
    const cleanEmail = sanitizeText(email, 140);
    const cleanGuardian = sanitizeText(guardianName, 140);
    const cleanServiceDesc = sanitizeText(serviceDescription, 300);
    const cleanDetail = sanitizeText(claimDetail, 1200);
    const cleanRequest = sanitizeText(consumerRequest, 800);
    const cleanAmount = sanitizeText(claimedAmountPen, 20);

    if (cleanName.length < 3) {
      setErrorMessage('Ingresa tu nombre completo o razón social (mínimo 3 caracteres).');
      return;
    }
    if (!isValidDocumentId(cleanDoc, docType)) {
      setErrorMessage(
        `Ingresa un número de ${docType} válido (${
          docType === 'DNI'
            ? '8 dígitos numéricos'
            : docType === 'RUC'
              ? '11 dígitos iniciados en 10, 15, 17 o 20'
              : '8 a 12 caracteres alfanuméricos'
        }).`
      );
      return;
    }
    if (cleanAddress.length < 5) {
      setErrorMessage('Ingresa tu domicilio actual para efectos de notificación oficial.');
      return;
    }
    if (!isValidPeruPhone(cleanPhone)) {
      setErrorMessage('Ingresa un teléfono o celular válido de contacto (ej. 940 781 298).');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setErrorMessage('Ingresa un correo electrónico válido para enviarte la respuesta oficial.');
      return;
    }
    if (cleanServiceDesc.length < 5) {
      setErrorMessage('Describe brevemente el bien o servicio contratado.');
      return;
    }
    if (cleanDetail.length < 15) {
      setErrorMessage('Detalla los hechos de tu reclamo o queja (mínimo 15 caracteres).');
      return;
    }
    if (cleanRequest.length < 5) {
      setErrorMessage('Indica el pedido concreto que solicitas como consumidor.');
      return;
    }
    if (!acceptedPrivacy) {
      setErrorMessage(
        'Debes aceptar la Política de Privacidad (Ley N.° 29733 y D.S. N.° 016-2024-JUS) para registrar tu hoja.'
      );
      return;
    }

    const now = new Date();
    const formattedDate = new Intl.DateTimeFormat('es-PE', {
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(now);

    const newReceipt: ComplaintReceipt = {
      code: generateComplaintCode(now),
      registeredAt: formattedDate,
      consumerName: cleanName,
      docType,
      docNumber: cleanDoc,
      address: cleanAddress,
      phone: cleanPhone,
      email: cleanEmail,
      guardianName: cleanGuardian,
      serviceContracted: sanitizeText(serviceContracted, 120),
      claimedAmountPen: cleanAmount || '0.00',
      serviceDescription: cleanServiceDesc,
      claimType,
      claimDetail: cleanDetail,
      consumerRequest: cleanRequest,
    };

    setLastSubmitMs(Date.now());
    setReceipt(newReceipt);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const buildReceiptWhatsAppUrl = (r: ComplaintReceipt) => {
    const msg = [
      `Hola ATLOB Consultores, remito copia de mi Hoja de Reclamación Virtual registrada en la web:`,
      `• Código de Hoja: ${r.code}`,
      `• Fecha: ${r.registeredAt}`,
      `• Tipo: ${r.claimType.toUpperCase()}`,
      `• Titular: ${r.consumerName} (${r.docType} ${r.docNumber})`,
      `• Correo: ${r.email} · Tel.: ${r.phone}`,
      `• Servicio: ${r.serviceContracted} (Monto: S/ ${r.claimedAmountPen})`,
      `• Detalle: ${r.claimDetail}`,
      `• Pedido: ${r.consumerRequest}`,
    ].join('\n');
    return buildWhatsAppUrl(msg);
  };

  const buildReceiptMailtoUrl = (r: ComplaintReceipt) => {
    const subject = `Hoja de Reclamación Virtual ${r.code} - ${r.consumerName}`;
    const body = [
      `CONSTANCIA DE HOJA DE RECLAMACIÓN VIRTUAL - ${LEGAL_ENTITY.tradeName}`,
      `Código: ${r.code}`,
      `Fecha y Hora: ${r.registeredAt}`,
      `Tipo: ${r.claimType}`,
      `Consumidor: ${r.consumerName} (${r.docType}: ${r.docNumber})`,
      `Domicilio: ${r.address}`,
      `Teléfono: ${r.phone} | Correo: ${r.email}`,
      `Servicio: ${r.serviceContracted} (Monto reclamado: S/ ${r.claimedAmountPen})`,
      `Descripción: ${r.serviceDescription}`,
      `Detalle: ${r.claimDetail}`,
      `Pedido del consumidor: ${r.consumerRequest}`,
    ].join('\n');
    return `mailto:${LEGAL_ENTITY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="min-h-[calc(100svh-4rem)] bg-[#F2F7FB] py-12 sm:py-20 print:bg-white print:py-4">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="print:hidden">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E6B9E] hover:text-[#08243E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a Inicio</span>
          </button>
        </div>

        <div className="mt-6 bg-white rounded-3xl shadow-[0_18px_50px_rgba(11,43,76,0.06)] p-7 sm:p-11 print:shadow-none print:p-0">
          {/* Official INDECOPI Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-7 border-b border-[#0B2B4C]/10">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#1E6B9E]">
                <BookOpenCheck className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                <span>Ley N.° 29571 · Código de Protección y Defensa del Consumidor</span>
              </div>
              <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-[#08243E] tracking-tight">
                Libro de Reclamaciones Virtual
              </h1>
            </div>
            <div className="rounded-2xl bg-[#F2F7FB] px-4 py-3 text-xs font-mono text-[#08243E] shrink-0">
              <p className="font-bold text-[#1E6B9E]">HOJA DE RECLAMACIÓN</p>
              <p className="tabular-nums mt-0.5">
                {receipt ? receipt.code : `Fecha: ${new Date().toLocaleDateString('es-PE')}`}
              </p>
            </div>
          </div>

          {/* Preloaded Provider Data (LEGAL_ENTITY) */}
          <div className="mt-6 rounded-2xl bg-[#F2F7FB]/80 p-5 text-xs sm:text-sm text-[#334155] grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <span className="font-semibold text-[#08243E]">Proveedor:</span>{' '}
              {LEGAL_ENTITY.tradeName} ({LEGAL_ENTITY.legalName})
            </div>
            <div className="font-mono tabular-nums">
              <span className="font-sans font-semibold text-[#08243E]">RUC:</span>{' '}
              {LEGAL_ENTITY.ruc}
            </div>
            <div className="sm:col-span-2">
              <span className="font-semibold text-[#08243E]">Domicilio / Cobertura:</span>{' '}
              {LEGAL_ENTITY.fiscalAddress}
            </div>
          </div>

          {receipt ? (
            /* Official Generated Receipt View */
            <div data-testid="complaint-receipt-view" className="mt-8 space-y-7">
              <div className="rounded-2xl bg-[#FEF8E7] p-6 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#0B2B4C] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#1E6B9E]">
                    Constancia Oficial Generada · Código {receipt.code}
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#08243E]">
                    Tu {receipt.claimType.toLowerCase()} ha sido registrado con fecha y hora exacta
                  </h2>
                  <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                    Conforme al artículo 24.1 de la Ley N.° 29571 y el Reglamento del Libro de
                    Reclamaciones de INDECOPI, <strong>{LEGAL_ENTITY.tradeName}</strong> dará
                    respuesta a tu hoja en un{' '}
                    <strong className="text-[#08243E]">
                      plazo legal improrrogable máximo de {LEGAL_ENTITY.responseDaysBusiness} días
                      hábiles
                    </strong>{' '}
                    mediante el correo electrónico o canal consignado.
                  </p>
                </div>
              </div>

              {/* Structured Summary for Print / Download */}
              <div className="rounded-2xl bg-[#F2F7FB]/60 p-6 space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#0B2B4C]/10">
                  <div>
                    <p className="text-[#475569]">Código Correlativo</p>
                    <p className="font-mono font-bold text-[#08243E] text-base tabular-nums">
                      {receipt.code}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#475569]">Fecha y Hora de Registro</p>
                    <p className="font-mono font-semibold text-[#08243E] tabular-nums">
                      {receipt.registeredAt}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#0B2B4C]/10">
                  <div>
                    <p className="text-[#475569]">Consumidor / Titular</p>
                    <p className="font-semibold text-[#08243E]">{receipt.consumerName}</p>
                    <p className="font-mono text-xs text-[#334155] tabular-nums">
                      {receipt.docType}: {receipt.docNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#475569]">Datos de Notificación</p>
                    <p className="text-[#08243E]">{receipt.email}</p>
                    <p className="font-mono text-xs text-[#334155] tabular-nums">
                      Tel.: {receipt.phone} · {receipt.address}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pb-4 border-b border-[#0B2B4C]/10">
                  <p className="text-[#475569]">
                    Bien o Servicio: <strong className="text-[#08243E]">{receipt.serviceContracted}</strong>{' '}
                    (Monto reclamado: <span className="font-mono tabular-nums">S/ {receipt.claimedAmountPen}</span>)
                  </p>
                  <p className="text-[#334155]">{receipt.serviceDescription}</p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold uppercase text-[#1E6B9E]">
                    Tipo: {receipt.claimType}
                  </p>
                  <p className="text-[#08243E]">
                    <strong>Detalle:</strong> {receipt.claimDetail}
                  </p>
                  <p className="text-[#08243E]">
                    <strong>Pedido del consumidor:</strong> {receipt.consumerRequest}
                  </p>
                </div>
              </div>

              {/* Actions: Print/Download & Send Copy via WhatsApp / Email */}
              <div className="flex flex-wrap items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                  <span>Descargar / Imprimir Constancia</span>
                </button>

                <a
                  href={buildReceiptWhatsAppUrl(receipt)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] px-6 py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enviar copia por WhatsApp</span>
                </a>

                <a
                  href={buildReceiptMailtoUrl(receipt)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2F7FB] text-[#08243E] hover:bg-[#E2EDF7] px-5 py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#1E6B9E]" aria-hidden="true" />
                  <span>Enviar copia por Correo</span>
                </a>
              </div>
            </div>
          ) : (
            /* Virtual Complaints Form */
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-9">
              {/* Invisible AntiBot Honeypot */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto w-px h-px overflow-hidden"
              >
                <label htmlFor="company-website-hp">Sitio web corporativo</label>
                <input
                  id="company-website-hp"
                  type="text"
                  name="company_website_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypotWebsite}
                  onChange={(e) => setHoneypotWebsite(e.target.value)}
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  data-testid="complaint-form-error"
                  className="rounded-2xl bg-[#FEF8E7] p-4 flex items-start gap-3 text-xs sm:text-sm text-[#08243E]"
                >
                  <AlertCircle className="w-5 h-5 text-[#E5A924] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Section 1: Consumer Identification */}
              <fieldset className="space-y-5">
                <legend className="text-sm font-bold uppercase tracking-[0.12em] text-[#1E6B9E]">
                  1. Identificación del Consumidor Reclamante
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-6">
                    <label
                      htmlFor="lr-consumer-name"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Nombre completo o Razón Social *
                    </label>
                    <input
                      id="lr-consumer-name"
                      type="text"
                      required
                      value={consumerName}
                      onChange={(e) => setConsumerName(e.target.value)}
                      placeholder="Ej. Juan Pérez Gómez"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="lr-doc-type"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Tipo Doc. *
                    </label>
                    <select
                      id="lr-doc-type"
                      value={docType}
                      onChange={(e) => setDocType(e.target.value as PeruDocumentType)}
                      className="w-full rounded-xl bg-[#F2F7FB] px-3.5 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    >
                      <option value="DNI">DNI (8 dígitos)</option>
                      <option value="RUC">RUC (11 dígitos)</option>
                      <option value="CE">Carnet Extranjería</option>
                    </select>
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="lr-doc-number"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      N.° Documento *
                    </label>
                    <input
                      id="lr-doc-number"
                      type="text"
                      required
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value)}
                      placeholder={docType === 'DNI' ? '72345678' : '20612345671'}
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm font-mono text-[#08243E] tabular-nums focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-6">
                    <label
                      htmlFor="lr-address"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Domicilio (Ciudad / Distrito / Dirección) *
                    </label>
                    <input
                      id="lr-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Ej. Jr. Puno 450, Huancayo, Junín"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="lr-phone"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Teléfono / Celular *
                    </label>
                    <input
                      id="lr-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="987 654 321"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm font-mono text-[#08243E] tabular-nums focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label
                      htmlFor="lr-email"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="lr-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="cliente@empresa.pe"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-12">
                    <label
                      htmlFor="lr-guardian"
                      className="block text-xs font-semibold text-[#475569] mb-1.5"
                    >
                      Padre, madre o apoderado (solo si el consumidor es menor de edad)
                    </label>
                    <input
                      id="lr-guardian"
                      type="text"
                      value={guardianName}
                      onChange={(e) => setGuardianName(e.target.value)}
                      placeholder="Opcional"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-2.5 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Section 2: Identification of Contracted Good/Service */}
              <fieldset className="space-y-5 pt-6 border-t border-[#0B2B4C]/10">
                <legend className="text-sm font-bold uppercase tracking-[0.12em] text-[#1E6B9E]">
                  2. Identificación del Bien o Servicio Contratado
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="lr-service"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Servicio contratado *
                    </label>
                    <select
                      id="lr-service"
                      value={serviceContracted}
                      onChange={(e) => setServiceContracted(e.target.value)}
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    >
                      <option value="Diagnóstico Empresarial Preliminar">
                        Diagnóstico Empresarial Preliminar (Express / Operativo / Integral)
                      </option>
                      <option value="Contabilidad y Tributación Mensual">
                        Contabilidad y Tributación Mensual
                      </option>
                      <option value="Planillas y Gestión Laboral">
                        Planillas y Gestión Laboral
                      </option>
                      <option value="Fiscalizaciones / Regularizaciones">
                        Fiscalizaciones, Descargos o Regularizaciones
                      </option>
                      <option value="Finanzas, Auditoría o Panel Ejecutivo BI">
                        Finanzas, Auditoría Interna o Panel Ejecutivo BI
                      </option>
                    </select>
                  </div>

                  <div className="sm:col-span-4">
                    <label
                      htmlFor="lr-amount"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Monto reclamado (S/)
                    </label>
                    <input
                      id="lr-amount"
                      type="text"
                      value={claimedAmountPen}
                      onChange={(e) => setClaimedAmountPen(e.target.value)}
                      placeholder="Ej. 99.00"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm font-mono text-[#08243E] tabular-nums focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-12">
                    <label
                      htmlFor="lr-service-desc"
                      className="block text-xs font-semibold text-[#08243E] mb-1.5"
                    >
                      Descripción del servicio o referencia de atención *
                    </label>
                    <input
                      id="lr-service-desc"
                      type="text"
                      required
                      value={serviceDescription}
                      onChange={(e) => setServiceDescription(e.target.value)}
                      placeholder="Ej. Diagnóstico Integral Acotado contratado el 10/11/2026"
                      className="w-full rounded-xl bg-[#F2F7FB] px-4 py-3 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Section 3: Detail of Claim (Reclamo vs Queja) */}
              <fieldset className="space-y-5 pt-6 border-t border-[#0B2B4C]/10">
                <legend className="text-sm font-bold uppercase tracking-[0.12em] text-[#1E6B9E]">
                  3. Detalle de la Reclamación y Pedido del Consumidor
                </legend>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    aria-pressed={claimType === 'Reclamo'}
                    onClick={() => setClaimType('Reclamo')}
                    className={`text-left rounded-2xl p-4 transition-all cursor-pointer ${
                      claimType === 'Reclamo'
                        ? 'bg-[#0B2B4C] text-white shadow-md'
                        : 'bg-[#F2F7FB] text-[#08243E] hover:bg-[#E5EFF8]'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#E5A924]">
                      Opción A · Reclamo
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed opacity-90">
                      Disconformidad directamente relacionada con los productos o servicios
                      prestados por el estudio.
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={claimType === 'Queja'}
                    onClick={() => setClaimType('Queja')}
                    className={`text-left rounded-2xl p-4 transition-all cursor-pointer ${
                      claimType === 'Queja'
                        ? 'bg-[#0B2B4C] text-white shadow-md'
                        : 'bg-[#F2F7FB] text-[#08243E] hover:bg-[#E5EFF8]'
                    }`}
                  >
                    <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[#E5A924]">
                      Opción B · Queja
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed opacity-90">
                      Disconformidad no relacionada a los servicios; o malestar o descontento
                      respecto a la atención al público.
                    </span>
                  </button>
                </div>

                <div>
                  <label
                    htmlFor="lr-claim-detail"
                    className="block text-xs font-semibold text-[#08243E] mb-1.5"
                  >
                    Detalle del {claimType} *
                  </label>
                  <textarea
                    id="lr-claim-detail"
                    rows={4}
                    required
                    value={claimDetail}
                    onChange={(e) => setClaimDetail(e.target.value)}
                    placeholder="Expón de forma clara y cronológica los hechos motivo de tu reclamo o queja..."
                    className="w-full rounded-xl bg-[#F2F7FB] p-4 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lr-consumer-request"
                    className="block text-xs font-semibold text-[#08243E] mb-1.5"
                  >
                    Pedido concreto del consumidor *
                  </label>
                  <textarea
                    id="lr-consumer-request"
                    rows={3}
                    required
                    value={consumerRequest}
                    onChange={(e) => setConsumerRequest(e.target.value)}
                    placeholder="Indica qué solución o acción específica solicitas..."
                    className="w-full rounded-xl bg-[#F2F7FB] p-4 text-sm text-[#08243E] focus:bg-white focus:ring-2 focus:ring-[#1E6B9E]/30 focus:outline-none"
                  />
                </div>
              </fieldset>

              {/* Privacy Policy Checkbox (Unchecked by default) & Legal Notice */}
              <div className="pt-4 border-t border-[#0B2B4C]/10 space-y-5">
                <label className="flex items-start gap-3 cursor-pointer text-xs sm:text-sm text-[#334155]">
                  <input
                    id="lr-privacy-checkbox"
                    type="checkbox"
                    checked={acceptedPrivacy}
                    onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded accent-[#0B2B4C]"
                  />
                  <span>
                    He leído y acepto la{' '}
                    <a
                      href={buildRouteHref('/politica-de-privacidad')}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('/politica-de-privacidad');
                      }}
                      className="font-semibold text-[#1E6B9E] underline underline-offset-2"
                    >
                      Política de Privacidad (Ley N.° 29733 y D.S. N.° 016-2024-JUS)
                    </a>{' '}
                    para el tratamiento exclusivo de atención de esta Hoja de Reclamación. *
                  </span>
                </label>

                <div className="rounded-2xl bg-[#FEF8E7] p-4 text-xs text-[#08243E] leading-relaxed flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1E6B9E] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong>Nota legal INDECOPI:</strong> La formulación del reclamo no impide
                    acudir a otras vías de solución de controversias ni es requisito previo para
                    interponer una denuncia ante el INDECOPI. El proveedor debe dar respuesta al
                    reclamo o queja en un plazo no mayor a <strong>quince (15) días hábiles</strong>
                    , el cual es improrrogable.
                  </p>
                </div>

                <button
                  type="submit"
                  data-testid="submit-complaint-btn"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0B2B4C] text-white hover:bg-[#1E6B9E] px-8 py-4 text-sm font-bold transition-colors cursor-pointer"
                >
                  <BookOpenCheck className="w-4 h-4 text-[#E5A924]" aria-hidden="true" />
                  <span>Registrar Hoja de Reclamación y Generar Constancia</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
