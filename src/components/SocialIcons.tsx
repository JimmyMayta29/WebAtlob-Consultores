interface SocialBrandIconProps {
  network: 'facebook' | 'tiktok' | 'youtube';
  className?: string;
}

/**
 * Crisp custom vector icons for ATLOB Consultores official social channels
 * (Facebook, TikTok, YouTube).
 */
export function SocialBrandIcon({ network, className = 'w-5 h-5' }: SocialBrandIconProps) {
  if (network === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M13.5 21v-7.6h2.55l.38-2.96H13.5V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46c-.27-.04-1.2-.12-2.29-.12-2.26 0-3.81 1.38-3.81 3.92v2.18H7.88v2.96h2.56V21h3.06Z" />
      </svg>
    );
  }

  if (network === 'tiktok') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-hidden="true"
      >
        <path d="M16.92 5.42A4.46 4.46 0 0 1 15.6 2.5h-2.9v12.27a2.47 2.47 0 1 1-1.76-2.36V9.46a5.4 5.4 0 1 0 4.66 5.35V8.56a7.3 7.3 0 0 0 4.26 1.37V7.06a4.48 4.48 0 0 1-2.94-1.64Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15.1V8.9l5.3 3.1-5.3 3.1Z" />
    </svg>
  );
}

/**
 * Official recognizable WhatsApp speech-bubble + telephone handset SVG icon.
 */
export function OfficialWhatsAppIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.55 2 2.09 6.45 2.09 11.94c0 1.75.46 3.46 1.33 4.97L2 22l5.23-1.37a9.92 9.92 0 0 0 4.81 1.23h.01c5.49 0 9.95-4.45 9.95-9.94 0-2.66-1.03-5.15-2.91-7.03A9.88 9.88 0 0 0 12.04 2Zm0 18.2c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.23 8.23 0 0 1-1.27-4.41c0-4.55 3.71-8.26 8.26-8.26 2.21 0 4.28.86 5.84 2.42a8.21 8.21 0 0 1 2.41 5.84c0 4.55-3.71 8.26-8.26 8.26Zm4.53-6.18c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}

