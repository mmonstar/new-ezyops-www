import type { Metadata } from 'next';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import QuoteButton from '@/components/ui/QuoteButton';

export const metadata: Metadata = {
  title: '레퍼런스',
  description:
    '이지옵스 구축 사례. 다이소몰, 엔터식스, 패션플러스 등 다양한 기업이 이지옵스와 함께 성장하고 있습니다.',
  alternates: { canonical: '/reference' },
};

const REFERENCES = [
  { id: 'daisomall', name: '다이소몰' },
  { id: 'enter6mall', name: '엔터식스몰' },
  { id: 'enter6square', name: '엔터식스 스퀘어' },
  { id: 'fashionplus2021', name: '패션플러스' },
  { id: 'cowellfashion', name: '코웰패션' },
  { id: 'istockmall', name: '아이스탁몰' },
  { id: 'kbhc', name: 'KB헬스케어' },
  { id: 'hago', name: '하고' },
  { id: 'keeif', name: '키프' },
  { id: 'modaoutletmall', name: '모다아울렛' },
  { id: 'nstation', name: '엔스테이션' },
  { id: 'stylecrew', name: '스타일크루' },
] as const;

export default function ReferencePage() {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h1 className="mb-4 text-center text-3xl font-bold">레퍼런스</h1>
          <p className="mb-14 text-center text-base leading-relaxed text-[#4a4a4a]">
            대형 종합몰부터 브랜드몰까지,
            <br className="hidden sm:block" />
            다양한 기업이 이지옵스와 함께 성장하고 있습니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCES.map((ref, i) => (
            <FadeIn key={ref.id} delay={(i % 3) * 80}>
              <div className="group overflow-hidden rounded-[24px] border border-[#eeeeee] transition hover:border-[#101010]">
                <div className="overflow-hidden">
                  <Image
                    src={`/images/reference_${ref.id}.jpg`}
                    alt={`${ref.name} 구축 사례`}
                    width={400}
                    height={480}
                    className="h-auto w-full transition-transform duration-[400ms] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold">{ref.name}</h3>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 text-center">
          <QuoteButton className="px-12" />
        </FadeIn>
      </div>
    </div>
  );
}
