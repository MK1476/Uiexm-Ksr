import React from 'react';
import { MessageCircle, Info, Gauge, Tractor } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { buildWhatsAppUrl } from '../data/products';

export default function ProductCard({ product, lang, onSelect }) {
  const t = UI_TEXT[lang];

  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-agro-300 transition-all flex flex-col overflow-hidden group">
      {/* Image */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left"
      >
        <img
          src={product.image}
          alt={product.name[lang]}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-harvest-500 text-slate-950 text-[11px] font-extrabold shadow-sm">
            {product.badge[lang]}
          </span>
        )}
        <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/75 text-white text-[10px] font-mono">
          {product.code}
        </span>
      </button>

      {/* Body */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left"
        >
          <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-agro-700 transition-colors">
            {product.name[lang]}
          </h3>
        </button>

        <p className="text-xs sm:text-sm text-slate-600 mt-1.5 line-clamp-2 flex-1">
          {product.shortDesc[lang]}
        </p>

        {product.price && (
          <div className="mt-2 inline-flex items-center self-start px-2.5 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-xs sm:text-sm">
            {product.price}
          </div>
        )}

        {/* Quick Specs */}
        <div className="grid grid-cols-1 gap-1 mt-3 pt-2.5 border-t border-slate-100 text-[11px] sm:text-xs text-slate-700">
          <div className="flex items-center gap-1.5 min-w-0">
            <Tractor className="w-3.5 h-3.5 text-agro-700 shrink-0" />
            <span className="truncate">{product.tractorHp[lang]}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Gauge className="w-3.5 h-3.5 text-harvest-600 shrink-0" />
            <span className="truncate">{product.outputCapacity[lang]}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-3.5 flex flex-col gap-2">
          <a
            href={buildWhatsAppUrl(product, lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span className="truncate">{t.askOnWhatsapp}</span>
          </a>

          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap"
          >
            <Info className="w-3.5 h-3.5 shrink-0" />
            <span>{t.viewSpecs}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
