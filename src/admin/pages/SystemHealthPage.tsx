import React, { useEffect, useState } from 'react';
import { HardDrive, Database, RefreshCw, AlertTriangle, Activity } from 'lucide-react';
import { adminApi } from '../api';
import type { SystemHealthData } from '../types';
import { EmptyState, LoadingState, formatBytes, formatDateFa } from '../components/UiPrimitives';

export function SystemHealthPage() {
  const [data, setData] = useState<SystemHealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setData(await adminApi.systemHealth());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت وضعیت سیستم');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState label="در حال بررسی سلامت سرور و لاگ‌ها..." />;
  if (error || !data) {
    return (
      <div className="admin-card p-6 text-sm text-red-300 flex items-center justify-between">
        <span>{error}</span>
        <button type="button" onClick={load} className="btn-admin-secondary">
          <RefreshCw className="w-4 h-4" /> تلاش مجدد
        </button>
      </div>
    );
  }

  const isHighDisk = data.disk_used_percent >= 85;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#a8a095]">پایش فضای دیسک سرور، رسانه‌ها و گزارش تغییرات ادمین (Audit Log)</span>
        <button type="button" onClick={load} className="btn-admin-secondary">
          <RefreshCw className="w-4 h-4" /> بروزرسانی
        </button>
      </div>

      {isHighDisk && (
        <div className="p-4 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0 text-red-400" />
          <span>
            هشدار: مصرف دیسک به <strong>{data.disk_used_percent}%</strong> رسیده است! لطفاً فایل‌های موقت و بکاپ‌های قدیمی را بررسی کنید.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="admin-card p-5 space-y-2 md:col-span-2">
          <div className="flex items-center justify-between text-xs text-[#a8a095]">
            <span>مصرف دیسک سرور</span>
            <HardDrive className="w-4 h-4" />
          </div>
          <div className="flex items-end justify-between">
            <div className="text-2xl font-extrabold text-white">{data.disk_used_percent}%</div>
            <div className="text-xs text-[#a8a095]">
              {formatBytes(data.disk_used_bytes)} / {formatBytes(data.disk_total_bytes)}
            </div>
          </div>
          <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${isHighDisk ? 'bg-red-500' : 'bg-emerald-500'}`}
              style={{ width: `${Math.min(100, data.disk_used_percent)}%` }}
            />
          </div>
          <div className="text-[11px] text-[#9e968b]">فضای آزاد: {formatBytes(data.disk_free_bytes)}</div>
        </div>

        <div className="admin-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#a8a095]">
            <span>حجم رسانه‌ها و رزومه‌ها</span>
            <Database className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-white">{formatBytes(data.media_bytes + data.private_media_bytes)}</div>
          <div className="text-[11px] text-[#9e968b]">
            عمومی: {formatBytes(data.media_bytes)} • رزومه: {formatBytes(data.private_media_bytes)}
          </div>
        </div>

        <div className="admin-card p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-[#a8a095]">
            <span>دیتابیس و ریدایرکت‌ها</span>
            <Activity className="w-4 h-4" />
          </div>
          <div className="text-xl font-extrabold text-white">{formatBytes(data.db_bytes)}</div>
          <div className="text-[11px] text-[#9e968b]">{data.redirect_count} قانون ریدایرکت فعال</div>
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10">
          <h3 className="text-sm font-bold text-white">آخرین تغییرات پنل ادمین (Audit Log)</h3>
        </div>
        {data.audit_logs.length === 0 ? (
          <EmptyState message="هنوز رویداد مدیریتی ثبت نشده است." />
        ) : (
          <div className="overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>زمان</th>
                  <th>کاربر</th>
                  <th>عملیات</th>
                  <th>ماژول</th>
                  <th>شرح</th>
                </tr>
              </thead>
              <tbody>
                {data.audit_logs.map((l) => (
                  <tr key={l.id}>
                    <td className="text-xs text-[#a8a095]">{formatDateFa(l.created_at)}</td>
                    <td className="font-semibold text-xs text-white">{l.username || '—'}</td>
                    <td className="font-mono text-[11px] text-[#ff9aa0]">{l.action}</td>
                    <td className="font-mono text-[11px] text-[#c2bbb0]">{l.model_name}</td>
                    <td className="text-xs">{l.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
