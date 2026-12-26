import { EZYOPS_URL } from '@/lib/ezyops';
import { EZYOPS_FAQS, EZYOPS_SUMMARY } from '@/lib/ezyopsFacts';

export const dynamic = 'force-static';

const PAGES = [
  ['/', '이지옵스 소개', '구조, 주요 기능, 셀러 관리, 매출통계, 정산, 자주 묻는 질문'],
  ['/plan', '서비스 플랜', '관리·프론트·종합몰 기능 목록, 기술 스택, 견적 기준'],
  ['/theme', '테마', '쇼핑몰 디자인 테마 미리보기'],
  ['/reference', '레퍼런스', '이지옵스 구축 사례'],
  ['/support', '쇼핑몰 이전 지원', '이전 절차 4단계와 지원 범위'],
  ['/guide', '동영상 가이드', '쇼핑몰 구축, 블록 구성, 콘텐츠 관리 영상'],
  ['/policy', '약관 및 정책', '이용약관과 개인정보처리방침'],
];

const BODY = `# 이지옵스 (EzyOps)

> ${EZYOPS_SUMMARY}

- 회사: (주)엠몬스타 (대표 장한필)
- 홈페이지: ${EZYOPS_URL}
- 문의: 홈페이지의 문의하기 또는 mmonstar@mmonstar.co.kr
- 주소: 경기도 성남시 수정구 금토동 422-1 판교이노베이션랩 601~604호
- 네이버 블로그: https://blog.naver.com/ezyops_official
- 인스타그램: https://www.instagram.com/ezyops_official/

## 주요 기능

- 쇼핑몰 구축: 블록 기반 디자인 편집, 업종별 테마, PC·모바일 반응형 화면
- 운영 관리: 상품·주문·배송·회원·쿠폰·프로모션·게시판·리뷰 관리, 권한별 관리자 계정
- 종합몰: 입점 셀러 전용 어드민, 셀러별 수수료·정산 자동 계산, 대용량 상품·주문 처리
- 이지허브(Ezy HUB): 오픈마켓 등 외부 채널 연동, 셀러·입점사 관리, 통합 주문·정산
- 매출통계: 실시간 매출, 기간별 비교, 유입 채널·프로모션 코드별 매출 추적
- 정산: PG 대사와 정산 마감 자동화, 엑셀 리포트
- 확장: 필요한 기능을 더하는 플러그인(Ezy PLUG), 클라우드 오토 스케일링
- 쇼핑몰 이전: 상품, 회원, 주문, 게시판·리뷰 데이터 이전 지원

## 자주 묻는 질문

${EZYOPS_FAQS.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}

## 페이지

${PAGES.map(([path, name, about]) => `- [${name}](${EZYOPS_URL}${path}): ${about}`).join('\n')}

## 같은 회사의 다른 서비스

- [이지브랜드](https://brand.ezyops.co.kr): 기업 홈페이지 제작. 이지옵스와 별도 서비스입니다.
`;

/** www.ezyops.co.kr/llms.txt: a plain summary of 이지옵스 for AI services. */
export function GET() {
  return new Response(BODY, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
