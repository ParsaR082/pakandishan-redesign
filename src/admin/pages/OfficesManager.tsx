import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminOffice } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, useToast } from '../components/UiPrimitives';

const EMPTY_OFFICE: Partial<AdminOffice> = {
  slug: '',
  sort_order: 0,
  phone: '',
  landline: '',
  postal_code: '',
  working_hours: {},
  city: {},
  role: {},
  address: {},
  extension: {},
};

export function OfficesManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminOffice[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Partial<AdminOffice> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminOffice | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listOffices());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت دفاتر', 'error');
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
        await adminApi.updateOffice(editing.id, editing);
        push('اطلاعات دفتر ویرایش شد.');
      } else {
        await adminApi.createOffice(editing);
        push('دفتر جدید اضافه شد.');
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
      await adminApi.deleteOffice(deleteTarget.id);
      push('دفتر حذف شد.');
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
        <span className="text-xs text-[#a8a095]">مجموع: {items.length} دفتر / شعبه</span>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_OFFICE })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن دفتر
          </button>
        )}
      </div>

      {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((o) => (
            <div key={o.id} className="admin-card p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-white">{o.city?.fa || o.slug}</h3>
                    <div className="text-xs text-[#ff9aa0]">{o.role?.fa || ''}</div>
                  </div>
                  <span className="text-[11px] font-mono text-[#8e877c]">{o.slug}</span>
                </div>
                <p className="text-xs text-[#c2bbb0] leading-relaxed">{o.address?.fa || '—'}</p>
                <div className="text-xs text-[#a8a095] space-y-1 pt-2 border-t border-white/5" dir="ltr">
                  <div>Mobile: {o.phone || '—'}</div>
                  <div>Tel: {o.landline || '—'}</div>
                  <div>Postal: {o.postal_code || '—'}</div>
                </div>
              </div>
              {canWrite && (
                <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                  <button type="button" onClick={() => setEditing(o)} className="flex-1 btn-admin-secondary py-1.5 text-xs">
                    <Pencil className="w-3.5 h-3.5" /> ویرایش
                  </button>
                  <button type="button" onClick={() => setDeleteTarget(o)} className="p-1.5 rounded-lg border border-white/10 text-red-400 hover:bg-red-500/15">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(editing)}
        title={editing?.id ? 'ویرایش دفتر' : 'افزودن دفتر جدید'}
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
              <div className="space-y-1">
                <label className="text-xs font-semibold">اسلاگ *</label>
                <input type="text" dir="ltr" value={editing.slug || ''} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">موبایل / تماس اصلی *</label>
                <input type="text" dir="ltr" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">تلفن ثابت</label>
                <input type="text" dir="ltr" value={editing.landline || ''} onChange={(e) => setEditing({ ...editing, landline: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">کد پستی</label>
                <input type="text" dir="ltr" value={editing.postal_code || ''} onChange={(e) => setEditing({ ...editing, postal_code: e.target.value })} className="admin-input" />
              </div>
            </div>
            <LocalizedInput label="شهر" requiredFa value={editing.city || {}} onChange={(city) => setEditing({ ...editing, city })} />
            <LocalizedInput label="نقش / عنوان دفتر" value={editing.role || {}} onChange={(role) => setEditing({ ...editing, role })} />
            <LocalizedInput label="آدرس کامل" multiline value={editing.address || {}} onChange={(address) => setEditing({ ...editing, address })} />
            <LocalizedInput label="ساعات کاری" value={editing.working_hours || {}} onChange={(working_hours) => setEditing({ ...editing, working_hours })} />
            <LocalizedInput label="داخلی / توضیح تماس" value={editing.extension || {}} onChange={(extension) => setEditing({ ...editing, extension })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف دفتر «${deleteTarget?.city?.fa || deleteTarget?.slug}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
