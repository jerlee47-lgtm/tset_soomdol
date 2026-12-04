import { useEffect, useState } from 'react';
import { Image as ImageIcon, X, ZoomIn, ZoomOut } from 'lucide-react';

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
  const [isZoomed120, setIsZoomed120] = useState<boolean>(false);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveItem(null);
        setIsZoomed120(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeItem]);

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const openModal = (item: GalleryItem, zoom120: boolean) => {
    setActiveItem(item);
    setIsZoomed120(zoom120);
  };

  const closeModal = () => {
    setActiveItem(null);
    setIsZoomed120(false);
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
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all duration-150 hover:border-[#1E463A]/40 hover:shadow-sm"
            >
              <button
                type="button"
                onClick={() => openModal(item, false)}
                className="flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1E463A]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F8FAFC] p-1.5">
                  {!isFailed ? (
                    <img
                      src={item.imagePath}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(item.id)}
                      className="h-full w-full rounded-lg object-contain transition-transform duration-300 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 rounded-lg bg-[#F8FAFC] px-3 text-center text-slate-500">
                      <ImageIcon className="h-5 w-5 text-[#1E463A]/60" aria-hidden="true" />
                      <span className="text-xs font-medium">{item.label}</span>
                    </div>
                  )}
                </div>

                <div className="w-full border-t border-slate-100 px-3 py-2.5">
                  <p className="truncate text-[13.5px] font-semibold text-slate-900">
                    {item.label}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11.5px] text-slate-500">
                    {item.description}
                  </p>
                </div>
              </button>

              {!isFailed && (
                <button
                  type="button"
                  onClick={() => openModal(item, true)}
                  aria-label={`${item.label} 120% 확대 보기`}
                  title="120% 확대 보기"
                  className="absolute right-2 bottom-[66px] z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/95 text-slate-700 shadow-xs transition-all duration-150 hover:border-[#1E463A]/50 hover:text-[#1E463A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                >
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4 py-6 backdrop-blur-[2px]"
          onClick={closeModal}
        >
          <div
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
              <div className="min-w-0 flex-1">
                <h3 id="gallery-modal-title" className="truncate text-sm font-bold text-slate-900">
                  {activeItem.label}
                </h3>
                <p className="truncate text-xs text-slate-500">{activeItem.description}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsZoomed120((prev) => !prev)}
                  aria-pressed={isZoomed120}
                  aria-label={isZoomed120 ? '이미지 원래 크기로 보기' : '이미지 120% 확대'}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] ${
                    isZoomed120
                      ? 'border-[#1E463A] bg-[#1E463A] text-white hover:bg-[#17372D]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#1E463A]/40 hover:text-[#1E463A]'
                  }`}
                >
                  {isZoomed120 ? (
                    <ZoomOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ZoomIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span className="tabular-nums">{isZoomed120 ? '120%' : '100%'}</span>
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="이미지 크게 보기 닫기"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-[#F8FAFC] p-3">
              <button
                type="button"
                onClick={() => setIsZoomed120((prev) => !prev)}
                aria-label={isZoomed120 ? '원래 크기로 축소' : '120% 확대'}
                className={isZoomed120 ? 'block w-[120%] max-w-none cursor-zoom-out' : 'block w-full cursor-zoom-in'}
              >
                <img
                  src={activeItem.imagePath}
                  alt={activeItem.label}
                  referrerPolicy="no-referrer"
                  className={
                    isZoomed120
                      ? 'h-auto w-full rounded-lg object-contain'
                      : 'mx-auto max-h-[68vh] w-auto rounded-lg object-contain'
                  }
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
