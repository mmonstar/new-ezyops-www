import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const SERVICES = [
  {
    title: '1분 쇼핑몰 구축',
    description: '테마 선택부터 오픈까지, 단 1분이면 나만의 쇼핑몰이 완성됩니다.',
  },
  {
    title: '블록 기반 디자인',
    description: '코딩 없이 블록을 조합해 원하는 디자인을 자유롭게 구성합니다.',
  },
  {
    title: '통합 운영 관리',
    description: '상품·주문·회원·프로모션을 하나의 어드민에서 통합 관리합니다.',
  },
  {
    title: '멀티채널 연동',
    description: '오픈마켓·소셜커머스 등 외부 채널 판매를 한 곳에서 운영합니다.',
  },
  {
    title: '매출 통계 분석',
    description: '실시간 매출·상품·고객 데이터를 시각화된 리포트로 제공합니다.',
  },
  {
    title: '자동 정산 관리',
    description: 'PG·셀러·파트너 정산을 자동화하여 운영 비용을 절감합니다.',
  },
] as const;

export default function ServiceSection() {
  return (
    <section id="service" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            이지옵스 SIX 서비스
          </h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            쇼핑몰 구축부터 운영, 분석, 정산까지.
            <br className="hidden sm:block" />
            커머스 비즈니스에 필요한 모든 것을 6가지 핵심 서비스로 제공합니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <ol className="flex flex-col gap-5">
              {SERVICES.map((service, i) => (
                <li key={service.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#101010] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="mb-1 text-base font-bold">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-[#4a4a4a]">
                      {service.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </FadeIn>

          <FadeIn delay={150}>
            <Image
              src="/images/main_service_content.png"
              alt="이지옵스 SIX 서비스"
              width={600}
              height={600}
              className="h-auto w-full rounded-[24px]"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
