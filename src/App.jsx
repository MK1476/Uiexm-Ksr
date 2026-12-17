import React, { useState, useMemo, useEffect } from 'react';
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  Mail,
  RotateCcw,
  Wrench,
  Sprout,
  Play,
  Instagram,
  Youtube,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import VideoModal from './components/VideoModal';
import MobileBottomBar from './components/MobileBottomBar';
import AdminPage from './components/AdminPage';
import { BUSINESS_INFO, UI_TEXT } from './data/translations';
import {
  CROPS,
  SPARE_PARTS_GALLERY,
  buildWhatsAppUrl,
} from './data/products';
import { loadCategories, loadProducts } from './data/catalogStore';

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [categories, setCategories] = useState(() => loadCategories());
  const [products, setProducts] = useState(() => loadProducts());

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('ksr_lang') || 'en';
    } catch {
      return 'en';
    }
  });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const refreshCatalog = () => {
    setCategories(loadCategories());
    setProducts(loadProducts());
  };

  useEffect(() => {
    try {
      localStorage.setItem('ksr_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'te' ? 'te' : 'en';
  }, [lang]);

  const t = UI_TEXT[lang];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      const cropMatch = selectedCrop === 'all' || (p.crops || []).includes(selectedCrop);
      const searchMatch =
        !q ||
        p.name.en.toLowerCase().includes(q) ||
        (p.name.te && p.name.te.toLowerCase().includes(q)) ||
        p.code.toLowerCase().includes(q) ||
        (p.shortDesc?.en && p.shortDesc.en.toLowerCase().includes(q)) ||
        (p.shortDesc?.te && p.shortDesc.te.toLowerCase().includes(q));
      return catMatch && cropMatch && searchMatch;
    });
  }, [products, selectedCategory, selectedCrop, searchQuery]);

  if (pathname === '/admin' || pathname === '/admin/') {
    return (
      <AdminPage
        onNavigateHome={() => navigateTo('/')}
        onCatalogUpdated={refreshCatalog}
      />
    );
  }

  const hasActiveFilter =
    selectedCategory !== 'all' || selectedCrop !== 'all' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedCrop('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Navbar
        lang={lang}
        setLang={setLang}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1">
        <Hero lang={lang} onOpenVideo={() => setVideoOpen(true)} />

        {/* Shop by Category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-10">
          <div className="mb-4">
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
              {t.shopByCategory}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">{t.shopByCategorySub}</p>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`shrink-0 w-32 sm:w-40 rounded-2xl p-2.5 border text-left transition-all ${
                    active
                      ? 'bg-agro-800 border-agro-800 text-white shadow-md'
                      : 'bg-white border-slate-200 hover:border-agro-400 text-slate-800'
                  }`}
                >
                  <div className="aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 mb-2">
                    <img
                      src={cat.image}
                      alt={cat[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs sm:text-sm font-bold leading-tight line-clamp-2">
                    {cat[lang]}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Shop by Crop */}
        <section id="crops" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
          <div className="mb-4">
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">
              {t.shopByCrop}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">{t.shopByCropSub}</p>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
            <button
              type="button"
              onClick={() => setSelectedCrop('all')}
              className={`shrink-0 flex flex-col items-center gap-1.5 px-3 py-2 rounded-2xl border transition-all ${
                selectedCrop === 'all'
                  ? 'bg-agro-100 border-agro-600 text-agro-900 font-bold'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-agro-300'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-agro-700 text-white flex items-center justify-center">
                <Sprout className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold whitespace-nowrap">{t.allCrops}</span>
            </button>

            {CROPS.map((crop) => {
              const active = selectedCrop === crop.id;
              return (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => {
                    setSelectedCrop(active ? 'all' : crop.id);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`shrink-0 flex flex-col items-center gap-1.5 px-3 py-2 rounded-2xl border transition-all ${
                    active
                      ? 'bg-agro-100 border-agro-600 text-agro-900 font-bold shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-agro-300'
                  }`}
                >
                  <img
                    src={crop.image}
                    alt={crop[lang]}
                    loading="lazy"
                    className="w-12 h-12 rounded-full object-cover border border-slate-200 bg-white"
                  />
                  <span className="text-xs font-semibold whitespace-nowrap">{crop[lang]}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Product Catalog */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
                {t.catalogTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{t.catalogSub}</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-600">
                {t.showingCount}{' '}
                <strong className="text-agro-800">{filteredProducts.length}</strong> {t.productsWord}
              </span>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.clearFilters}</span>
                </button>
              )}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  onSelect={setActiveProduct}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-lg mx-auto">
              <p className="text-base font-bold text-slate-900">{t.noResults}</p>
              <p className="text-sm text-slate-600 mt-1">{t.noResultsHint}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold"
                >
                  {t.clearFilters}
                </button>
                <a
                  href={buildWhatsAppUrl(null, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] text-white text-sm font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.askOnWhatsapp}</span>
                </a>
              </div>
            </div>
          )}

          {/* Sprayers / Pesticides / Custom Tools Banner */}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-agro-800 to-agro-700 text-white p-5 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-md">
            <div>
              <h3 className="text-base sm:text-xl font-extrabold">{t.pesticideNote}</h3>
              <p className="text-xs sm:text-sm text-agro-100 mt-1 max-w-2xl">{t.pesticideSub}</p>
            </div>
            <a
              href={buildWhatsAppUrl(null, lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappExpert}</span>
            </a>
          </div>
        </section>

        {/* Spare Parts & Video Demo */}
        <section id="spare-parts" className="bg-white border-y border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-agro-700 mb-1">
                  <Wrench className="w-4 h-4" />
                  <span>{t.nav.spareParts}</span>
                </div>
                <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
                  {t.sparePartsTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                  {t.sparePartsSub}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors"
                >
                  <Play className="w-4 h-4 text-agro-700 fill-current" />
                  <span>{t.watchDemo}</span>
                </button>
                <a
                  href={buildWhatsAppUrl(null, lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.enquirePart}</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {SPARE_PARTS_GALLERY.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item[lang]}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 text-xs sm:text-sm font-bold text-slate-800">
                    {item[lang]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About KSR Agro */}
        <section id="about" className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-md bg-white p-2">
                <img
                  src="/images/ksr1.png"
                  alt="KSR Agro Industries"
                  loading="lazy"
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <h2 className="text-xl sm:text-3xl font-extrabold text-slate-900">
                {t.aboutTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{t.aboutText}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-agro-800 text-sm sm:text-base mb-1">
                    {t.missionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t.missionText}
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-agro-800 text-sm sm:text-base mb-1">
                    {t.visionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {t.visionText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Showroom & Contact */}
        <section id="contact" className="bg-agro-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <h2 className="text-xl sm:text-3xl font-extrabold">{t.contactTitle}</h2>
              <p className="text-xs sm:text-sm text-agro-200 mt-1">{t.contactSub}</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-harvest-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-agro-200 uppercase">
                      {t.addressLabel}
                    </div>
                    <div className="text-sm mt-0.5 leading-relaxed">
                      {BUSINESS_INFO.address[lang]}
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                  <Phone className="w-5 h-5 text-harvest-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-agro-200 uppercase">
                      {t.phoneLabel}
                    </div>
                    <div className="flex flex-wrap gap-3 mt-1">
                      {BUSINESS_INFO.phones.map((p) => (
                        <a
                          key={p.raw}
                          href={`tel:${p.raw}`}
                          className="text-sm font-bold text-white hover:text-harvest-400 underline underline-offset-4"
                        >
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                  <Clock className="w-5 h-5 text-harvest-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-agro-200 uppercase">
                      {t.hoursLabel}
                    </div>
                    <div className="text-sm mt-0.5">{BUSINESS_INFO.hours[lang]}</div>
                  </div>
                </div>

                <div className="bg-white/10 border border-white/15 rounded-2xl p-4 flex items-start gap-3">
                  <Mail className="w-5 h-5 text-harvest-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-agro-200 uppercase">
                      {t.emailLabel}
                    </div>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="text-sm mt-0.5 block hover:text-harvest-400"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={buildWhatsAppUrl(null, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.whatsappUs}</span>
                  </a>
                  <a
                    href={`tel:${BUSINESS_INFO.phones[0].raw}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-agro-900 hover:bg-agro-50 text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{t.callNow}</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF0000] hover:bg-[#cc0000] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                    <span>YouTube</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:opacity-90 text-white text-xs sm:text-sm font-bold shadow-sm transition-opacity"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 min-h-[300px] rounded-2xl overflow-hidden border border-white/15 bg-slate-800">
                <iframe
                  title="KSR Agro Industries Location Map"
                  src={BUSINESS_INFO.mapEmbedUrl}
                  className="w-full h-full min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs sm:text-sm py-5 px-4 text-center flex flex-wrap items-center justify-center gap-3">
        <span>{t.footerRights}</span>
        <span className="text-slate-700">•</span>
        <a
          href="/admin"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('/admin');
          }}
          className="text-slate-400 hover:text-white underline underline-offset-4"
        >
          Admin
        </a>
      </footer>

      {/* Mobile Sticky Bar */}
      <MobileBottomBar lang={lang} setLang={setLang} />

      {/* Modals */}
      <ProductModal
        product={activeProduct}
        lang={lang}
        onClose={() => setActiveProduct(null)}
      />
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        lang={lang}
      />
    </div>
  );
}
