import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const ITEMS = [
  {
    title: '원클릭 간편 구매',
    description: '복잡한 단계 없이 클릭 한 번으로 결제까지 완료되는 쇼핑 경험.',
    icon: '/images/ico_ezyops_one.png',
  },
  {
    title: '맞춤형 쿠폰·프로모션',
    description: '고객 행동 기반 쿠폰과 프로모션으로 구매 전환율을 높입니다.',
    icon: '/images/ico_ezyops_coupon.png',
  },
  {
    title: '개인화 상품 추천',
    description: '취향과 구매 이력을 분석해 고객마다 다른 상품을 제안합니다.',
    icon: '/images/ico_ezyops_shop.png',
  },
  {
    title: '간편한 회원 혜택',
    description: '등급별 적립금, 멤버십 혜택을 자동으로 적용해 재구매를 유도합니다.',
    icon: '/images/ico_fill_profile_plus.png',
  },
  {
    title: '빠른 배송 추적',
    description: '주문부터 배송 완료까지 실시간으로 확인하는 배송 경험.',
    icon: '/images/ico_ezyops_move.png',
  },
] as const;

export default function ShoppingSection() {
  return (
    <section id="shopping" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">쇼핑</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            고객이 머무르고 싶은 쇼핑 경험.
            <br className="hidden sm:block" />
            구매 여정의 모든 순간을 매끄럽게 설계했습니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <ul className="flex flex-col gap-6">
              {ITEMS.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                    <Image
                      src={item.icon}
                      alt=""
                      width={22}
                      height={22}
                      className="h-[22px] w-[22px] object-contain"
                    />
                  </span>
                  <div>
                    <h3 className="mb-1 text-base font-bold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-[#4a4a4a]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={150} className="flex justify-center">
            <Image
              src="/images/main_shopping_mobile.gif"
              alt="이지옵스 모바일 쇼핑 화면"
              width={360}
              height={720}
              unoptimized
              className="h-auto w-full max-w-[360px] rounded-[24px] border border-[#eeeeee]"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
