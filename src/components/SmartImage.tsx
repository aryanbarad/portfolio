import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  title: string;
  accentColor?: string;
  className?: string;
  hideFallbackLabel?: boolean;
}

export function SmartImage({
  src,
  alt,
  title,
  accentColor = '#0071E3',
  className = '',
  hideFallbackLabel = false,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#1C1C1E] via-[#2E3642] to-[#1D1D1F] text-white p-6 ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full blur-2xl opacity-40"
          style={{ backgroundColor: accentColor }}
        />
        {!hideFallbackLabel && (
          <div className="relative z-10 flex flex-col items-center text-center gap-2">
            <span className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            <span className="font-title text-sm font-semibold tracking-tight">{title}</span>
          </div>
        )}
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
