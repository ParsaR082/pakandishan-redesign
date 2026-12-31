import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Upload, Download, Loader2, ArrowLeft } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminRedirect } from '../types';
import { ConfirmDialog, EmptyState, LoadingState, Modal, StatusBadge, useToast } from '../components/UiPrimitives';

const EMPTY_REDIRECT: Partial<AdminRedirect> = {
  source_path: '/',
  target_url: '/',
  status_code: 301,
  is_active: true,
  note: '',
};

export function RedirectsManager() {
  const { push } = useToast();
  const [items, setItems] = useState<AdminRedirect[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState<Partial<AdminRedirect> | null>(null);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminRedirect | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listRedirects(q.trim() || undefined));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت ریدایرکت‌ها', 'error');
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
        await adminApi.updateRedirect(editing.id, editing);
        push('قانون ریدایرکت ویرایش شد.');
      } else {
        await adminApi.createRedirect(editing);
        push('قانون ریدایرکت ایجاد شد.');
      }
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره ریدایرکت', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setSaving(true);
    try {
      await adminApi.deleteRedirect(deleteTarget.id);
      push('قانون ریدایرکت حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleImportCsv = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await adminApi.importRedirectsCsv(fd);
      push(`ایمپورت انجام شد: ${res.created} جدید، ${res.updated} بروزرسانی، ${res.skipped} رد شده`);
      if (res.errors.length > 0) {
        push(res.errors[0], 'error');
      }
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ایمپورت CSV', 'error');
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="جستجوی مسیر مبدا یا مقصد..."
            className="admin-input pr-9"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleImportCsv}
          />
          <button
            type="button"
            disabled={importing}
            onClick={() => fileRef.current?.click()}
            className="btn-admin-secondary"
          >
            {importing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            ایمپورت CSV
          </button>
          <a href={adminApi.exportRedirectsUrl()} className="btn-admin-secondary">
            <Download className="w-4 h-4" /> خروجی CSV
          </a>
          <a href={adminApi.exportRedirectsNginxUrl()} className="btn-admin-secondary">
            <Download className="w-4 h-4" /> خروجی Nginx (.conf)
          </a>
          <button
            type="button"
            onClick={() => setEditing({ ...EMPTY_REDIRECT })}
            className="btn-admin-primary"
          >
            <Plus className="w-4 h-4" /> افزودن ریدایرکت
          </button>
        </div>
      </div>

      <div className="text-xs text-[#9e968b] admin-card p-3">
        مجموع قوانین ثبت‌شده: <strong className="text-white">{items.length}</strong> — فایل CSV می‌تواند ستون‌های{' '}
        <code>source_path</code>، <code>target_url</code>، <code>status_code</code> و <code>note</code> (یا{' '}
        <code>old_url / new_url</code>) داشته باشد.
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="هنوز قانون ریدایرکتی ثبت نشده است. می‌توانید فایل URL_REDIRECT_MAP.csv را ایمپورت کنید." />
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>کد</th>
                  <th>مسیر مبدا → مقصد</th>
                  <th>وضعیت</th>
                  <th>توضیح</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {items.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#ff9aa0]">
                        {r.status_code}
                      </span>
                    </td>
                    <td dir="ltr" className="text-left">
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="text-[#d6cfc4] truncate max-w-[260px]">{r.source_path}</span>
                        <ArrowLeft className="w-3.5 h-3.5 text-[#ff6a70] rotate-180 shrink-0" />
                        <span className="text-emerald-300 truncate max-w-[260px]">
                          {r.status_code === 410 ? '410 Gone' : r.target_url}
                        </span>
                      </div>
                    </td>
                    <td>
                      <StatusBadge status={r.is_active ? 'active' : 'inactive'} />
                    </td>
                    <td className="text-xs text-[#9e968b] max-w-[180px] truncate">{r.note || '—'}</td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <button type="button" onClick={() => setEditing(r)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => setDeleteTarget(r)} className="p-2 rounded-lg border border-white/10 hover:bg-red-500/15 text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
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
        title={editing?.id ? 'ویرایش ریدایرکت' : 'افزودن ریدایرکت جدید'}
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
            <div className="space-y-1">
              <label className="text-xs font-semibold">مسیر مبدا (Source Path) *</label>
              <input
                type="text"
                dir="ltr"
                value={editing.source_path || ''}
                onChange={(e) => setEditing({ ...editing, source_path: e.target.value })}
                placeholder="/old-product-url"
                className="admin-input"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold">کد وضعیت</label>
                <select
                  value={editing.status_code || 301}
                  onChange={(e) =>
                    setEditing({ ...editing, status_code: Number(e.target.value) as 301 | 302 | 410 })
                  }
                  className="admin-select w-full"
                >
                  <option value={301}>301 (دائمی)</option>
                  <option value={302}>302 (موقت)</option>
                  <option value={410}>410 (حذف‌شده)</option>
                </select>
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold">آدرس مقصد (Target URL)</label>
                <input
                  type="text"
                  dir="ltr"
                  disabled={editing.status_code === 410}
                  value={editing.target_url || ''}
                  onChange={(e) => setEditing({ ...editing, target_url: e.target.value })}
                  placeholder="/products/new-slug"
                  className="admin-input disabled:opacity-40"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">یادداشت (اختیاری)</label>
              <input
                type="text"
                value={editing.note || ''}
                onChange={(e) => setEditing({ ...editing, note: e.target.value })}
                className="admin-input"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.is_active)}
                onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
                className="accent-[#e01b22] w-4 h-4"
              />
              قانون ریدایرکت فعال باشد
            </label>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف ریدایرکت «${deleteTarget?.source_path}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={saving}
      />
    </div>
  );
}
