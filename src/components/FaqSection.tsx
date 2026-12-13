import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/dondoData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section id="faq" className="bg-[#F8FAFC] py-16 sm:py-24 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 mb-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C29D32]">
            Frequently Asked Questions
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]"
            style={{ textWrap: 'balance' }}
          >
            Common questions about traveling and using the Android app.
          </h2>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors min-h-[56px]"
                >
                  <span className="font-display text-base font-semibold text-[#102A43]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#102A43] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
