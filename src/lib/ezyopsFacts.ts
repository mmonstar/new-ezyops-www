/**
 * Facts about 이지옵스 shared by the FAQ on the home page, the JSON-LD and
 * /llms.txt, so people and AI answers read the same thing. Only state what the
 * site itself says. 이지허브(Ezy HUB) is no longer run: leave it out.
 */
export const EZYOPS_SUMMARY =
  '이지옵스(EzyOps)는 (주)엠몬스타가 제공하는 쇼핑몰 구축·운영 솔루션입니다. 브랜드몰부터 여러 셀러가 입점하는 대형 종합몰까지 만들고, 상품·주문·회원 관리와 매출통계, 정산을 하나의 관리자 화면에서 처리합니다.';

export const EZYOPS_FAQS = [
  {
    question: '이지옵스는 어떤 서비스인가요?',
    answer: EZYOPS_SUMMARY,
  },
  {
    question: '여러 셀러가 입점하는 종합몰도 만들 수 있나요?',
    answer:
      '네. 입점 셀러 전용 어드민, 입점 신청·승인, 상품 검수와 판매 권한 관리, 셀러별 수수료·정산 자동 계산 기능을 제공합니다. 셀러는 자신의 상품과 주문만 관리하고, 운영자는 전체 입점사를 한눈에 볼 수 있습니다.',
  },
  {
    question: '비용은 얼마인가요?',
    answer:
      '정해진 요금표 없이 비즈니스 규모, 기능 범위, 트래픽에 따라 맞춤 견적을 드립니다. 초기 구축비와 월 이용료를 함께 안내해 드리니 문의하기로 요청해 주세요.',
  },
  {
    question: '지금 쓰는 쇼핑몰에서 옮길 수 있나요?',
    answer:
      '네. 상품·카테고리·옵션, 회원 정보와 등급·적립금, 주문·배송 이력, 게시판·리뷰 데이터 이전을 지원합니다. 이전 상담, 데이터 분석, 데이터 이전, 오픈 및 안정화 순서로 진행하며, 이전 가능 범위는 기존 솔루션의 데이터 구조에 따라 달라질 수 있습니다.',
  },
  {
    question: '정산 업무도 자동으로 처리되나요?',
    answer:
      'PG 입금 내역과 주문 데이터를 대사해 정산을 마감하고, 누락·중복 건을 감지해 보정 내역을 기록합니다. 셀러별·기간별 정산 내역은 엑셀로 내려받을 수 있습니다.',
  },
  {
    question: '어떤 기업이 이지옵스를 사용했나요?',
    answer:
      '다이소몰, 엔터식스몰, 패션플러스, 코웰패션, 아이스탁몰, KB헬스케어, 모다아울렛 등의 구축 사례가 있습니다. 전체 사례는 레퍼런스 페이지에서 볼 수 있습니다.',
  },
] as const;
