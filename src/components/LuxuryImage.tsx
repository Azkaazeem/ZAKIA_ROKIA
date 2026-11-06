import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  hoverZoom?: boolean;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-[#EAE3D9]',
  hoverZoom = false,
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={containerClassName}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`${className} ${
            hoverZoom
              ? 'transition-transform duration-700 ease-out group-hover:scale-105'
              : ''
          }`}
        />
      ) : (
        <div
          className={`flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3EDE3] via-[#E8DEC8] to-[#D8C7B0] text-[#5C4632] ${className}`}
          role="img"
          aria-label={alt}
        >
          <Sparkles className="w-7 h-7 mb-2 text-[#8C6239] opacity-80" />
          <span className="font-serif-display text-lg font-medium tracking-wide">{alt}</span>
          <span className="text-xs text-[#7A6857] mt-1">Zakia Rukia Salon · Tariq Road</span>
        </div>
      )}
    </div>
  );
};
