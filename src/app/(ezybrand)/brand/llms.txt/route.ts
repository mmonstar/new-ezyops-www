import { FAQS } from '@/components/ezybrand/faqs';
import { EZYBRAND_URL, INSTAGRAM_URL } from '@/lib/ezybrand';

export const dynamic = 'force-static';

// Keep the prices in step with PlanSection.
const BODY = `# 이지브랜드 (EzyBrand)

> 이지브랜드는 (주)엠몬스타가 제공하는 기업 홈페이지 제작 서비스입니다. 전문 기업의 홈페이지를 맞춤으로 만들고, SNS 이미지 게시물과 쇼츠·릴스 영상도 함께 제작합니다.

- 회사: (주)엠몬스타 (대표 장한필)
- 홈페이지: ${EZYBRAND_URL}
- 제작 문의: ${EZYBRAND_URL}/contact 또는 mmonstar@mmonstar.co.kr
- 주소: 경기도 성남시 수정구 금토동 422-1 판교이노베이션랩 603~604호
- 인스타그램: ${INSTAGRAM_URL}

## 요금

- 베이직형 홈페이지: 월 39,900원. 원페이지 구성
- 프로형 홈페이지: 월 69,900원. 메인과 서브페이지 5페이지 기본, 추가 시 1페이지당 월 10,000원
- 홈페이지 공통: 초안 전달 후 3회 무료 수정, SSL 인증서와 기본 SEO 설정 무상 지원, 도메인 연 15,900원
- SNS 이미지 게시물: 개당 39,900원. 이미지 5장 내외, 초안 전달 후 1회 무료 수정
- 영상(쇼츠/릴스): 개당 79,900원. 60초 이내, 초안 전달 후 1회 무료 수정
- SNS 콘텐츠 월 구성: 월 300,000원 (이미지 8개, 영상 4개, 이미지 4개와 영상 2개 중 선택)
- 부가세 등 자세한 조건은 문의로 안내합니다.

## 제작 순서

1. 신청 및 계약
2. 요구사항 파악
3. 제안 및 초안 전달
4. 제작과 납품

## 제작 사례

- [디자인창그룹](https://designchang-group.co.kr/): 인테리어
- [법률사무소 역삼](https://yeoksamlegal.com/): 법률사무소

## 자주 묻는 질문

${FAQS.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n')}

## 같은 회사의 다른 서비스

- [이지옵스](https://www.ezyops.co.kr): 쇼핑몰 구축·운영 솔루션. 이지브랜드와 별도 서비스입니다.
`;

/** Served at brand.ezyops.co.kr/llms.txt through the rewrite in next.config.ts. */
export function GET() {
  return new Response(BODY, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
