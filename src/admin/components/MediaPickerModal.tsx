import React, { useEffect, useState } from 'react';
import { Check, Film, FileText } from 'lucide-react';
import { adminApi } from '../api';
import type { AdminMedia } from '../types';
import { EmptyState, LoadingState, Modal } from './UiPrimitives';

export function MediaPickerModal({
  open,
  title = 'انتخاب فایل از کتابخانه رسانه',
  onClose,
  onSelect,
}: {
  open: boolean;
  title?: string;
  onClose: () => void;
  onSelect: (url: string) => void;
}) {
  const [items, setItems] = useState<AdminMedia[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    adminApi
      .listMedia()
      .then((res) => setItems(res))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, [open]);

  return (
    <Modal open={open} title={title} onClose={onClose} maxWidth="max-w-4xl">
      {loading ? (
        <LoadingState label="در حال دریافت رسانه‌ها..." />
      ) : items.length === 0 ? (
        <EmptyState message="هنوز فایلی در کتابخانه رسانه آپلود نشده است. ابتدا از بخش کتابخانه رسانه آپلود کنید." />
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {items.map((m) => {
            const isImg = m.mime_type.startsWith('image/');
            const isVideo = m.mime_type.startsWith('video/');
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  onSelect(m.url);
                  onClose();
                }}
                className="group text-right rounded-xl overflow-hidden border border-white/10 hover:border-[#e01b22] bg-black/30 transition flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-black/50 flex items-center justify-center relative overflow-hidden">
                  {isImg ? (
                    <img src={m.url} alt={m.title} className="w-full h-full object-cover" />
                  ) : isVideo ? (
                    <Film className="w-8 h-8 text-sky-300" />
                  ) : (
                    <FileText className="w-8 h-8 text-[#9e968b]" />
                  )}
                  <div className="absolute inset-0 bg-[#e01b22]/0 group-hover:bg-[#e01b22]/20 transition flex items-center justify-center">
                    <Check className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 drop-shadow" />
                  </div>
                </div>
                <div className="p-2 text-[11px] font-medium text-[#e6e0d6] truncate w-full">
                  {m.title}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </Modal>
  );
}
