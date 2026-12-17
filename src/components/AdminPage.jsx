import React, { useState, useMemo } from 'react';
import {
  Lock,
  Eye,
  EyeOff,
  Plus,
  Pencil,
  Trash2,
  ArrowLeft,
  LogOut,
  Search,
  Upload,
  Check,
  X,
  Download,
  RotateCcw,
  Package,
  FolderKanban,
  IndianRupee,
  AlertCircle,
} from 'lucide-react';
import { CROPS } from '../data/products';
import {
  loadCategories,
  saveCategories,
  loadProducts,
  saveProducts,
  resetCatalogToDefaults,
  compressImageFile,
} from '../data/catalogStore';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || '111222';
const AUTH_SESSION_KEY = 'ksr_admin_auth_v1';

const EMPTY_PRODUCT = {
  id: '',
  code: '',
  category: 'threshers',
  crops: [],
  image: '/images/ksr-sidetokri.jpeg',
  altImage: '',
  price: '',
  badgeEn: '',
  badgeTe: '',
  tractorHpEn: '',
  tractorHpTe: '',
  outputEn: '',
  outputTe: '',
  nameEn: '',
  nameTe: '',
  shortDescEn: '',
  shortDescTe: '',
  featuresEn: '',
  featuresTe: '',
};

const EMPTY_CATEGORY = {
  id: '',
  en: '',
  te: '',
  image: '/images/ksr-sidetokri.jpeg',
};

export default function AdminPage({ onNavigateHome, onCatalogUpdated }) {
  const [authenticated, setAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [categories, setCategories] = useState(() => loadCategories());
  const [products, setProducts] = useState(() => loadProducts());
  const [activeTab, setActiveTab] = useState('products');
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('all');

  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isNewCategory, setIsNewCategory] = useState(false);

  const [inlinePrices, setInlinePrices] = useState({});
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setLoginError('');
      try {
        sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
      } catch {
        // ignore
      }
    } else {
      setLoginError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setPasswordInput('');
    try {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const syncProducts = (nextProducts) => {
    setProducts(nextProducts);
    saveProducts(nextProducts);
    onCatalogUpdated?.();
  };

  const syncCategories = (nextCategories) => {
    setCategories(nextCategories);
    saveCategories(nextCategories);
    onCatalogUpdated?.();
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = filterCat === 'all' || p.category === filterCat;
      const qOk =
        !q ||
        p.name.en.toLowerCase().includes(q) ||
        (p.name.te && p.name.te.toLowerCase().includes(q)) ||
        p.code.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, search, filterCat]);

  const editableCategories = useMemo(
    () => categories.filter((c) => c.id !== 'all'),
    [categories]
  );

  // Open product modal
  const openAddProduct = () => {
    setIsNewProduct(true);
    setEditingProduct({
      ...EMPTY_PRODUCT,
      category: editableCategories[0]?.id || 'threshers',
    });
  };

  const openEditProduct = (p) => {
    setIsNewProduct(false);
    setEditingProduct({
      id: p.id,
      code: p.code || '',
      category: p.category || 'threshers',
      crops: Array.isArray(p.crops) ? p.crops : [],
      image: p.image || '',
      altImage: p.altImage || '',
      price: p.price || '',
      badgeEn: p.badge?.en || '',
      badgeTe: p.badge?.te || '',
      tractorHpEn: p.tractorHp?.en || '',
      tractorHpTe: p.tractorHp?.te || '',
      outputEn: p.outputCapacity?.en || '',
      outputTe: p.outputCapacity?.te || '',
      nameEn: p.name?.en || '',
      nameTe: p.name?.te || '',
      shortDescEn: p.shortDesc?.en || '',
      shortDescTe: p.shortDesc?.te || '',
      featuresEn: (p.features?.en || []).join('\n'),
      featuresTe: (p.features?.te || []).join('\n'),
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct.nameEn.trim() || !editingProduct.code.trim()) return;

    const featuresEnArr = editingProduct.featuresEn
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const featuresTeArr = editingProduct.featuresTe
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const formatted = {
      id:
        isNewProduct
          ? `${editingProduct.nameEn
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`
          : editingProduct.id,
      code: editingProduct.code.trim(),
      category: editingProduct.category,
      crops: editingProduct.crops,
      image: editingProduct.image.trim() || '/images/ksr-sidetokri.jpeg',
      ...(editingProduct.altImage.trim() ? { altImage: editingProduct.altImage.trim() } : {}),
      ...(editingProduct.price.trim() ? { price: editingProduct.price.trim() } : {}),
      ...(editingProduct.badgeEn.trim()
        ? {
            badge: {
              en: editingProduct.badgeEn.trim(),
              te: editingProduct.badgeTe.trim() || editingProduct.badgeEn.trim(),
            },
          }
        : {}),
      tractorHp: {
        en: editingProduct.tractorHpEn.trim() || '35+ HP Tractor',
        te: editingProduct.tractorHpTe.trim() || editingProduct.tractorHpEn.trim() || '35+ HP ట్రాక్టర్',
      },
      outputCapacity: {
        en: editingProduct.outputEn.trim() || 'Standard Output',
        te: editingProduct.outputTe.trim() || editingProduct.outputEn.trim() || 'స్టాండర్డ్ సామర్థ్యం',
      },
      name: {
        en: editingProduct.nameEn.trim(),
        te: editingProduct.nameTe.trim() || editingProduct.nameEn.trim(),
      },
      shortDesc: {
        en: editingProduct.shortDescEn.trim(),
        te: editingProduct.shortDescTe.trim() || editingProduct.shortDescEn.trim(),
      },
      features: {
        en: featuresEnArr.length > 0 ? featuresEnArr : [editingProduct.shortDescEn.trim()].filter(Boolean),
        te:
          featuresTeArr.length > 0
            ? featuresTeArr
            : featuresEnArr.length > 0
              ? featuresEnArr
              : [editingProduct.shortDescEn.trim()].filter(Boolean),
      },
    };

    if (isNewProduct) {
      syncProducts([formatted, ...products]);
      showToast('New product added!');
    } else {
      syncProducts(products.map((p) => (p.id === formatted.id ? formatted : p)));
      showToast('Product updated!');
    }
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id, name) => {
    if (!window.confirm(`Delete "${name}" from catalog?`)) return;
    syncProducts(products.filter((p) => p.id !== id));
    showToast('Product removed.');
  };

  const handleInlinePriceSave = (productId) => {
    const val = (inlinePrices[productId] ?? '').trim();
    syncProducts(
      products.map((p) => {
        if (p.id !== productId) return p;
        const copy = { ...p };
        if (val) {
          copy.price = val;
        } else {
          delete copy.price;
        }
        return copy;
      })
    );
    showToast('Price updated!');
  };

  // Category handlers
  const openAddCategory = () => {
    setIsNewCategory(true);
    setEditingCategory({ ...EMPTY_CATEGORY });
  };

  const openEditCategory = (cat) => {
    setIsNewCategory(false);
    setEditingCategory({ ...cat });
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    if (!editingCategory.en.trim()) return;

    const formatted = {
      id: isNewCategory
        ? editingCategory.en
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') || `cat-${Date.now()}`
        : editingCategory.id,
      en: editingCategory.en.trim(),
      te: editingCategory.te.trim() || editingCategory.en.trim(),
      image: editingCategory.image.trim() || '/images/ksr-sidetokri.jpeg',
    };

    if (isNewCategory) {
      syncCategories([...categories, formatted]);
      showToast('Category added!');
    } else {
      syncCategories(categories.map((c) => (c.id === formatted.id ? formatted : c)));
      showToast('Category updated!');
    }
    setEditingCategory(null);
  };

  const handleDeleteCategory = (cat) => {
    const count = products.filter((p) => p.category === cat.id).length;
    const msg =
      count > 0
        ? `Category "${cat.en}" has ${count} product(s). Delete category anyway?`
        : `Delete category "${cat.en}"?`;
    if (!window.confirm(msg)) return;
    syncCategories(categories.filter((c) => c.id !== cat.id));
    showToast('Category deleted.');
  };

  // Image upload helper
  const handleImageUpload = async (file, onDone) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      onDone(dataUrl);
      showToast('Image uploaded & optimized!');
    } catch {
      showToast('Could not process image. Please try another file.');
    }
  };

  // Export / Import / Reset
  const handleExport = () => {
    const blob = new Blob([JSON.stringify({ categories, products }, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ksr-agro-catalog-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (Array.isArray(parsed.categories)) syncCategories(parsed.categories);
        if (Array.isArray(parsed.products)) syncProducts(parsed.products);
        showToast('Catalog imported successfully!');
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (!window.confirm('Reset all categories & products back to original defaults?')) return;
    const defaults = resetCatalogToDefaults();
    setCategories(defaults.categories);
    setProducts(defaults.products);
    setInlinePrices({});
    onCatalogUpdated?.();
    showToast('Catalog reset to defaults.');
  };

  // Login Screen
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-agro-900 via-agro-800 to-slate-900 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/images/ksrlogo.jpeg"
              alt="KSR Agro"
              className="w-12 h-12 rounded-xl object-cover border border-agro-200"
            />
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">KSR Agro Admin</h1>
              <p className="text-xs text-slate-500 font-medium">
                Catalog, Prices & Category Manager
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setLoginError('');
                  }}
                  placeholder="Enter admin password"
                  autoFocus
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-agro-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {loginError && (
                <p className="mt-2 text-xs font-semibold text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{loginError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-agro-700 hover:bg-agro-800 text-white font-bold text-sm shadow-md transition-colors"
            >
              Unlock Admin Panel
            </button>
          </form>

          <button
            type="button"
            onClick={onNavigateHome}
            className="mt-5 w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-agro-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to KSR Agro Website</span>
          </button>
        </div>
      </div>
    );
  }

  const pricedCount = products.filter((p) => p.price && p.price.trim() !== '').length;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 pb-16">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2">
          <Check className="w-4 h-4 text-[#25D366]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/ksrlogo.jpeg"
              alt="KSR Agro"
              className="w-10 h-10 rounded-xl object-cover border border-agro-200"
            />
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-agro-900">
                KSR Agro Admin Panel
              </h1>
              <p className="text-xs text-slate-500">Manage Categories, Products, Images & Prices</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>View Storefront</span>
            </button>

            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
              title="Download JSON backup"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Backup</span>
            </button>

            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Restore</span>
              <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
            </label>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-xs font-semibold text-red-700"
              title="Reset to default catalog"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-agro-100 text-agro-800 flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-extrabold text-slate-900">{products.length}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Products</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-harvest-100 text-harvest-700 flex items-center justify-center shrink-0">
              <FolderKanban className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-extrabold text-slate-900">
                {editableCategories.length}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">Categories</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg sm:text-2xl font-extrabold text-slate-900">{pricedCount}</div>
              <div className="text-[11px] sm:text-xs text-slate-500 font-semibold">With Price</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('products')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'products'
                  ? 'bg-agro-800 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Products ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('categories')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                activeTab === 'categories'
                  ? 'bg-agro-800 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Categories ({editableCategories.length})
            </button>
          </div>

          {activeTab === 'products' ? (
            <button
              type="button"
              onClick={openAddProduct}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-agro-700 hover:bg-agro-800 text-white font-bold text-sm shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Product</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={openAddCategory}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-agro-700 hover:bg-agro-800 text-white font-bold text-sm shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Category</span>
            </button>
          )}
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by product name or code..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-agro-500"
                />
              </div>
              <select
                value={filterCat}
                onChange={(e) => setFilterCat(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-agro-500"
              >
                <option value="all">All Categories</option>
                {editableCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.en}
                  </option>
                ))}
              </select>
            </div>

            {/* Product List */}
            <div className="grid gap-3">
              {filteredProducts.map((p) => {
                const catName = categories.find((c) => c.id === p.category)?.en || p.category;
                const priceDraft =
                  inlinePrices[p.id] !== undefined ? inlinePrices[p.id] : p.price || '';
                return (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <img
                        src={p.image}
                        alt={p.name.en}
                        className="w-16 h-16 sm:w-20 sm:h-16 rounded-xl object-cover border border-slate-200 bg-slate-100 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                            {p.code}
                          </span>
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-agro-50 text-agro-800">
                            {catName}
                          </span>
                        </div>
                        <h3 className="font-bold text-sm sm:text-base text-slate-900 mt-1 truncate">
                          {p.name.en}
                        </h3>
                        <p className="text-xs text-slate-500 truncate">{p.name.te}</p>
                      </div>
                    </div>

                    {/* Quick Price + Edit/Delete */}
                    <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1.5 flex-1 sm:flex-initial">
                        <input
                          type="text"
                          value={priceDraft}
                          onChange={(e) =>
                            setInlinePrices((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleInlinePriceSave(p.id);
                          }}
                          placeholder="₹ Price (optional)"
                          className="w-36 px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-agro-500"
                        />
                        <button
                          type="button"
                          onClick={() => handleInlinePriceSave(p.id)}
                          className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          title="Save price"
                        >
                          Save
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => openEditProduct(p)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id, p.name.en)}
                        className="p-2 rounded-xl border border-red-200 hover:bg-red-50 text-red-600"
                        title="Delete product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {editableCategories.map((cat) => {
              const count = products.filter((p) => p.category === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={cat.image}
                      alt={cat.en}
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-sm truncate">{cat.en}</h3>
                      <p className="text-xs text-slate-500 truncate">{cat.te}</p>
                      <span className="inline-block mt-1 text-[11px] font-semibold text-agro-700">
                        {count} product(s)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditCategory(cat)}
                      className="p-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700"
                      title="Edit category"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCategory(cat)}
                      className="p-2 rounded-xl border border-red-200 hover:bg-red-50 text-red-600"
                      title="Delete category"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleSaveProduct}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200"
          >
            <div className="sticky top-0 z-10 bg-white px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                {isNewProduct ? 'Add New Product' : 'Edit Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm">
              {/* Image Upload & URL */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-4">
                <img
                  src={editingProduct.image || '/images/ksr-sidetokri.jpeg'}
                  alt="Preview"
                  className="w-28 h-24 rounded-xl object-cover border border-slate-300 bg-white shrink-0"
                />
                <div className="flex-1 w-full space-y-2">
                  <label className="block text-xs font-bold text-slate-700">
                    Product Photo (Upload from Phone/PC or paste URL)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-700 hover:bg-agro-800 text-white text-xs font-bold">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], (url) =>
                            setEditingProduct((prev) => ({ ...prev, image: url }))
                          )
                        }
                        className="hidden"
                      />
                    </label>
                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) =>
                        setEditingProduct((prev) => ({ ...prev, image: e.target.value }))
                      }
                      placeholder="/images/ksr-sidetokri.jpeg"
                      className="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Name (English) *
                  </label>
                  <input
                    required
                    type="text"
                    value={editingProduct.nameEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, nameEn: e.target.value }))
                    }
                    placeholder="e.g. KSR Side Tokri Thresher"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Name (తెలుగు)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.nameTe}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, nameTe: e.target.value }))
                    }
                    placeholder="e.g. KSR సైడ్ టోక్రి థ్రెషర్"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Code *
                  </label>
                  <input
                    required
                    type="text"
                    value={editingProduct.code}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, code: e.target.value }))
                    }
                    placeholder="KSR-GNT-01"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category *</label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, category: e.target.value }))
                    }
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 bg-white"
                  >
                    {editableCategories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Price (optional)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.price}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, price: e.target.value }))
                    }
                    placeholder="₹1,45,000"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tractor HP / Power (EN)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.tractorHpEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, tractorHpEn: e.target.value }))
                    }
                    placeholder="35+ HP Tractor"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Output / Capacity (EN)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.outputEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, outputEn: e.target.value }))
                    }
                    placeholder="4+ Ton / Hr"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Badge (EN, optional)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.badgeEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, badgeEn: e.target.value }))
                    }
                    placeholder="Best Seller"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Badge (తెలుగు, optional)
                  </label>
                  <input
                    type="text"
                    value={editingProduct.badgeTe}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, badgeTe: e.target.value }))
                    }
                    placeholder="అత్యధిక అమ్మకాలు"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              {/* Suitable Crops */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Suitable Crops
                </label>
                <div className="flex flex-wrap gap-2">
                  {CROPS.map((c) => {
                    const selected = editingProduct.crops.includes(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() =>
                          setEditingProduct((prev) => ({
                            ...prev,
                            crops: selected
                              ? prev.crops.filter((id) => id !== c.id)
                              : [...prev.crops, c.id],
                          }))
                        }
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                          selected
                            ? 'bg-agro-700 border-agro-700 text-white'
                            : 'bg-white border-slate-300 text-slate-700'
                        }`}
                      >
                        {c.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Description (EN)
                  </label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, shortDescEn: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Description (తెలుగు)
                  </label>
                  <textarea
                    rows={2}
                    value={editingProduct.shortDescTe}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, shortDescTe: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Key Features (EN — one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProduct.featuresEn}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, featuresEn: e.target.value }))
                    }
                    placeholder="High output capacity&#10;Branded bearings & belts"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Key Features (తెలుగు — one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProduct.featuresTe}
                    onChange={(e) =>
                      setEditingProduct((prev) => ({ ...prev, featuresTe: e.target.value }))
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white px-5 py-4 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-agro-700 hover:bg-agro-800 text-white text-sm font-bold shadow-sm"
              >
                {isNewProduct ? 'Add Product' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD / EDIT CATEGORY MODAL */}
      {editingCategory && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setEditingCategory(null)}
        >
          <form
            onSubmit={handleSaveCategory}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-slate-900">
                {isNewCategory ? 'Add Category' : 'Edit Category'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <img
                  src={editingCategory.image || '/images/ksr-sidetokri.jpeg'}
                  alt="Category"
                  className="w-16 h-14 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="flex-1 space-y-1.5">
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-agro-700 text-white text-xs font-bold">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        handleImageUpload(e.target.files?.[0], (url) =>
                          setEditingCategory((prev) => ({ ...prev, image: url }))
                        )
                      }
                      className="hidden"
                    />
                  </label>
                  <input
                    type="text"
                    value={editingCategory.image}
                    onChange={(e) =>
                      setEditingCategory((prev) => ({ ...prev, image: e.target.value }))
                    }
                    placeholder="/images/..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category Name (English) *
                </label>
                <input
                  required
                  type="text"
                  value={editingCategory.en}
                  onChange={(e) =>
                    setEditingCategory((prev) => ({ ...prev, en: e.target.value }))
                  }
                  placeholder="e.g. Pesticides & Seeds"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Category Name (తెలుగు)
                </label>
                <input
                  type="text"
                  value={editingCategory.te}
                  onChange={(e) =>
                    setEditingCategory((prev) => ({ ...prev, te: e.target.value }))
                  }
                  placeholder="e.g. పురుగుమందులు & విత్తనాలు"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300"
                />
              </div>
            </div>

            <div className="px-5 py-4 border-t border-slate-200 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-sm font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-agro-700 hover:bg-agro-800 text-white text-sm font-bold"
              >
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
