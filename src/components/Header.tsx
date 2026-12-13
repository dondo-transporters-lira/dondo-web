import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { OFFICIAL_APK } from '../data/dondoData';
import { DondoLogo } from './DondoLogo';
import { ShareDondoButton } from './ShareDondoButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Fleet', href: '#fleet' },
  { label: 'Routes', href: '#routes' },
  { label: 'Services', href: '#services' },
  { label: 'Android App', href: '#android-app' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#071A2B]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        <a
          href="#home"
          className="inline-flex items-center shrink-0 focus-visible:outline-[#D8B54A]"
          aria-label="DONDO TRANSPORTERS Home"
        >
          <DondoLogo variant="light" size="sm" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium text-[#FBF5E0]/85 hover:text-[#D8B54A] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D8B54A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <ShareDondoButton variant="header" />

          <a
            href={OFFICIAL_APK.downloadUrl}
            download={OFFICIAL_APK.filename}
            className="hidden sm:inline-flex items-center gap-2 bg-[#D8B54A] hover:bg-[#e3c35e] text-[#071A2B] font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download App</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#FBF5E0] hover:bg-white/10 transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#071A2B] border-t border-white/10 px-4 py-4 space-y-1"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-[#FBF5E0] hover:bg-white/10 hover:text-[#D8B54A] transition-colors min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-white/10 space-y-2.5">
            <ShareDondoButton variant="header-mobile" />
            <a
              href={OFFICIAL_APK.downloadUrl}
              download={OFFICIAL_APK.filename}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#D8B54A] text-[#071A2B] font-bold text-sm px-4 py-3 rounded-lg min-h-[46px]"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>DOWNLOAD ANDROID APP (v{OFFICIAL_APK.version})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
