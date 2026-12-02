import { useEffect, useState } from 'react';
import { Image as ImageIcon, X, ZoomIn } from 'lucide-react';

export interface GalleryItem {
  id: string;
  imagePath: string;
  label: string;
  description: string;
}

interface ImageGalleryProps {
  items: GalleryItem[];
}

export function ImageGallery({ items }: ImageGalleryProps) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem]);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section aria-labelledby="gallery-heading" className="pb-7">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 id="gallery-heading" className="text-sm font-semibold text-slate-800">
          숨돌 공예 작품 갤러리
        </h2>
        <span className="text-[14px] font-bold text-slate-500">이미지를 눌러 크게 보기</span>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:gap-4">
        {items.map((item) => {
          const isFailed = Boolean(failedIds[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-150 hover:border-[#1E463A]/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#F8FAFC] p-1.5">
                {!isFailed ? (
                  <img
                    src={item.imagePath}
                    alt={item.label}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.id)}
                    className="h-full w-full rounded-lg object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-lg bg-[#F8FAFC] px-3 text-center text-slate-500">
                    <ImageIcon className="h-5 w-5 text-[#1E463A]/60" aria-hidden="true" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                )}

                <span
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-lg bg-white/90 text-slate-600 shadow-xs opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="border-t border-slate-100 px-3 py-2.5">
                <p className="truncate text-[13.5px] font-semibold text-slate-900">
                  {item.label}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11.5px] text-slate-500">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-6 backdrop-blur-[2px]"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
              <div className="min-w-0">
                <h3 id="gallery-modal-title" className="truncate text-sm font-bold text-slate-900">
                  {activeItem.label}
                </h3>
                <p className="truncate text-xs text-slate-500">{activeItem.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="이미지 크게 보기 닫기"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-[#F8FAFC] p-3">
              <img
                src={activeItem.imagePath}
                alt={activeItem.label}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[70vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
