import React from 'react';
import { X } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export default function VideoModal({ isOpen, onClose, lang }) {
  if (!isOpen) return null;
  const t = UI_TEXT[lang];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 text-white">
          <span className="font-bold text-sm sm:text-base">{t.watchDemo}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-full hover:bg-slate-800 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="aspect-video bg-black">
          <video
            src="/images/vedio.mp4"
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
