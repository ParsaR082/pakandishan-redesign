import React, { useCallback, useEffect, useState } from 'react';
import './admin.css';
import { adminApi } from './api';
import type { AuthUser } from './types';
import { AdminLayout, ADMIN_NAV_ITEMS, hasRoleAccess } from './components/AdminLayout';
import { LoginView } from './components/LoginView';
import { LoadingState, ToastProvider } from './components/UiPrimitives';
import { DashboardOverview } from './pages/DashboardOverview';
import { ProductsManager } from './pages/ProductsManager';
import { CategoriesManager } from './pages/CategoriesManager';
import { CertificationsManager } from './pages/CertificationsManager';
import { ArticlesManager } from './pages/ArticlesManager';
import { EventsManager } from './pages/EventsManager';
import { FaqsManager } from './pages/FaqsManager';
import { MediaLibrary } from './pages/MediaLibrary';
import { RepresentativesManager } from './pages/RepresentativesManager';
import { OfficesManager } from './pages/OfficesManager';
import { StaffManager } from './pages/StaffManager';
import { TranslationsManager } from './pages/TranslationsManager';
import { SeoManager } from './pages/SeoManager';
import { RedirectsManager } from './pages/RedirectsManager';
import { SiteSettingsManager } from './pages/SiteSettingsManager';
import { SystemHealthPage } from './pages/SystemHealthPage';
import { LeadsManager } from './pages/LeadsManager';
import { CareersManager } from './pages/CareersManager';
import { UsersManager } from './pages/UsersManager';

export function AdminApp({
  activePath,
  onNavigate,
}: {
  activePath: string;
  onNavigate: (path: string) => void;
}) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);

  const checkSession = useCallback(async () => {
    setChecking(true);
    try {
      const me = await adminApi.me();
      setUser(me);
    } catch {
      setUser(null);
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'پنل مدیریت | پاک‌اندیشان';
    checkSession();
  }, [checkSession]);

  const handleLogout = async () => {
    try {
      await adminApi.logout();
    } finally {
      setUser(null);
    }
  };

  if (checking) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#0c0b0a] text-[#f5f2eb] flex items-center justify-center">
        <LoadingState label="در حال بررسی نشست کاربری..." />
      </div>
    );
  }

  if (!user) {
    return <LoginView onSuccess={(u) => setUser(u)} />;
  }

  const isSuper = user.is_superuser || user.roles.includes('Super Admin');
  const canWriteContent = isSuper || user.roles.includes('Content Editor');

  const navItem = ADMIN_NAV_ITEMS.find((i) => i.path === activePath);
  const hasAccess = navItem ? hasRoleAccess(user, navItem.roles) : true;

  const renderPage = () => {
    if (!hasAccess) {
      return (
        <div className="admin-card p-8 text-center space-y-2">
          <h3 className="text-base font-bold text-red-300">دسترسی غیرمجاز</h3>
          <p className="text-xs text-[#a8a095]">نقش کاربری شما اجازه دسترسی به این بخش را ندارد.</p>
          <button
            type="button"
            onClick={() => onNavigate('/admin')}
            className="btn-admin-secondary mt-3"
          >
            بازگشت به داشبورد
          </button>
        </div>
      );
    }

    switch (activePath) {
      case '/admin':
        return <DashboardOverview user={user} onNavigate={onNavigate} />;
      case '/admin/products':
        return <ProductsManager canWrite={canWriteContent} />;
      case '/admin/categories':
        return <CategoriesManager canWrite={canWriteContent} />;
      case '/admin/certifications':
        return <CertificationsManager canWrite={canWriteContent} />;
      case '/admin/articles':
        return <ArticlesManager canWrite={canWriteContent} />;
      case '/admin/events':
        return <EventsManager canWrite={canWriteContent} />;
      case '/admin/faqs':
        return <FaqsManager canWrite={canWriteContent} />;
      case '/admin/media':
        return <MediaLibrary canWrite={canWriteContent} />;
      case '/admin/representatives':
        return <RepresentativesManager canWrite={canWriteContent} />;
      case '/admin/offices':
        return <OfficesManager canWrite={canWriteContent} />;
      case '/admin/staff':
        return <StaffManager canWrite={canWriteContent} />;
      case '/admin/translations':
        return <TranslationsManager />;
      case '/admin/seo':
        return <SeoManager />;
      case '/admin/redirects':
        return <RedirectsManager />;
      case '/admin/settings':
        return <SiteSettingsManager />;
      case '/admin/system':
        return <SystemHealthPage />;
      case '/admin/leads':
        return <LeadsManager />;
      case '/admin/careers':
        return <CareersManager />;
      case '/admin/users':
        return <UsersManager currentUser={user} />;
      default:
        return <DashboardOverview user={user} onNavigate={onNavigate} />;
    }
  };

  return (
    <ToastProvider>
      <AdminLayout
        user={user}
        activePath={activePath}
        onNavigate={onNavigate}
        onLogout={handleLogout}
      >
        {renderPage()}
      </AdminLayout>
    </ToastProvider>
  );
}

export default AdminApp;
