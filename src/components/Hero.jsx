import React from 'react';
import { ArrowRight, MessageCircle, Play, ShieldCheck } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { buildWhatsAppUrl } from '../data/products';

export default function Hero({ lang, onOpenVideo }) {
  const t = UI_TEXT[lang];

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-agro-900 via-agro-800 to-agro-700 text-white"
    >
      {/* Subtle decorative pattern */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 80%, #fbbf24 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-harvest-400 text-xs sm:text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t.heroBadge}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              {t.heroTitle}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-agro-100 max-w-2xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-harvest-500 hover:bg-harvest-600 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-black/20 transition-all"
              >
                <span>{t.browseCatalog}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={buildWhatsAppUrl(null, lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm sm:text-base shadow-lg shadow-black/20 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappExpert}</span>
              </a>

              <button
                type="button"
                onClick={onOpenVideo}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-sm sm:text-base transition-all"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{t.watchDemo}</span>
              </button>
            </div>
          </div>

          {/* Right Featured Showcase */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-2xl border border-white/20 text-slate-900">
              <div className="relative rounded-xl overflow-hidden bg-slate-100 aspect-[4/3]">
                <img
                  src="/images/ksr-sidetokri.jpeg"
                  alt="KSR Side Tokri Multicrop Thresher"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-agro-800/90 text-white text-xs font-bold">
                  KSR-GNT-THR-SDTK
                </div>
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                  <div className="text-xs font-semibold text-harvest-400 uppercase tracking-wider">
                    {lang === 'te' ? 'ప్రత్యేక మోడల్' : 'Flagship Machine'}
                  </div>
                  <div className="text-base sm:text-lg font-bold">
                    {lang === 'te' ? 'KSR సైడ్ టోక్రి మల్టీక్రాప్ థ్రెషర్' : 'KSR Side Tokri Multicrop Thresher'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-white/15">
          {t.trustStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10"
            >
              <div className="text-lg sm:text-2xl font-extrabold text-harvest-400">{stat.value}</div>
              <div className="text-xs sm:text-sm text-agro-100 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
