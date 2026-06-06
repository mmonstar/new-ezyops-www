import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

export default function SellerSection() {
  return (
    <section id="seller" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <FadeIn>
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
              이지몰 셀러
            </h2>
            <p className="mb-6 text-base leading-relaxed text-[#4a4a4a]">
              입점 셀러를 위한 전용 어드민을 제공합니다.
              <br />
              셀러는 자신의 상품과 주문만 관리하고, 운영자는 전체 입점사를
              한눈에 통제할 수 있습니다.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                '셀러별 독립 어드민 제공',
                '입점 신청·승인 프로세스 자동화',
                '셀러별 수수료·정산 자동 계산',
                '상품 검수 및 판매 권한 관리',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
                    <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={150}>
            <Image
              src="/images/main_seller_visual.jpg"
              alt="이지몰 셀러 어드민"
              width={600}
              height={480}
              className="h-auto w-full rounded-[24px]"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
