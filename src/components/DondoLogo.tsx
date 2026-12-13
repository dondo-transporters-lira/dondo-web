import React from 'react';
import { OFFICIAL_LOGO } from '../data/dondoData';

interface DondoLogoProps {
  variant?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const DondoLogo: React.FC<DondoLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDim =
    size === 'sm'
      ? 'w-8 h-8 sm:w-10 sm:h-10 p-0.5 rounded-lg'
      : size === 'lg'
        ? 'w-20 h-20 sm:w-24 sm:h-24 p-1 rounded-xl'
        : 'w-12 h-12 p-0.5 rounded-lg';

  const textClass = variant === 'light' ? 'text-white' : 'text-[#102A43]';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 shrink-0 select-none">
      <img
        src={OFFICIAL_LOGO.src}
        alt={OFFICIAL_LOGO.alt}
        referrerPolicy="no-referrer"
        className={`${iconDim} aspect-square object-contain bg-white/95 border border-[#D8B54A]/45 shrink-0`}
      />
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight whitespace-nowrap shrink-0 ${
            size === 'lg'
              ? 'text-xl sm:text-2xl'
              : size === 'sm'
                ? 'text-xs sm:text-[17px]'
                : 'text-base sm:text-[17px]'
          } ${textClass}`}
        >
          DONDO TRANSPORTERS
        </span>
      )}
    </span>
  );
};
