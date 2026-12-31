import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Search, Trash2, Save, Loader2, BarChart3, Languages } from 'lucide-react';
import { adminApi } from '../api';
import {
  ADMIN_LOCALES,
  type AdminLocale,
  type AdminTranslationItem,
  type TranslationCompletenessRow,
} from '../types';
import { EmptyState, LoadingState, useToast } from '../components/UiPrimitives';

export function TranslationsManager() {
  const { push } = useToast();
  const [mode, setMode] = useState<'overrides' | 'report'>('overrides');
  const [locale, setLocale] = useState<AdminLocale>('fa');
  const [q, setQ] = useState('');
  const [items, setItems] = useState<AdminTranslationItem[]>([]);
  const [report, setReport] = useState<TranslationCompletenessRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKey, setNewKey] = useState('');
  const [newValue, setNewValue] = useState('');
  const [saving, setSaving] = useState(false);

  const loadOverrides = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listTranslations(locale, q.trim() || undefined));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت ترجمه‌ها', 'error');
    } finally {
      setLoading(false);
    }
  }, [locale, q, push]);

  const loadReport = useCallback(async () => {
    setLoading(true);
    try {
      setReport(await adminApi.translationReport());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت گزارش کسری ترجمه', 'error');
    } finally {
      setLoading(false);
    }
  }, [push]);

  useEffect(() => {
    if (mode === 'overrides') loadOverrides();
    else loadReport();
  }, [mode, loadOverrides, loadReport]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim()) return;
    setSaving(true);
    try {
      await adminApi.upsertTranslations(locale, [{ key: newKey.trim(), value: newValue }]);
      setNewKey('');
      setNewValue('');
      push('کلید ترجمه ذخیره شد.');
      loadOverrides();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره ترجمه', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (item: AdminTranslationItem) => {
    try {
      await adminApi.upsertTranslations(locale, [{ key: item.key, value: item.value }]);
      push('مقدار ترجمه بروزرسانی شد.');
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در بروزرسانی', 'error');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await adminApi.deleteTranslation(id);
      push('کلید ترجمه حذف شد.');
      loadOverrides();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف', 'error');
    }
  };

  const pct = (done: number, total: number) => (total ? Math.round((done / total) * 100) : 100);

  return (
    <div className="space-y-5">
      {/* Mode Switch */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode('overrides')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition ${
            mode === 'overrides'
              ? 'bg-[#e01b22]/15 text-white border-[#e01b22]/40'
              : 'bg-[#141311] text-[#bfb7ac] border-white/10 hover:bg-white/5'
          }`}
        >
          <Languages className="w-4 h-4" /> کلید-مقدارهای رابط کاربری
        </button>
        <button
          type="button"
          onClick={() => setMode('report')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition ${
            mode === 'report'
              ? 'bg-[#e01b22]/15 text-white border-[#e01b22]/40'
              : 'bg-[#141311] text-[#bfb7ac] border-white/10 hover:bg-white/5'
          }`}
        >
          <BarChart3 className="w-4 h-4" /> گزارش کسری ترجمه محتوا
        </button>
      </div>

      {mode === 'report' ? (
        loading ? (
          <LoadingState label="در حال محاسبه وضعیت ترجمه ۶ زبان..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {report.map((row) => {
              const pPct = pct(row.products_done, row.products_total);
              const cPct = pct(row.categories_done, row.categories_total);
              const aPct = pct(row.articles_done, row.articles_total);
              const ePct = pct(row.events_done, row.events_total);
              const label = ADMIN_LOCALES.find((l) => l.code === row.locale)?.label || row.locale;
              return (
                <div key={row.locale} className="admin-card p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{label}</span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#ff9aa0]">
                      {row.locale.toUpperCase()}
                    </span>
                  </div>
                  {[
                    { name: 'محصولات', done: row.products_done, total: row.products_total, val: pPct },
                    { name: 'دسته‌بندی‌ها', done: row.categories_done, total: row.categories_total, val: cPct },
                    { name: 'مقالات', done: row.articles_done, total: row.articles_total, val: aPct },
                    { name: 'رویدادها', done: row.events_done, total: row.events_total, val: ePct },
                  ].map((m) => (
                    <div key={m.name} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-[#bfb7ac]">
                        <span>{m.name}</span>
                        <span>
                          {m.done} / {m.total} ({m.val}%)
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${m.val >= 95 ? 'bg-emerald-500' : m.val >= 50 ? 'bg-amber-400' : 'bg-red-500'}`}
                          style={{ width: `${m.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  {row.missing_product_slugs.length > 0 && (
                    <div className="pt-2 border-t border-white/5 text-[11px] text-[#9e968b]">
                      نمونه محصولات بدون ترجمه:
                      <div className="font-mono text-[10px] text-[#ff9aa0] mt-1 truncate" dir="ltr">
                        {row.missing_product_slugs.slice(0, 4).join(', ')}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5 bg-[#141311] p-1 rounded-xl border border-white/10">
              {ADMIN_LOCALES.map((loc) => (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => setLocale(loc.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    locale === loc.code ? 'bg-[#e01b22] text-white' : 'text-[#bfb7ac] hover:bg-white/10'
                  }`}
                >
                  {loc.label} ({loc.code.toUpperCase()})
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
              <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی کلید یا مقدار..." className="admin-input pr-9" />
            </div>
          </div>

          <form onSubmit={handleAdd} className="admin-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-4 space-y-1">
              <label className="text-xs font-semibold">کلید (Key)</label>
              <input type="text" dir="ltr" value={newKey} onChange={(e) => setNewKey(e.target.value)} placeholder="hero.cta_primary" className="admin-input" />
            </div>
            <div className="md:col-span-6 space-y-1">
              <label className="text-xs font-semibold">مقدار ترجمه ({locale.toUpperCase()})</label>
              <input type="text" value={newValue} onChange={(e) => setNewValue(e.target.value)} placeholder="متن جایگزین..." className="admin-input" />
            </div>
            <button type="submit" disabled={saving} className="md:col-span-2 btn-admin-primary">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />} افزودن
            </button>
          </form>

          <div className="admin-card overflow-hidden">
            {loading ? <LoadingState /> : items.length === 0 ? <EmptyState message="برای این زبان هنوز override ترجمه‌ای ثبت نشده است." /> : (
              <div className="divide-y divide-white/5">
                {items.map((item, idx) => (
                  <div key={item.id} className="p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                    <div className="md:col-span-4 font-mono text-xs text-[#ff9aa0] truncate" dir="ltr">{item.key}</div>
                    <div className="md:col-span-6">
                      <input
                        type="text"
                        value={item.value}
                        onChange={(e) => {
                          const copy = [...items];
                          copy[idx] = { ...copy[idx], value: e.target.value };
                          setItems(copy);
                        }}
                        className="admin-input"
                      />
                    </div>
                    <div className="md:col-span-2 flex items-center justify-end gap-1.5">
                      <button type="button" onClick={() => handleUpdate(item)} className="p-2 rounded-lg border border-white/10 text-emerald-300 hover:bg-emerald-500/15" title="ذخیره">
                        <Save className="w-4 h-4" />
                      </button>
                      <button type="button" onClick={() => handleDelete(item.id)} className="p-2 rounded-lg border border-white/10 text-red-400 hover:bg-red-500/15" title="حذف">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
