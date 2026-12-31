import React, { useCallback, useEffect, useState } from 'react';
import { Search, Download, Eye, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminLead } from '../types';
import { EmptyState, LoadingState, Modal, StatusBadge, formatDateFa, useToast } from '../components/UiPrimitives';

export function LeadsManager() {
  const { push } = useToast();
  const [items, setItems] = useState<AdminLead[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [selected, setSelected] = useState<AdminLead | null>(null);
  const [notes, setNotes] = useState('');
  const [nextDept, setNextDept] = useState('sales');
  const [assignedTo, setAssignedTo] = useState('');
  const [nextStatus, setNextStatus] = useState<AdminLead['status']>('new');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listLeads({ status: statusFilter, department: deptFilter, q: q.trim() || undefined }));
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت درخواست‌ها', 'error');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, deptFilter, q, push]);

  useEffect(() => {
    load();
  }, [load]);

  const openLead = (l: AdminLead) => {
    setSelected(l);
    setNextStatus(l.status);
    setNextDept(l.department || 'sales');
    setAssignedTo(l.assigned_to || '');
    setNotes(l.internal_notes || '');
  };

  const handleSave = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await adminApi.updateLead(selected.id, {
        status: nextStatus,
        department: nextDept,
        assigned_to: assignedTo,
        internal_notes: notes,
      });
      push('وضعیت درخواست بروزرسانی شد.');
      setSelected(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره تغییرات', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#8e877c] absolute right-3 top-1/2 -translate-y-1/2" />
            <input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="جستجوی نام، تلفن یا کد پیگیری..." className="admin-input pr-9" />
          </div>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="admin-select">
            <option value="all">همه وضعیت‌ها</option>
            <option value="new">جدید</option>
            <option value="contacted">تماس گرفته شده</option>
            <option value="quoted">پیش‌فاکتور ارسال شده</option>
            <option value="closed">بسته شده</option>
          </select>
          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="admin-select">
            <option value="all">همه دپارتمان‌ها</option>
            <option value="sales">فروش</option>
            <option value="after_sales">خدمات پس از فروش</option>
            <option value="admin">اداری</option>
            <option value="other">سایر</option>
          </select>
        </div>
        <a
          href={adminApi.exportLeadsUrl(statusFilter)}
          className="btn-admin-secondary"
        >
          <Download className="w-4 h-4" /> خروجی Excel (CSV)
        </a>
      </div>

      <div className="admin-card overflow-hidden">
        {loading ? <LoadingState /> : items.length === 0 ? <EmptyState message="درخواستی یافت نشد." /> : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>کد پیگیری</th>
                  <th>نام و نام خانوادگی</th>
                  <th>شماره تماس</th>
                  <th>دستگاه / موضوع</th>
                  <th>زبان</th>
                  <th>وضعیت</th>
                  <th>تاریخ</th>
                  <th>مشاهده</th>
                </tr>
              </thead>
              <tbody>
                {items.map((l) => (
                  <tr key={l.id}>
                    <td className="font-mono text-xs text-[#ff9aa0]">{l.reference_code}</td>
                    <td className="font-semibold text-white">{l.full_name}</td>
                    <td className="font-mono text-xs" dir="ltr">{l.phone_normalized}</td>
                    <td className="text-xs max-w-[220px] truncate">{l.machine_type}</td>
                    <td className="uppercase text-[11px] text-[#9e968b]">{l.locale}</td>
                    <td><StatusBadge status={l.status} /></td>
                    <td className="text-xs text-[#a8a095]">{formatDateFa(l.created_at)}</td>
                    <td>
                      <button type="button" onClick={() => openLead(l)} className="p-2 rounded-lg border border-white/10 hover:bg-white/10">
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
        title={`جزئیات درخواست ${selected?.reference_code || ''}`}
        onClose={() => setSelected(null)}
        maxWidth="max-w-xl"
        footer={
          <>
            <button type="button" onClick={() => setSelected(null)} className="btn-admin-secondary">بستن</button>
            <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره وضعیت و یادداشت
            </button>
          </>
        }
      >
        {selected && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-black/30 border border-white/10 text-xs">
              <div><span className="text-[#9e968b]">نام: </span><span className="font-semibold text-white">{selected.full_name}</span></div>
              <div><span className="text-[#9e968b]">تلفن: </span><span className="font-mono text-white" dir="ltr">{selected.phone_normalized}</span></div>
              <div className="col-span-2"><span className="text-[#9e968b]">دستگاه / موضوع: </span><span className="text-white">{selected.machine_type}</span></div>
              <div className="col-span-2"><span className="text-[#9e968b]">توضیحات مشتری: </span><p className="text-[#e6e0d6] mt-1 leading-relaxed">{selected.description || '—'}</p></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">دپارتمان ارجاع‌شده</label>
                <select value={nextDept} onChange={(e) => setNextDept(e.target.value)} className="admin-select w-full">
                  <option value="sales">فروش</option>
                  <option value="after_sales">خدمات پس از فروش</option>
                  <option value="admin">اداری</option>
                  <option value="other">سایر</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold">مسئول پیگیری</label>
                <input type="text" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} placeholder="نام کارشناس..." className="admin-input" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">وضعیت پیگیری</label>
              <select value={nextStatus} onChange={(e) => setNextStatus(e.target.value as AdminLead['status'])} className="admin-select w-full">
                <option value="new">جدید</option>
                <option value="contacted">تماس گرفته شده</option>
                <option value="quoted">پیش‌فاکتور ارسال شده</option>
                <option value="closed">بسته شده</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold">یادداشت داخلی کارشناس فروش</label>
              <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="نتیجه تماس، مبلغ پیش‌فاکتور یا پیگیری بعدی..." className="admin-input" />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
