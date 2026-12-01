/**
 * Conditional Analytics & Cookie Consent manager compliant with
 * Ley N.° 29733 and D.S. N.° 016-2024-JUS (Perú).
 */

export const GA_MEASUREMENT_ID = '';
export const COOKIE_CONSENT_STORAGE_KEY = 'atlob_cookie_consent_v1';

export type CookieConsentLevel = 'all' | 'essential';

export interface StoredCookieConsent {
  level: CookieConsentLevel;
  updatedAt: string;
}

export function getStoredCookieConsent(): StoredCookieConsent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCookieConsent;
    if (parsed && (parsed.level === 'all' || parsed.level === 'essential')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveCookieConsent(level: CookieConsentLevel): StoredCookieConsent {
  const payload: StoredCookieConsent = {
    level,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Safe fallback when storage is restricted in private/iframe mode
    }
  }
  if (level === 'all') {
    initAnalyticsIfConsented(level);
  }
  return payload;
}

export function shouldInjectAnalytics(
  consentLevel: CookieConsentLevel | null,
  measurementId: string = GA_MEASUREMENT_ID
): boolean {
  return Boolean(measurementId.trim()) && consentLevel === 'all';
}

export function initAnalyticsIfConsented(
  explicitLevel?: CookieConsentLevel,
  measurementId: string = GA_MEASUREMENT_ID
): boolean {
  const level = explicitLevel ?? getStoredCookieConsent()?.level ?? null;
  if (!shouldInjectAnalytics(level, measurementId)) {
    return false;
  }
  if (typeof document === 'undefined') {
    return false;
  }

  const cleanId = measurementId.trim();
  const existingScript = document.getElementById('atlob-ga4-script');
  if (existingScript) {
    return true;
  }

  const script = document.createElement('script');
  script.id = 'atlob-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
  document.head.appendChild(script);

  return true;
}
