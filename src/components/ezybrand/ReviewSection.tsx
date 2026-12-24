import Image from 'next/image';
import SectionTitle from './SectionTitle';
import Ticker from './Ticker';

interface Review {
  name: string;
  image: string;
  text: string;
}

const STARTUP: Review = {
  name: '스타트업 A사',
  image: 'review-startup',
  text: '홈페이지 제작과 SNS 콘텐츠 운영을 한 번에 맡길 수 있어 창업 초기 브랜드 구축에 큰 도움이 되었습니다.',
};
const INTERIOR: Review = {
  name: '인테리어 D사',
  image: 'review-interior',
  text: '깔끔하면서도 감각적인 디자인이 우리 인테리어 브랜드 이미지와 잘 맞아 매우 만족하고 있어요.',
};
const LAW: Review = {
  name: '법률 Y사',
  image: 'review-law',
  text: '신뢰감 있는 구성과 깔끔한 디자인 덕분에 홈페이지 오픈 후 상담 문의가 눈에 띄게 늘었어요.',
};
const LOGISTICS: Review = {
  name: '물류 J사',
  image: 'review-logistics',
  text: '전문성이 느껴지는 정보 구조와 콘텐츠 덕분에 파트너사와 고객사의 신뢰도가 높아졌습니다.',
};
const CAFE: Review = {
  name: '카페 H사',
  image: 'review-cafe',
  text: '브랜드 감성에 맞춘 디자인으로 SNS에서도 반응이 좋아지고, 실제 방문 고객도 늘어났어요.',
};
const HEALTHCARE: Review = {
  name: '헬스케어 G사',
  image: 'review-healthcare',
  text: '깔끔한 디자인과 전문성을 담은 콘텐츠 구성 덕분에 신뢰감 있는 브랜드 이미지를 구축할 수 있었어요.',
};
const ACADEMY: Review = {
  name: '수학학원 C사',
  image: 'review-academy',
  text: '모바일에 최적화된 디자인과 직관적인 구성 덕분에 학부모 문의율과 전환율이 모두 올라갔어요.',
};

const ROWS = [
  [STARTUP, INTERIOR, LAW, LOGISTICS, CAFE, HEALTHCARE, ACADEMY],
  [LOGISTICS, LAW, INTERIOR, STARTUP, HEALTHCARE, ACADEMY, CAFE],
];

function ReviewCard({ name, image, text }: Review) {
  return (
    <article className="mr-4 h-[209px] w-80 shrink-0 rounded-3xl bg-white px-[30px] py-8 text-ink">
      <div className="flex items-center gap-4">
        <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
          <Image
            src={`/images/ezybrand/${image}.webp`}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </span>
        <div>
          <h3 className="text-[14px] leading-[1.4] font-medium">{name}</h3>
          <div role="img" aria-label="별점 5점" className="mt-1 flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <svg key={n} width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <path
                  d="m8 .6 2.2 4.7 5.2.6-3.9 3.5 1.1 5.1L8 12l-4.6 2.5 1.1-5.1L.6 5.9l5.2-.6Z"
                  fill="#f5cc14"
                />
              </svg>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-3 text-[16px] leading-[1.6] font-medium tracking-[-0.02em] text-ink-soft">
        {text}
      </p>
    </article>
  );
}

export default function ReviewSection() {
  return (
    <section
      id="review-section"
      className="section-top section-bottom bg-ink text-white tablet:px-[60px] desktop:px-[100px] wide:px-[140px]"
    >
      <SectionTitle>
        이지브랜드와 함께하는
        <br />
        클라이언트의 후기가 증명합니다.
      </SectionTitle>

      <div className="mx-auto mt-10 max-w-[1720px] space-y-5 mask-x-from-70% mask-x-to-100% tablet:mt-[60px] desktop:mt-20">
        {ROWS.map((reviews, i) => (
          <Ticker key={i} duration={24} reverse={i === 1} hoverRate={0.6}>
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </Ticker>
        ))}
      </div>
    </section>
  );
}
