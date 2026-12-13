import React from 'react';
import { UPLOADED_UA146EF_IMAGE } from '../data/dondoData';

const PILLARS = [
  {
    index: '01.',
    title: 'Lira – Elegu Corridor Focus',
    description:
      'Dedicated passenger operations connecting Lira and Elegu in both directions, serving Kamdini, Gulu, Pabo, Atiak, Adjumani, and Nimule along the way.',
  },
  {
    index: '02.',
    title: 'Identifiable Toyota HiAce Fleet',
    description:
      'Passengers travel aboard three named fleet coaches—SHARK (UA 047CJ), COMMUTER (UA 146EF), and DRONE (UBS 141D)—each recorded at 14-passenger vehicle capacity.',
  },
  {
    index: '03.',
    title: 'Direct Administrator Accountability',
    description:
      'Travelers can reach DONDO directors and the Transport Officer directly by telephone or WhatsApp for route guidance and travel inquiries.',
  },
  {
    index: '04.',
    title: 'Digital Transformation via Android App',
    description:
      'The DONDO TRANSPORTER Android application brings customer registration, fare selection by passenger count, booking management, and digital receipt previews to your phone.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Photographic Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#102A43] min-h-[360px] lg:flex-1">
              <img
                src={UPLOADED_UA146EF_IMAGE}
                alt="DONDO TRANSPORTERS vehicle UA 146EF prepared for passenger service between Lira and Elegu"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#071A2B]/85 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                <p className="text-xs font-mono text-[#D8B54A] uppercase tracking-wider">
                  Lira ↔ Elegu Passenger Service
                </p>
                <p className="text-sm font-medium text-[#FBF5E0] mt-1">
                  Built on real fleet accountability and direct passenger support in Uganda.
                </p>
              </div>
            </div>

            <div className="bg-[#FBF5E0] border border-[#D8B54A]/40 rounded-xl p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#102A43]/75 mb-1.5">
                Official Company Motto
              </p>
              <p className="font-display text-lg font-bold text-[#071A2B]">
                WE TRAVEL FROM LIRA TO ELEGU AND VICE VERSA
              </p>
            </div>
          </div>

          {/* Right Editorial Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-4 mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
                About DONDO TRANSPORTERS
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
                style={{ textWrap: 'balance' }}
              >
                Dependable passenger transport built around Northern Uganda’s Lira–Elegu route.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                DONDO TRANSPORTERS is a Ugandan passenger transport operator dedicated to moving
                travelers safely and reliably along the Lira–Elegu corridor and its intermediate
                communities. By pairing identifiable Toyota HiAce vehicles with the DONDO
                TRANSPORTER Android application, customers gain clear booking records, passenger-count
                fare selection, and direct communication with company leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 pt-6 border-t border-slate-200">
              {PILLARS.map((item) => (
                <div key={item.index} className="space-y-2">
                  <p className="font-mono text-xs font-semibold text-[#C29D32]">{item.index}</p>
                  <h3 className="font-display text-lg font-bold text-[#102A43]">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
