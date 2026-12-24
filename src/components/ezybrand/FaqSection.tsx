import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

const FAQS = [
  {
    question: '홈페이지 제작 기간은 얼마나 걸리나요?',
    answer: '기업별 맞춤형 홈페이지 제작으로 약 7~10일 소요됩니다.',
  },
  {
    question: '도메인과 호스팅도 제공하나요?',
    answer:
      '네, 도메인 구매부터 호스팅 세팅까지 모두 지원해드립니다. 기존 도메인이 있다면 연결도 가능합니다.',
  },
  {
    question: '수정은 어떻게 요청하나요?',
    answer:
      '기본적으로 오픈 전 1회 전체 수정이 가능하며, 이후 간단한 수정은 연 3회까지 무상 제공됩니다. 추가 변경은 별도 비용이 발생합니다.',
  },
  {
    question: '검색엔진(SEO) 최적화도 해주나요?',
    answer:
      '네, 기본적인 키워드 설정 및 메타 태그 적용 등 기본 SEO 최적화를 포함하고 있습니다.',
  },
  {
    question: '이미지 게시물 제작은 어떤 식으로 진행되나요?',
    answer:
      '고객이 제공한 자료(텍스트, 이미지)를 바탕으로 브랜드 스타일에 맞게 디자인된 이미지 콘텐츠를 제작합니다.',
  },
  {
    question: '릴스/쇼츠 영상 제작은 어떤 내용이 포함되나요?',
    answer:
      '기획, 스크립트, 컷 편집, 텍스트 삽입까지 포함된 30~60초 이내의 숏폼 영상을 제공합니다. 필요시 배경음악도 삽입 가능합니다.',
  },
];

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
