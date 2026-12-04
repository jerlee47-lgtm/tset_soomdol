import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { AlertCircle, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

interface LampComparisonSectionProps {
  bookingUrl: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function isValidExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

const PRESET_OPTIONS = [
  { id: 'before', label: '숨돌 청사초롱 소등', target: 100 },
  { id: 'split', label: '50 : 50 비교', target: 50 },
  { id: 'after', label: '숨돌 청사초롱 점등', target: 0 },
] as const;

const SPEC_ITEMS = [
  { label: '재질', value: '숨돌' },
  { label: '규격', value: '80x80x200' },
  { label: '전원', value: 'DC5V - C type' },
] as const;

export function LampComparisonSection({ bookingUrl }: LampComparisonSectionProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [beforeFailed, setBeforeFailed] = useState<boolean>(false);
  const [afterFailed, setAfterFailed] = useState<boolean>(false);
  const [showEmptyNotice, setShowEmptyNotice] = useState<boolean>(false);

  const hasBookingUrl = isValidExternalUrl(bookingUrl);

  const updateFromClientX = (clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.round(clamp(pct, 0, 100)));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(event.clientX);
  };

  const stopDragging = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore if pointer capture is already released
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => Math.max(0, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => Math.min(100, prev + 5));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setSplitPercent(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setSplitPercent(100);
    }
  };

  const rightInset = 100 - splitPercent;

  return (
    <section
      aria-labelledby="lamp-comparison-heading"
      className="mb-7 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs"
    >
      {/* 헤더 */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="inline-flex items-center rounded-md border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-700">
            BEFORE &amp; AFTER
          </span>
          <h2
            id="lamp-comparison-heading"
            className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900 break-keep"
          >
            숨돌 조명 디자인 · 실물 비교
          </h2>
        </div>
        <div className="text-right">
          <span className="block text-[11px] text-slate-500">현재 분할 비율</span>
          <span className="text-base sm:text-lg font-bold tabular-nums text-amber-600">
            {splitPercent}%
          </span>
        </div>
      </div>

      {/* Before / After 인터랙티브 비교 프레임 */}
      <div
        ref={frameRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        aria-label="디자인 시안과 실제 완성품 비교 프레임"
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none touch-none overflow-hidden rounded-xl bg-stone-900 shadow-inner"
      >
        {/* 배경: 실제 완성품 (After / 램프 ON) */}
        <div className="absolute inset-0 h-full w-full">
          {!afterFailed ? (
            <img
              src="/assets/gallery/soomdol_lamp_after.jpg"
              alt="실제 완성품 (램프 ON)"
              draggable={false}
              onError={() => setAfterFailed(true)}
              className="pointer-events-none h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-amber-900 via-stone-800 to-stone-950 px-4 text-center text-stone-200">
              <AlertCircle className="h-7 w-7 text-amber-400/80" aria-hidden="true" />
              <p className="text-xs font-medium">이미지를 불러오지 못했습니다</p>
            </div>
          )}
        </div>

        {/* 오버레이: 디자인 시안 (Before / 램프 OFF) */}
        <div
          className="absolute inset-0 h-full w-full will-change-[clip-path]"
          style={{ clipPath: `inset(0 ${rightInset}% 0 0)` }}
        >
          {!beforeFailed ? (
            <img
              src="/assets/gallery/soomdol_lamp_before.jpg"
              alt="디자인 시안 (램프 OFF)"
              draggable={false}
              onError={() => setBeforeFailed(true)}
              className="pointer-events-none h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-700 via-stone-800 to-stone-950 px-4 text-center text-stone-200">
              <AlertCircle className="h-7 w-7 text-stone-400" aria-hidden="true" />
              <p className="text-xs font-medium">이미지를 불러오지 못했습니다</p>
            </div>
          )}
        </div>

        {/* 프레임 오버레이 라벨 */}
        <span
          className={`pointer-events-none absolute bottom-2.5 left-2.5 z-10 rounded-md border border-white/15 bg-stone-950/75 px-2.5 py-1 text-[11px] font-semibold text-white shadow backdrop-blur-sm transition-opacity duration-150 ${
            splitPercent < 15 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          숨돌 청사초롱 소등
        </span>
        <span
          className={`pointer-events-none absolute right-2.5 bottom-2.5 z-10 rounded-md border border-amber-400/40 bg-amber-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow backdrop-blur-sm transition-opacity duration-150 ${
            splitPercent > 85 ? 'opacity-0' : 'opacity-100'
          }`}
        >
          숨돌 청사초롱 점등
        </span>

        {/* 분할 경계선 & 중앙 원형 핸들 버튼 */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-20 flex -translate-x-1/2 items-center justify-center"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="h-full w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]" />
          <button
            type="button"
            role="slider"
            aria-label="디자인과 실물 비교 조절"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={splitPercent}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute flex h-10 w-10 cursor-ew-resize touch-none items-center justify-center rounded-full border-2 border-amber-600 bg-white text-amber-600 shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-amber-600/45 focus-visible:ring-offset-2"
          >
            <ChevronLeft className="-mr-1 h-4 w-4" aria-hidden="true" />
            <ChevronRight className="-ml-1 h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* 하단 조작 컨트롤 및 제품 정보 */}
      <div className="mt-4 space-y-3.5">
        {/* 0~100 Range 슬라이더 */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-500">
            <span>실제 완성품 (0%)</span>
            <span>디자인 시안 (100%)</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={splitPercent}
            onChange={(event) => setSplitPercent(Number(event.target.value))}
            aria-label="비교 분할 비율 슬라이더"
            className="h-2 w-full cursor-pointer rounded-lg bg-slate-200 accent-amber-600"
          />
        </div>

        {/* 3열 빠른 전환 버튼 */}
        <div className="grid grid-cols-3 gap-2">
          {PRESET_OPTIONS.map((option) => {
            const isActive = splitPercent === option.target;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setSplitPercent(option.target)}
                aria-pressed={isActive}
                className={`rounded-xl border px-1.5 py-2.5 text-[11px] sm:text-xs font-semibold leading-tight break-keep transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  isActive
                    ? 'border-amber-500 bg-amber-50 text-amber-700'
                    : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* 제품 정보 3칸 */}
        <div className="grid grid-cols-3 gap-2 pt-1">
          {SPEC_ITEMS.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-slate-200/90 bg-[#F8FAFC] px-2 py-2.5 text-center"
            >
              <span className="block text-[11px] font-medium text-slate-500">{spec.label}</span>
              <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-slate-900 break-keep">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* 이 디자인으로 상담하기 버튼 */}
        <div className="pt-0.5">
          {hasBookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 active:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
            >
              <span>이 디자인으로 상담하기</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setShowEmptyNotice((prev) => !prev)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-5 py-3 text-sm sm:text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 active:bg-amber-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <span>이 디자인으로 상담하기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {showEmptyNotice && (
                <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-700">
                  상담 링크가 아직 연결되지 않았습니다. 연결할 URL을 설정해 주세요.
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
