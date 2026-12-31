import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminRepresentative } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, LocalizedInput, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_REP: Partial<AdminRepresentative> = {
  province_code: '',
  province_name: {},
  agent_name: '',
  phone: '',
  address: {},
  is_active: true,
  sort_order: 0,
};

export function RepresentativesManager({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminRepresentative[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Partial<AdminRepresentative> | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminRepresentative | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listReps(q.trim() || undefined));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت نمایندگان', 'error');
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
        await adminApi.updateRep(editing.id, editing);
        push('اطلاعات نماینده ویرایش شد.');
      } else {
        await adminApi.createRep(editing);
        push('نماینده جدید اضافه شد.');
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
      await adminApi.deleteRep(deleteTarget.id);
      push('نماینده حذف شد.');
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
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی استان، نماینده یا تلفن..." className="admin-input pr-9" />
        </div>
        {canWrite && (
          <button type="button" onClick={() => setEditing({ ...EMPTY_REP })} className="btn-admin-primary">
            <Plus className="w-4 h-4" /> افزودن نماینده
          </button>
        )}
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>کد</th>
                  <th>استان</th>
                  <th>نام نماینده</th>
                  <th>تلفن</th>
                  <th>وضعیت</th>
                  {canWrite && <th>عملیات</th>}
                </tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td className="font-mono text-xs text-[#a8a095]">{r.province_code}</td>
                    <td className="font-semibold text-white">{r.province_name?.fa || r.province_code}</td>
                    <td className="text-xs">{r.agent_name || '—'}</td>
                    <td className="font-mono text-xs" dir="ltr">{r.phone || '—'}</td>
                    <td><StatusBadge status={r.is_active ? 'active' : 'inactive'} /></td>
                    {canWrite && (
                      <td>
                        <div className="flex items-center gap-1.5">
                          <button type="button" onClick={() => setEditing(r)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10"><Pencil className="w-4 h-4" /></button>
                          <button type="button" onClick={() => setDeleteTarget(r)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400"><Trash2 className="w-4 h-4" /></button>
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
        title={editing?.id ? 'ویرایش نماینده مجاز' : 'افزودن نماینده مجاز'}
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
                <label className="text-xs font-semibold">کد استان *</label>
                <input type="text" dir="ltr" value={editing.province_code || ''} onChange={(e) => setEditing({ ...editing, province_code: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">نام نماینده</label>
                <input type="text" value={editing.agent_name || ''} onChange={(e) => setEditing({ ...editing, agent_name: e.target.value })} className="admin-input" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">شماره تماس</label>
                <input type="text" dir="ltr" value={editing.phone || ''} onChange={(e) => setEditing({ ...editing, phone: e.target.value })} className="admin-input" />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input type="checkbox" checked={Boolean(editing.is_active)} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
              نماینده فعال است
            </label>
            <LocalizedInput label="نام استان" requiredFa value={editing.province_name || {}} onChange={(province_name) => setEditing({ ...editing, province_name })} />
            <LocalizedInput label="آدرس" multiline value={editing.address || {}} onChange={(address) => setEditing({ ...editing, address })} />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف نماینده استان «${deleteTarget?.province_name?.fa || deleteTarget?.province_code}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
