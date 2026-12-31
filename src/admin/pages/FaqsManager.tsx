import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminFaq } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_FAQ: Partial<AdminFaq> = {
  category: 'general',
  sort_order: 0,
  is_published: true,
  question: {},
  answer: {},
};

export function FaqsManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminFaq[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminFaq> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaq | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listFaqs());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت سوالات', 'error');
    } finally {
      setLoading(false);
    }
  }, [push]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await adminApi.updateFaq(editing.id, editing);
        push('سوال متداول ویرایش شد.');
      } else {
        await adminApi.createFaq(editing);
        push('سوال متداول جدید اضافه شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteFaq(deleteTarget.id);
      push('سوال حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#a8a095]">مجموع: {items.length} سوال</span>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_FAQ })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن سوال
          </button>
        )}
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ترتیب</th>
                  <th>دسته</th>
                  <th>سوال</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((f) => (
                  <tr key={f.id}>
                    <td className="font-mono text-xs">{f.sort_order}</td>
                    <td className="text-xs text-[#c2bbb0]">{f.category}</td>
                    <td className="font-semibold text-white max-w-lg truncate">{f.question?.fa || `#${f.id}`}</td>
                    <td><StatusBadge status={f.is_published ? 'published' : 'draft'} /></td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setEditing(f)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10"><Pencil className="w-4 h-4" /></button>
                          <button type="button" onClick={() => setDeleteTarget(f)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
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
        title={editing?.id ? 'ویرایش سوال متداول' : 'افزودن سوال متداول'}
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
              <div className="space-y-1">
                <label className="text-xs font-semibold">دسته‌بندی</label>
                <input type="text" value={editing.category || ''} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">ترتیب</label>
                <input type="number" min={0} value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} className="admin-input" />
              </div>
              <label className="inline-flex items-center gap-2 text-xs mt-5 cursor-pointer">
                <input type="checkbox" checked={Boolean(editing.is_published)} onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
                منتشر شده در سایت
              </label>
            </div>
            <LocalizedInput label="سوال" requiredFa value={editing.question || {}} onChange={(question) => setEditing({ ...editing, question })} />
            <LocalizedInput label="پاسخ" multiline value={editing.answer || {}} onChange={(answer) => setEditing({ ...editing, answer })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message="آیا از حذف این سوال متداول مطمئن هستید؟"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
