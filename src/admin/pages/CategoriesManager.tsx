import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminCategory } from '../types';
import {
  ConfirmDialog,
  EmptyState,
  LoadingState,
  LocalizedInput,
  Modal,
  useToast,
} from '../components/UiPrimitives';

const EMPTY_CAT: Partial<AdminCategory> = {
  slug: '',
  sort_order: 0,
  image_url: '',
  title: {},
  subtitle: {},
  description: {},
};

export function CategoriesManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminCategory> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listCategories());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت دسته‌بندی‌ها', 'error');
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
        await adminApi.updateCategory(editing.id, editing);
        push('دسته‌بندی ویرایش شد.');
      } else {
        await adminApi.createCategory(editing);
        push('دسته‌بندی جدید ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره دسته‌بندی', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteCategory(deleteTarget.id);
      push('دسته‌بندی حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'امکان حذف این دسته‌بندی وجود ندارد.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#a8a095]">مجموع: {items.length} دسته‌بندی</span>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_CAT })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن دسته‌بندی
          </button>
        )}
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
                  <th>ترتیب</th>
                  <th>اسلاگ</th>
                  <th>عنوان فارسی</th>
                  <th>تعداد محصول</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((c) => (
                  <tr key={c.id}>
                    <td className="font-mono text-xs">{c.sort_order}</td>
                    <td className="font-mono text-xs text-[#c2bbb0]">{c.slug}</td>
                    <td className="font-semibold text-white">{c.title?.fa || c.slug}</td>
                    <td>
                      <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs">
                        {c.product_count}
                      </span>
                    </td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditing(c)}
                            className="p-2 rounded-lg border border-white/10 hover:bg-white/10"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(c)}
                            className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"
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
      </div>

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'ویرایش دسته‌بندی' : 'افزودن دسته‌بندی جدید'}
        onClose={() => setEditing(null)}
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="btn-admin-secondary">
              انصراف
            </button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره
            </button>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">اسلاگ *</label>
                <input
                  type="text"
                  dir="ltr"
                  value={editing.slug || ''}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  className="admin-input"
                />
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
              <div className="space-y-1">
                <label className="text-xs font-semibold">آدرس تصویر</label>
                <input
                  type="text"
                  dir="ltr"
                  value={editing.image_url || ''}
                  onChange={(e) => setEditing({ ...editing, image_url: e.target.value })}
                  className="admin-input"
                />
              </div>
            </div>
            <LocalizedInput
              label="عنوان دسته‌بندی"
              requiredFa
              value={editing.title || {}}
              onChange={(title) => setEditing({ ...editing, title })}
            />
            <LocalizedInput
              label="زیرعنوان"
              value={editing.subtitle || {}}
              onChange={(subtitle) => setEditing({ ...editing, subtitle })}
            />
            <LocalizedInput
              label="توضیحات"
              multiline
              value={editing.description || {}}
              onChange={(description) => setEditing({ ...editing, description })}
            />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف دسته‌بندی «${deleteTarget?.title?.fa || deleteTarget?.slug}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
