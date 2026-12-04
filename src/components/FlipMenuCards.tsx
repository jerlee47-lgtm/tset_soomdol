import { useState, type MouseEvent, type PointerEvent } from 'react';

export interface FlipMenuItem {
  id: string;
  title: string;
  description: string;
  priceLabel: string;
  duration: string;
  price: number;
  imageUrl: string;
  iconType: 'lantern' | 'coffee' | 'gat';
}

interface FlipMenuCardsProps {
  items: FlipMenuItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

function MenuCardIcon({ type }: { type: FlipMenuItem['iconType'] }) {
  if (type === 'lantern') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-12 w-12 sm:h-16 sm:w-16"
      >
        <circle cx="32" cy="34" r="22" fill="#FEF3C7" fillOpacity="0.65" />
        <line x1="32" y1="8" x2="32" y2="15" stroke="#1E463A" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="23" y="15" width="18" height="4" rx="2" fill="#1E463A" />
        <rect
          x="20"
          y="19"
          width="24"
          height="28"
          rx="8"
          fill="#FFFFFF"
          stroke="#1E463A"
          strokeWidth="2.4"
        />
        <path d="M20 33H44" stroke="#1E463A" strokeWidth="2" />
        <path
          d="M32 23C29.8 25.8 28.8 28.1 28.8 30C28.8 31.8 30.2 33 32 33C33.8 33 35.2 31.8 35.2 30C35.2 28.1 34.2 25.8 32 23Z"
          fill="#D97706"
        />
        <rect x="23" y="47" width="18" height="4" rx="2" fill="#1E463A" />
        <line x1="27" y1="51" x2="27" y2="57" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="51" x2="32" y2="59" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
        <line x1="37" y1="51" x2="37" y2="57" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'coffee') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="h-12 w-12 sm:h-16 sm:w-16"
      >
        <circle cx="32" cy="32" r="22" fill="#ECFDF5" />
        <g transform="rotate(-18 32 32)">
          <ellipse
            cx="32"
            cy="32"
            rx="15"
            ry="20"
            fill="#FFFFFF"
            stroke="#1E463A"
            strokeWidth="2.4"
          />
          <path
            d="M32 13C28 21 36 31 32 51"
            stroke="#1E463A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="24" cy="26" r="1.6" fill="#1E463A" fillOpacity="0.45" />
          <circle cx="39" cy="36" r="1.6" fill="#1E463A" fillOpacity="0.45" />
          <circle cx="25" cy="40" r="1.3" fill="#1E463A" fillOpacity="0.35" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-12 w-12 sm:h-16 sm:w-16"
    >
      <circle cx="32" cy="34" r="22" fill="#FEF3C7" fillOpacity="0.55" />
      <path
        d="M24 27L26 16C26.3 14.5 27.6 13.5 29.1 13.5H34.9C36.4 13.5 37.7 14.5 38 16L40 27"
        fill="#FFFFFF"
        stroke="#1E463A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse
        cx="32"
        cy="28"
        rx="22"
        ry="4.5"
        fill="#FFFFFF"
        stroke="#1E463A"
        strokeWidth="2.4"
      />
      <path
        d="M23 33.5L18 49H46L41 33.5"
        fill="#FEF3C7"
        fillOpacity="0.7"
        stroke="#D97706"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line x1="32" y1="35" x2="32" y2="44" stroke="#1E463A" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="22" y="49" width="20" height="4" rx="2" fill="#1E463A" />
    </svg>
  );
}

export function FlipMenuCards({ items, selectedId, onSelect }: FlipMenuCardsProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [tappedFlippedId, setTappedFlippedId] = useState<string | null>(null);
  const [lastPointerType, setLastPointerType] = useState<string>('mouse');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handlePointerEnter = (id: string, event: PointerEvent<HTMLButtonElement>) => {
    setLastPointerType(event.pointerType);
    if (event.pointerType === 'mouse') {
      setHoveredId(id);
    }
  };

  const handlePointerLeave = (id: string, event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse') {
      setHoveredId((prev) => (prev === id ? null : prev));
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    setLastPointerType(event.pointerType);
  };

  const handleClick = (id: string, event: MouseEvent<HTMLButtonElement>) => {
    onSelect(id);
    if (lastPointerType !== 'mouse' || event.detail === 0) {
      setTappedFlippedId((prev) => (prev === id ? null : id));
    }
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section aria-labelledby="program-list-heading">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <h2 id="program-list-heading" className="text-sm font-semibold text-slate-800">
          원데이 체험 프로그램
        </h2>
        <span className="text-xs text-slate-500">
          마우스를 올리거나 터치하여 상세 정보 확인
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
        {items.map((item) => {
          const isFlipped = hoveredId === item.id || tappedFlippedId === item.id;
          const isSelected = selectedId === item.id;
          const isImageFailed = Boolean(failedImages[item.id]);

          return (
            <button
              key={item.id}
              type="button"
              onPointerEnter={(event) => handlePointerEnter(item.id, event)}
              onPointerLeave={(event) => handlePointerLeave(item.id, event)}
              onPointerDown={handlePointerDown}
              onClick={(event) => handleClick(item.id, event)}
              aria-pressed={isSelected}
              aria-label={`${item.title}, ${item.description}, ${item.priceLabel}`}
              className="flip-card-perspective group h-[188px] w-full rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2 sm:h-[236px]"
            >
              <div className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
                {/* 앞면: 이미지와 메뉴명 */}
                <div
                  className={`flip-card-face flex flex-col overflow-hidden rounded-2xl border-2 bg-white text-center transition-colors ${
                    isSelected
                      ? 'border-[#1E463A] shadow-sm'
                      : 'border-slate-200 group-hover:border-[#1E463A]/50'
                  }`}
                >
                  <div className="flex min-h-0 flex-1 items-center justify-center bg-[#F8FAFC] p-1 sm:p-1.5">
                    {!isImageFailed ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(item.id)}
                        className="h-full w-full rounded-lg object-contain"
                      />
                    ) : (
                      <MenuCardIcon type={item.iconType} />
                    )}
                  </div>
                  <div className="shrink-0 border-t border-slate-100 px-1.5 py-2 sm:px-2.5 sm:py-2.5">
                    <h3 className="text-[11.5px] font-bold leading-snug text-slate-900 break-keep sm:text-[14px]">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* 뒷면: 메뉴명, 한 줄 설명, 가격 */}
                <div
                  className={`flip-card-face flip-card-back flex flex-col items-center justify-between overflow-hidden rounded-2xl border-2 bg-[#F8FAFC] px-2 py-3 text-center sm:px-4 sm:py-5 ${
                    isSelected ? 'border-[#1E463A] shadow-sm' : 'border-[#1E463A]/40'
                  }`}
                >
                  <h3 className="text-[11.5px] font-bold leading-snug text-slate-900 break-keep sm:text-[14.5px]">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] leading-snug text-slate-600 break-keep sm:text-xs">
                    {item.description}
                  </p>
                  <p className="text-[11.5px] font-bold text-[#1E463A] tabular-nums break-keep sm:text-sm">
                    {item.priceLabel}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
