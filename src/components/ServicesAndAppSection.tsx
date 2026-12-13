import React from 'react';
import {
  CheckCircle2,
  Download,
  ShieldAlert,
  Wifi,
} from 'lucide-react';
import { OFFICIAL_APK, OFFICIAL_LOGO } from '../data/dondoData';

const SERVICES = [
  {
    num: '01.',
    title: 'Corridor Passenger Transportation',
    description:
      'Scheduled road passenger travel operating between Lira and Elegu in both directions, serving intermediate communities along the highway.',
  },
  {
    num: '02.',
    title: 'Android Application Passenger Booking',
    description:
      'Customers register and submit passenger bookings directly through the DONDO TRANSPORTER Android app, selecting pickup and drop-off points.',
  },
  {
    num: '03.',
    title: 'Passenger-Count Fare Selection',
    description:
      'In-app fare selection scales transparently according to the number of passengers included in your booking request (app booking validation supports up to 18 passengers per submission).',
  },
  {
    num: '04.',
    title: 'Booking Details & Digital Receipt Previews',
    description:
      'Review recorded trip details and digital receipt previews directly on your mobile device without paper guesswork.',
  },
  {
    num: '05.',
    title: 'Customer Booking & Payment-Status Visibility',
    description:
      'Track your active booking records and payment confirmation status anytime with online synchronization.',
  },
];

const CUSTOMER_CAPABILITIES = [
  'Customer account registration and secure sign-in',
  'Passenger booking with custom pickup & drop-off selection',
  'Fare selection calculated by passenger numbers',
  'Full booking summary & digital receipt previews',
  'Live booking and payment-status visibility',
];

const INSTALL_STEPS = [
  {
    step: '1',
    title: 'Download the Official APK',
    detail: `Tap "DOWNLOAD ANDROID APP" to save ${OFFICIAL_APK.filename} (${OFFICIAL_APK.sizeLabel}) directly onto your Android phone.`,
  },
  {
    step: '2',
    title: 'Allow Unknown Apps Permission',
    detail:
      'Because this release is distributed directly outside Google Play, Android will ask permission to "Install unknown apps" for your browser or file manager. Allow it for this installation.',
  },
  {
    step: '3',
    title: 'Install & Sign In Online',
    detail:
      'Tap Install, open DONDO TRANSPORTER, and connect to mobile data or Wi-Fi to register and submit bookings.',
  },
];

export const ServicesAndAppSection: React.FC = () => {
  return (
    <>
      {/* Transport Services Section */}
      <section id="services" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
              Transport Services
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
              style={{ textWrap: 'balance' }}
            >
              Passenger booking and corridor travel designed for clarity.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Every service offered by DONDO TRANSPORTERS is backed by our three active Toyota HiAce
              coaches and managed cleanly through the DONDO TRANSPORTER mobile platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <div
                key={service.num}
                className={`bg-white border border-slate-200 rounded-xl p-6 space-y-3 ${
                  idx === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                <p className="font-mono text-xs font-semibold text-[#C29D32]">{service.num}</p>
                <h3 className="font-display text-xl font-bold text-[#102A43]">{service.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Android App & APK Download Section */}
      <section id="android-app" className="bg-[#071A2B] text-white py-16 sm:py-24 border-b border-[#1B3B5A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            {/* Left App Identity & Download Action */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D8B54A]">
                  Official Android Application
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
                  style={{ textWrap: 'balance' }}
                >
                  DONDO TRANSPORTER for Android
                </h2>
                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Built natively with Kotlin, Jetpack Compose, MVVM architecture, and Supabase cloud
                  operations, the DONDO TRANSPORTER app connects customers directly to our Lira–Elegu
                  passenger booking workflow.
                </p>
              </div>

              {/* Technical Spec Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-white/10 py-6">
                <div>
                  <p className="text-xs text-slate-400">Version</p>
                  <p className="font-mono text-sm font-semibold text-white tabular-nums mt-0.5">
                    {OFFICIAL_APK.version} (Code {OFFICIAL_APK.versionCode})
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Minimum OS</p>
                  <p className="font-mono text-sm font-semibold text-white mt-0.5">
                    {OFFICIAL_APK.minAndroid}
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-xs text-slate-400">Package ID</p>
                  <p className="font-mono text-xs sm:text-sm font-semibold text-[#D8B54A] break-all mt-0.5">
                    {OFFICIAL_APK.packageName}
                  </p>
                </div>
              </div>

              {/* Official APK Download Box */}
              <div className="bg-[#102A43] border border-[#D8B54A]/40 rounded-xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={OFFICIAL_LOGO.src}
                      alt={OFFICIAL_LOGO.alt}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 aspect-square object-contain rounded-xl bg-white/95 p-0.5 border border-[#D8B54A]/50 shrink-0"
                    />
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {OFFICIAL_APK.appName} v{OFFICIAL_APK.version}
                      </p>
                      <p className="font-mono text-xs text-slate-300 mt-0.5">
                        {OFFICIAL_APK.filename} · {OFFICIAL_APK.sizeLabel}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={OFFICIAL_APK.downloadUrl}
                  download={OFFICIAL_APK.filename}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#D8B54A] hover:bg-[#e5c560] text-[#071A2B] font-bold text-base px-7 py-4 rounded-lg transition-colors duration-150 min-h-[52px]"
                >
                  <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>DOWNLOAD ANDROID APP</span>
                </a>

                <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#D8B54A] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    Security reminder: Only install the official{' '}
                    <span className="font-mono text-white">{OFFICIAL_APK.filename}</span> package
                    downloaded directly from DONDO TRANSPORTERS.
                  </span>
                </p>
              </div>
            </div>

            {/* Right Capabilities & Connectivity Column */}
            <div className="lg:col-span-5 bg-[#102A43] border border-white/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold text-white">
                  Customer App Capabilities
                </h3>
                <ul className="space-y-3">
                  {CUSTOMER_CAPABILITIES.map((cap) => (
                    <li key={cap} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2
                        className="w-4 h-4 text-[#D8B54A] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex items-start gap-3">
                  <Wifi className="w-5 h-5 text-[#D8B54A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-white">
                      Internet Connectivity Required
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed mt-1">
                      Because the app performs online customer authentication and real-time booking
                      operations via Supabase, an active mobile data or Wi-Fi connection is required.
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed bg-[#071A2B]/70 rounded-lg p-3.5 border border-white/10">
                  <strong className="text-[#FBF5E0]">Customer vs. Internal Scope:</strong> Customer
                  accounts access registration, booking, fare selection, digital receipt previews,
                  and payment status. Internal staff and fleet management functions are restricted to
                  authorized company personnel.
                </p>
              </div>
            </div>
          </div>

          {/* Step-by-Step Sideload Installation Guide */}
          <div className="pt-10 border-t border-white/10">
            <h3 className="font-display text-xl font-bold text-white mb-6">
              How to Install an APK Downloaded Outside Google Play
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {INSTALL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#102A43]/70 border border-white/10 rounded-xl p-6 space-y-2"
                >
                  <p className="font-mono text-xs font-semibold text-[#D8B54A]">
                    Step 0{item.step}
                  </p>
                  <h4 className="font-display text-base font-bold text-white">{item.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
