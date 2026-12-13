import React, { useState } from 'react';
import { ArrowLeftRight, MapPin } from 'lucide-react';
import { ROUTE_STOPS, type RouteStop } from '../data/dondoData';

type Direction = 'northbound' | 'southbound';

export const RoutesSection: React.FC = () => {
  const [direction, setDirection] = useState<Direction>('northbound');
  const [selectedStopOrder, setSelectedStopOrder] = useState<number>(1);

  const orderedStops: RouteStop[] =
    direction === 'northbound' ? ROUTE_STOPS : [...ROUTE_STOPS].reverse();

  const activeStop =
    ROUTE_STOPS.find((s) => s.order === selectedStopOrder) || ROUTE_STOPS[0];

  return (
    <section id="routes" className="bg-white py-16 sm:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Direction Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
              Routes & Intermediate Destinations
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
              style={{ textWrap: 'balance' }}
            >
              LIRA ↔ ELEGU Corridor Map
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Travel northbound from Lira to Elegu or southbound from Elegu to Lira across eight
              verified corridor points. Select any town on the map to view stop details.
            </p>
          </div>

          <div
            role="group"
            aria-label="Route travel direction"
            className="inline-flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setDirection('northbound')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap min-h-[40px] ${
                direction === 'northbound'
                  ? 'bg-[#102A43] text-white'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              Lira → Elegu
            </button>
            <button
              type="button"
              onClick={() => setDirection('southbound')}
              className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap min-h-[40px] ${
                direction === 'southbound'
                  ? 'bg-[#102A43] text-white'
                  : 'text-slate-600 hover:text-[#102A43]'
              }`}
            >
              Elegu → Lira
            </button>
          </div>
        </div>

        {/* Interactive Corridor Diagram + Active Stop Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Interactive SVG Map */}
          <div className="lg:col-span-7 bg-[#071A2B] rounded-xl p-6 sm:p-8 text-white flex flex-col justify-between border border-[#1B3B5A]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#D8B54A]">
                  Interactive Corridor Visualization
                </p>
                <p className="text-base font-semibold text-white mt-0.5">
                  {direction === 'northbound'
                    ? 'Lira to Elegu (Stops 1 → 8)'
                    : 'Elegu to Lira (Stops 8 → 1)'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setDirection((d) => (d === 'northbound' ? 'southbound' : 'northbound'))
                }
                className="inline-flex items-center gap-2 text-xs font-medium text-[#FBF5E0] bg-[#102A43] hover:bg-[#1B3B5A] border border-white/15 px-3.5 py-2 rounded-lg transition-colors min-h-[38px]"
              >
                <ArrowLeftRight className="w-3.5 h-3.5 text-[#D8B54A]" aria-hidden="true" />
                <span>Reverse Direction</span>
              </button>
            </div>

            {/* Interactive SVG Corridor Path */}
            <div className="w-full overflow-x-auto py-2">
              <svg
                viewBox="0 0 760 210"
                className="w-full min-w-[540px] h-auto"
                role="img"
                aria-label="Interactive Lira to Elegu route corridor diagram"
              >
                {/* Highway Corridor Track */}
                <path
                  d="M52 105 C 160 65, 250 145, 380 105 C 500 65, 610 145, 708 105"
                  fill="none"
                  stroke="#1B3B5A"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path
                  d="M52 105 C 160 65, 250 145, 380 105 C 500 65, 610 145, 708 105"
                  fill="none"
                  stroke="#D8B54A"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                {orderedStops.map((stop, idx) => {
                  const x = 52 + idx * 93.7;
                  const yPositions = [105, 89, 98, 120, 105, 89, 117, 105];
                  const y = yPositions[idx];
                  const isActive = stop.order === activeStop.order;
                  const isEndpoint = stop.order === 1 || stop.order === 8;

                  return (
                    <g
                      key={stop.order}
                      onClick={() => setSelectedStopOrder(stop.order)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${stop.name}, stop ${stop.order}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedStopOrder(stop.order);
                        }
                      }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 22 : 16}
                        fill="transparent"
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={isActive ? 13 : isEndpoint ? 10 : 8}
                        fill={isActive ? '#D8B54A' : '#102A43'}
                        stroke={isActive ? '#FBF5E0' : '#D8B54A'}
                        strokeWidth={isActive ? 3 : 2}
                      />
                      <text
                        x={x}
                        y={y - 22}
                        textAnchor="middle"
                        fill={isActive ? '#D8B54A' : '#94A3B8'}
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        0{stop.order}
                      </text>
                      <text
                        x={x}
                        y={y + 32}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#E2E8F0'}
                        fontSize={isActive ? '14' : '12'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                        fontWeight={isActive ? '700' : '500'}
                      >
                        {stop.name}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="pt-5 mt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-300">
              <span>
                Click any stop node to inspect intermediate boarding & drop-off details.
              </span>
              <span className="font-mono text-[#D8B54A]">
                8 Official Corridor Destinations
              </span>
            </div>
          </div>

          {/* Right Stop List & Details Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <p className="font-mono text-xs text-[#C29D32] font-semibold">
                    Stop 0{activeStop.order} · {activeStop.role}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#102A43] mt-0.5">
                    {activeStop.name}
                  </h3>
                </div>
                <MapPin className="w-6 h-6 text-[#102A43] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mt-4">{activeStop.summary}</p>
            </div>

            {/* All 8 Stops Interactive Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Route Sequence ({direction === 'northbound' ? 'Lira → Elegu' : 'Elegu → Lira'})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
                {orderedStops.map((stop) => {
                  const selected = stop.order === activeStop.order;
                  return (
                    <button
                      key={stop.order}
                      type="button"
                      onClick={() => setSelectedStopOrder(stop.order)}
                      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-left text-sm transition-colors border min-h-[42px] ${
                        selected
                          ? 'bg-[#102A43] text-white border-[#102A43] font-semibold'
                          : 'bg-white text-[#102A43] border-slate-200 hover:border-[#102A43]/40'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          selected ? 'text-[#D8B54A]' : 'text-slate-400'
                        }`}
                      >
                        0{stop.order}
                      </span>
                      <span className="truncate">{stop.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#FBF5E0] border border-[#D8B54A]/40 rounded-lg p-4 text-xs text-[#102A43] leading-relaxed">
              <strong>Custom Pickup & Drop-Off Locations:</strong> Beyond these eight main stops,
              the DONDO TRANSPORTER Android application allows customers to specify other pickup and
              drop-off locations when submitting a booking. For current departure confirmation,
              contact DONDO administrators directly.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
