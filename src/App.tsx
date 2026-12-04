/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ExternalLink, Home, Minus, Plus, X } from 'lucide-react';
import { ImageGallery, type GalleryItem } from './components/ImageGallery';
import { LampComparisonSection } from './components/LampComparisonSection';
import { FlipMenuCards, type FlipMenuItem } from './components/FlipMenuCards';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';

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
const FORM_LINK_URL = 'https://forms.gle/cM63XrsDywp7oYE68';
const YOUTUBE_LINK_URL = 'https://youtu.be/4_ifI1Q1U6c?si=CRmtrEWvJ84fQ933';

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

const EXPERIENCE_PROGRAMS: FlipMenuItem[] = [
  {
    id: 'mini-tray',
    title: '숨돌 청사초롱',
    duration: '180분',
    description: '소요시간 180분 · 신청인원 4인',
    price: 90000,
    priceLabel: '1인 90,000원',
    imageUrl: '/assets/aistudio/soomdol_image_1_6a6020f6.png',
    iconType: 'lantern',
  },
  {
    id: 'aroma-object',
    title: '숨돌 아바리카 커피빈',
    duration: '90분',
    description: '소요시간 90분 · 신청인원 4인',
    price: 35000,
    priceLabel: '1인 35,000원',
    imageUrl: '/assets/aistudio/soomdol_image_2_503437ac.png',
    iconType: 'coffee',
  },
  {
    id: 'incense-holder',
    title: '숨돌 전통갓 조명',
    duration: '240분',
    description: '소요시간 240분 · 신청인원 4인',
    price: 200000,
    priceLabel: '1인 200,000원',
    imageUrl: '/assets/aistudio/soomdol_image_3_0b6b237e.png',
    iconType: 'gat',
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

  const selectedProgram =
    EXPERIENCE_PROGRAMS.find((program) => program.id === selectedId) ?? EXPERIENCE_PROGRAMS[0];

  const totalPrice = selectedProgram.price * guestCount;
  const hasFormUrl = isValidExternalUrl(FORM_LINK_URL);

  const handleDecrease = () => {
    setGuestCount((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setGuestCount((prev) => prev + 1);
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
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 sm:px-6">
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
              숨을 쉬는 돌 &apos;숨돌&apos;
              <br />
              숨돌아트 : 한국의문화를 숨돌로 표현한 공예
            </h1>
            <p className="mt-3 text-[15px] leading-[1.68] text-slate-600 break-keep">
              제습과 탈취 효과가 뛰어난 무기물 조합 소재 &lsquo;숨돌&rsquo;
              <br />
              &apos;숨돌&apos;로 일상에 쾌적함을 더하는 나만의 오브제를 직접 만들어 보세요.
            </p>
            <div className="mt-4">
              <a
                href={YOUTUBE_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="숨돌아트 유튜브 영상 보기"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:border-[#FF0000]/35 hover:bg-red-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                >
                  <rect x="2" y="5" width="20" height="14" rx="4" fill="#FF0000" />
                  <polygon points="10,9 16,12 10,15" fill="#FFFFFF" />
                </svg>
                <span>숨돌아트 유튜브 보기</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </section>

          {/* 작품 이미지 갤러리 */}
          <ImageGallery items={GALLERY_ITEMS} />

          {/* 숨돌 조명 디자인 · 실물 비교 */}
          <LampComparisonSection bookingUrl={BOOKING_LINK_URL} />

          {/* 체험 프로그램 3D 플립 메뉴 카드 목록 */}
          <FlipMenuCards
            items={EXPERIENCE_PROGRAMS}
            selectedId={selectedProgram.id}
            onSelect={setSelectedId}
          />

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
            {hasFormUrl ? (
              <a
                href={FORM_LINK_URL}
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
        <footer className="mt-10 border-t border-slate-200 pt-6 pb-24 text-xs leading-relaxed text-slate-500">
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
      <BackgroundMusicPlayer
        src="/assets/aistudio/__________Piano_Accompaniment__ec991d45.mp3"
        trackLabel="숨돌테마BGM"
      />
    </div>
  );
}
