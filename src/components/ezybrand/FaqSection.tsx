import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';
import { FAQS } from './faqs';

export default function FaqSection() {
  return (
    <section
      id="faq-section"
      className="section-top section-bottom bg-white px-5 tablet:px-[60px] desktop:px-[100px] wide:px-[140px]"
    >
      <SectionTitle>자주 묻는 질문</SectionTitle>
      <div className="mx-auto mt-10 max-w-[1200px] space-y-[22px] tablet:mt-[60px]">
        {FAQS.map(({ question, answer }) => (
          <FadeIn key={question}>
            {/* Sharing a name keeps only one answer open at a time */}
            <details
              name="ezybrand-faq"
              className="group rounded-2xl border border-line bg-white"
            >
              <summary className="flex list-none items-center gap-6 px-8 py-7 [&::-webkit-details-marker]:hidden">
                <h3 className="type-lead flex-1">{question}</h3>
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
              <p className="type-body-lg -mt-3 px-8 pb-7 text-ink-muted">
                {answer}
              </p>
            </details>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
