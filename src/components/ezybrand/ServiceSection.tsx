import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

const SERVICES = [
  {
    title: '홈페이지 제작',
    image: '/images/ezybrand/service-homepage.webp',
    alt: '기업의 이미지에 맞는 맞춤형 콘텐츠 구성과 디자인 제공',
    items: [
      'PC/MO 반응형 홈페이지',
      '기업별 맞춤형 콘텐츠 구성 & 디자인',
      'SSL 인증서, SEO 최적화 무상 지원 (도메인 연 15,900원)',
    ],
  },
  {
    title: 'SNS 콘텐츠 제작',
    image: '/images/ezybrand/service-sns.webp',
    alt: '광고, 자사몰, 블로그, 인스타그램 등 원하는 곳에 자유롭게 사용 가능',
    items: [
      '업종 분석 기반 콘텐츠 전략 수립',
      '피드/릴스/스토리 콘텐츠 기획안 제시',
      '이미지 게시물, 영상(쇼츠,릴스) 제작',
    ],
  },
];

export default function ServiceSection() {
  return (
    <section
      id="service-section"
      className="section-x section-top section-bottom bg-surface"
    >
      <SectionTitle
        mobile={
          <>
            홈페이지와 SNS 콘텐츠
            <br />
            한번에 제작해드립니다.
          </>
        }
      >
        기업을 ‘신뢰받게’ 하고, ‘보이게’ 만드는
        <br />
        홈페이지와 SNS 콘텐츠 한번에 제작해드립니다.
      </SectionTitle>

      <FadeIn className="mx-auto mt-10 grid max-w-[1360px] gap-[42px] tablet:mt-[60px] tablet:grid-cols-2 tablet:gap-6 desktop:mt-20 desktop:gap-[52px]">
        {SERVICES.map(({ title, image, alt, items }) => (
          <article key={title} className="overflow-hidden rounded-3xl bg-white">
            <div className="relative h-[250px] overflow-hidden rounded-3xl desktop:h-[350px] wide:h-[400px]">
              <Image
                src={image}
                alt={alt}
                fill
                sizes="(min-width: 810px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 desktop:p-8">
              <h3 className="type-subheading">{title}</h3>
              <ul className="type-body mt-3 space-y-1 text-ink-soft">
                {items.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </FadeIn>
    </section>
  );
}
