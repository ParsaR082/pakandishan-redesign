import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Shield } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminUser, AuthUser } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

interface UserDraft {
  id?: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  password: string;
  is_active: boolean;
  is_superuser: boolean;
  roles: string[];
}

const EMPTY_USER: UserDraft = {
  username: '',
  email: '',
  first_name: '',
  last_name: '',
  password: '',
  is_active: true,
  is_superuser: false,
  roles: ['Content Editor'],
};

export function UsersManager({ currentUser }: { currentUser: AuthUser }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminUser[]>([]);
  const [roles, setRoles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<UserDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminUser | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [u, r] = await Promise.all([adminApi.listUsers(), adminApi.listRoles()]);
      setItems(u);
      setRoles(r);
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت کاربران', 'error');
    } finally {
      setLoading(false);
    }
  }, [push]);

  useEffect(() => {
    load();
  }, [load]);

  const toggleRole = (role: string) => {
    if (!editing) return;
    const has = editing.roles.includes(role);
    setEditing({
      ...editing,
      roles: has ? editing.roles.filter((r) => r !== role) : [...editing.roles, role],
    });
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      if (editing.id) {
        const payload: Record<string, unknown> = {
          email: editing.email,
          first_name: editing.first_name,
          last_name: editing.last_name,
          is_active: editing.is_active,
          is_superuser: editing.is_superuser,
          roles: editing.roles,
        };
        if (editing.password.trim()) payload.password = editing.password;
        await adminApi.updateUser(editing.id, payload);
        push('اطلاعات کاربر ویرایش شد.');
      } else {
        await adminApi.createUser({ ...editing });
        push('کاربر جدید ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره کاربر', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteUser(deleteTarget.id);
      push('کاربر حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف کاربر', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#a8a095]">مدیریت کاربران و نقش‌های دسترسی (RBAC)</span>
        <button type="button" onClick={() => setEditing({ ...EMPTY_USER })} className="btn-admin-primary">
          <Plus className="w-4 h-4" /> افزودن کاربر
        </button>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>نام کاربری</th>
                  <th>ایمیل</th>
                  <th>نقش‌ها</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {items.map((u) => (
                  <tr key={u.id}>
                    <td className="font-semibold text-white">
                      {u.username}
                      {u.is_superuser && (
                        <span className="mr-2 inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#e01b22]/20 text-[#ff9aa0]">
                          <Shield className="w-3 h-3" /> Super
                        </span>
                      )}
                    </td>
                    <td className="text-xs text-[#c2bbb0]" dir="ltr">{u.email || '—'}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {u.roles.map((r) => (
                          <span key={r} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                            {r}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td><StatusBadge status={u.is_active ? 'active' : 'inactive'} /></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setEditing({
                              id: u.id,
                              username: u.username,
                              email: u.email,
                              first_name: u.first_name,
                              last_name: u.last_name,
                              password: '',
                              is_active: u.is_active,
                              is_superuser: u.is_superuser,
                              roles: u.roles,
                            })
                          }
                          className="p-2 rounded-lg border border-white/10 hover:bg-white/10"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        {u.id !== currentUser.id && (
                          <button type="button" onClick={() => setDeleteTarget(u)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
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
        title={editing?.id ? 'ویرایش کاربر' : 'افزودن کاربر جدید'}
        onClose={() => setEditing(null)}
        maxWidth="max-w-lg"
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">نام کاربری *</label>
                <input type="text" dir="ltr" disabled={Boolean(editing.id)} value={editing.username} onChange={(e) => setEditing({ ...editing, username: e.target.value })} className="admin-input disabled:opacity-50" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">ایمیل</label>
                <input type="email" dir="ltr" value={editing.email} onChange={(e) => setEditing({ ...editing, email: e.target.value })} className="admin-input" />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">
                {editing.id ? 'رمز عبور جدید (اختیاری)' : 'رمز عبور * (حداقل ۱۰ کاراکتر)'}
              </label>
              <input type="password" dir="ltr" value={editing.password} onChange={(e) => setEditing({ ...editing, password: e.target.value })} className="admin-input" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold">نقش‌های دسترسی</label>
              <div className="grid grid-cols-2 gap-2">
                {roles.map((r) => (
                  <label key={r} className="flex items-center gap-2 p-2.5 rounded-lg bg-black/25 border border-white/10 text-xs cursor-pointer">
                    <input type="checkbox" checked={editing.roles.includes(r)} onChange={() => toggleRole(r)} className="accent-[#e01b22] w-4 h-4" />
                    {r}
                  </label>
                ))}
              </div>
            </div>
            <div className="flex gap-6 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.is_active} onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
                حساب فعال
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={editing.is_superuser} onChange={(e) => setEditing({ ...editing, is_superuser: e.target.checked })} className="accent-[#e01b22] w-4 h-4" />
                دسترسی کامل (Superuser)
              </label>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف کاربر «${deleteTarget?.username}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
