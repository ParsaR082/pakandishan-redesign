import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminStaff } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_STAFF: Partial<AdminStaff> = {
  department: 'sales',
  full_name: {},
  phone: '',
  extension: '',
  sort_order: 0,
  is_active: true,
};

export function StaffManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminStaff[]>([]);
  const [loading, setLoading] = useState(true);
  const [dept, setDept] = useState('all');
  const [editing, setEditing] = useState<Partial<AdminStaff> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminStaff | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listStaff(dept));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت کارشناسان', 'error');
    } finally {
      setLoading(false);
    }
  }, [dept, push]);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        await adminApi.updateStaff(editing.id, editing);
        push('اطلاعات کارشناس ویرایش شد.');
      } else {
        await adminApi.createStaff(editing);
        push('کارشناس جدید اضافه شد.');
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
      await adminApi.deleteStaff(deleteTarget.id);
      push('کارشناس حذف شد.');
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <select value={dept} onChange={(e) => setDept(e.target.value)} className="admin-select">
          <option value="all">همه واحدها</option>
          <option value="sales">فروش</option>
          <option value="after_sales">خدمات پس از فروش</option>
        </select>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_STAFF })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن کارشناس
          </button>
        )}
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>نام</th>
                  <th>دپارتمان</th>
                  <th>شماره تماس</th>
                  <th>داخلی</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((s) => (
                  <tr key={s.id}>
                    <td className="font-semibold text-white">{s.full_name?.fa || '—'}</td>
                    <td className="text-xs text-[#c2bbb0]">{s.department === 'sales' ? 'فروش' : 'خدمات پس از فروش'}</td>
                    <td className="font-mono text-xs" dir="ltr">{s.phone}</td>
                    <td className="font-mono text-xs">{s.extension || '—'}</td>
                    <td><StatusBadge status={s.is_active ? 'active' : 'inactive'} /></td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setEditing(s)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10"><Pencil className="w-4 h-4" /></button>
                          <button type="button" onClick={() => setDeleteTarget(s)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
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
        title={editing?.id ? 'ویرایش کارشناس' : 'افزودن کارشناس جدید'}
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">واحد</label>
                <select value={editing.department || 'sales'} onChange={(e) => setEditing({ ...editing, department: e.target.value as 'sales' | 'after_sales' })} className="admin-select w-full">
                  <option value="sales">فروش</option>
                  <option value="after_sales">خدمات پس از فروش</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">شماره تماس *</label>
                <input type="text" dir="ltr" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">داخلی</label>
                <input type="text" dir="ltr" value={editing.extension || ''} onChange={(e) => setEditing({ ...editing, extension: e.target.value })} className="admin-input" />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input type="checkbox" checked={Boolean(editing.is_active)} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
              فعال در صفحه تماس
            </label>
            <LocalizedInput label="نام و سمت کارشناس" requiredFa value={editing.full_name || {}} onChange={(full_name) => setEditing({ ...editing, full_name })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف «${deleteTarget?.full_name?.fa}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
