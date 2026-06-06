import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const FEATURES = [
  {
    title: '신규 채널 자동 연동',
    description:
      '새로운 판매 채널이 생겨도 클릭 몇 번으로 연동을 완료합니다. 상품 등록부터 주문 수집까지 자동으로 처리됩니다.',
    image: '/images/main_ezyherb_new.jpg',
  },
  {
    title: '파트너 통합 관리',
    description:
      '입점 셀러와 파트너사의 상품, 주문, 정산을 이지허브 하나로 통합 관리합니다.',
    image: '/images/main_ezyherb_partner.jpg',
  },
] as const;

export default function EzyhubSection() {
  return (
    <section id="ezyhub" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">이지허브</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            오픈마켓, 종합몰, 자사몰까지 모든 판매 채널을 하나로.
            <br className="hidden sm:block" />
            이지허브가 멀티채널 커머스의 복잡함을 해결합니다.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/ezyhub.gif"
            alt="이지허브 채널 연동 애니메이션"
            width={1200}
            height={600}
            unoptimized
            className="h-auto w-full rounded-[24px] border border-[#eeeeee]"
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {FEATURES.map((item, i) => (
            <FadeIn key={item.title} delay={i * 100}>
              <div className="h-full overflow-hidden rounded-[24px] border border-[#eeeeee]">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={400}
                  className="h-auto w-full"
                />
                <div className="p-7">
                  <h3 className="mb-2 text-base font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4a4a4a]">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
