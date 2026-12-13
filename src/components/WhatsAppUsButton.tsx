import React, { useEffect, useState } from 'react';
import { ExternalLink, MessageCircle, X } from 'lucide-react';
import { ADMIN_CONTACTS } from '../data/dondoData';

interface WhatsAppUsButtonProps {
  variant?: 'contact' | 'footer';
}

export const WhatsAppUsButton: React.FC<WhatsAppUsButtonProps> = ({
  variant = 'contact',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const buttonClasses =
    variant === 'footer'
      ? 'inline-flex items-center justify-center gap-2 bg-[#D8B54A] hover:bg-[#e5c560] text-[#071A2B] font-bold text-xs px-4 py-2.5 rounded-lg transition-colors min-h-[40px] max-w-full whitespace-nowrap'
      : 'inline-flex items-center justify-center gap-2 bg-[#D8B54A] hover:bg-[#e5c560] text-[#071A2B] font-bold text-sm px-6 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[46px]';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={buttonClasses}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>WHATSAPP US</span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Select Administration Contact on WhatsApp"
          className="fixed inset-0 z-50 bg-[#071A2B]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="bg-white text-[#102A43] rounded-xl max-w-lg w-full overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#102A43] text-white flex items-center justify-between gap-4 border-b border-white/10">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#D8B54A]">
                  DONDO TRANSPORTERS Administration
                </p>
                <h3 className="font-display text-lg font-bold text-white mt-0.5">
                  Choose a Contact on WhatsApp
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                aria-label="Close WhatsApp contact menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-3.5">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Select an Administration officer below to start a WhatsApp chat with a prepared
                inquiry message.
              </p>

              <div className="space-y-3">
                {ADMIN_CONTACTS.map((admin) => (
                  <div
                    key={admin.id}
                    className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C29D32]">
                        {admin.designation}
                      </p>
                      <p className="font-display text-base font-bold text-[#102A43]">
                        {admin.name}
                      </p>
                      <p className="font-mono text-xs text-slate-600 tabular-nums">
                        {admin.localPhone} · {admin.internationalDisplay}
                      </p>
                    </div>

                    <a
                      href={admin.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center gap-2 bg-[#102A43] hover:bg-[#071A2B] text-white border border-[#D8B54A]/60 font-bold text-xs px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
                      <span>CHAT ON WHATSAPP</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#D8B54A] shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
