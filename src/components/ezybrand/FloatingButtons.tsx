'use client';

import Image from 'next/image';
import { trackEzybrandKakaoClick } from '@/lib/analytics';
import { INSTAGRAM_URL, KAKAO_CHAT_URL } from '@/lib/ezybrand';

const BUTTON_CLASS =
  'flex size-[52px] items-center justify-center overflow-hidden rounded-full';

export default function FloatingButtons() {
  return (
    <div className="fixed right-0 bottom-0 z-10 flex flex-col gap-4 p-5">
      <a
        href={KAKAO_CHAT_URL}
        target="_blank"
        rel="noopener"
        aria-label="카카오톡 채널 상담"
        onClick={trackEzybrandKakaoClick}
        className={`${BUTTON_CLASS} bg-[#fbe100]`}
      >
        <Image
          src="/images/ezybrand/kakao.webp"
          alt=""
          width={104}
          height={52}
          className="max-w-none"
        />
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener"
        aria-label="인스타그램"
        className={`${BUTTON_CLASS} bg-[radial-gradient(139.665%_139.665%_at_10%_107.5%,rgb(255,129,0)_0%,rgb(145,0,255)_100%)]`}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#fff"
          strokeWidth="1.7"
          aria-hidden
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.2" cy="6.8" r="1.1" fill="#fff" stroke="none" />
        </svg>
      </a>
      <button
        type="button"
        aria-label="맨 위로"
        onClick={() => window.scrollTo({ top: 0 })}
        className={`${BUTTON_CLASS} bg-white text-ink-muted shadow-[0_0_8px_rgba(0,0,0,0.2)]`}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="m4 16 8-8 8 8"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
