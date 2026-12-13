import React, { useEffect, useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { OFFICIAL_LOGO, OFFICIAL_SHARE_DATA } from '../data/dondoData';

interface ShareDondoButtonProps {
  variant?: 'header' | 'header-mobile' | 'footer';
}

export const ShareDondoButton: React.FC<ShareDondoButtonProps> = ({
  variant = 'footer',
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyFallback = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(OFFICIAL_SHARE_DATA.url);
        setCopied(true);
        return;
      }
    } catch {
      // Fall through to legacy textarea copy
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = OFFICIAL_SHARE_DATA.url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    } catch {
      // Ignore if clipboard is completely blocked
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: OFFICIAL_SHARE_DATA.title,
          text: OFFICIAL_SHARE_DATA.text,
          url: OFFICIAL_SHARE_DATA.url,
        });
        return;
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        // If native share is blocked or unavailable in this context, fall back to clipboard
      }
    }

    await copyFallback();
  };

  if (variant === 'header-mobile') {
    return (
      <div className="relative flex flex-col items-stretch">
        <button
          type="button"
          onClick={() => void handleShare()}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#102A43] hover:bg-[#1B3B5A] text-white border border-[#D8B54A]/65 font-semibold text-sm px-4 py-3 rounded-lg transition-colors duration-150 min-h-[46px]"
          aria-label="Share DONDO TRANSPORTERS website"
        >
          <img
            src={OFFICIAL_LOGO.src}
            alt={OFFICIAL_LOGO.alt}
            referrerPolicy="no-referrer"
            className="w-5 h-5 aspect-square object-contain rounded bg-white p-0.5 shrink-0"
          />
          <Share2 className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">SHARE DONDO</span>
        </button>

        {copied && (
          <div
            role="status"
            aria-live="polite"
            className="mt-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#071A2B] bg-[#FBF5E0] border border-[#D8B54A] rounded-md px-3 py-1.5"
          >
            <Check className="w-3.5 h-3.5 text-[#102A43] shrink-0" aria-hidden="true" />
            <span>Link copied successfully!</span>
          </div>
        )}
      </div>
    );
  }

  if (variant === 'header') {
    return (
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => void handleShare()}
          className="inline-flex items-center gap-1 sm:gap-2 bg-[#102A43] hover:bg-[#1B3B5A] text-white border border-[#D8B54A]/65 hover:border-[#D8B54A] font-semibold text-[10.5px] sm:text-[13px] px-2 sm:px-3.5 py-2 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          aria-label="Share DONDO TRANSPORTERS website"
        >
          <img
            src={OFFICIAL_LOGO.src}
            alt={OFFICIAL_LOGO.alt}
            referrerPolicy="no-referrer"
            className="w-4 h-4 sm:w-5 sm:h-5 aspect-square object-contain rounded bg-white p-[1px] shrink-0"
          />
          <Share2 className="w-3.5 h-3.5 text-[#D8B54A] shrink-0" aria-hidden="true" />
          <span>SHARE DONDO</span>
        </button>

        {copied && (
          <div
            role="status"
            aria-live="polite"
            className="absolute right-0 top-full mt-2 z-50 whitespace-nowrap inline-flex items-center gap-1.5 text-xs font-semibold text-[#071A2B] bg-[#FBF5E0] border border-[#D8B54A] rounded-lg px-3 py-2 shadow-lg"
          >
            <Check className="w-3.5 h-3.5 text-[#102A43] shrink-0" aria-hidden="true" />
            <span>Link copied successfully!</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={() => void handleShare()}
        className="inline-flex items-center justify-center gap-2.5 bg-[#102A43] hover:bg-[#1B3B5A] text-white border border-[#D8B54A]/75 hover:border-[#D8B54A] font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[40px] max-w-full"
        aria-label="Share DONDO TRANSPORTERS website"
      >
        <img
          src={OFFICIAL_LOGO.src}
          alt={OFFICIAL_LOGO.alt}
          referrerPolicy="no-referrer"
          className="w-5 h-5 aspect-square object-contain rounded bg-white p-[1px] shrink-0"
        />
        <Share2 className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
        <span>SHARE DONDO</span>
      </button>

      {copied && (
        <div
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#071A2B] bg-[#FBF5E0] border border-[#D8B54A] rounded-md px-3 py-1.5"
        >
          <Check className="w-3.5 h-3.5 text-[#102A43] shrink-0" aria-hidden="true" />
          <span>Link copied successfully!</span>
        </div>
      )}
    </div>
  );
};
