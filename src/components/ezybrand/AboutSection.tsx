import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import ProblemSlideshow from './ProblemSlideshow';
import SectionTitle from './SectionTitle';
import { PROBLEMS } from './problems';

export default function AboutSection() {
  return (
    <section className="section-x section-top section-bottom bg-ink text-white">
      <SectionTitle
        mobile={
          <>
            보이지 않는 기업은
            <br />
            존재하지 않는 기업입니다.
          </>
        }
      >
        보이지 않는 기업은 존재하지 않는 기업입니다.
        <br />
        이제는 홈페이지와 SNS 콘텐츠로 기업을 알려보세요!
      </SectionTitle>

      <div className="mx-auto mt-10 flex max-w-[1360px] flex-col items-center gap-7 tablet:mt-[60px] tablet:gap-6 desktop:mt-20 desktop:gap-7">
        <ProblemSlideshow />

        <FadeIn className="hidden w-full grid-cols-3 gap-6 tablet:grid wide:gap-[52px]">
          {PROBLEMS.map(({ question, image, result }) => (
            <div
              key={result}
              className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-ink-soft bg-white/8 p-6 text-center desktop:p-8"
            >
              <p className="type-lead whitespace-pre-line">{question}</p>
              <div className="flex flex-col items-center gap-2.5">
                <Image
                  src={image}
                  alt=""
                  width={200}
                  height={200}
                  className="w-40 desktop:w-[200px]"
                />
                <p className="text-[24px] leading-[1.4] font-semibold">
                  {result}
                </p>
              </div>
            </div>
          ))}
        </FadeIn>

        <FadeIn className="flex flex-col items-center gap-7 text-center tablet:gap-6 desktop:gap-7">
          <span className="flex size-12 items-center justify-center rounded-full bg-[#208cf7]">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden>
              <path d="M12.114 22 23.228 6H1Z" fill="#fff" />
            </svg>
          </span>
          <p className="type-heading">
            홈페이지 제작으로 기업의 신뢰도 쌓고,
            <br />
            SNS 콘텐츠로 기업을 알려보세요!
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
