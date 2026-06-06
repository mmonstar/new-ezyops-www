import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const HIGHLIGHTS = [
  {
    title: '자동 정산 마감',
    description: 'PG 입금 내역과 주문 데이터를 대사해 정산을 자동으로 마감합니다.',
    icon: '/images/ico_fill_calculate_close.svg',
  },
  {
    title: '정산 오류 자동 보정',
    description: '누락·중복 건을 자동 감지하고 보정 내역을 기록으로 남깁니다.',
    icon: '/images/ico_fill_calculate_correction.svg',
  },
  {
    title: '정산 리포트 다운로드',
    description: '셀러별·기간별 정산 내역을 엑셀 리포트로 바로 내려받습니다.',
    icon: '/images/ico_fill_calculate_file.svg',
  },
  {
    title: '수수료 정책 시뮬레이션',
    description: '수수료율 변경 시 예상 정산 금액을 미리 시뮬레이션합니다.',
    icon: '/images/ico_fill_calculate_graph.svg',
  },
] as const;

export default function CalculateSection() {
  return (
    <section id="calculate" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">정산 관리</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            가장 번거로운 정산 업무를 자동화했습니다.
            <br className="hidden sm:block" />
            PG 대사부터 셀러 정산까지, 클릭 한 번으로 마감하세요.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/main_calculate_banner.jpg"
            alt="이지옵스 정산 관리 화면"
            width={1200}
            height={560}
            className="h-auto w-full rounded-[24px] border border-[#eeeeee]"
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="h-full rounded-[24px] bg-white p-7">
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
