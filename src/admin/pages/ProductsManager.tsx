import React, { useCallback, useEffect, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  ListChecks,
  Star,
  ArrowUp,
  ArrowDown,
  Loader2,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { adminApi } from '../api';
import type { AdminCategory, AdminProduct, AdminProductSpec } from '../types';
import { MediaPickerModal } from '../components/MediaPickerModal';
import {
  ConfirmDialog,
  EmptyState,
  LoadingState,
  LocalizedInput,
  LocalizedListInput,
  Modal,
  Pagination,
  StatusBadge,
  useToast,
} from '../components/UiPrimitives';

const PAGE_SIZE = 20;

const EMPTY_PRODUCT = (categoryId = 0): Partial<AdminProduct> => ({
  slug: '',
  category_id: categoryId,
  featured: false,
  is_used: false,
  is_spare_part: false,
  status: 'published',
  sort_order: 0,
  image_url: '',
  gallery_urls: [],
  related_slugs: [],
  name: {},
  tagline: {},
  short_description: {},
  full_description: {},
  highlights: {},
  seo_title: {},
  seo_description: {},
});

export function ProductsManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [usedFilter, setUsedFilter] = useState('all');
  const [spareFilter, setSpareFilter] = useState('all');

  const [pickerTarget, setPickerTarget] = useState<'main' | 'gallery' | null>(null);

  const [editing, setEditing] = useState<Partial<AdminProduct> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);

  const [specsProduct, setSpecsProduct] = useState<AdminProduct | null>(null);
  const [specsDraft, setSpecsDraft] = useState<AdminProductSpec[]>([]);
  const [savingSpecs, setSavingSpecs] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [prods, cats] = await Promise.all([
        adminApi.listProducts({
          q: q.trim() || undefined,
          category: catFilter,
          status: statusFilter,
          is_used: usedFilter,
          is_spare_part: spareFilter,
          limit: PAGE_SIZE,
          offset,
        }),
        adminApi.listCategories(),
      ]);
      setItems(prods.items);
      setTotal(prods.total);
      setCategories(cats);
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت محصولات', 'error');
    } finally {
      setLoading(false);
    }
  }, [q, catFilter, statusFilter, usedFilter, spareFilter, offset, push]);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = async (p: AdminProduct) => {
    try {
      const full = await adminApi.getProduct(p.id);
      setEditing(full);
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در بارگذاری محصول', 'error');
    }
  };

  const openSpecs = async (p: AdminProduct) => {
    try {
      const full = await adminApi.getProduct(p.id);
      setSpecsProduct(full);
      setSpecsDraft(full.specs || []);
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در بارگذاری مشخصات فنی', 'error');
    }
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await adminApi.updateProduct(editing.id, editing);
        push('محصول با موفقیت ویرایش شد.');
      } else {
        await adminApi.createProduct(editing);
        push('محصول جدید ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره محصول', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteProduct(deleteTarget.id);
      push('محصول حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف محصول', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSpecs = async () => {
    if (!specsProduct) return;
    setSavingSpecs(true);
    try {
      const normalized = specsDraft.map((s, idx) => ({ ...s, sort_order: idx }));
      await adminApi.replaceProductSpecs(specsProduct.id, normalized);
      push('مشخصات فنی با موفقیت ذخیره شد.');
      setSpecsProduct(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره مشخصات فنی', 'error');
    } finally {
      setSavingSpecs(false);
    }
  };

  const moveSpec = (idx: number, dir: -1 | 1) => {
    const next = idx + dir;
    if (next < 0 || next >= specsDraft.length) return;
    const copy = [...specsDraft];
    [copy[idx], copy[next]] = [copy[next], copy[idx]];
    setSpecsDraft(copy);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[#a8a095]">مجموع: {total} محصول</div>
        {canWrite && (
          <button
            type="button"
            onClick={() => setEditing(EMPTY_PRODUCT(categories[0]?.id || 0))}
            className="btn-admin-primary"
          >
            <Plus className="w-4 h-4" /> افزودن محصول جدید
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="admin-card p-4 grid grid-cols-1 md:grid-cols-5 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => {
              setOffset(0);
              setQ(e.target.value);
            }}
            placeholder="جستجوی نام یا اسلاگ..."
            className="admin-input pr-9"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => {
            setOffset(0);
            setCatFilter(e.target.value);
          }}
          className="admin-select"
        >
          <option value="all">همه دسته‌بندی‌ها</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.title?.fa || c.slug}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setOffset(0);
            setStatusFilter(e.target.value);
          }}
          className="admin-select"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="published">منتشر شده</option>
          <option value="draft">پیش‌نویس</option>
        </select>
        <select
          value={usedFilter}
          onChange={(e) => {
            setOffset(0);
            setUsedFilter(e.target.value);
          }}
          className="admin-select"
        >
          <option value="all">نو و کارکرده</option>
          <option value="false">فقط نو</option>
          <option value="true">فقط کارکرده</option>
        </select>
        <select
          value={spareFilter}
          onChange={(e) => {
            setOffset(0);
            setSpareFilter(e.target.value);
          }}
          className="admin-select"
        >
          <option value="all">ماشین‌آلات و قطعات</option>
          <option value="false">فقط ماشین‌آلات</option>
          <option value="true">فقط قطعات یدکی</option>
        </select>
      </div>

      {/* Table */}
      <div className="admin-card overflow-hidden">
        {loading ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="محصولی با این فیلترها پیدا نشد." />
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>محصول</th>
                  <th>دسته‌بندی</th>
                  <th>ویژگی‌ها</th>
                  <th>مشخصات فنی</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {p.image_url ? (
                          <img
                            src={p.image_url}
                            alt=""
                            className="w-11 h-11 rounded-lg object-cover bg-black/40 border border-white/10 shrink-0"
                          />
                        ) : (
                          <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="font-semibold text-white truncate max-w-[260px]">
                            {p.name?.fa || p.slug}
                          </div>
                          <div className="text-[11px] font-mono text-[#8e877c] truncate max-w-[260px]">
                            {p.slug}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="text-xs text-[#c2bbb0]">{p.category_title_fa}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        {p.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                            <Star className="w-3 h-3" /> ویژه
                          </span>
                        )}
                        {p.is_used && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                            کارکرده
                          </span>
                        )}
                        {p.is_spare_part && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                            قطعه یدکی
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      <button
                        type="button"
                        onClick={() => openSpecs(p)}
                        className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg border border-white/10 hover:border-[#e01b22] text-[#e6e0d6]"
                      >
                        <ListChecks className="w-3.5 h-3.5 text-[#ff7a80]" />
                        {p.specs_count} ردیف
                      </button>
                    </td>
                    <td>
                      <StatusBadge status={p.status} />
                    </td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEdit(p)}
                            className="p-2 rounded-lg border border-white/10 hover:bg-white/10 text-[#e6e0d6]"
                            title="ویرایش"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"
                            title="حذف"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="px-4 pb-4">
          <Pagination total={total} limit={PAGE_SIZE} offset={offset} onChange={setOffset} />
        </div>
      </div>

      {/* Create / Edit Modal */}
      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'ویرایش محصول' : 'افزودن محصول جدید'}
        onClose={() => setEditing(null)}
        maxWidth="max-w-4xl"
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="btn-admin-secondary">
              انصراف
            </button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              ذخیره محصول
            </button>
          </>
        }
      >
        {editing && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">اسلاگ (URL) *</label>
                <input
                  type="text"
                  dir="ltr"
                  value={editing.slug || ''}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="rotary-oven-ro-400"
                  className="admin-input"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">دسته‌بندی *</label>
                <select
                  value={editing.category_id || 0}
                  onChange={(e) => setEditing({ ...editing, category_id: Number(e.target.value) })}
                  className="admin-select w-full"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title?.fa || c.slug}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">وضعیت</label>
                <select
                  value={editing.status || 'published'}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as 'draft' | 'published' })
                  }
                  className="admin-select w-full"
                >
                  <option value="published">منتشر شده</option>
                  <option value="draft">پیش‌نویس</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold">آدرس تصویر اصلی</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={editing.image_url || ''}
                    onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                    placeholder="/assets/..."
                    className="admin-input flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerTarget('main')}
                    className="btn-admin-secondary shrink-0 px-3"
                    title="انتخاب از کتابخانه رسانه"
                  >
                    <ImageIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">ترتیب نمایش</label>
                <input
                  type="number"
                  min={0}
                  value={editing.sort_order ?? 0}
                  onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })}
                  className="admin-input"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-6 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.featured)}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  className="accent-[#e01b22] w-4 h-4"
                />
                نمایش در محصولات ویژه صفحه اصلی
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_used)}
                  onChange={(e) => setEditing({ ...editing, is_used: e.target.checked })}
                  className="accent-[#e01b22] w-4 h-4"
                />
                دستگاه کارکرده / دست دوم
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_spare_part)}
                  onChange={(e) => setEditing({ ...editing, is_spare_part: e.target.checked })}
                  className="accent-[#e01b22] w-4 h-4"
                />
                قطعه یدکی (خصوصی / PLC / سنسور)
              </label>
            </div>

            <LocalizedInput
              label="نام محصول"
              requiredFa
              value={editing.name || {}}
              onChange={(name) => setEditing({ ...editing, name })}
            />
            <LocalizedInput
              label="شعار / تگ‌لاین کوتاه"
              value={editing.tagline || {}}
              onChange={(tagline) => setEditing({ ...editing, tagline })}
            />
            <LocalizedInput
              label="توضیح کوتاه"
              multiline
              value={editing.short_description || {}}
              onChange={(short_description) => setEditing({ ...editing, short_description })}
            />
            <LocalizedInput
              label="توضیحات کامل"
              multiline
              value={editing.full_description || {}}
              onChange={(full_description) => setEditing({ ...editing, full_description })}
            />
            <LocalizedListInput
              label="ویژگی‌های کلیدی (Highlights)"
              value={editing.highlights || {}}
              onChange={(highlights) => setEditing({ ...editing, highlights })}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">اسلاگ محصولات مرتبط (با کاما جدا کنید)</label>
                <input
                  type="text"
                  dir="ltr"
                  value={(editing.related_slugs || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      related_slugs: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="admin-input"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold">گالری تصاویر</label>
                  <button
                    type="button"
                    onClick={() => setPickerTarget('gallery')}
                    className="text-[11px] text-[#ff7a80] hover:text-white inline-flex items-center gap-1"
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> افزودن از کتابخانه رسانه
                  </button>
                </div>
                {(editing.gallery_urls || []).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {(editing.gallery_urls || []).map((url, idx) => (
                      <div key={idx} className="relative w-14 h-14 rounded-lg overflow-hidden border border-white/15 bg-black/40 group">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              ...editing,
                              gallery_urls: (editing.gallery_urls || []).filter((_, i) => i !== idx),
                            })
                          }
                          className="absolute top-0.5 right-0.5 p-0.5 rounded bg-black/80 text-red-400 opacity-0 group-hover:opacity-100"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <input
                  type="text"
                  dir="ltr"
                  value={(editing.gallery_urls || []).join(', ')}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      gallery_urls: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="آدرس‌ها با کاما یا انتخاب از کتابخانه..."
                  className="admin-input text-xs"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <h4 className="text-xs font-bold text-[#ff9aa0]">متادیتای سئو (اختیاری)</h4>
              <LocalizedInput
                label="عنوان سئو (SEO Title)"
                maxHint={65}
                value={editing.seo_title || {}}
                onChange={(seo_title) => setEditing({ ...editing, seo_title })}
              />
              <LocalizedInput
                label="توضیحات سئو (Meta Description)"
                multiline
                maxHint={160}
                value={editing.seo_description || {}}
                onChange={(seo_description) => setEditing({ ...editing, seo_description })}
              />
            </div>
          </div>
        )}
      </Modal>

      {/* Specs Editor Modal */}
      <Modal
        open={Boolean(specsProduct)}
        title={`مشخصات فنی: ${specsProduct?.name?.fa || specsProduct?.slug || ''}`}
        onClose={() => setSpecsProduct(null)}
        maxWidth="max-w-4xl"
        footer={
          <>
            <button type="button" onClick={() => setSpecsProduct(null)} className="btn-admin-secondary">
              بستن
            </button>
            {canWrite && (
              <button
                type="button"
                onClick={handleSaveSpecs}
                disabled={savingSpecs}
                className="btn-admin-primary"
              >
                {savingSpecs && <Loader2 className="w-4 h-4 animate-spin" />}
                ذخیره جدول مشخصات
              </button>
            )}
          </>
        }
      >
        <div className="space-y-3">
          <p className="text-xs text-[#a8a095]">
            برای ردیف‌های ابعادی، وزنی و برقی حتماً واحد دقیق (<code>mm</code>، <code>kg</code>، <code>kW</code>، <code>V/A</code>) را وارد کنید.
          </p>
          {specsDraft.map((spec, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-black/30 border border-white/10 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#ff7a80]">ردیف #{idx + 1}</span>
                {canWrite && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveSpec(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded border border-white/10 hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSpec(idx, 1)}
                      disabled={idx === specsDraft.length - 1}
                      className="p-1.5 rounded border border-white/10 hover:bg-white/10 disabled:opacity-30"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpecsDraft(specsDraft.filter((_, i) => i !== idx))}
                      className="p-1.5 rounded border border-white/10 text-red-400 hover:bg-red-500/15"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <LocalizedInput
                  label="عنوان (Label)"
                  value={spec.label || {}}
                  onChange={(label) => {
                    const copy = [...specsDraft];
                    copy[idx] = { ...copy[idx], label };
                    setSpecsDraft(copy);
                  }}
                />
                <LocalizedInput
                  label="مقدار (Value)"
                  value={spec.value || {}}
                  onChange={(value) => {
                    const copy = [...specsDraft];
                    copy[idx] = { ...copy[idx], value };
                    setSpecsDraft(copy);
                  }}
                />
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[#e6e0d6]">واحد (Unit)</label>
                  <input
                    type="text"
                    dir="ltr"
                    value={spec.unit || ''}
                    placeholder="mm / kg / kW"
                    onChange={(e) => {
                      const copy = [...specsDraft];
                      copy[idx] = { ...copy[idx], unit: e.target.value };
                      setSpecsDraft(copy);
                    }}
                    className="admin-input"
                  />
                </div>
              </div>
            </div>
          ))}
          {canWrite && (
            <button
              type="button"
              onClick={() =>
                setSpecsDraft([
                  ...specsDraft,
                  { sort_order: specsDraft.length, unit: '', label: {}, value: {} },
                ])
              }
              className="btn-admin-secondary w-full"
            >
              <Plus className="w-4 h-4" /> افزودن ردیف مشخصات فنی
            </button>
          )}
        </div>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف محصول «${deleteTarget?.name?.fa || deleteTarget?.slug}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />

      <MediaPickerModal
        open={pickerTarget !== null}
        title={pickerTarget === 'main' ? 'انتخاب تصویر اصلی محصول' : 'افزودن تصویر به گالری'}
        onClose={() => setPickerTarget(null)}
        onSelect={(url) => {
          if (!editing) return;
          if (pickerTarget === 'main') {
            setEditing({ ...editing, image_url: url });
          } else if (pickerTarget === 'gallery') {
            const current = editing.gallery_urls || [];
            if (!current.includes(url)) {
              setEditing({ ...editing, gallery_urls: [...current, url] });
            }
          }
        }}
      />
    </div>
  );
}
