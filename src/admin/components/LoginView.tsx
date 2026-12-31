import React, { useState } from 'react';
import { Lock, Loader2, ArrowRight, ShieldCheck } from 'lucide-react';
import { adminApi } from '../api';
import type { AuthUser } from '../types';

export function LoginView({ onSuccess }: { onSuccess: (user: AuthUser) => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!username.trim() || !password) {
      setError('نام کاربری و رمز عبور را وارد کنید.');
      return;
    }
    setLoading(true);
    try {
      const user = await adminApi.login(username.trim(), password);
      onSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ورود ناموفق بود.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#090908] text-[#f5f2eb] flex items-center justify-center p-4 relative overflow-hidden"
    >
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#e01b22]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#e01b22]/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-md admin-card p-8 relative z-10 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#e01b22]/15 border border-[#e01b22]/40 flex items-center justify-center text-[#ff6a70]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-white">پنل مدیریت پاک‌اندیشان</h1>
            <p className="text-xs text-[#a8a095]">سامانه جامع کنترل محتوا، محصولات و درخواست‌ها</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40 text-xs text-red-200 leading-relaxed">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="admin-username" className="text-xs font-semibold text-[#e6e0d6]">
              نام کاربری
            </label>
            <input
              id="admin-username"
              type="text"
              dir="ltr"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="admin-input"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-password" className="text-xs font-semibold text-[#e6e0d6]">
              رمز عبور
            </label>
            <input
              id="admin-password"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••"
              className="admin-input"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-admin-primary w-full py-2.5 mt-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            ورود به پنل مدیریت
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#9e968b]">
          <a href="/" className="inline-flex items-center gap-1 hover:text-white">
            <ArrowRight className="w-3.5 h-3.5" /> بازگشت به سایت اصلی
          </a>
          <span className="font-mono text-[11px] opacity-75">v1.0 • RBAC</span>
        </div>
      </div>
    </div>
  );
}
