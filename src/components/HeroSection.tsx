import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  OFFICIAL_LOGO,
  ROUTE_STOPS,
  UPLOADED_UA146EF_IMAGE,
} from '../data/dondoData';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative bg-[#071A2B] text-white overflow-hidden border-b border-[#1B3B5A]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Primary Narrative & Action Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={OFFICIAL_LOGO.src}
                  alt={OFFICIAL_LOGO.alt}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-20 sm:h-20 aspect-square object-contain rounded-xl bg-white/95 p-1 border border-[#D8B54A]/60 shadow-sm shrink-0"
                />
                <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#D8B54A]">
                  Uganda Passenger Transport · Lira – Elegu Corridor
                </p>
              </div>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                YOUR JOURNEY, OUR COMMITMENT.
              </h1>

              <p className="text-lg sm:text-xl font-medium text-[#FBF5E0] tracking-tight">
                We travel from Lira to Elegu and Vice Versa.
              </p>

              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                DONDO TRANSPORTERS provides reliable passenger road transport between Lira and the
                Elegu border corridor in Uganda. Plan your trip along eight corridor destinations,
                connect directly with our administrators, and book seamlessly using the official
                DONDO TRANSPORTER Android application.
              </p>
            </div>

            {/* Action Cluster: WhatsApp Us & Explore Our Fleet */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
              <a
                href="https://wa.me/256772875500"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#102A43] hover:bg-[#1B3B5A] text-white border border-white/20 font-semibold text-sm sm:text-base px-5 py-3.5 rounded-lg transition-colors duration-150 whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-[#D8B54A] shrink-0" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="#fleet"
                className="inline-flex items-center justify-center gap-2 text-[#FBF5E0] hover:text-[#D8B54A] font-semibold text-sm sm:text-base px-3 py-3.5 transition-colors duration-150 whitespace-nowrap min-h-[48px]"
              >
                <span>Explore Our Fleet</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Corridor Strip */}
            <div className="pt-6 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A]">
                  Principal Corridor Sequence
                </span>
                <a
                  href="#routes"
                  className="text-xs font-medium text-[#FBF5E0]/80 hover:text-[#D8B54A] transition-colors"
                >
                  View interactive route map →
                </a>
              </div>
              <p className="text-sm text-[#FBF5E0]/90 leading-relaxed">
                {ROUTE_STOPS.map((stop, idx) => (
                  <React.Fragment key={stop.name}>
                    <span className="font-medium text-white">{stop.name}</span>
                    {idx < ROUTE_STOPS.length - 1 && (
                      <span className="mx-2 text-[#D8B54A]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>

          {/* Right Column: Official Fleet Photography */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden border border-white/15 bg-[#102A43]">
              <img
                src={UPLOADED_UA146EF_IMAGE}
                alt="DONDO TRANSPORTERS Toyota HiAce Commuter UA 146EF serving the Lira to Elegu corridor"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071A2B] via-[#071A2B]/35 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 space-y-1.5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#D8B54A]">
                  UA 146EF · Toyota HiAce Commuter
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  Active Fleet on the Lira – Elegu Border Route
                </p>
                <p className="text-xs text-slate-200">
                  Official DONDO fleet photography · Recorded vehicle capacity: 14 passengers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
