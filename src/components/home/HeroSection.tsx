'use client';

import { useContactModal } from '@/hooks/useContactModal';

export default function HeroSection() {
  const { open } = useContactModal();

  return (
    <section className="relative flex h-[100svh] min-h-[560px] w-full items-center justify-center overflow-hidden bg-black">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/videos/ezyops_main.webm" type="video/webm" />
        <source src="/videos/ezyops_main.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/30" aria-hidden="true" />

      <div className="relative z-10 px-5 text-center text-white">
        <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-white/80">
          EZYOPS
        </p>
        <p className="mb-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          START BUILD UP
          <br />
          1MINUTE
        </p>
        <h1 className="mb-10 text-base leading-relaxed text-white/85 sm:text-lg">
          이지옵스, 대형 온라인 기업으로 성장을 위한 원클릭 커머스 솔루션
        </h1>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => open()}
            className="w-48 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#101010] transition hover:bg-white/90"
          >
            문의하기
          </button>
          <a
            href="https://www.youtube.com/watch?v=iI4EFTnoWdw"
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-48 items-center justify-center gap-2 rounded-full border border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M4 2.5L11 7L4 11.5V2.5Z" fill="currentColor" />
            </svg>
            소개 영상 보기
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M4 7L10 13L16 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
