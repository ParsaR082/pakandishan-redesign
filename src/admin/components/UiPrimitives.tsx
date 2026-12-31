import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertCircle, Info, X, ChevronLeft, ChevronRight, Plus, Trash2, Loader2 } from 'lucide-react';
import { ADMIN_LOCALES, type AdminLocale, type LocalizedList, type LocalizedText } from '../types';

/* ---------- Toast Notifications ---------- */
type ToastType = 'success' | 'error' | 'info';
interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

const ToastCtx = createContext<{ push: (msg: string, type?: ToastType) => void }>({ push: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const push = useCallback((message: string, type: ToastType = 'success') => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((x) => x.id !== id));
    }, 3600);
  }, []);

  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-5 left-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-3">
        {items.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl border text-sm shadow-2xl backdrop-blur-md ${
              t.type === 'success'
                ? 'bg-emerald-950/90 border-emerald-500/40 text-emerald-100'
                : t.type === 'error'
                ? 'bg-red-950/90 border-red-500/40 text-red-100'
                : 'bg-[#1a1815]/95 border-white/15 text-[#f5f2eb]'
            }`}
          >
            {t.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            ) : t.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            ) : (
              <Info className="w-4 h-4 shrink-0 text-amber-400" />
            )}
            <span className="flex-1 leading-relaxed">{t.message}</span>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== t.id))}
              className="opacity-70 hover:opacity-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() {
  return useContext(ToastCtx);
}

/* ---------- Status Badge ---------- */
const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  published: { label: 'منتشر شده', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  draft: { label: 'پیش‌نویس', cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  new: { label: 'جدید', cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  contacted: { label: 'تماس گرفته شده', cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  quoted: { label: 'پیش‌فاکتور ارسال شده', cls: 'bg-purple-500/15 text-purple-300 border-purple-500/30' },
  closed: { label: 'بسته شده', cls: 'bg-zinc-500/15 text-zinc-300 border-zinc-500/30' },
  reviewed: { label: 'بررسی شده', cls: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  interview: { label: 'دعوت به مصاحبه', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  rejected: { label: 'رد شده', cls: 'bg-red-500/15 text-red-300 border-red-500/30' },
  active: { label: 'فعال', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  inactive: { label: 'غیرفعال', cls: 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30' },
};

export function StatusBadge({ status, label }: { status: string; label?: string }) {
  const meta = STATUS_MAP[status] || { label: status, cls: 'bg-white/10 text-[#f5f2eb] border-white/20' };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${meta.cls}`}>
      {label || meta.label}
    </span>
  );
}

/* ---------- Modal ---------- */
export function Modal({
  open,
  title,
  onClose,
  children,
  maxWidth = 'max-w-3xl',
  footer,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidth?: string;
  footer?: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div
        className={`w-full ${maxWidth} max-h-[92vh] flex flex-col bg-[#141311] border border-white/12 rounded-2xl shadow-2xl overflow-hidden`}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#181614]">
          <h3 className="text-base font-bold text-[#f5f2eb]">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#c2bbb0] hover:text-white hover:bg-white/10"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10 bg-[#181614]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Confirm Dialog ---------- */
export function ConfirmDialog({
  open,
  title = 'تایید حذف',
  message,
  confirmLabel = 'حذف',
  onConfirm,
  onCancel,
  busy = false,
}: {
  open: boolean;
  title?: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  busy?: boolean;
}) {
  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      maxWidth="max-w-md"
      footer={
        <>
          <button type="button" onClick={onCancel} className="btn-admin-secondary" disabled={busy}>
            انصراف
          </button>
          <button type="button" onClick={onConfirm} className="btn-admin-danger" disabled={busy}>
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-sm text-[#d6cfc4] leading-relaxed">{message}</p>
    </Modal>
  );
}

/* ---------- Pagination ---------- */
export function Pagination({
  total,
  limit,
  offset,
  onChange,
}: {
  total: number;
  limit: number;
  offset: number;
  onChange: (nextOffset: number) => void;
}) {
  if (total <= limit) return null;
  const page = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs text-[#c2bbb0]">
      <span>
        نمایش {offset + 1} تا {Math.min(offset + limit, total)} از {total} مورد
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(0, offset - limit))}
          disabled={offset === 0}
          className="px-2.5 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 disabled:opacity-40 inline-flex items-center gap-1"
        >
          <ChevronRight className="w-4 h-4" /> قبلی
        </button>
        <span className="px-2 font-semibold text-[#f5f2eb]">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          onClick={() => onChange(offset + limit)}
          disabled={offset + limit >= total}
          className="px-2.5 py-1.5 rounded-lg border border-white/10 hover:bg-white/10 disabled:opacity-40 inline-flex items-center gap-1"
        >
          بعدی <ChevronLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

/* ---------- Localized 6-Language Input ---------- */
export function LocalizedInput({
  label,
  value,
  onChange,
  multiline = false,
  requiredFa = false,
  placeholder,
  maxHint,
}: {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  requiredFa?: boolean;
  placeholder?: string;
  maxHint?: number;
}) {
  const [lang, setLang] = useState<AdminLocale>('fa');
  const current = value?.[lang] || '';
  const dir = ADMIN_LOCALES.find((l) => l.code === lang)?.dir || 'rtl';

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#e6e0d6]">
          {label} {requiredFa && <span className="text-[#ff6a70]">*</span>}
        </label>
        <div className="flex items-center gap-1 bg-black/30 p-0.5 rounded-lg border border-white/10">
          {ADMIN_LOCALES.map((loc) => {
            const filled = Boolean(value?.[loc.code]?.trim());
            const active = lang === loc.code;
            return (
              <button
                key={loc.code}
                type="button"
                onClick={() => setLang(loc.code)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#e01b22] text-white'
                    : filled
                    ? 'text-emerald-300 hover:bg-white/10'
                    : 'text-[#9e968b] hover:bg-white/10'
                }`}
              >
                {loc.code.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
      {multiline ? (
        <textarea
          rows={3}
          dir={dir}
          value={current}
          placeholder={placeholder}
          onChange={(e) => onChange({ ...(value || {}), [lang]: e.target.value })}
          className="admin-input min-h-[82px]"
        />
      ) : (
        <input
          type="text"
          dir={dir}
          value={current}
          placeholder={placeholder}
          onChange={(e) => onChange({ ...(value || {}), [lang]: e.target.value })}
          className="admin-input"
        />
      )}
      {maxHint && (
        <div className={`text-[11px] ${current.length > maxHint ? 'text-red-400' : 'text-[#8e877c]'}`}>
          {current.length} / {maxHint} کاراکتر
        </div>
      )}
    </div>
  );
}

/* ---------- Localized List Input (highlights[], paragraphs[]) ---------- */
export function LocalizedListInput({
  label,
  value,
  onChange,
  itemPlaceholder = 'متن آیتم...',
}: {
  label: string;
  value: LocalizedList;
  onChange: (next: LocalizedList) => void;
  itemPlaceholder?: string;
}) {
  const [lang, setLang] = useState<AdminLocale>('fa');
  const list = Array.isArray(value?.[lang]) ? (value[lang] as string[]) : [];
  const dir = ADMIN_LOCALES.find((l) => l.code === lang)?.dir || 'rtl';

  const setList = (nextList: string[]) => onChange({ ...(value || {}), [lang]: nextList });

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold text-[#e6e0d6]">{label}</label>
        <div className="flex items-center gap-1 bg-black/30 p-0.5 rounded-lg border border-white/10">
          {ADMIN_LOCALES.map((loc) => {
            const count = Array.isArray(value?.[loc.code]) ? value[loc.code]!.length : 0;
            const active = lang === loc.code;
            return (
              <button
                key={loc.code}
                type="button"
                onClick={() => setLang(loc.code)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#e01b22] text-white'
                    : count > 0
                    ? 'text-emerald-300 hover:bg-white/10'
                    : 'text-[#9e968b] hover:bg-white/10'
                }`}
              >
                {loc.code.toUpperCase()}
                {count > 0 ? ` (${count})` : ''}
              </button>
            );
          })}
        </div>
      </div>
      <div className="space-y-2">
        {list.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <input
              type="text"
              dir={dir}
              value={item}
              placeholder={itemPlaceholder}
              onChange={(e) => {
                const copy = [...list];
                copy[idx] = e.target.value;
                setList(copy);
              }}
              className="admin-input flex-1"
            />
            <button
              type="button"
              onClick={() => setList(list.filter((_, i) => i !== idx))}
              className="p-2.5 rounded-lg border border-white/10 text-red-400 hover:bg-red-500/15"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setList([...list, ''])}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#ff7a80] hover:text-white px-3 py-1.5 rounded-lg border border-dashed border-white/20 hover:border-[#e01b22]"
        >
          <Plus className="w-3.5 h-3.5" /> افزودن آیتم ({lang.toUpperCase()})
        </button>
      </div>
    </div>
  );
}

/* ---------- Loading / Empty States ---------- */
export function LoadingState({ label = 'در حال بارگذاری...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-sm text-[#c2bbb0]">
      <Loader2 className="w-5 h-5 animate-spin text-[#e01b22]" />
      <span>{label}</span>
    </div>
  );
}

export function EmptyState({ message = 'موردی یافت نشد.' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center text-sm text-[#9e968b] border border-dashed border-white/10 rounded-xl">
      {message}
    </div>
  );
}

export function formatDateFa(iso?: string | null): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat('fa-IR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
