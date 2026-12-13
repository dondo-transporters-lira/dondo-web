import React, { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { FLEET_VEHICLES, type FleetVehicle } from '../data/dondoData';

interface LightboxState {
  vehicle: FleetVehicle;
  photoIndex: number;
}

const PendingPhotoTile: React.FC<{
  registration: string;
  label: string;
}> = ({ registration, label }) => (
  <div className="w-full h-full bg-[#071A2B] flex flex-col items-center justify-center p-4 text-center select-none">
    <svg
      viewBox="0 0 240 120"
      className="w-28 h-auto mb-2.5 opacity-80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M28 76V46C28 37 35 30 44 30H182C193 30 203 37 210 47L222 64C224 67 225 71 225 75V82C225 85 223 87 220 87H205M28 76H22C20 76 18 78 18 80V84C18 86 20 87 22 87H45M73 87H178"
        stroke="#FBF5E0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="59" cy="88" r="13" fill="#071A2B" stroke="#D8B54A" strokeWidth="2" />
      <circle cx="192" cy="88" r="13" fill="#071A2B" stroke="#D8B54A" strokeWidth="2" />
    </svg>
    <span className="font-mono text-xs font-bold tracking-wider text-[#FBF5E0] border border-[#D8B54A]/50 bg-[#102A43] px-2.5 py-1 rounded">
      {registration}
    </span>
    <span className="mt-2 text-[11px] text-slate-300">{label} · Photo Pending</span>
  </div>
);

export const FleetSection: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <section id="fleet" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
            Official Vehicle Fleet
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
            style={{ textWrap: 'balance' }}
          >
            Three dedicated Toyota HiAce passenger coaches on the Lira–Elegu corridor.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every vehicle in the DONDO TRANSPORTERS fleet is registered and tracked by its official
            Uganda plate number and fleet name. Recorded vehicle seating capacity is 14 passengers
            per coach.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {FLEET_VEHICLES.map((vehicle) => {
            const isDualPhotoLayout = vehicle.galleryPhotos.length > 1;

            return (
              <article
                key={vehicle.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#102A43]/40"
              >
                <div>
                  {/* Consistent Vehicle Identity Header */}
                  <div className="px-5 py-4 bg-[#102A43] text-white border-b border-white/10">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#D8B54A] tabular-nums">
                      <span className="font-semibold">{vehicle.registration}</span>
                      <span>{vehicle.model}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white mt-1">
                      {vehicle.fleetName} — {vehicle.registration}
                    </h3>
                  </div>

                  {/* Simultaneous Front & Rear Photo Bay (No Switching Required) */}
                  <div className="p-4 bg-[#071A2B] border-b border-slate-200">
                    <div
                      className={`grid gap-3 ${
                        isDualPhotoLayout ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {vehicle.galleryPhotos.map((photo, idx) => (
                        <div
                          key={`${vehicle.id}-${photo.label}`}
                          className="flex flex-col rounded-lg overflow-hidden border border-white/15 bg-[#071A2B]"
                        >
                          <div className="px-3 py-1.5 bg-[#102A43] border-b border-white/10 flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono font-semibold tracking-wider text-[#D8B54A]">
                              {photo.label}
                            </span>
                            {photo.src && (
                              <button
                                type="button"
                                onClick={() => setLightbox({ vehicle, photoIndex: idx })}
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FBF5E0] hover:text-[#D8B54A] transition-colors"
                                aria-label={`View ${vehicle.registration} ${photo.label} full screen`}
                              >
                                <Expand className="w-3 h-3" aria-hidden="true" />
                                <span>Full Screen</span>
                              </button>
                            )}
                          </div>

                          <div
                            className={`relative w-full bg-[#071A2B] ${
                              isDualPhotoLayout ? 'aspect-[3/4]' : 'aspect-[4/3]'
                            }`}
                          >
                            {photo.src ? (
                              <button
                                type="button"
                                onClick={() => setLightbox({ vehicle, photoIndex: idx })}
                                className="w-full h-full block focus-visible:outline-[#D8B54A] cursor-zoom-in"
                                aria-label={`Open full screen ${vehicle.registration} ${photo.label}`}
                              >
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  className="w-full h-full object-contain"
                                />
                              </button>
                            ) : (
                              <PendingPhotoTile
                                registration={vehicle.registration}
                                label={photo.label}
                              />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="p-6">
                    <p className="text-sm text-slate-600 leading-relaxed">{vehicle.summary}</p>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#FBF5E0]/55 border-t border-slate-200 flex items-center justify-between text-xs text-[#102A43]">
                  <span className="font-medium">Recorded vehicle capacity</span>
                  <span className="font-mono font-semibold tabular-nums">
                    {vehicle.recordedCapacity} passengers
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Vehicle Inspection Modal */}
      {lightbox && (() => {
        const { vehicle, photoIndex } = lightbox;
        const activePhoto = vehicle.galleryPhotos[photoIndex] ?? vehicle.galleryPhotos[0];
        const uploadedPhotos = vehicle.galleryPhotos.filter((p) => Boolean(p.src));

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicle.registration} ${vehicle.fleetName} ${activePhoto.label} Viewer`}
            className="fixed inset-0 z-50 bg-[#071A2B]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <div
              className="bg-white rounded-xl max-w-3xl w-full overflow-hidden border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 bg-[#102A43] text-white">
                <div>
                  <p className="text-xs font-mono text-[#D8B54A]">
                    {vehicle.registration} · {vehicle.model} · {activePhoto.label}
                  </p>
                  <h3 className="font-display text-lg font-bold">
                    DONDO Fleet: {vehicle.fleetName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                  aria-label="Close vehicle viewer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#071A2B] flex items-center justify-center max-h-[68vh] overflow-hidden p-2">
                {activePhoto.src ? (
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[64vh] w-auto object-contain"
                  />
                ) : (
                  <div className="w-full py-12">
                    <PendingPhotoTile
                      registration={vehicle.registration}
                      label={activePhoto.label}
                    />
                  </div>
                )}
              </div>

              {uploadedPhotos.length > 1 && (
                <div className="px-6 py-3 bg-[#102A43]/95 border-t border-white/10 flex items-center justify-center gap-3">
                  {vehicle.galleryPhotos.map((photo, idx) =>
                    photo.src ? (
                      <button
                        key={photo.label}
                        type="button"
                        onClick={() => setLightbox({ vehicle, photoIndex: idx })}
                        className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[36px] ${
                          idx === photoIndex
                            ? 'bg-[#D8B54A] text-[#071A2B]'
                            : 'bg-white/10 text-[#FBF5E0] hover:bg-white/20'
                        }`}
                      >
                        {photo.label}
                      </button>
                    ) : null
                  )}
                </div>
              )}

              <div className="p-6 space-y-3 bg-white">
                <p className="text-sm text-slate-700 leading-relaxed">{vehicle.summary}</p>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-200 text-xs text-slate-600">
                  <span>
                    Recorded vehicle capacity:{' '}
                    <strong className="text-[#102A43] font-mono tabular-nums">
                      {vehicle.recordedCapacity} passengers
                    </strong>
                  </span>
                  <span>
                    Viewing: <strong className="text-[#102A43]">{activePhoto.label}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
