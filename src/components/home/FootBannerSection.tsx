'use client';

import FadeIn from '@/components/ui/FadeIn';
import { useContactModal } from '@/hooks/useContactModal';

export default function FootBannerSection() {
  const { open } = useContactModal();

  return (
    <section className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 text-center">
        <FadeIn>
          <p className="mb-3 text-sm font-semibold tracking-[0.3em] text-white/60">
            EZYOPS
          </p>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            지금, 1분 만에
            <br />
            커머스 비즈니스를 시작하세요
          </h2>
          <p className="mb-10 text-base leading-relaxed text-white/70">
            구축부터 운영, 성장까지. 이지옵스가 함께합니다.
          </p>
          <button
            type="button"
            onClick={() => open()}
            className="rounded-full bg-white px-10 py-3.5 text-sm font-semibold text-[#101010] transition hover:bg-white/90"
          >
            견적 요청
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
