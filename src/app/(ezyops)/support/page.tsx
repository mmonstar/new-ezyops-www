import type { Metadata } from 'next';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import QuoteButton from '@/components/ui/QuoteButton';

export const metadata: Metadata = {
  title: '쇼핑몰 이전 지원',
  description:
    '이지옵스 쇼핑몰 이전 지원. 기존 쇼핑몰의 상품, 회원, 주문 데이터를 안전하게 이전해 드립니다. 전담 매니저가 전 과정을 함께합니다.',
  alternates: { canonical: '/support' },
};

const STEPS = [
  {
    step: 'STEP 1',
    title: '이전 상담',
    description:
      '기존 쇼핑몰 환경과 데이터 구조를 확인하고 이전 가능 범위를 안내해 드립니다.',
  },
  {
    step: 'STEP 2',
    title: '데이터 분석',
    description:
      '상품, 회원, 주문, 게시글 데이터를 분석하여 이전 계획과 일정을 수립합니다.',
  },
  {
    step: 'STEP 3',
    title: '데이터 이전',
    description:
      '검증된 마이그레이션 도구로 데이터를 안전하게 이전하고 정합성을 검증합니다.',
  },
  {
    step: 'STEP 4',
    title: '오픈 및 안정화',
    description:
      '도메인 연결과 최종 점검 후 오픈하며, 안정화 기간 동안 전담 지원을 제공합니다.',
  },
] as const;

const SUPPORT_ITEMS = [
  '상품·카테고리·옵션 데이터 이전',
  '회원 정보 및 등급·적립금 이전',
  '주문·배송 이력 이전',
  '게시판·리뷰 데이터 이전',
  '도메인·SSL 연결 지원',
  '오픈 후 안정화 전담 지원',
];

export default function SupportPage() {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h1 className="mb-4 text-center text-3xl font-bold">
            쇼핑몰 이전 지원
          </h1>
          <p className="mb-12 text-center text-base leading-relaxed text-[#4a4a4a]">
            솔루션을 바꾸는 일, 생각보다 어렵지 않습니다.
            <br className="hidden sm:block" />
            전담 매니저가 데이터 이전부터 오픈까지 전 과정을 책임집니다.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/relocation_head_visual.png"
            alt="쇼핑몰 이전 지원"
            width={1000}
            height={420}
            className="mx-auto mb-16 h-auto w-full max-w-[1000px]"
          />
        </FadeIn>

        {/* Step process */}
        <FadeIn>
          <h3 className="mb-8 text-center text-xl font-bold">이전 진행 절차</h3>
        </FadeIn>
        <div className="mb-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item, i) => (
            <FadeIn key={item.step} delay={i * 100}>
              <div className="relative h-full rounded-[24px] border border-[#eeeeee] bg-[#f6fafe] p-7">
                <span className="mb-3 inline-block rounded-full bg-[#101010] px-3 py-1 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h4 className="mb-2 text-base font-bold">{item.title}</h4>
                <p className="text-sm leading-relaxed text-[#4a4a4a]">
                  {item.description}
                </p>
                {i < STEPS.length - 1 && (
                  <span
                    className="absolute -right-4 top-1/2 hidden -translate-y-1/2 text-[#cccccc] lg:block"
                    aria-hidden="true"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M6 3L11 8L6 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                )}
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Support scope */}
        <FadeIn>
          <div className="mb-12 rounded-[24px] border border-[#eeeeee] p-8 sm:p-10">
            <h3 className="mb-6 text-xl font-bold">지원 범위</h3>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SUPPORT_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
                    <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-[#999]">
              * 이전 가능 범위는 기존 솔루션의 데이터 구조 및 제공 형태에 따라
              달라질 수 있으며, 상담을 통해 정확히 안내해 드립니다.
            </p>
          </div>
        </FadeIn>

        <FadeIn className="text-center">
          <QuoteButton
            label="쇼핑몰 이전 지원 요청"
            inquiryType="쇼핑몰 이전 지원"
            className="px-12"
          />
        </FadeIn>
      </div>
    </div>
  );
}
