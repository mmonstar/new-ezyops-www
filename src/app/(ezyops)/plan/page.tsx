import type { Metadata } from 'next';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import QuoteButton from '@/components/ui/QuoteButton';

export const metadata: Metadata = {
  title: '서비스 플랜',
  description:
    '이지옵스 서비스 플랜 안내. Ezy Mall의 관리기능, 프론트기능, 종합몰 특화기능과 기술 스택, 가격 정보를 확인하세요.',
  alternates: { canonical: '/plan' },
};

const ADMIN_FEATURES = [
  '상품 등록·진열·옵션 관리',
  '주문·클레임·배송 관리',
  '회원·등급·적립금 관리',
  '쿠폰·프로모션·기획전 관리',
  '게시판·리뷰·문의 관리',
  '매출·상품·고객 통계',
  '권한별 관리자 계정',
  '알림톡·메일 자동 발송',
];

const FRONT_FEATURES = [
  '블록 기반 메인 페이지 빌더',
  '반응형 PC·모바일 화면',
  '상품 검색·필터·정렬',
  '간편 로그인·간편 결제',
  '리뷰·포토리뷰·Q&A',
  '위시리스트·최근 본 상품',
  '기획전·이벤트 페이지',
  '멤버십·등급 혜택 표시',
];

const MALL_FEATURES = [
  '입점 셀러 전용 어드민',
  '셀러별 수수료·정산 자동화',
  '오픈마켓 채널 연동 (Ezy HUB)',
  '대용량 상품·주문 처리',
  '래플·쇼케이스·랭킹 특화 기능',
  '시간대별·코드별 매출 분석',
  'PG 대사·정산 마감 자동화',
  '클라우드 오토 스케일링',
];

const TECH_TAGS = [
  'Laravel',
  'FastAPI',
  'MySQL',
  'Redis',
  'Nginx',
  'AWS',
  'Docker',
  'Elasticsearch',
  'Vue.js',
  'CDN',
];

const FEATURE_GROUPS = [
  { title: '관리기능', items: ADMIN_FEATURES, icon: '/images/ico_plan_scm.png' },
  { title: '프론트기능', items: FRONT_FEATURES, icon: '/images/ico_plan_mall.png' },
  { title: '종합몰 특화기능', items: MALL_FEATURES, icon: '/images/ico_plan_hub.png' },
];

export default function PlanPage() {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h1 className="mb-4 text-center text-3xl font-bold">서비스 플랜</h1>
          <p className="mb-14 text-center text-base leading-relaxed text-[#4a4a4a]">
            비즈니스 규모와 목표에 맞는 플랜을 제안해 드립니다.
            <br className="hidden sm:block" />
            아래 기능 구성을 확인하고 견적을 요청해 보세요.
          </p>
        </FadeIn>

        {/* Ezy Mall features */}
        <FadeIn>
          <div className="mb-10 rounded-[24px] border border-[#eeeeee] bg-[#f6fafe] p-8 sm:p-10">
            <h3 className="mb-2 text-2xl font-bold">Ezy MALL</h3>
            <p className="mb-8 text-sm leading-relaxed text-[#4a4a4a]">
              쇼핑몰 구축·운영에 필요한 모든 기능이 기본으로 제공됩니다.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {FEATURE_GROUPS.map((group) => (
                <div
                  key={group.title}
                  className="rounded-[24px] bg-white p-7"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <Image
                      src={group.icon}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                    <h4 className="text-base font-bold">{group.title}</h4>
                  </div>
                  <ul className="flex flex-col gap-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#4a4a4a]"
                      >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
                          <path d="M2.5 7.5L5.5 10.5L11.5 4" stroke="#101010" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Tech stack */}
        <FadeIn>
          <div className="mb-10 rounded-[24px] border border-[#eeeeee] p-8 sm:p-10">
            <h3 className="mb-2 text-xl font-bold">기술 스택</h3>
            <p className="mb-6 text-sm leading-relaxed text-[#4a4a4a]">
              대규모 트래픽과 데이터를 안정적으로 처리하는 검증된 기술로
              구성되어 있습니다.
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#eeeeee] bg-[#f6fafe] px-4 py-2 text-sm font-medium text-[#4a4a4a]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Pricing */}
        <FadeIn>
          <div className="mb-14 rounded-[24px] bg-black p-8 text-white sm:p-10">
            <h3 className="mb-2 text-xl font-bold">가격 안내</h3>
            <p className="mb-6 text-sm leading-relaxed text-white/70">
              이지옵스는 비즈니스 규모, 기능 범위, 트래픽에 따라 맞춤형으로
              견적을 산정합니다.
              <br />
              초기 구축 비용과 월 운영 비용을 함께 안내해 드리며, 쇼핑몰 이전
              시 별도 지원 혜택이 제공됩니다.
            </p>
            <ul className="flex flex-col gap-2 text-sm text-white/85">
              <li>· 초기 구축비: 테마/커스텀 범위에 따라 협의</li>
              <li>· 월 이용료: 트래픽·기능 구성에 따라 협의</li>
              <li>· 쇼핑몰 이전: 데이터 마이그레이션 지원</li>
            </ul>
          </div>
        </FadeIn>

        <FadeIn className="text-center">
          <QuoteButton className="px-12" />
        </FadeIn>
      </div>
    </div>
  );
}
