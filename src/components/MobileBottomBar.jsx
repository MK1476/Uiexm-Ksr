import React from 'react';
import { Phone, MessageCircle, Instagram, Youtube } from 'lucide-react';
import { BUSINESS_INFO, UI_TEXT } from '../data/translations';
import { buildWhatsAppUrl } from '../data/products';

export default function MobileBottomBar({ lang }) {
  const t = UI_TEXT[lang];

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-3 py-2">
      <div className="flex items-center gap-2">
        <a
          href={`tel:${BUSINESS_INFO.phones[0].raw}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-agro-800 text-white font-bold text-xs"
        >
          <Phone className="w-4 h-4" />
          <span>{t.mobileCall}</span>
        </a>

        <a
          href={buildWhatsAppUrl(null, lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs shadow-sm"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{t.mobileWhatsapp}</span>
        </a>

        <a
          href={BUSINESS_INFO.youtube}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="KSR Agro YouTube"
          className="w-11 h-10 shrink-0 flex items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-sm"
        >
          <Youtube className="w-5 h-5" />
        </a>

        <a
          href={BUSINESS_INFO.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="KSR Agro Instagram"
          className="w-11 h-10 shrink-0 flex items-center justify-center rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm"
        >
          <Instagram className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
