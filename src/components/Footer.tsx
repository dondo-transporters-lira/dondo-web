import React from 'react';
import { Download, Mail, MessageCircle, Phone } from 'lucide-react';
import {
  ADMIN_CONTACTS,
  BOOKING_OFFICERS,
  BUSINESS_EMAIL,
  OFFICIAL_APK,
} from '../data/dondoData';
import { DondoLogo } from './DondoLogo';
import { ShareDondoButton } from './ShareDondoButton';
import { WhatsAppUsButton } from './WhatsAppUsButton';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#071A2B] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <DondoLogo variant="light" size="md" />
            <p className="text-sm font-medium text-[#FBF5E0]">
              WE TRAVEL FROM LIRA TO ELEGU AND VICE VERSA
            </p>
            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Passenger road transportation across Uganda’s Lira–Elegu corridor: Lira, Kamdini,
              Gulu, Pabo, Atiak, Adjumani, Nimule, and Elegu.
            </p>
            <div className="pt-2 flex flex-wrap items-start gap-3">
              <a
                href={OFFICIAL_APK.downloadUrl}
                download={OFFICIAL_APK.filename}
                className="inline-flex items-center justify-center gap-2 bg-[#D8B54A] hover:bg-[#e5c560] text-[#071A2B] font-bold text-xs px-4 py-2.5 rounded-lg transition-colors min-h-[40px] max-w-full"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>DOWNLOAD ANDROID APP (v{OFFICIAL_APK.version})</span>
              </a>
              <WhatsAppUsButton variant="footer" />
              <ShareDondoButton variant="footer" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#fleet" className="hover:text-white transition-colors">
                  Our Fleet
                </a>
              </li>
              <li>
                <a href="#routes" className="hover:text-white transition-colors">
                  Routes & Destinations
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Transport Services
                </a>
              </li>
              <li>
                <a href="#android-app" className="hover:text-white transition-colors">
                  Android App
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Administration & Booking Contacts */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A]">
              Administration Contacts
            </h3>
            <div className="space-y-3">
              {ADMIN_CONTACTS.map((admin) => (
                <div
                  key={admin.id}
                  className="flex flex-wrap items-center justify-between gap-2 text-sm border-b border-white/5 pb-2.5"
                >
                  <span className="text-slate-200 font-medium">
                    {admin.name} — {admin.designation}
                  </span>
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href={admin.telHref}
                      className="inline-flex items-center gap-1 text-[#FBF5E0] hover:text-[#D8B54A] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                      <span>{admin.localPhone}</span>
                    </a>
                    <a
                      href={admin.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FBF5E0] hover:text-[#D8B54A] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A] pt-1">
              Booking Officers
            </h3>
            <div className="space-y-2.5">
              {BOOKING_OFFICERS.map((officer) => (
                <div
                  key={officer.id}
                  className="flex flex-wrap items-center justify-between gap-2 text-sm border-b border-white/5 pb-2.5"
                >
                  <span className="text-slate-200 font-medium">
                    {officer.name} ({officer.designation})
                  </span>
                  <div className="flex items-center gap-4 font-mono text-xs">
                    <a
                      href={officer.telHref}
                      className="inline-flex items-center gap-1 text-[#FBF5E0] hover:text-[#D8B54A] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                      <span>{officer.localPhone}</span>
                    </a>
                    <a
                      href={officer.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#FBF5E0] hover:text-[#D8B54A] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
              <div className="pt-1">
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-[#D8B54A] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                  <span>{BUSINESS_EMAIL}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mandatory Copyright & Developer Attribution */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-300">
          <p className="font-semibold text-white">
            © DONDO TRANSPORTERS. All Rights Reserved.
          </p>
          <div className="space-y-1 md:text-right font-mono text-[11px] sm:text-xs text-[#FBF5E0]">
            <p className="font-semibold text-[#D8B54A]">
              DEVELOPED AND MANAGED BY SILVER DIGITAL SOLUTIONS LIRA
            </p>
            <p>
              EMAIL:{' '}
              <a
                href="mailto:silverdigitalsolutionslira@gmail.com"
                className="underline hover:text-[#D8B54A]"
              >
                silverdigitalsolutionslira@gmail.com
              </a>{' '}
              · TEL:{' '}
              <a href="tel:+256772875500" className="underline hover:text-[#D8B54A]">
                +256772875500
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
