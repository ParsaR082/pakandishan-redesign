import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminEvent } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_EVENT: Partial<AdminEvent> = {
  slug: '',
  event_year: String(new Date().getFullYear()),
  event_date: null,
  image_url: '',
  status: 'published',
  sort_order: 0,
  title: {},
  summary: {},
  body: {},
};

export function EventsManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Partial<AdminEvent> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminEvent | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listEvents(q.trim() || undefined));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت رویدادها', 'error');
    } finally {
      setLoading(false);
    }
  }, [q, push]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await adminApi.updateEvent(editing.id, editing);
        push('رویداد ویرایش شد.');
      } else {
        await adminApi.createEvent(editing);
        push('رویداد جدید ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره رویداد', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteEvent(deleteTarget.id);
      push('رویداد حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف رویداد', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی سال یا عنوان رویداد..." className="admin-input pr-9" />
        </div>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_EVENT })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن رویداد
          </button>
        )}
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>سال</th>
                  <th>عنوان</th>
                  <th>اسلاگ</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((e) => (
                  <tr key={e.id}>
                    <td className="font-mono text-xs text-[#ff9aa0]">{e.event_year}</td>
                    <td className="font-semibold text-white">{e.title?.fa || e.slug}</td>
                    <td className="font-mono text-xs text-[#8e877c]">{e.slug}</td>
                    <td><StatusBadge status={e.status} /></td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setEditing(e)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10"><Pencil className="w-4 h-4" /></button>
                          <button type="button" onClick={() => setDeleteTarget(e)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'ویرایش رویداد' : 'افزودن رویداد جدید'}
        onClose={() => setEditing(null)}
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="btn-admin-secondary">انصراف</button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره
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
                <label className="text-xs font-semibold">سال رویداد *</label>
                <input type="text" dir="ltr" value={editing.event_year || ''} onChange={(e) => setEditing({ ...editing, event_year: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">تاریخ دقیق</label>
                <input type="date" dir="ltr" value={editing.event_date || ''} onChange={(e) => setEditing({ ...editing, event_date: e.target.value || null })} className="admin-input" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold">آدرس تصویر</label>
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
            <LocalizedInput label="عنوان رویداد" requiredFa value={editing.title || {}} onChange={(title) => setEditing({ ...editing, title })} />
            <LocalizedInput label="خلاصه" multiline value={editing.summary || {}} onChange={(summary) => setEditing({ ...editing, summary })} />
            <LocalizedInput label="متن کامل" multiline value={editing.body || {}} onChange={(body) => setEditing({ ...editing, body })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف رویداد «${deleteTarget?.title?.fa || deleteTarget?.slug}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
