'use client';

import { useState } from 'react';
import Carousel from '@/components/ui/Carousel';
import FadeIn from '@/components/ui/FadeIn';

const TABS = [
  {
    label: '신규기능',
    description:
      '커머스 트렌드에 맞춘 신규 기능이 지속적으로 업데이트됩니다.',
    images: [
      { src: '/images/main_function_new_additional.jpg', alt: '부가 서비스 기능' },
      { src: '/images/main_function_new_family.jpg', alt: '패밀리 사이트 기능' },
      { src: '/images/main_function_new_statistics.jpg', alt: '통계 신규 기능' },
      { src: '/images/main_function_new_time.jpg', alt: '타임 기능' },
    ],
  },
  {
    label: '특화기능',
    description:
      '래플, 쇼케이스, 랭킹 등 차별화된 커머스 특화 기능을 제공합니다.',
    images: [
      { src: '/images/main_function_special_raffle.jpg', alt: '래플 기능' },
      { src: '/images/main_function_special_showcase.jpg', alt: '쇼케이스 기능' },
      { src: '/images/main_function_special_ranking.jpg', alt: '랭킹 기능' },
      { src: '/images/main_function_special_coop.jpg', alt: '공동구매 기능' },
      { src: '/images/main_function_special_pay.jpg', alt: '간편결제 기능' },
    ],
  },
  {
    label: '운영기능',
    description:
      '배송, 재입고, 리뷰 관리까지 운영 효율을 높이는 기능을 담았습니다.',
    images: [
      { src: '/images/main_function_manage_delivery.jpg', alt: '배송 관리 기능' },
      { src: '/images/main_function_manage_restock.jpg', alt: '재입고 관리 기능' },
      { src: '/images/main_function_manage_review.jpg', alt: '리뷰 관리 기능' },
    ],
  },
  {
    label: '매출통계',
    description:
      '시간대별, 코드별 매출 데이터를 실시간으로 분석할 수 있습니다.',
    images: [
      { src: '/images/main_function_sales_hourly.jpg', alt: '시간대별 매출 통계' },
      { src: '/images/main_function_sales_code.jpg', alt: '코드별 매출 통계' },
    ],
  },
] as const;

export default function FunctionSection() {
  const [activeTab, setActiveTab] = useState(0);
  const tab = TABS[activeTab];

  return (
    <section id="function" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">기능</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            기본기에 충실한 운영 기능부터 차별화된 특화 기능까지.
            <br className="hidden sm:block" />
            이지옵스의 강력한 기능들을 확인해 보세요.
          </p>
        </FadeIn>

        <FadeIn>
          <div
            role="tablist"
            aria-label="기능 카테고리"
            className="mb-8 flex flex-wrap gap-2"
          >
            {TABS.map((t, i) => (
              <button
                key={t.label}
                type="button"
                role="tab"
                aria-selected={i === activeTab}
                onClick={() => setActiveTab(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-[400ms] ${
                  i === activeTab
                    ? 'bg-[#101010] text-white'
                    : 'border border-[#eeeeee] bg-white text-[#4a4a4a] hover:border-[#101010] hover:text-[#101010]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <p className="mb-6 text-sm text-[#4a4a4a]">{tab.description}</p>

          <Carousel
            key={tab.label}
            images={[...tab.images]}
            width={1200}
            height={680}
            className="border border-[#eeeeee] bg-white"
          />
        </FadeIn>
      </div>
    </section>
  );
}
