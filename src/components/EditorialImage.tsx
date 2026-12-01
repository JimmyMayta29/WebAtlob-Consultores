import { useState } from 'react';

const ASSET_BASE = import.meta.env.BASE_URL || '/';

export const EDITORIAL_PHOTOS = {
  accountingDesk: `${ASSET_BASE}src/assets/images/corp_accounting_desk_1796087287268.jpg`,
  boardroomAdvisory: `${ASSET_BASE}src/assets/images/corp_boardroom_advisory_1796087299498.jpg`,
  financialArchitecture: `${ASSET_BASE}src/assets/images/corp_financial_architecture_1796087299988.jpg`,
  auditAnalysis: `${ASSET_BASE}src/assets/images/corp_audit_analysis_1796087299861.jpg`,
  executiveStrategy: `${ASSET_BASE}src/assets/images/corp_executive_strategy_1796087305275.jpg`,
} as const;

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  overlayClassName?: string;
  priority?: boolean;
}

/**
 * Corporate editorial image wrapper with subtle institutional navy tint,
 * smooth hover zoom support, and a resilient #0B2B4C -> #1E6B9E gradient fallback.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  overlayClassName = 'bg-[#0B2B4C]/15',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#0B2B4C] via-[#123A5E] to-[#1E6B9E] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0B2B4C] via-[#123A5E] to-[#1E6B9E] flex items-end p-5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
            ATLOB Consultores
          </span>
        </div>
      )}

      {overlayClassName && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 pointer-events-none ${overlayClassName}`}
        />
      )}
    </div>
  );
}
