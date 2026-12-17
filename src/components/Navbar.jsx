import React from 'react';
import { Phone, Search, X, MessageCircle, Globe, Instagram, Youtube } from 'lucide-react';
import { BUSINESS_INFO, UI_TEXT } from '../data/translations';
import { buildWhatsAppUrl } from '../data/products';

export default function Navbar({ lang, setLang, searchQuery, setSearchQuery }) {
  const t = UI_TEXT[lang];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
      {/* Top Trust Strip */}
      <div className="bg-agro-800 text-white text-[11px] sm:text-xs py-1.5 px-3 text-center font-medium tracking-wide">
        {t.topNotice}
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2.5 shrink-0 group">
          <img
            src="/images/ksrlogo.jpeg"
            alt="KSR Agro Logo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-agro-200 shadow-sm"
          />
          <div>
            <div className="text-base sm:text-lg font-extrabold text-agro-900 leading-tight group-hover:text-agro-700 transition-colors">
              {BUSINESS_INFO.name[lang]}
            </div>
            <div className="text-[11px] text-slate-500 font-medium hidden sm:block">
              {BUSINESS_INFO.legalName[lang]}
            </div>
          </div>
        </a>

        {/* Desktop Search */}
        <div className="order-3 md:order-2 w-full md:w-auto md:flex-1 md:max-w-md">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim()) {
                  const el = document.getElementById('catalog');
                  if (el && window.scrollY < 200) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-9 py-2 text-sm bg-slate-50 border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-agro-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Actions: Language Toggle + Call + WhatsApp */}
        <div className="order-2 md:order-3 flex items-center gap-2 shrink-0">
          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-agro-600 bg-agro-50 text-agro-900 font-bold text-xs sm:text-sm hover:bg-agro-100 transition-colors"
            title="Switch Language / భాష మార్చండి"
          >
            <Globe className="w-3.5 h-3.5 text-agro-700" />
            <span>{lang === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>

          {/* Desktop Call */}
          <a
            href={`tel:${BUSINESS_INFO.phones[0].raw}`}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-300 bg-white text-slate-800 font-semibold text-xs sm:text-sm hover:bg-slate-50 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-agro-700" />
            <span>{BUSINESS_INFO.phones[0].display}</span>
          </a>

          {/* Desktop WhatsApp */}
          <a
            href={buildWhatsAppUrl(null, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t.whatsappUs}</span>
          </a>

          {/* Social Quick Buttons */}
          <a
            href={BUSINESS_INFO.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KSR Agro YouTube"
            title="YouTube"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FF0000] hover:bg-[#cc0000] text-white shadow-sm transition-colors"
          >
            <Youtube className="w-4 h-4" />
          </a>

          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="KSR Agro Instagram"
            title="Instagram"
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white shadow-sm transition-opacity"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Quick Navigation Strip */}
      <nav className="bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 flex items-center gap-5 overflow-x-auto no-scrollbar py-2 text-xs sm:text-sm font-semibold text-slate-700">
          <a href="#top" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.home}
          </a>
          <a href="#catalog" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.products}
          </a>
          <a href="#crops" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.crops}
          </a>
          <a href="#spare-parts" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.spareParts}
          </a>
          <a href="#about" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.about}
          </a>
          <a href="#contact" className="whitespace-nowrap hover:text-agro-700 transition-colors">
            {t.nav.contact}
          </a>
        </div>
      </nav>
    </header>
  );
}
