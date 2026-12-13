import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { ADMIN_CONTACTS, BOOKING_OFFICERS, BUSINESS_EMAIL } from '../data/dondoData';
import { WhatsAppUsButton } from './WhatsAppUsButton';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Administration Contacts */}
        <div>
          <div className="max-w-3xl space-y-3 mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
              Administration Contacts
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
              style={{ textWrap: 'balance' }}
            >
              Speak directly with DONDO TRANSPORTERS Administration.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              For executive oversight, route inquiries, and transport coordination, reach our
              Administration team directly by call or WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ADMIN_CONTACTS.map((admin) => (
              <article
                key={admin.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
                    {admin.designation}
                  </p>

                  <h3 className="font-display text-2xl font-bold text-[#102A43]">
                    {admin.name}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{admin.responsibility}</p>

                  <div className="pt-3 border-t border-slate-200 space-y-1">
                    <p className="font-mono text-lg font-bold text-[#102A43] tabular-nums">
                      {admin.localPhone}
                    </p>
                    <p className="font-mono text-xs text-slate-500 tabular-nums">
                      {admin.internationalDisplay}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={admin.telHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#102A43] hover:bg-[#071A2B] text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <a
                    href={admin.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#FBF5E0] hover:bg-[#D8B54A]/30 text-[#071A2B] border border-[#D8B54A]/60 font-semibold text-sm px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#102A43] shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dedicated Booking Officers Section */}
        <div id="booking-officers" className="pt-12 border-t border-slate-200">
          <div className="max-w-3xl space-y-3 mb-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
              BOOKING OFFICERS
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#102A43]"
              style={{ textWrap: 'balance' }}
            >
              Direct Passenger Booking Officers
            </h3>
            <p className="text-base text-slate-600 leading-relaxed">
              For seat reservations, boarding assistance, and passenger travel bookings, contact our
              dedicated Booking Officers directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BOOKING_OFFICERS.map((officer) => (
              <article
                key={officer.id}
                className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
                    Booking Officer · {officer.designation}
                  </p>

                  <h4 className="font-display text-2xl font-bold text-[#102A43]">
                    {officer.name}{' '}
                    <span className="text-lg font-semibold text-slate-600">
                      ({officer.designation})
                    </span>
                  </h4>

                  <div className="pt-3 border-t border-slate-200 space-y-1">
                    <p className="font-mono text-lg font-bold text-[#102A43] tabular-nums">
                      {officer.localPhone}
                    </p>
                    <p className="font-mono text-xs text-slate-500 tabular-nums">
                      {officer.internationalDisplay}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={officer.telHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#102A43] hover:bg-[#071A2B] text-white font-semibold text-sm px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <a
                    href={officer.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#FBF5E0] hover:bg-[#D8B54A]/30 text-[#071A2B] border border-[#D8B54A]/60 font-semibold text-sm px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <MessageCircle className="w-4 h-4 text-[#102A43] shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Lower Homepage WHATSAPP US & Email Strip */}
        <div className="bg-[#102A43] text-white rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A]">
              Direct Support & Administration Desk
            </p>
            <p className="font-display text-lg sm:text-xl font-bold text-white break-all">
              {BUSINESS_EMAIL}
            </p>
            <p className="text-xs text-slate-300">
              Start an instant WhatsApp conversation with DONDO Administration or email us directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <WhatsAppUsButton variant="contact" />

            <a
              href={`mailto:${BUSINESS_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 bg-[#071A2B] hover:bg-[#1B3B5A] text-white border border-white/25 font-semibold text-sm px-5 py-3.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[46px]"
            >
              <Mail className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
              <span>Email Administration</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
