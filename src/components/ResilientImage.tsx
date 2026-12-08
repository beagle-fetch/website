import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackSub?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSub,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0b0b0e] border border-[#272936] p-8 text-center ${className}`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
          className="mb-4 text-[#7c7f92]"
        >
          <rect x="3" y="7" width="34" height="22" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 33H28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M10 21L15 16L20 20L25 14L30 19" stroke="#e50914" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-display text-sm font-semibold text-white">{fallbackTitle}</p>
        {fallbackSub && <p className="mt-1 font-mono text-xs text-[#7c7f92]">{fallbackSub}</p>}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
