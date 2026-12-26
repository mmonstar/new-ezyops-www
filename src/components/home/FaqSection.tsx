import FadeIn from '@/components/ui/FadeIn';
import { EZYOPS_FAQS } from '@/lib/ezyopsFacts';

export default function FaqSection() {
  return (
    <section id="faq" className="scroll-mt-28 bg-[#f6fafe] py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-10 text-2xl font-bold sm:text-3xl">
            자주 묻는 질문
          </h2>
        </FadeIn>
        <div className="space-y-4">
          {EZYOPS_FAQS.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-[24px] border border-[#eeeeee] bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center gap-6 px-7 py-6 [&::-webkit-details-marker]:hidden">
                <h3 className="flex-1 text-base font-bold">{question}</h3>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  aria-hidden
                  className="shrink-0 transition-transform duration-300 group-open:-rotate-135"
                >
                  <path d="M7.5 0v15M0 7.5h15" stroke="#101010" strokeWidth="1.5" />
                </svg>
              </summary>
              <p className="px-7 pb-6 text-sm leading-relaxed text-[#4a4a4a]">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
