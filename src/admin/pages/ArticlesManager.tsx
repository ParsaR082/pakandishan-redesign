import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminArticle } from '../types';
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

const EMPTY_ARTICLE = (): Partial<AdminArticle> => ({
  slug: '',
  published_at: new Date().toISOString().slice(0, 10),
  date_fa: '',
  read_time_min: 5,
  image_url: '',
  status: 'published',
  category: {},
  title: {},
  excerpt: {},
  paragraphs: {},
  seo_title: {},
  seo_description: {},
});

export function ArticlesManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminArticle[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [editing, setEditing] = useState<Partial<AdminArticle> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminArticle | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.listArticles({
        q: q.trim() || undefined,
        status: statusFilter,
        limit: PAGE_SIZE,
        offset,
      });
      setItems(res.items);
      setTotal(res.total);
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت مقالات', 'error');
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, offset, push]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await adminApi.updateArticle(editing.id, editing);
        push('مقاله ویرایش شد.');
      } else {
        await adminApi.createArticle(editing);
        push('مقاله جدید ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره مقاله', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteArticle(deleteTarget.id);
      push('مقاله حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف مقاله', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#a8a095]">مجموع: {total} مقاله</span>
        {canWrite && (
          <button type="button" onClick={() => setEditing(EMPTY_ARTICLE())} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن مقاله جدید
          </button>
        )}
      </div>

      <div className="admin-card p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => {
              setOffset(0);
              setQ(e.target.value);
            }}
            placeholder="جستجوی عنوان یا اسلاگ مقاله..."
            className="admin-input pr-9"
          />
        </div>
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
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>عنوان</th>
                  <th>تاریخ انتشار</th>
                  <th>زمان مطالعه</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <div className="font-semibold text-white max-w-md truncate">{a.title?.fa || a.slug}</div>
                      <div className="text-[11px] font-mono text-[#8e877c] truncate max-w-md">{a.slug}</div>
                    </td>
                    <td className="text-xs text-[#c2bbb0]">{a.date_fa || a.published_at}</td>
                    <td className="text-xs">{a.read_time_min} دقیقه</td>
                    <td>
                      <StatusBadge status={a.status} />
                    </td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setEditing(a)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button type="button" onClick={() => setDeleteTarget(a)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400">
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

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'ویرایش مقاله' : 'افزودن مقاله جدید'}
        onClose={() => setEditing(null)}
        maxWidth="max-w-4xl"
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="btn-admin-secondary">انصراف</button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره مقاله
            </button>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold">اسلاگ *</label>
                <input type="text" dir="ltr" value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">تاریخ میلادی *</label>
                <input type="date" dir="ltr" value={editing.published_at || ''} onChange={(e) => setEditing({ ...editing, published_at: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">زمان مطالعه (دقیقه)</label>
                <input type="number" min={1} value={editing.read_time_min ?? 5} onChange={(e) => setEditing({ ...editing, read_time_min: Number(e.target.value) })} className="admin-input" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">تاریخ شمسی نمایشی</label>
                <input type="text" value={editing.date_fa || ''} onChange={(e) => setEditing({ ...editing, date_fa: e.target.value })} placeholder="۱۴۰۴/۱۰/۱۲" className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">آدرس تصویر شاخص</label>
                <input type="text" dir="ltr" value={editing.image_url || ''} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">وضعیت</label>
                <select value={editing.status || 'published'} onChange={(e) => setEditing({ ...editing, status: e.target.value as 'draft' | 'published' })} className="admin-select w-full">
                  <option value="published">منتشر شده</option>
                  <option value="draft">پیش‌نویس</option>
                </select>
              </div>
            </div>
            <LocalizedInput label="دسته‌بندی مقاله" value={editing.category || {}} onChange={(category) => setEditing({ ...editing, category })} />
            <LocalizedInput label="عنوان مقاله" requiredFa value={editing.title || {}} onChange={(title) => setEditing({ ...editing, title })} />
            <LocalizedInput label="خلاصه (Excerpt)" multiline value={editing.excerpt || {}} onChange={(excerpt) => setEditing({ ...editing, excerpt })} />
            <LocalizedListInput label="پاراگراف‌های متن مقاله" value={editing.paragraphs || {}} onChange={(paragraphs) => setEditing({ ...editing, paragraphs })} itemPlaceholder="متن پاراگراف..." />
            <div className="pt-3 border-t border-white/10 space-y-3">
              <LocalizedInput label="عنوان سئو" maxHint={65} value={editing.seo_title || {}} onChange={(seo_title) => setEditing({ ...editing, seo_title })} />
              <LocalizedInput label="توضیحات سئو" multiline maxHint={160} value={editing.seo_description || {}} onChange={(seo_description) => setEditing({ ...editing, seo_description })} />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف مقاله «${deleteTarget?.title?.fa || deleteTarget?.slug}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
