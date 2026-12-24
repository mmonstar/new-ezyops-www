import type { ReactNode } from 'react';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

function NumberBadge({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-5 items-center justify-center rounded-full bg-brand text-[14px] leading-none font-semibold text-white">
      {children}
    </span>
  );
}

/** Points at the ① and ② markers drawn on the plan picture. */
function PictureLegend() {
  return (
    <span className="hidden items-center gap-0.5 text-ink-muted tablet:flex">
      (<NumberBadge>1</NumberBadge>+<NumberBadge>2</NumberBadge>)
    </span>
  );
}

const DOMAIN_ROWS: [string, ReactNode][] = [
  ['수정횟수', '초안 전달 후 3회 무료 수정 가능'],
  ['도메인', '15,900원 (연간)'],
  ['SSL 인증서', '무상지원'],
  ['SEO 최적화', '무상지원'],
];

const HOMEPAGE_PLANS: PlanCardProps[] = [
  {
    name: '베이직형 홈페이지',
    price: '월 39,900원',
    image: '/images/ezybrand/plan-basic.webp',
    rows: [
      [
        '스펙',
        <span key="spec" className="flex items-center gap-3 text-brand">
          원페이지 + 링크 연결 <PictureLegend />
        </span>,
      ],
      [
        '상세 정보',
        '홈페이지 콘텐츠 구성부터 디자인 제작까지 AI를 활용한 브랜드 맞춤형 홈페이지를 제공합니다.\n\n원페이지 구성으로 상단 메뉴를 통해 페이지 내 콘텐츠로 이동합니다.',
      ],
      ...DOMAIN_ROWS,
    ],
  },
  {
    name: '프로형 홈페이지',
    price: '월 69,900원',
    image: '/images/ezybrand/plan-pro.webp',
    rows: [
      [
        '스펙',
        <span key="spec" className="flex items-center gap-3 text-brand">
          메인/서브페이지 + 링크 연결 <PictureLegend />
        </span>,
      ],
      [
        '상세 정보',
        '홈페이지 콘텐츠 구성부터 디자인 제작까지 AI를 활용한 브랜드 맞춤형 홈페이지를 제공합니다.\n\n서브페이지는 5페이지 기본 제공되며, 페이지 추가 시 1페이지당 월 10,000원',
      ],
      ...DOMAIN_ROWS,
    ],
  },
];

const CONTENT_PLANS: PlanCardProps[] = [
  {
    name: '이미지 게시물',
    price: '39,900원',
    unit: '(개당)',
    image: '/images/ezybrand/plan-image.webp',
    rows: [
      ['구성', '원본 제공 (JPG)'],
      ['스펙', '이미지 5장 내외, 게시글 500자 내외'],
      [
        '상세 설명',
        '콘텐츠 기획부터 디자인 제작, 게시글 작성까지 AI를 활용한 브랜드 맞춤형 콘텐츠를 효과적으로 제공합니다\n\n1단계: 콘텐츠 기획 및 카피 생성\n2단계: 이미지 구성 방향 도출\n3단계: 게시물 제작 및 게시 문구 작성',
      ],
      ['수정횟수', '초안 전달 후 1회 무료 수정 가능'],
    ],
  },
  {
    name: '영상 (쇼츠/릴스)',
    price: '79,900원',
    unit: '(개당)',
    image: '/images/ezybrand/plan-video.webp',
    rows: [
      ['구성', '원본 제공 (MP4)'],
      ['스펙', '60초 이내의 숏폼, 게시글 500자 내외'],
      [
        '상세 설명',
        '콘텐츠 기획부터 영상 제작, 게시글 작성까지 AI를 활용한 브랜드 맞춤형 콘텐츠를 효과적으로 제공합니다\n\n1단계: 영상 기획 및 스크립트 구성\n2단계: 이미지, 영상 클립 활용한 구성\n3단계: 편집 후 게시 문구 작성',
      ],
      ['수정횟수', '초안 전달 후 1회 무료 수정 가능'],
    ],
  },
];

interface PlanCardProps {
  name: string;
  price: string;
  unit?: string;
  image: string;
  /** Label and value. A blank line in a text value starts a new paragraph. */
  rows: [string, ReactNode][];
}

function PlanCard({ name, price, unit, image, rows }: PlanCardProps) {
  return (
    <FadeIn>
      <article className="overflow-hidden rounded-3xl border border-line bg-white desktop:flex desktop:items-center desktop:gap-[52px]">
        <div className="flex justify-center py-6 tablet:py-[52px] desktop:flex-1 desktop:py-0 wide:justify-end">
          <Image
            src={image}
            alt={`${name} 예시 화면`}
            width={1530}
            height={1530}
            sizes="(min-width: 810px) 540px, 300px"
            className="h-auto w-[300px] tablet:w-[540px] desktop:w-full wide:w-[510px]"
          />
        </div>
        <div className="px-6 pb-8 tablet:px-[52px] tablet:pb-[52px] desktop:flex-1 desktop:py-[52px] desktop:pl-0">
          <div className="border-b border-line-strong pb-8">
            <h3 className="text-[22px] leading-[1.4] font-semibold tablet:text-[36px]">
              {name}
            </h3>
            <p className="mt-1 text-[22px] leading-[1.4] font-semibold text-brand tablet:text-[36px]">
              {price}
              {unit && <span className="type-subheading ml-1">{unit}</span>}
            </p>
          </div>
          <dl className="mt-[42px] space-y-[18px] text-[18px] leading-[1.4] font-medium tablet:mt-8 desktop:mt-[42px]">
            {rows.map(([label, value]) => (
              <div key={label} className="flex gap-2.5">
                <dt className="w-[120px] shrink-0">{label}</dt>
                <dd className="flex-1 space-y-3">
                  {typeof value === 'string'
                    ? value.split('\n\n').map((paragraph) => (
                        <p key={paragraph} className="whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))
                    : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </FadeIn>
  );
}

export default function PlanSection() {
  return (
    <>
      <section
        id="plan-section"
        className="section-x section-top section-bottom bg-surface"
      >
        <SectionTitle
          mobile={
            <>
              투명한 요금, 명확한 혜택
              <br />
              합리적으로 선택하세요.
            </>
          }
        >
          투명한 요금, 명확한 혜택
          <br />
          필요한 만큼, 합리적으로 선택하세요.
        </SectionTitle>
        <div className="mx-auto mt-10 max-w-[1360px] space-y-5 tablet:mt-[60px] tablet:space-y-10 desktop:mt-20">
          {HOMEPAGE_PLANS.map((plan) => (
            <PlanCard key={plan.name} {...plan} />
          ))}

          <FadeIn className="flex flex-col items-center gap-3 overflow-hidden rounded-3xl bg-panel-dark px-8 pt-[42px] text-center text-white tablet:flex-row tablet:justify-between tablet:gap-[26px] tablet:py-0 tablet:pr-0 tablet:pl-[42px] tablet:text-left desktop:pl-[62px] wide:pr-[102px] wide:pl-[82px]">
            <div className="flex flex-col items-center gap-6 tablet:items-start tablet:gap-4 desktop:gap-6">
              <span className="type-body rounded-full bg-brand px-3 py-1.5 desktop:px-4 desktop:py-[9px]">
                OPEN EVENT
              </span>
              <div>
                <h3 className="text-[20px] leading-[1.4] font-medium tablet:font-semibold desktop:text-[30px] wide:text-[36px]">
                  홈페이지 제작 시 <br className="tablet:hidden" />
                  SNS 콘텐츠 무료 제공
                </h3>
                <p className="mt-3 text-[14px] leading-[1.4] tablet:mt-2 desktop:text-[16px] wide:text-[20px]">
                  홈페이지 오픈 광고 이미지 1개 <br className="tablet:hidden" />+
                  기업 맞춤형 이미지 게시물 3개
                </p>
              </div>
            </div>
            <Image
              src="/images/ezybrand/plan-event.webp"
              alt=""
              width={1000}
              height={600}
              sizes="(min-width: 1200px) 500px, 350px"
              className="h-auto w-[285px] shrink-0 tablet:w-[267px] desktop:w-[417px] wide:w-[500px]"
            />
          </FadeIn>
        </div>
      </section>

      <section className="section-x section-bottom bg-surface">
        <SectionTitle>
          홈페이지를 제작했다면,
          <br />
          SNS 콘텐츠로 기업을 홍보하세요.
        </SectionTitle>
        <div className="mx-auto mt-10 max-w-[1360px] space-y-10 tablet:mt-[60px] desktop:mt-20">
          {CONTENT_PLANS.map((plan) => (
            <PlanCard key={plan.name} {...plan} />
          ))}
        </div>
      </section>
    </>
  );
}
