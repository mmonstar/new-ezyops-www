'use client';

import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import { useContactModal } from '@/hooks/useContactModal';

export default function RelocationSection() {
  const { open } = useContactModal();

  return (
    <section id="relocation" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 text-center">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            쇼핑몰 이전 지원
          </h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            기존 쇼핑몰의 상품, 회원, 주문 데이터를 그대로 옮겨드립니다.
            <br className="hidden sm:block" />
            전담 매니저가 이전 과정 전체를 책임지고 진행합니다.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/main_relocation_content.png"
            alt="쇼핑몰 이전 프로세스"
            width={1000}
            height={400}
            className="mx-auto h-auto w-full max-w-[1000px]"
          />
        </FadeIn>

        <FadeIn delay={100}>
          <p className="mb-8 mt-8 text-sm text-[#4a4a4a]">
            * 이전 가능 범위는 기존 솔루션의 데이터 구조에 따라 달라질 수
            있으며, 상담을 통해 정확한 일정과 범위를 안내해 드립니다.
          </p>
          <button
            type="button"
            onClick={() => open('쇼핑몰 이전 지원')}
            className="rounded-full bg-[#101010] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#333]"
          >
            쇼핑몰 이전 지원 요청
          </button>
        </FadeIn>
      </div>
    </section>
  );
}
