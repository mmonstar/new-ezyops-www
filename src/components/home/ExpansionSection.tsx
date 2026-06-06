import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const HIGHLIGHTS = [
  {
    title: '클라우드 오토 스케일링',
    description: '트래픽이 몰려도 서버가 자동으로 확장되어 안정적으로 운영됩니다.',
    icon: '/images/ico_fill_cloud_data.svg',
  },
  {
    title: '대용량 데이터 처리',
    description: '수백만 상품, 수천만 주문 데이터도 빠르게 처리하는 아키텍처.',
    icon: '/images/ico_fill_cloud_memory_card.svg',
  },
  {
    title: '병렬 작업 처리',
    description: '대량 상품 등록, 주문 처리 작업을 병렬로 동시에 수행합니다.',
    icon: '/images/ico_fill_cloud_parallel_tasks.svg',
  },
  {
    title: '실시간 리소스 모니터링',
    description: '서버 상태와 리소스 사용량을 실시간으로 모니터링합니다.',
    icon: '/images/ico_fill_cloud_pie.svg',
  },
] as const;

export default function ExpansionSection() {
  return (
    <section id="expansion" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">무한확장</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            성장에 한계가 없는 클라우드 네이티브 인프라.
            <br className="hidden sm:block" />
            스타트업부터 대형 종합몰까지 같은 시스템으로 무한히 확장합니다.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/main_expansion_visual.jpg"
            alt="이지옵스 클라우드 인프라"
            width={1200}
            height={560}
            className="h-auto w-full rounded-[24px]"
          />
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, i) => (
            <FadeIn key={item.title} delay={i * 80}>
              <div className="h-full rounded-[24px] border border-[#eeeeee] p-7">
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
