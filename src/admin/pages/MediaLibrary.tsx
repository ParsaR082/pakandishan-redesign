import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Upload, Copy, Trash2, FileText, Pencil, Film, Loader2 } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminMedia, LocalizedText } from '../types';
import {
  ConfirmDialog,
  EmptyState,
  LoadingState,
  LocalizedInput,
  Modal,
  formatBytes,
  useToast,
} from '../components/UiPrimitives';

export function MediaLibrary({ canWrite }: { canWrite: boolean }) {
  const { push } = useToast();
  const [items, setItems] = useState<AdminMedia[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [altText, setAltText] = useState<LocalizedText>({});
  const [file, setFile] = useState<File | null>(null);
  const [editing, setEditing] = useState<AdminMedia | null>(null);
  const [busy, setBusy] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminMedia | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.listMedia());
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در دریافت فایل‌ها', 'error');
    } finally {
      setLoading(false);
    }
  }, [push]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async () => {
    if (!file) {
      push('لطفاً یک فایل انتخاب کنید.', 'error');
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append('title', title.trim() || file.name);
      fd.append('alt_fa', altText.fa || '');
      fd.append('alt_en', altText.en || '');
      fd.append('alt_ar', altText.ar || '');
      fd.append('alt_tr', altText.tr || '');
      fd.append('alt_ru', altText.ru || '');
      fd.append('alt_ku', altText.ku || '');
      fd.append('file', file);
      await adminApi.uploadMedia(fd);
      push('فایل با موفقیت آپلود شد.');
      setUploadOpen(false);
      setTitle('');
      setAltText({});
      setFile(null);
      if (fileRef.current) fileRef.current.value = '';
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در آپلود فایل', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveEdit = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      await adminApi.updateMedia(editing.id, {
        title: editing.title,
        alt_text: editing.alt_text as Record<string, string>,
      });
      push('اطلاعات فایل رسانه ویرایش شد.');
      setEditing(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در ویرایش', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminApi.deleteMedia(deleteTarget.id);
      push('فایل حذف شد.');
      setDeleteTarget(null);
      load();
    } catch (err) {
      push(err instanceof Error ? err.message : 'خطا در حذف فایل', 'error');
    } finally {
      setBusy(false);
    }
  };

  const copyUrl = (url: string) => {
    navigator.clipboard?.writeText(url);
    push('آدرس فایل کپی شد.', 'info');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-[#a8a095]">
          مجموع: {items.length} فایل • تصویر ≤ ۲MB | PDF ≤ ۱۰MB | ویدیو MP4 ≤ ۵۰MB (SVG به‌دلیل امنیت مسدود است)
        </span>
        {canWrite && (
          <button type="button" onClick={() => setUploadOpen(true)} className="btn-admin-primary">
            <Upload className="w-4 h-4" /> آپلود فایل جدید
          </button>
        )}
      </div>

      {loading ? (
        <LoadingState />
      ) : items.length === 0 ? (
        <EmptyState message="هنوز فایلی در کتابخانه رسانه آپلود نشده است." />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((m) => {
            const isImg = m.mime_type.startsWith('image/');
            const isVideo = m.mime_type.startsWith('video/');
            return (
              <div key={m.id} className="admin-card overflow-hidden flex flex-col">
                <div className="aspect-[4/3] bg-black/50 flex items-center justify-center overflow-hidden border-b border-white/10">
                  {isImg ? (
                    <img src={m.url} alt={m.alt_text?.fa || m.title} className="w-full h-full object-cover" />
                  ) : isVideo ? (
                    <video src={m.url} controls className="w-full h-full object-cover" preload="metadata" />
                  ) : (
                    <FileText className="w-10 h-10 text-[#9e968b]" />
                  )}
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-semibold text-white truncate flex items-center gap-1.5">
                      {isVideo && <Film className="w-3.5 h-3.5 text-sky-300 shrink-0" />}
                      <span className="truncate">{m.title}</span>
                    </div>
                    <div className="text-[10px] text-[#8e877c] mt-0.5">
                      {m.mime_type} • {formatBytes(m.size_bytes)}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 pt-2">
                    <button
                      type="button"
                      onClick={() => copyUrl(m.url)}
                      className="flex-1 btn-admin-secondary py-1.5 text-[11px]"
                    >
                      <Copy className="w-3.5 h-3.5" /> کپی لینک
                    </button>
                    {canWrite && (
                      <>
                        <button
                          type="button"
                          onClick={() => setEditing(m)}
                          className="p-1.5 rounded-lg border border-white/10 hover:bg-white/10"
                          title="ویرایش عنوان و Alt Text"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(m)}
                          className="p-1.5 rounded-lg border border-white/10 text-red-400 hover:bg-red-500/15"
                          title="حذف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal
        open={uploadOpen}
        title="آپلود فایل رسانه (تصویر / ویدیو MP4 / PDF)"
        onClose={() => setUploadOpen(false)}
        maxWidth="max-w-xl"
        footer={
          <>
            <button type="button" onClick={() => setUploadOpen(false)} className="btn-admin-secondary">انصراف</button>
            <button type="button" onClick={handleUpload} disabled={busy} className="btn-admin-primary">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} آپلود
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold">عنوان فایل *</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="admin-input" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold">فایل (WebP / JPG / PNG / AVIF / MP4 / PDF) *</label>
            <input ref={fileRef} type="file" accept=".jpg,.jpeg,.png,.webp,.avif,.mp4,.pdf" onChange={(e) => setFile(e.target.files?.[0] || null)} className="admin-input" />
          </div>
          <LocalizedInput
            label="متن جایگزین (Alt Text ۶ زبانه)"
            value={altText}
            onChange={setAltText}
          />
        </div>
      </Modal>

      <Modal
        open={Boolean(editing)}
        title="ویرایش عنوان و Alt Text رسانه"
        onClose={() => setEditing(null)}
        maxWidth="max-w-xl"
        footer={
          <>
            <button type="button" onClick={() => setEditing(null)} className="btn-admin-secondary">انصراف</button>
            <button type="button" onClick={handleSaveEdit} disabled={busy} className="btn-admin-primary">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} ذخیره
            </button>
          </>
        }
      >
        {editing && (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold">عنوان فایل *</label>
              <input type="text" value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} className="admin-input" />
            </div>
            <LocalizedInput
              label="متن جایگزین (Alt Text ۶ زبانه)"
              value={editing.alt_text || {}}
              onChange={(alt_text) => setEditing({ ...editing, alt_text })}
            />
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        message={`آیا از حذف فایل «${deleteTarget?.title}» مطمئن هستید؟`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        busy={busy}
      />
    </div>
  );
}
