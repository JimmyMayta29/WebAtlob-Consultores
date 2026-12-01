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
