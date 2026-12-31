import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Award,
  FileText,
  Calendar,
  MapPin,
  Building2,
  PhoneCall,
  HelpCircle,
  Languages,
  SearchCheck,
  Image as ImageIcon,
  MessageSquare,
  Briefcase,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Shield,
  ArrowRightLeft,
  Settings,
  Activity,
} from 'lucide-react';
import type { AuthUser } from '../types';

export interface NavItem {
  id: string;
  path: string;
  label: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: string[]; // empty = any authenticated role
}

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', path: '/admin', label: 'داشبورد', group: 'عمومی', icon: LayoutDashboard, roles: [] },
  { id: 'products', path: '/admin/products', label: 'محصولات و مشخصات', group: 'کاتالوگ', icon: Package, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'categories', path: '/admin/categories', label: 'دسته‌بندی‌ها', group: 'کاتالوگ', icon: FolderTree, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'certifications', path: '/admin/certifications', label: 'گواهینامه‌ها', group: 'کاتالوگ', icon: Award, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'articles', path: '/admin/articles', label: 'مقالات و بلاگ', group: 'محتوا', icon: FileText, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'events', path: '/admin/events', label: 'رویدادها و اخبار', group: 'محتوا', icon: Calendar, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'faqs', path: '/admin/faqs', label: 'سوالات متداول', group: 'محتوا', icon: HelpCircle, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'media', path: '/admin/media', label: 'کتابخانه رسانه', group: 'محتوا', icon: ImageIcon, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'representatives', path: '/admin/representatives', label: 'نمایندگان مجاز', group: 'سازمان و تماس', icon: MapPin, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'offices', path: '/admin/offices', label: 'دفاتر و شعب', group: 'سازمان و تماس', icon: Building2, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'staff', path: '/admin/staff', label: 'کارشناسان تماس', group: 'سازمان و تماس', icon: PhoneCall, roles: ['Super Admin', 'Content Editor', 'Sales Manager'] },
  { id: 'leads', path: '/admin/leads', label: 'درخواست‌های مشاوره', group: 'درخواست‌ها', icon: MessageSquare, roles: ['Super Admin', 'Sales Manager'] },
  { id: 'careers', path: '/admin/careers', label: 'رزومه‌های استخدام', group: 'درخواست‌ها', icon: Briefcase, roles: ['Super Admin', 'HR Manager'] },
  { id: 'translations', path: '/admin/translations', label: 'ترجمه‌ها و کسری ترجمه', group: 'تنظیمات و سیستم', icon: Languages, roles: ['Super Admin', 'Content Editor'] },
  { id: 'seo', path: '/admin/seo', label: 'تنظیمات سئو (SEO)', group: 'تنظیمات و سیستم', icon: SearchCheck, roles: ['Super Admin', 'Content Editor'] },
  { id: 'redirects', path: '/admin/redirects', label: 'ریدایرکت‌های ۳۰۱', group: 'تنظیمات و سیستم', icon: ArrowRightLeft, roles: ['Super Admin', 'Content Editor'] },
  { id: 'settings', path: '/admin/settings', label: 'تنظیمات سایت و اسکریپت‌ها', group: 'تنظیمات و سیستم', icon: Settings, roles: ['Super Admin'] },
  { id: 'system', path: '/admin/system', label: 'سلامت سرور و لاگ‌ها', group: 'تنظیمات و سیستم', icon: Activity, roles: ['Super Admin'] },
  { id: 'users', path: '/admin/users', label: 'کاربران و نقش‌ها', group: 'تنظیمات و سیستم', icon: Users, roles: ['Super Admin'] },
];

export function hasRoleAccess(user: AuthUser, allowedRoles: string[]): boolean {
  if (user.is_superuser || user.roles.includes('Super Admin')) return true;
  if (allowedRoles.length === 0) return true;
  return allowedRoles.some((r) => user.roles.includes(r));
}

export function AdminLayout({
  user,
  activePath,
  onNavigate,
  onLogout,
  children,
}: {
  user: AuthUser;
  activePath: string;
  onNavigate: (path: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const visibleItems = ADMIN_NAV_ITEMS.filter((item) => hasRoleAccess(user, item.roles));
  const groups = Array.from(new Set(visibleItems.map((i) => i.group)));
  const currentItem = visibleItems.find((i) => i.path === activePath) || visibleItems[0];

  const handleNav = (path: string) => {
    onNavigate(path);
    setSidebarOpen(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#e01b22] flex items-center justify-center text-white font-black text-sm shadow-lg shadow-[#e01b22]/30">
            PA
          </div>
          <div>
            <div className="text-sm font-extrabold text-white leading-tight">پاک‌اندیشان</div>
            <div className="text-[11px] text-[#9e968b]">پنل مدیریت جامع</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#c2bbb0] hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((grp) => (
          <div key={grp} className="space-y-1">
            <div className="px-3 text-[11px] font-semibold text-[#7e776d] mb-1.5">{grp}</div>
            {visibleItems
              .filter((i) => i.group === grp)
              .map((item) => {
                const Icon = item.icon;
                const active = activePath === item.path;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.path)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                      active
                        ? 'bg-[#e01b22]/15 text-white border border-[#e01b22]/40'
                        : 'text-[#bfb7ac] hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#ff6a70]' : 'text-[#8d857b]'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/10 space-y-2">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-[#c2bbb0] hover:text-white hover:bg-white/5"
        >
          <span>مشاهده وب‌سایت</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-red-300 hover:bg-red-500/15"
        >
          <LogOut className="w-4 h-4" />
          <span>خروج از حساب</span>
        </button>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="min-h-screen bg-[#0c0b0a] text-[#f5f2eb] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#12110f] border-l border-white/10 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70" onClick={() => setSidebarOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-[#12110f] border-l border-white/10 h-full z-10 shadow-2xl">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 px-4 lg:px-8 border-b border-white/10 bg-[#12110f]/95 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-white/10 text-[#d6cfc4] hover:bg-white/10"
              aria-label="باز کردن منو"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h2 className="text-base lg:text-lg font-bold text-white truncate">
              {currentItem?.label || 'پنل مدیریت'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#e01b22]/15 border border-[#e01b22]/30 text-[11px] font-medium text-[#ff9aa0]">
              <Shield className="w-3 h-3" />
              <span>{user.is_superuser ? 'Super Admin' : user.roles[0] || 'User'}</span>
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-semibold text-white">{user.username}</div>
              {user.email && <div className="text-[10px] text-[#9e968b]">{user.email}</div>}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
