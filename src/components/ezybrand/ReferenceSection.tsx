import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

const REFERENCES = [
  {
    category: '인테리어',
    name: '디자인창그룹',
    href: 'https://designchang-group.co.kr/',
    image: '/images/ezybrand/reference-designchang.webp',
  },
  {
    category: '법률사무소',
    name: '법률사무소 역삼',
    href: 'https://yeoksamlegal.com/',
    image: '/images/ezybrand/reference-yeonwoo.webp',
  },
];

export default function ReferenceSection() {
  return (
    <section
      id="reference-section"
      className="section-x section-bottom scroll-mt-20 bg-white desktop:scroll-mt-40"
    >
      <SectionTitle
        mobile={
          <>
            고객이 먼저 경험한 변화,
            <br />
            실제 사례를 소개합니다.
          </>
        }
      >
        고객이 먼저 경험한 변화,
        <br />
        이지브랜드와 함께한 실제 사례를 소개합니다.
      </SectionTitle>

      <FadeIn className="mx-auto mt-10 grid max-w-[1360px] gap-5 tablet:mt-[60px] tablet:grid-cols-2 tablet:gap-6 desktop:mt-20 desktop:gap-8">
        {REFERENCES.map(({ category, name, href, image }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener"
            className="relative flex aspect-square items-end overflow-hidden rounded-3xl text-white"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 810px) 50vw, 100vw"
              className="object-cover object-[51%_58%]"
            />
            <span className="absolute inset-0 bg-linear-to-b from-transparent from-65% to-ink/60" />
            <span className="relative flex w-full items-end justify-between gap-6 px-8 pt-8 pb-[42px]">
              <span className="flex flex-col gap-2.5">
                <span className="type-lead">{category}</span>
                <span className="type-heading">{name}</span>
              </span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-panel-dark tablet:size-[54px]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                  <path
                    d="M3 17 17 3M5 3h12v12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                </svg>
              </span>
            </span>
          </a>
        ))}
      </FadeIn>
    </section>
  );
}
