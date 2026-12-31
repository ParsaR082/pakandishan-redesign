import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminSeo } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_SEO: Partial<AdminSeo> = {
  route_path: '/',
  seo_title: {},
  seo_description: {},
  canonical_override: '',
  noindex: false,
};

export function SeoManager() {
  const { push } = useToast();
  const [items, setItems] = useState<AdminSeo[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminSeo> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminSeo | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listSeo());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت تنظیمات سئو', 'error');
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
      await adminApi.upsertSeo(editing);
      push('متادیتای سئو ذخیره شد.');
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره سئو', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteSeo(deleteTarget.id);
      push('رکورد سئو حذف شد.');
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
        <span className="text-xs text-[#a8a095]">تنظیمات سئو اختصاصی برای هر مسیر وب‌سایت (Title ≤ 65، Description ≤ 160)</span>
        <button type="button" onClick={() => setEditing({ ...EMPTY_SEO })} className="btn-admin-primary">
          <Plus className="w-4 h-4" /> افزودن / ویرایش مسیر
        </button>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState message="هنوز متادیتای سئوی اختصاصی ثبت نشده است." /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>مسیر (Route)</th>
                  <th>عنوان سئو (FA)</th>
                  <th>ایندکس</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {items.map((s) => (
                  <tr key={s.id}>
                    <td className="font-mono text-xs text-[#ff9aa0]" dir="ltr">{s.route_path}</td>
                    <td className="text-xs max-w-md truncate">{s.seo_title?.fa || '—'}</td>
                    <td><StatusBadge status={s.noindex ? 'draft' : 'published'} label={s.noindex ? 'noindex' : 'index'} /></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => setEditing(s)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10"><Pencil className="w-4 h-4" /></button>
                        <button type="button" onClick={() => setDeleteTarget(s)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(editing)}
        title="تنظیمات سئو مسیر"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold">مسیر صفحه *</label>
                <input type="text" dir="ltr" value={editing.route_path || ''} onChange={(e) => setEditing({ ...editing, route_path: e.target.value })} placeholder="/products" className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">Canonical Override (اختیاری)</label>
                <input type="url" dir="ltr" value={editing.canonical_override || ''} onChange={(e) => setEditing({ ...editing, canonical_override: e.target.value })} placeholder="https://pakandishan.com/..." className="admin-input" />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input type="checkbox" checked={Boolean(editing.noindex)} onChange={(e) => setEditing({ ...editing, noindex: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
              عدم ایندکس در موتورهای جستجو (noindex)
            </label>
            <LocalizedInput label="عنوان سئو (Title)" maxHint={65} value={editing.seo_title || {}} onChange={(seo_title) => setEditing({ ...editing, seo_title })} />
            <LocalizedInput label="توضیحات متا (Description)" multiline maxHint={160} value={editing.seo_description || {}} onChange={(seo_description) => setEditing({ ...editing, seo_description })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف تنظیمات سئو مسیر «${deleteTarget?.route_path}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
