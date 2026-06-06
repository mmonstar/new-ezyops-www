import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const HIGHLIGHTS = [
  {
    title: '블록 단위 자유 편집',
    description:
      '배너, 상품 진열, 콘텐츠 블록을 드래그&드롭으로 배치해 원하는 화면을 완성합니다.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="10" height="10" rx="2" stroke="#101010" strokeWidth="1.6" />
        <rect x="15" y="3" width="10" height="10" rx="2" stroke="#101010" strokeWidth="1.6" />
        <rect x="3" y="15" width="22" height="10" rx="2" stroke="#101010" strokeWidth="1.6" />
      </svg>
    ),
  },
  {
    title: '검증된 테마 라이브러리',
    description:
      '패션·뷰티·라이프스타일 등 업종별 검증된 테마를 골라 바로 시작할 수 있습니다.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="20" height="20" rx="3" stroke="#101010" strokeWidth="1.6" />
        <path d="M4 10H24" stroke="#101010" strokeWidth="1.6" />
        <circle cx="8" cy="7" r="1" fill="#101010" />
        <circle cx="11.5" cy="7" r="1" fill="#101010" />
      </svg>
    ),
  },
  {
    title: '반응형 디자인 기본 제공',
    description:
      'PC·모바일·태블릿 어떤 환경에서도 최적화된 화면을 자동으로 제공합니다.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="16" height="13" rx="2" stroke="#101010" strokeWidth="1.6" />
        <rect x="17" y="11" width="8" height="13" rx="2" stroke="#101010" strokeWidth="1.6" fill="white" />
        <path d="M20 21.5H22" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
] as const;

export default function DesignSection() {
  return (
    <section id="design" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">디자인</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            디자이너 없이도 완성도 높은 쇼핑몰을 만들 수 있습니다.
            <br className="hidden sm:block" />
            블록 단위 편집과 검증된 테마로 브랜드에 꼭 맞는 디자인을
            구현하세요.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/main_design_example_banner.png"
            alt="이지옵스 디자인 예시"
            width={1200}
            height={600}
            className="h-auto w-full rounded-[24px]"
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 100}>
              <div className="h-full rounded-[24px] border border-[#eeeeee] p-7">
                <div className="mb-4">{item.icon}</div>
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
