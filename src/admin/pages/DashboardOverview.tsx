import React, { useEffect, useState } from 'react';
import {
  Package,
  FolderTree,
  FileText,
  Calendar,
  MessageSquare,
  Briefcase,
  MapPin,
  Image as ImageIcon,
  RefreshCw,
  ArrowLeft,
  Users,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { adminApi } from '../api';
import type { AdminStats, AuthUser } from '../types';
import { LoadingState, StatusBadge, formatDateFa } from '../components/UiPrimitives';

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = false,
  onClick,
}: {
  label: string;
  value: number | string;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`admin-card p-5 text-right flex flex-col gap-3 transition hover:border-white/25 ${
        accent ? 'border-[#e01b22]/35 bg-[#e01b22]/[0.06]' : ''
      } ${onClick ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className="flex items-center justify-between w-full">
        <span className="text-xs font-medium text-[#a8a095]">{label}</span>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center ${
            accent ? 'bg-[#e01b22]/20 text-[#ff6a70]' : 'bg-white/5 text-[#d6cfc4]'
          }`}
        >
          <Icon className="w-4 h-4" />
        </div>
      </div>
      <div className="text-3xl font-extrabold text-white tabular-nums">{value}</div>
      {sub && <div className="text-[11px] text-[#9e968b]">{sub}</div>}
    </button>
  );
}

export function DashboardOverview({
  user,
  onNavigate,
}: {
  user: AuthUser;
  onNavigate: (path: string) => void;
}) {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      setStats(await adminApi.stats());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت آمار');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <LoadingState label="در حال بارگذاری آمار داشبورد..." />;
  if (error || !stats) {
    return (
      <div className="admin-card p-6 text-sm text-red-300 flex items-center justify-between">
        <span>{error || 'خطای نامشخص'}</span>
        <button type="button" onClick={load} className="btn-admin-secondary">
          <RefreshCw className="w-4 h-4" /> تلاش مجدد
        </button>
      </div>
    );
  }

  const c = stats.counts;
  const chartData = [
    { name: 'محصولات', count: c.products_total ?? 0 },
    { name: 'دسته‌بندی', count: c.categories ?? 0 },
    { name: 'مقالات', count: c.articles_total ?? 0 },
    { name: 'رویدادها', count: c.events ?? 0 },
    { name: 'نمایندگان', count: c.representatives ?? 0 },
    { name: 'مشاوره‌ها', count: c.leads_total ?? 0 },
    { name: 'رزومه‌ها', count: c.applications_total ?? 0 },
  ].filter((d) => d.count > 0 || ['محصولات', 'مقالات', 'مشاوره‌ها', 'رزومه‌ها'].includes(d.name));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-extrabold text-white">سلام، {user.username} 👋</h1>
          <p className="text-xs text-[#a8a095] mt-1">
            خلاصه وضعیت زنده کاتالوگ، محتوا و درخواست‌های دریافتی وب‌سایت پاک‌اندیشان
          </p>
        </div>
        <button type="button" onClick={load} className="btn-admin-secondary">
          <RefreshCw className="w-4 h-4" /> بروزرسانی آمار
        </button>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {'products_total' in c && (
          <StatCard
            label="محصولات ثبت‌شده"
            value={c.products_total}
            sub={`${c.products_published} منتشر شده • ${c.products_draft} پیش‌نویس • ${c.products_used} کارکرده`}
            icon={Package}
            onClick={() => onNavigate('/admin/products')}
          />
        )}
        {'leads_total' in c && (
          <StatCard
            label="درخواست‌های مشاوره"
            value={c.leads_total}
            sub={`${c.leads_new} درخواست جدید در انتظار بررسی`}
            icon={MessageSquare}
            accent={(c.leads_new || 0) > 0}
            onClick={() => onNavigate('/admin/leads')}
          />
        )}
        {'applications_total' in c && (
          <StatCard
            label="رزومه‌های استخدام"
            value={c.applications_total}
            sub={`${c.applications_new} رزومه جدید`}
            icon={Briefcase}
            accent={(c.applications_new || 0) > 0}
            onClick={() => onNavigate('/admin/careers')}
          />
        )}
        {'articles_total' in c && (
          <StatCard
            label="مقالات بلاگ"
            value={c.articles_total}
            sub={`${c.articles_published} منتشر شده`}
            icon={FileText}
            onClick={() => onNavigate('/admin/articles')}
          />
        )}
        {'categories' in c && (
          <StatCard
            label="دسته‌بندی محصولات"
            value={c.categories}
            icon={FolderTree}
            onClick={() => onNavigate('/admin/categories')}
          />
        )}
        {'events' in c && (
          <StatCard
            label="رویدادها و اخبار"
            value={c.events}
            icon={Calendar}
            onClick={() => onNavigate('/admin/events')}
          />
        )}
        {'representatives' in c && (
          <StatCard
            label="نمایندگان مجاز"
            value={c.representatives}
            sub={`${c.offices ?? 0} دفتر • ${c.staff ?? 0} کارشناس`}
            icon={MapPin}
            onClick={() => onNavigate('/admin/representatives')}
          />
        )}
        {'media' in c && (
          <StatCard
            label="رسانه‌های آپلود شده"
            value={c.media}
            sub={`${c.certifications ?? 0} گواهینامه • ${c.faqs ?? 0} سوال متداول`}
            icon={ImageIcon}
            onClick={() => onNavigate('/admin/media')}
          />
        )}
        {'users' in c && (
          <StatCard
            label="کاربران پنل"
            value={c.users}
            icon={Users}
            onClick={() => onNavigate('/admin/users')}
          />
        )}
      </div>

      {/* Chart + Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="admin-card p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">نمای کلی داده‌های سامانه</h3>
          </div>
          <div className="h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#9e968b" tick={{ fontSize: 11, fill: '#c2bbb0' }} />
                <YAxis stroke="#9e968b" tick={{ fontSize: 11, fill: '#c2bbb0' }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1815',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    color: '#f5f2eb',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="count" name="تعداد" fill="#e01b22" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="admin-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">آخرین درخواست‌های مشاوره</h3>
            {stats.recent_leads.length > 0 && (
              <button
                type="button"
                onClick={() => onNavigate('/admin/leads')}
                className="text-xs text-[#ff7a80] hover:text-white inline-flex items-center gap-1"
              >
                همه <ArrowLeft className="w-3 h-3" />
              </button>
            )}
          </div>
          {stats.recent_leads.length === 0 ? (
            <p className="text-xs text-[#8e877c] py-8 text-center">هنوز درخواستی ثبت نشده است.</p>
          ) : (
            <div className="space-y-2.5">
              {stats.recent_leads.map((l) => (
                <div
                  key={l.id}
                  className="p-3 rounded-xl bg-black/25 border border-white/5 flex items-start justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">{l.full_name}</div>
                    <div className="text-[11px] text-[#9e968b] truncate mt-0.5">{l.machine_type}</div>
                    <div className="text-[10px] text-[#7c756b] mt-1">{formatDateFa(l.created_at)}</div>
                  </div>
                  <StatusBadge status={l.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Products & Articles */}
      {(stats.recent_products.length > 0 || stats.recent_articles.length > 0 || stats.recent_applications.length > 0) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {stats.recent_products.length > 0 && (
            <div className="admin-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">آخرین محصولات ویرایش‌شده</h3>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin/products')}
                  className="text-xs text-[#ff7a80] hover:text-white"
                >
                  مدیریت
                </button>
              </div>
              <div className="divide-y divide-white/5">
                {stats.recent_products.map((p) => (
                  <div key={p.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{p.name_fa}</div>
                      <div className="text-[10px] text-[#8e877c] font-mono truncate">{p.slug}</div>
                    </div>
                    <StatusBadge status={p.status} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {stats.recent_articles.length > 0 && (
            <div className="admin-card p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">آخرین مقالات</h3>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin/articles')}
                  className="text-xs text-[#ff7a80] hover:text-white"
                >
                  مدیریت
                </button>
              </div>
              <div className="divide-y divide-white/5">
                {stats.recent_articles.map((a) => (
                  <div key={a.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{a.title_fa}</div>
                      <div className="text-[10px] text-[#8e877c]">{a.published_at}</div>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {stats.recent_applications.length > 0 && (
            <div className="admin-card p-5 space-y-3 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">آخرین رزومه‌های ارسالی</h3>
                <button
                  type="button"
                  onClick={() => onNavigate('/admin/careers')}
                  className="text-xs text-[#ff7a80] hover:text-white"
                >
                  مشاهده همه
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {stats.recent_applications.map((a) => (
                  <div key={a.id} className="p-3 rounded-xl bg-black/25 border border-white/5 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{a.full_name}</div>
                      <div className="text-[11px] text-[#9e968b] truncate">{a.role_category}</div>
                    </div>
                    <StatusBadge status={a.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
