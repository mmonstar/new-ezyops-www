import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

const PACKAGES = [
  { badge: '운영 1', lines: ['이미지 게시물', '8개'] },
  { badge: '운영 2', lines: ['영상 (쇼츠/릴스)', '4개'] },
  {
    badge: '운영 3',
    lines: ['이미지 게시물 4개', '+ 영상 (쇼츠/릴스) 2개'],
    breakOnPhone: true,
  },
];

export default function PackageSection() {
  return (
    <section className="section-x section-bottom bg-surface">
      <SectionTitle>
        SNS 콘텐츠 제작 비용을
        <br />월 단위 구성으로도 만나보세요.
      </SectionTitle>

      <div className="mx-auto mt-10 flex max-w-[1360px] flex-col items-center gap-[23px] tablet:mt-[60px] tablet:gap-5 desktop:mt-20 desktop:gap-[23px]">
        <FadeIn className="grid w-full gap-5 tablet:grid-cols-3 tablet:gap-6 desktop:gap-8">
          {PACKAGES.map(({ badge, lines, breakOnPhone }) => (
            <div
              key={badge}
              className="flex flex-col items-center gap-5 rounded-3xl border border-line bg-white p-8 text-center tablet:items-start tablet:gap-6 tablet:py-[42px] tablet:text-left"
            >
              <span className="type-body-lg rounded-xl bg-brand px-3 py-2 text-white">
                {badge}
              </span>
              <div>
                <h3 className="type-subheading">
                  {lines[0]}{' '}
                  <br className={breakOnPhone ? '' : 'max-tablet:hidden'} />
                  {lines[1]}
                </h3>
                <p className="mt-2 text-[20px] leading-[1.4] font-bold text-brand desktop:text-[28px]">
                  월 300,000원
                </p>
              </div>
            </div>
          ))}
        </FadeIn>

        <span
          aria-hidden
          className="flex size-12 items-center justify-center rounded-full bg-brand"
        >
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M12 3v18M3 12h18"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <FadeIn className="w-full">
          <div className="flex flex-col items-center gap-8 rounded-3xl border border-line bg-white px-8 py-[42px] text-center tablet:flex-row tablet:items-start tablet:text-left">
            <span className="flex size-[110px] shrink-0 items-center justify-center rounded-[28px] bg-surface">
              <Image
                src="/images/ezybrand/instagram.webp"
                alt="인스타그램"
                width={82}
                height={82}
                className="rounded-[23px]"
              />
            </span>
            <div>
              <h3 className="type-subheading">
                SNS 운영 및 관리가 힘드신가요?
                <br />
                인스타그램 운영 대행 서비스도 이용해보세요.
              </h3>
              <p className="type-body-lg mt-2 text-ink-muted">
                SNS 콘텐츠 제작 시 이용 가능한 서비스로{' '}
                <br className="tablet:hidden" />
                이용 문의주시면 안내드리겠습니다.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
