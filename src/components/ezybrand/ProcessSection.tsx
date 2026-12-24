import Link from 'next/link';
import FadeIn from '@/components/ui/FadeIn';
import { ezybrandContact } from '@/lib/ezybrand';
import SectionTitle from './SectionTitle';

const STEPS = [
  {
    title: '신청 및 계약',
    text: ['간단한 신청서로 브랜드 제작의', '첫걸음을 시작하세요.'],
    apply: true,
  },
  {
    title: '요구사항 파악',
    text: [
      '이지브랜드는 기업의 성격과 니즈를',
      '꼼꼼히 확인하고 맞춤 방향을 설정합니다.',
    ],
  },
  {
    title: '제안 및 초안 전달',
    text: [
      '이지브랜드는 기업에 맞는 디자인과 콘텐츠를',
      '제안하고 초안을 공유드립니다.',
    ],
  },
  {
    title: '제작 & 납품',
    text: [
      '확정된 내용을 바탕으로 제작을 진행하고,',
      '최종 결과물을 전달합니다.',
    ],
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process-section"
      className="section-x section-top section-bottom bg-white"
    >
      <SectionTitle>
        홈페이지부터 SNS 콘텐츠까지,
        <br />
        이렇게 만들어집니다.
      </SectionTitle>

      <FadeIn className="mx-auto mt-10 max-w-[1360px] tablet:mt-[60px] desktop:mt-20">
        <ol className="grid gap-5 tablet:grid-cols-2 tablet:gap-6 desktop:grid-cols-4 desktop:gap-5">
          {STEPS.map(({ title, text, apply }, i) => (
            <li
              key={title}
              className="flex flex-col items-center gap-4 rounded-3xl border border-line p-8 text-center tablet:min-h-[231px] tablet:items-start tablet:gap-5 tablet:text-left desktop:min-h-[275px] desktop:py-[42px]"
            >
              <span className="type-lead flex size-[42px] items-center justify-center rounded-full bg-brand text-white">
                {i + 1}
              </span>
              <div>
                <h3 className="type-subheading">{title}</h3>
                <p className="type-body mt-1.5 text-ink-soft">
                  {text[0]} <br className="tablet:hidden" />
                  {text[1]}
                </p>
                {apply && (
                  <Link
                    href={ezybrandContact}
                    className="type-body mt-3 inline-flex items-center gap-1 text-brand"
                  >
                    신청서 작성하기
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                      <path d="m6 3 5 5-5 5" stroke="currentColor" />
                    </svg>
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </FadeIn>
    </section>
  );
}
