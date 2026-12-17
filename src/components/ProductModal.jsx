import React, { useState } from 'react';
import { X, MessageCircle, Phone, CheckCircle2, Tractor, Gauge, Tag } from 'lucide-react';
import { BUSINESS_INFO, UI_TEXT } from '../data/translations';
import { CROPS, buildWhatsAppUrl } from '../data/products';

export default function ProductModal({ product, lang, onClose }) {
  const [showAlt, setShowAlt] = useState(false);

  if (!product) return null;
  const t = UI_TEXT[lang];
  const activeImg = showAlt && product.altImage ? product.altImage : product.image;

  const matchedCrops = CROPS.filter((c) => product.crops.includes(c.id));

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
            <Tag className="w-3.5 h-3.5 text-agro-700" />
            <span>{product.code}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* Image Box */}
            <div className="space-y-2.5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                <img
                  src={activeImg}
                  alt={product.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.altImage && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAlt(false)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 ${
                      !showAlt ? 'border-agro-600' : 'border-slate-200 opacity-70'
                    }`}
                  >
                    <img src={product.image} alt="" className="w-full h-full object-cover" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAlt(true)}
                    className={`w-16 h-12 rounded-lg overflow-hidden border-2 ${
                      showAlt ? 'border-agro-600' : 'border-slate-200 opacity-70'
                    }`}
                  >
                    <img src={product.altImage} alt="" className="w-full h-full object-cover" />
                  </button>
                </div>
              )}
            </div>

            {/* Info Box */}
            <div className="space-y-4">
              {product.badge && (
                <span className="inline-block px-3 py-1 rounded-full bg-harvest-100 text-harvest-700 text-xs font-bold">
                  {product.badge[lang]}
                </span>
              )}
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                {product.name[lang]}
              </h2>
              {product.price && (
                <div className="inline-block px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-extrabold text-base sm:text-lg">
                  {product.price}
                </div>
              )}
              <p className="text-sm text-slate-600 leading-relaxed">{product.shortDesc[lang]}</p>

              {/* Spec Cards */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-agro-50 border border-agro-200 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-xs text-agro-800 font-semibold">
                    <Tractor className="w-4 h-4" />
                    <span>{t.tractorReq}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">{product.tractorHp[lang]}</div>
                </div>
                <div className="bg-harvest-50 border border-harvest-100 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-xs text-harvest-700 font-semibold">
                    <Gauge className="w-4 h-4" />
                    <span>{t.outputCap}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-1">{product.outputCapacity[lang]}</div>
                </div>
              </div>

              {/* Suitable Crops */}
              {matchedCrops.length > 0 && (
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    {t.suitableCrops}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {matchedCrops.map((crop) => (
                      <span
                        key={crop.id}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold"
                      >
                        <img src={crop.image} alt="" className="w-4 h-4 rounded-full object-cover" />
                        <span>{crop[lang]}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Features */}
          <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80">
            <h3 className="text-sm font-bold text-slate-900 mb-3">{t.keyFeatures}</h3>
            <ul className="space-y-2">
              {product.features[lang].map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-agro-600 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Footer */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              href={buildWhatsAppUrl(product, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-base shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{t.askOnWhatsapp}</span>
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phones[0].raw}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border-2 border-agro-700 text-agro-800 hover:bg-agro-50 font-bold text-base transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{BUSINESS_INFO.phones[0].display}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
