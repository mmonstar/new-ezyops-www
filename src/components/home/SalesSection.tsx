import Image from 'next/image';
import Carousel from '@/components/ui/Carousel';
import FadeIn from '@/components/ui/FadeIn';

const SALES_IMAGES = [
  { src: '/images/main_sales_banner1.jpg', alt: '매출통계 대시보드 1' },
  { src: '/images/main_sales_banner2.jpg', alt: '매출통계 대시보드 2' },
  { src: '/images/main_sales_banner3.jpg', alt: '매출통계 대시보드 3' },
];

const HIGHLIGHTS = [
  {
    title: '실시간 매출 대시보드',
    description: '오늘의 매출, 주문, 방문자를 실시간 대시보드로 확인합니다.',
    icon: '/images/ico_fill_sales_folder_graph.svg',
  },
  {
    title: '기간별 비교 분석',
    description: '일·주·월 단위 매출 추이와 전년 대비 성과를 비교 분석합니다.',
    icon: '/images/ico_fill_sales_folder.svg',
  },
  {
    title: '코드별 매출 추적',
    description: '유입 채널·프로모션 코드별 매출 기여도를 정확하게 추적합니다.',
    icon: '/images/ico_sales_code.svg',
  },
  {
    title: '채널 통합 리포트',
    description: '자사몰과 외부 채널 매출을 하나의 리포트로 통합 제공합니다.',
    icon: '/images/ico_sales_connection.svg',
  },
] as const;

export default function SalesSection() {
  return (
    <section id="sales" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">매출통계</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            감이 아닌 데이터로 운영하세요.
            <br className="hidden sm:block" />
            실시간 매출 데이터와 다각도 분석 리포트가 의사결정을 돕습니다.
          </p>
        </FadeIn>

        <FadeIn>
          <Carousel
            images={SALES_IMAGES}
            width={1200}
            height={640}
            className="border border-[#eeeeee]"
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="h-full rounded-[24px] bg-[#f6fafe] p-7">
                <Image
                  src={item.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="mb-4 h-8 w-8 object-contain"
                />
                <h3 className="mb-2 text-base font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4a4a4a]">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
