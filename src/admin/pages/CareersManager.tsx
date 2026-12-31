import React, { useCallback, useEffect, useState } from 'react';
import { Search, Download, Eye, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminApplication } from '../types';
import { EmptyState, LoadingState, Modal, StatusBadge, formatDateFa, useToast } from '../components/UiPrimitives';

export function CareersManager() {
  const { push } = useToast();
  const [items, setItems] = useState<AdminApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<AdminApplication | null>(null);
  const [nextStatus, setNextStatus] = useState<AdminApplication['status']>('new');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listApplications({ status: statusFilter, q: q.trim() || undefined }));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت رزومه‌ها', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, q, push]);

  useEffect(() => {
    load();
  }, [load]);

  const openApp = (a: AdminApplication) => {
    setSelected(a);
    setNextStatus(a.status);
    setNotes(a.internal_notes || '');
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await adminApi.updateApplication(selected.id, { status: nextStatus, internal_notes: notes });
      push('وضعیت رزومه بروزرسانی شد.');
      setSelected(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی نام، تلفن یا ردیف شغلی..." className="admin-input pr-9" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="admin-select">
          <option value="all">همه وضعیت‌ها</option>
          <option value="new">جدید</option>
          <option value="reviewed">بررسی شده</option>
          <option value="interview">دعوت به مصاحبه</option>
          <option value="rejected">رد شده</option>
        </select>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState message="رزومه‌ای یافت نشد." /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>کد پیگیری</th>
                  <th>نام متقاضی</th>
                  <th>تلفن</th>
                  <th>موقعیت شغلی</th>
                  <th>رزومه</th>
                  <th>وضعیت</th>
                  <th>تاریخ</th>
                  <th>جزئیات</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a.id}>
                    <td className="font-mono text-xs text-[#ff9aa0]">{a.reference_code}</td>
                    <td className="font-semibold text-white">{a.full_name}</td>
                    <td className="font-mono text-xs" dir="ltr">{a.phone_normalized}</td>
                    <td className="text-xs">{a.role_category}</td>
                    <td>
                      {a.has_cv ? (
                        <a
                          href={adminApi.applicationCvUrl(a.id)}
                          className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-white"
                        >
                          <Download className="w-3.5 h-3.5" /> دانلود
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td><StatusBadge status={a.status} /></td>
                    <td className="text-xs text-[#a8a095]">{formatDateFa(a.created_at)}</td>
                    <td>
                      <button type="button" onClick={() => openApp(a)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal
        open={Boolean(selected)}
        title={`بررسی رزومه ${selected?.reference_code || ''}`}
        onClose={() => setSelected(null)}
        maxWidth="max-w-xl"
        footer={
          <>
            <button type="button" onClick={() => setSelected(null)} className="btn-admin-secondary">بستن</button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره ارزیابی
            </button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-black/30 border border-white/10">
              <div><span className="text-[#9e968b]">نام: </span><span className="text-white font-semibold">{selected.full_name}</span></div>
              <div><span className="text-[#9e968b]">تلفن: </span><span className="font-mono text-white" dir="ltr">{selected.phone_normalized}</span></div>
              <div><span className="text-[#9e968b]">شغل: </span><span className="text-white">{selected.role_category}</span></div>
              <div><span className="text-[#9e968b]">جنسیت: </span><span className="text-white">{selected.gender || '—'}</span></div>
              <div><span className="text-[#9e968b]">تاهل: </span><span className="text-white">{selected.marital_status || '—'}</span></div>
              <div><span className="text-[#9e968b]">مسکن: </span><span className="text-white">{selected.housing_status || '—'}</span></div>
              <div className="col-span-2"><span className="text-[#9e968b]">نظام وظیفه: </span><span className="text-white">{selected.military_exemption || '—'}</span></div>
              <div className="col-span-2"><span className="text-[#9e968b]">سوابق: </span><p className="text-[#e6e0d6] mt-1 leading-relaxed">{selected.experience_summary || '—'}</p></div>
            </div>
            {selected.has_cv && (
              <a href={adminApi.applicationCvUrl(selected.id)} className="btn-admin-secondary w-full">
                <Download className="w-4 h-4" /> دانلود فایل رزومه (امن)
              </a>
            )}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">وضعیت بررسی</label>
              <select value={nextStatus} onChange={(e) => setNextStatus(e.target.value as AdminApplication['status'])} className="admin-select w-full">
                <option value="new">جدید</option>
                <option value="reviewed">بررسی شده</option>
                <option value="interview">دعوت به مصاحبه</option>
                <option value="rejected">رد شده</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">یادداشت واحد منابع انسانی</label>
              <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="admin-input" />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
