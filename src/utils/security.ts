/**
 * Strict frontend input sanitization, validation, and client-side rate limiting utilities
 * for ATLOB Consultores (Direct Contact & INDECOPI Virtual Complaints Book).
 */

export function sanitizeText(input: string, maxLen = 500): string {
  if (!input) return '';
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  const clean = email.trim();
  if (!clean || clean.length > 160) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
}

export function isValidPeruPhone(phone: string): boolean {
  const digitsOnly = phone.replace(/[\s\-+()]/g, '');
  // Supports 9-digit Peruvian mobile numbers (9XXXXXXXX), 7-9 digit landlines, or 519XXXXXXXX
  return /^(?:51)?9\d{8}$/.test(digitsOnly) || /^(?:51)?\d{7,9}$/.test(digitsOnly);
}

export type PeruDocumentType = 'DNI' | 'RUC' | 'CE';

export function isValidDocumentId(doc: string, docType?: PeruDocumentType): boolean {
  const clean = doc.trim().toUpperCase();
  if (!clean) return false;

  if (docType === 'DNI') {
    return /^\d{8}$/.test(clean);
  }
  if (docType === 'RUC') {
    return /^(10|15|17|20)\d{9}$/.test(clean);
  }
  if (docType === 'CE') {
    return /^[A-Z0-9]{8,12}$/.test(clean);
  }

  // Generic validation: DNI (8 digits), RUC (11 digits starting with 10/15/17/20), or CE (8-12 alphanumeric)
  return (
    /^\d{8}$/.test(clean) ||
    /^(10|15|17|20)\d{9}$/.test(clean) ||
    /^[A-Z0-9]{8,12}$/.test(clean)
  );
}

export const SUBMISSION_COOLDOWN_MS = 15_000;

export function isCooldownActive(
  lastSubmittedAtMs: number | null,
  nowMs: number = Date.now(),
  cooldownMs: number = SUBMISSION_COOLDOWN_MS
): boolean {
  if (!lastSubmittedAtMs) return false;
  return nowMs - lastSubmittedAtMs < cooldownMs;
}

export function getRemainingCooldownSeconds(
  lastSubmittedAtMs: number | null,
  nowMs: number = Date.now(),
  cooldownMs: number = SUBMISSION_COOLDOWN_MS
): number {
  if (!lastSubmittedAtMs) return 0;
  const remainingMs = cooldownMs - (nowMs - lastSubmittedAtMs);
  return remainingMs > 0 ? Math.ceil(remainingMs / 1000) : 0;
}

export function generateComplaintCode(now: Date = new Date(), randomSeed?: number): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const seq =
    typeof randomSeed === 'number'
      ? Math.floor(Math.abs(randomSeed) % 900000) + 100000
      : Math.floor(100000 + Math.random() * 900000);
  return `LR-${year}-${month}${day}-${seq}`;
}
