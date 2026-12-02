/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check, Clock, ExternalLink, Home, Minus, Plus, Sparkles, X } from 'lucide-react';
import { ImageGallery, type GalleryItem } from './components/ImageGallery';

// ============================================================================
// [입력 필요] 공방 기본 정보 및 체험 프로그램 설정
// 실제 운영 정보로 교체하실 때는 아래 상수 값만 수정해 주세요.
// ============================================================================

/**
 * [입력 필요: 예약·상담 링크 URL]
 * 실제 구글 폼, 네이버 예약, 카카오톡 채널 등의 'https://...' 주소를 입력하면
 * 하단 버튼 클릭 시 해당 예약 페이지가 새 탭으로 바로 열립니다.
 */
const BOOKING_LINK_URL = 'https://soomdol-art.linkstory.co.kr/';

const STUDIO_INFO = {
  name: '숨돌아트',
  category: '공예공방',
  contact: '010-0000-0000 [입력 필요] (예시)',
  hoursAndLocation: '[입력 필요]',
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'cheongsachorong',
    imagePath: '/assets/gallery/soomdol_image_1.png',
    label: '숨돌 청사초롱 조명',
    description: '전통 청사초롱의 멋과 방향 기능을 담은 조명 오브제',
  },
  {
    id: 'coffee-bean',
    imagePath: '/assets/gallery/soomdol_image_2.png',
    label: '숨돌 아라비카 커피빈',
    description: '자연스러운 다공질 질감을 살린 방향·인테리어 오브제',
  },
  {
    id: 'gat-lamp',
    imagePath: '/assets/gallery/soomdol_image_3.png',
    label: '숨돌 전통갓 조명',
    description: '숨돌의 구멍과 결 사이로 빛이 번지는 한국적 조명',
  },
  {
    id: 'norigae',
    imagePath: '/assets/gallery/soomdol_image_4.png',
    label: '숨돌 한국전통갓 노리개',
    description: '전통 매듭과 숨돌 구슬이 어우러진 감각적인 장식',
  },
];

export interface ExperienceProgram {
  id: string;
  title: string;
  duration: string;
  price: number;
  priceLabel: string;
  included: string;
  imageUrl: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
}

const EXPERIENCE_PROGRAMS: ExperienceProgram[] = [
  {
    id: 'mini-tray',
    title: '숨돌 청사초롱 조명',
    duration: '약180분',
    price: 90000,
    priceLabel: '90,000원',
    included: '숨돌 반죽 재료, 트레이 몰드 사용, 기본 포장 (예시)',
    imageUrl: '/assets/aistudio/soomdol_image_1_6a6020f6.png',
    imageAlt: '숨돌 청사초롱 조명 및 숨돌 공예 예시 이미지',
    imageFit: 'contain',
  },
  {
    id: 'aroma-object',
    title: '숨돌 아라비카 커피빈',
    duration: '약90분',
    price: 35000,
    priceLabel: '35,000원',
    included: '숨돌 무기물 소재, 천연 에센셜 오일 조향, 전용 상자 포장 (예시)',
    imageUrl: '/assets/aistudio/soomdol_image_2_503437ac.png',
    imageAlt: '숨돌 아라비카 커피빈 방향·인테리어 오브제 예시 이미지',
    imageFit: 'contain',
  },
  {
    id: 'incense-holder',
    title: '숨돌 전통갓 조명',
    duration: '약240분',
    price: 200000,
    priceLabel: '200,000원',
    included: '숨돌 기본 키트, 마감 코팅제, 종이 쇼핑백 (예시)',
    imageUrl: '/assets/aistudio/soomdol_image_3_0b6b237e.png',
    imageAlt: '전통갓 숨돌조명 공예 작품 예시 이미지',
    imageFit: 'contain',
  },
];

function formatWon(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

function isValidExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url.trim());
}

export default function App() {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCE_PROGRAMS[0].id);
  const [guestCount, setGuestCount] = useState<number>(1);
  const [showLinkNotice, setShowLinkNotice] = useState<boolean>(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedProgram =
    EXPERIENCE_PROGRAMS.find((program) => program.id === selectedId) ?? EXPERIENCE_PROGRAMS[0];

  const totalPrice = selectedProgram.price * guestCount;
  const hasBookingUrl = isValidExternalUrl(BOOKING_LINK_URL);

  const handleDecrease = () => {
    setGuestCount((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setGuestCount((prev) => prev + 1);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  useEffect(() => {
    if (!showLinkNotice) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowLinkNotice(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showLinkNotice]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-lg flex-col px-4 sm:px-6">
        {/* 헤더 */}
        <header className="flex h-14 items-center justify-between border-b border-slate-100">
          <span className="text-[17px] font-bold tracking-tight text-[#1E463A] whitespace-nowrap shrink-0">
            {STUDIO_INFO.name}
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BOOKING_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="숨돌아트 갤러리 열기"
              title="숨돌아트 갤러리"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#1E463A]/15 bg-[#F8FAFC] px-2.5 text-xs font-semibold text-[#ff0000] transition-colors hover:border-[#1E463A]/40 hover:bg-[#1E463A]/5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
            >
              <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>갤러리</span>
            </a>
            <span className="rounded-md border border-[#1E463A]/15 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#1E463A] whitespace-nowrap shrink-0">
              {STUDIO_INFO.category}
            </span>
          </div>
        </header>

        <main className="flex-1">
          {/* 히어로 */}
          <section className="pt-7 pb-6">
            <h1 className="text-[1.55rem] sm:text-[1.75rem] font-bold leading-[1.35] tracking-tight text-slate-900 break-keep [text-wrap:balance]">
              자연의 숨을 담은 무기물 공예, 숨돌아트
            </h1>
            <p className="mt-3 text-[15px] leading-[1.68] text-slate-600 break-keep">
              제습과 탈취 효과가 뛰어난 무기물 조합 소재 &lsquo;숨돌&rsquo;로 일상에 쉼을 더하는 나만의
              오브제를 직접 만들어 보세요.
            </p>
          </section>

          {/* 작품 이미지 갤러리 */}
          <ImageGallery items={GALLERY_ITEMS} />

          {/* 체험 프로그램 카드 목록 */}
          <section aria-labelledby="program-list-heading">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 id="program-list-heading" className="text-sm font-semibold text-slate-800">
                원데이 체험 프로그램
              </h2>
              <span className="text-xs text-slate-500">원하는 체험을 선택해 주세요</span>
            </div>

            <div className="space-y-4">
              {EXPERIENCE_PROGRAMS.map((program) => {
                const isSelected = program.id === selectedProgram.id;
                const isImageFailed = Boolean(failedImages[program.id]);

                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => setSelectedId(program.id)}
                    aria-pressed={isSelected}
                    className={`group block w-full overflow-hidden rounded-2xl border-2 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2 ${
                      isSelected
                        ? 'border-[#1E463A] bg-[#FFFFFF] shadow-sm'
                        : 'border-slate-200 bg-[#FFFFFF] hover:border-slate-300'
                    }`}
                  >
                    {/* 카드 상단 이미지 */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC]">
                      {!isImageFailed ? (
                        <img
                          src={program.imageUrl}
                          alt={program.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(program.id)}
                          className={`h-full w-full transition-transform duration-300 group-hover:scale-[1.015] ${
                            program.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                          }`}
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F8FAFC] px-4 text-center text-slate-500">
                          <Sparkles className="h-6 w-6 text-[#1E463A]/60" aria-hidden="true" />
                          <span className="text-xs font-medium">{program.title}</span>
                        </div>
                      )}
                    </div>

                    {/* 카드 정보 */}
                    <div className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-[16px] font-bold leading-snug text-slate-900 break-keep">
                          {program.title}
                        </h3>
                        {isSelected && (
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#1E463A] px-2 py-0.5 text-xs font-semibold text-white whitespace-nowrap">
                            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                            선택됨
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500">
                          <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>소요 시간: {program.duration}</span>
                        </span>
                        <span className="text-[17px] font-bold text-[#1E463A] tabular-nums">
                          {program.priceLabel}
                        </span>
                      </div>

                      <div className="mt-3 border-t border-slate-100 pt-3 text-[13.5px] leading-relaxed text-slate-600 break-keep">
                        <span className="font-semibold text-slate-700">포함 내역</span>
                        <span className="mx-1.5 text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span>{program.included}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 인원수별 예상 금액 계산 영역 */}
          <section
            aria-labelledby="calculator-heading"
            className="mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-[#004515]"
          >
            <h2 id="calculator-heading" className="sr-only">
              인원수별 예상 체험비 계산기
            </h2>

            <div className="space-y-4">
              {/* 선택한 체험 */}
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <span className="text-[13px] font-medium text-slate-500 shrink-0">
                  선택한 체험
                </span>
                <span className="text-[15px] font-bold text-slate-900 break-keep sm:text-right">
                  {selectedProgram.title}
                </span>
              </div>

              {/* 방문 인원 */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-medium text-slate-500">방문 인원</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDecrease}
                    disabled={guestCount <= 1}
                    aria-label="방문 인원 감소"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span
                    aria-live="polite"
                    className="min-w-[3.25rem] text-center text-base font-bold text-slate-900 tabular-nums"
                  >
                    {guestCount}명
                  </span>
                  <button
                    type="button"
                    onClick={handleIncrease}
                    aria-label="방문 인원 증가"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="my-4 border-t border-slate-200/80" />

            {/* 총 예상 체험비 */}
            <div className="flex items-end justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-700">체험 비용</div>
                <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  {formatWon(selectedProgram.price)} × {guestCount}명
                </div>
              </div>
              <div
                aria-live="polite"
                className="text-right text-2xl font-bold tracking-tight text-[#1E463A] tabular-nums"
              >
                {formatWon(totalPrice)} <span className="text-base font-semibold">(예시)</span>
              </div>
            </div>
          </section>

          {/* CTA 버튼 */}
          <div className="mt-4">
            {hasBookingUrl ? (
              <a
                href={BOOKING_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E463A] px-5 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#17372D] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2"
              >
                <span>예약·상담 링크 열기</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setShowLinkNotice(true)}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E463A] px-5 py-3.5 text-[15px] font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#17372D] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2"
              >
                <span>예약·상담 링크 열기</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </main>

        {/* 푸터 */}
        <footer className="mt-10 border-t border-slate-200 pt-6 pb-10 text-xs leading-relaxed text-slate-500">
          <div className="flex items-center justify-between gap-3">
            <p className="font-semibold text-slate-700">
              {STUDIO_INFO.name} | {STUDIO_INFO.category}
            </p>
            <a
              href={BOOKING_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#1E463A]/20 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#ff0000] transition-colors hover:border-[#1E463A]/40 hover:bg-[#1E463A]/5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
            >
              <Home className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>갤러리 바로가기</span>
            </a>
          </div>
          <p className="mt-1.5">연락처: {STUDIO_INFO.contact}</p>
          <p className="mt-1">운영시간 및 위치: {STUDIO_INFO.hoursAndLocation}</p>
          <p className="mt-3 font-medium text-slate-400">연습용 예시 페이지</p>
        </footer>
      </div>

      {/* 예약 링크 미입력 시 안내 모달 */}
      {showLinkNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 px-4 backdrop-blur-[2px]"
          onClick={() => setShowLinkNotice(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id="booking-notice-title" className="text-base font-bold text-slate-900">
                외부 예약 링크 안내
              </h3>
              <button
                type="button"
                onClick={() => setShowLinkNotice(false)}
                aria-label="안내 창 닫기"
                className="-mr-1 -mt-1 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-slate-700 break-keep">
              예약 링크([입력 필요])가 연결될 자리입니다.
            </p>

            <div className="mt-4 rounded-xl bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-slate-600">
              <div>
                <span className="font-semibold text-slate-700">선택 체험:</span>{' '}
                {selectedProgram.title}
              </div>
              <div className="mt-1 tabular-nums">
                <span className="font-semibold text-slate-700">인원 / 예상 금액:</span>{' '}
                {guestCount}명 · {formatWon(totalPrice)} (예시)
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowLinkNotice(false)}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#1E463A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#17372D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2"
            >
              확인
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
