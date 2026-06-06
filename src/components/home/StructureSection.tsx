import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const STRUCTURES = [
  {
    name: 'Ezy MALL',
    icon: '/images/ico_plan_mall.png',
    plus: false,
    description:
      '1분 만에 완성되는 쇼핑몰. 블록 단위 구성과 드래그&드롭 편집으로 누구나 쉽게 운영할 수 있는 커머스 코어입니다.',
    items: ['블록 기반 디자인 빌더', '상품·주문·회원 통합 관리', '프로모션·쿠폰·적립금'],
  },
  {
    name: 'Ezy PLUG',
    icon: '/images/ico_plan_scm.png',
    plus: true,
    description:
      '필요한 기능만 골라 꽂는 플러그인 확장 구조. 비즈니스 성장 단계에 맞춰 기능을 자유롭게 추가합니다.',
    items: ['특화 기능 플러그인', 'PG·물류·마케팅 연동', '온디맨드 기능 확장'],
  },
  {
    name: 'Ezy HUB',
    icon: '/images/ico_plan_hub.png',
    plus: true,
    description:
      '외부 채널·셀러·파트너를 하나로 연결하는 통합 허브. 멀티채널 커머스 운영의 중심이 됩니다.',
    items: ['오픈마켓 채널 연동', '셀러·입점사 관리', '통합 주문·정산 허브'],
  },
] as const;

export default function StructureSection() {
  return (
    <section id="structure" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">구조 및 스펙</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            이지옵스는 커머스 코어(Ezy MALL)에 확장 모듈(Ezy PLUG)과 통합
            허브(Ezy HUB)를 더해
            <br className="hidden sm:block" />
            소규모 브랜드몰부터 대형 종합몰까지 무한히 성장하는 구조로
            설계되었습니다.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {STRUCTURES.map((item, i) => (
            <FadeIn key={item.name} delay={i * 100}>
              <div className="flex h-full flex-col rounded-[24px] border border-[#eeeeee] bg-[#f6fafe] p-8 transition hover:border-[#101010]">
                <div className="mb-6 flex items-center gap-3">
                  <Image
                    src={item.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain"
                  />
                  <h3 className="text-xl font-bold">
                    {item.plus && (
                      <span className="mr-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#101010] align-middle text-sm font-bold text-white">
                        +
                      </span>
                    )}
                    {item.name}
                  </h3>
                </div>
                <p className="mb-6 text-sm leading-relaxed text-[#4a4a4a]">
                  {item.description}
                </p>
                <ul className="mt-auto flex flex-col gap-2">
                  {item.items.map((li) => (
                    <li
                      key={li}
                      className="flex items-center gap-2 text-sm font-medium"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0">
                        <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {li}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-10">
          <Image
            src="/images/main_structure_content.png"
            alt="이지옵스 구조도"
            width={1200}
            height={480}
            className="h-auto w-full rounded-[24px]"
          />
        </FadeIn>
      </div>
    </section>
  );
}
