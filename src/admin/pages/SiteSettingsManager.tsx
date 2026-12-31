import React, { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminSiteSettings } from '../types';
import { LoadingState, useToast } from '../components/UiPrimitives';

type TabKey = 'contact' | 'social' | 'stats' | 'scripts' | 'notifications';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'contact', label: 'تماس و نقشه' },
  { key: 'social', label: 'شبکه‌های اجتماعی' },
  { key: 'stats', label: 'آمار رسمی شرکت' },
  { key: 'scripts', label: 'اسکریپت‌ها و نمادها' },
  { key: 'notifications', label: 'اعلان ایمیل و پیامک' },
];

export function SiteSettingsManager() {
  const { push } = useToast();
  const [tab, setTab] = useState<TabKey>('contact');
  const [data, setData] = useState<AdminSiteSettings>({
    contact: {},
    social: {},
    stats: {},
    scripts: {},
    notifications: {},
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApi
      .getSettings()
      .then((res) => setData(res))
      .catch((err) => push(err instanceof Error ? err.message : 'خطا در دریافت تنظیمات', 'error'))
      .finally(() => setLoading(false));
  }, [push]);

  const setField = (section: TabKey, key: string, val: string) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...(prev[section] || {}), [key]: val },
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await adminApi.updateSettings(data);
      setData(updated);
      push('تنظیمات سراسری سایت ذخیره شد.');
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ذخیره تنظیمات', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="در حال بارگذاری تنظیمات..." />;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-[#141311] p-1 rounded-xl border border-white/10">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                tab === t.key ? 'bg-[#e01b22] text-white' : 'text-[#bfb7ac] hover:bg-white/10'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={handleSave} disabled={saving} className="btn-admin-primary">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          ذخیره همه تنظیمات
        </button>
      </div>

      <div className="admin-card p-6 space-y-4">
        {tab === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">شماره تماس اصلی</label>
              <input dir="ltr" className="admin-input" value={data.contact.phone || ''} onChange={(e) => setField('contact', 'phone', e.target.value)} placeholder="044-32220000" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">شماره واتساپ</label>
              <input dir="ltr" className="admin-input" value={data.contact.whatsapp || ''} onChange={(e) => setField('contact', 'whatsapp', e.target.value)} placeholder="+98914..." />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">ایمیل رسمی</label>
              <input dir="ltr" className="admin-input" value={data.contact.email || ''} onChange={(e) => setField('contact', 'email', e.target.value)} placeholder="info@pakandishan.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">روبیکا / ایتا</label>
              <input dir="ltr" className="admin-input" value={data.contact.rubika || ''} onChange={(e) => setField('contact', 'rubika', e.target.value)} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold">آدرس کارخانه فعال</label>
              <input className="admin-input" value={data.contact.address_fa || ''} onChange={(e) => setField('contact', 'address_fa', e.target.value)} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold">لینک Embed نقشه گوگل</label>
              <input dir="ltr" className="admin-input" value={data.contact.google_maps_embed || ''} onChange={(e) => setField('contact', 'google_maps_embed', e.target.value)} placeholder="https://www.google.com/maps/embed?..." />
            </div>
          </div>
        )}

        {tab === 'social' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">اینستاگرام</label>
              <input dir="ltr" className="admin-input" value={data.social.instagram || ''} onChange={(e) => setField('social', 'instagram', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">لینکدین</label>
              <input dir="ltr" className="admin-input" value={data.social.linkedin || ''} onChange={(e) => setField('social', 'linkedin', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">آپارات / یوتیوب</label>
              <input dir="ltr" className="admin-input" value={data.social.aparat || ''} onChange={(e) => setField('social', 'aparat', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">تلگرام</label>
              <input dir="ltr" className="admin-input" value={data.social.telegram || ''} onChange={(e) => setField('social', 'telegram', e.target.value)} />
            </div>
          </div>
        )}

        {tab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">تعداد پرسنل رسمی</label>
              <input className="admin-input" value={data.stats.staff_count || ''} onChange={(e) => setField('stats', 'staff_count', e.target.value)} placeholder="150+" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">تعداد مشتریان</label>
              <input className="admin-input" value={data.stats.customers_count || ''} onChange={(e) => setField('stats', 'customers_count', e.target.value)} placeholder="5,000+" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">کشورهای صادراتی</label>
              <input className="admin-input" value={data.stats.export_countries || ''} onChange={(e) => setField('stats', 'export_countries', e.target.value)} placeholder="30+" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">مدت گارانتی (ماه)</label>
              <input className="admin-input" value={data.stats.warranty_months || ''} onChange={(e) => setField('stats', 'warranty_months', e.target.value)} placeholder="24" />
            </div>
          </div>
        )}

        {tab === 'scripts' && (
          <div className="space-y-4">
            <p className="text-xs text-amber-300 bg-amber-950/40 border border-amber-500/30 rounded-xl p-3">
              این اسکریپت‌ها و کدهای نماد اعتماد (Raychat / GTM / eNamad) روی صفحات عمومی سایت تزریق خواهند شد؛ فقط کدهای تاییدشده قرار دهید.
            </p>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Google Tag Manager — Head Script / ID</label>
              <textarea dir="ltr" rows={3} className="admin-input font-mono text-xs" value={data.scripts.gtm_head || ''} onChange={(e) => setField('scripts', 'gtm_head', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">Google Tag Manager — Body NoScript</label>
              <textarea dir="ltr" rows={2} className="admin-input font-mono text-xs" value={data.scripts.gtm_body || ''} onChange={(e) => setField('scripts', 'gtm_body', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">کد چت آنلاین (Raychat Token / Snippet)</label>
              <textarea dir="ltr" rows={3} className="admin-input font-mono text-xs" value={data.scripts.raychat_code || ''} onChange={(e) => setField('scripts', 'raychat_code', e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">کد نماد اعتماد الکترونیکی (eNamad / Samandehi)</label>
              <textarea dir="ltr" rows={3} className="admin-input font-mono text-xs" value={data.scripts.enamad_html || ''} onChange={(e) => setField('scripts', 'enamad_html', e.target.value)} />
            </div>
          </div>
        )}

        {tab === 'notifications' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">ایمیل دریافت اعلان فروش</label>
              <input dir="ltr" className="admin-input" value={data.notifications.sales_email || ''} onChange={(e) => setField('notifications', 'sales_email', e.target.value)} placeholder="sales@pakandishan.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">ایمیل دریافت رزومه (HR)</label>
              <input dir="ltr" className="admin-input" value={data.notifications.hr_email || ''} onChange={(e) => setField('notifications', 'hr_email', e.target.value)} placeholder="hr@pakandishan.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">SMTP Host</label>
              <input dir="ltr" className="admin-input" value={data.notifications.smtp_host || ''} onChange={(e) => setField('notifications', 'smtp_host', e.target.value)} placeholder="mail.pakandishan.com" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold">شماره پیامک سازمانی (Sender Line)</label>
              <input dir="ltr" className="admin-input" value={data.notifications.sms_sender || ''} onChange={(e) => setField('notifications', 'sms_sender', e.target.value)} />
            </div>
            <div className="md:col-span-2 p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs text-amber-200 leading-relaxed">
              <strong>نکته امنیتی:</strong> کلیدهای محرمانه (مثل <code>SMTP_PASS</code> و <code>SMS_API_KEY</code>) به‌صورت عمدی در دیتابیس ذخیره <strong>نمی‌شوند</strong> (اگر ارسال شوند خودکار حذف/ماسک می‌شوند) و باید فقط در فایل <code>.env</code> سرور تنظیم شوند.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
