import { EZYOPS_URL } from '@/lib/ezyops';
import { EZYOPS_FAQS, EZYOPS_SUMMARY } from '@/lib/ezyopsFacts';

const ORGANIZATION_ID = `${EZYOPS_URL}/#organization`;

const GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: '이지옵스',
      alternateName: 'EzyOps',
      legalName: '(주)엠몬스타',
      url: `${EZYOPS_URL}/`,
      description:
        '쇼핑몰 구축부터 운영, 매출통계, 정산까지 제공하는 원클릭 커머스 솔루션',
      email: 'mmonstar@mmonstar.co.kr',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'KR',
        addressRegion: '경기도',
        addressLocality: '성남시 수정구',
        streetAddress: '금토동 422-1 판교이노베이션랩 601~604호',
      },
      sameAs: [
        'https://www.instagram.com/ezyops_official/',
        'https://blog.naver.com/ezyops_official',
      ],
    },
    {
      '@type': 'WebSite',
      name: '이지옵스',
      alternateName: 'EzyOps',
      url: `${EZYOPS_URL}/`,
      inLanguage: 'ko',
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'Service',
      name: '이지옵스',
      serviceType: '쇼핑몰 구축 및 커머스 통합 운영 솔루션',
      url: `${EZYOPS_URL}/`,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: 'KR',
      description: EZYOPS_SUMMARY,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: '이지옵스 구성',
        itemListElement: [
          ['Ezy MALL', '블록 기반 디자인 빌더와 상품·주문·회원 통합 관리'],
          ['Ezy PLUG', '필요한 기능만 골라 더하는 플러그인 확장, PG·물류·마케팅 연동'],
          ['Ezy HUB', '오픈마켓 채널 연동, 셀러·입점사 관리, 통합 주문·정산'],
          ['종합몰 운영', '입점 셀러 전용 어드민, 셀러별 수수료·정산 자동 계산'],
          ['쇼핑몰 이전 지원', '기존 쇼핑몰의 상품, 회원, 주문 데이터 이전'],
        ].map(([name, description]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, description },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': `${EZYOPS_URL}/#faq`,
      inLanguage: 'ko',
      mainEntity: EZYOPS_FAQS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

/** Facts about 이지옵스 for search engines and AI answers. The FAQ part mirrors FaqSection. */
export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(GRAPH).replace(/</g, '\\u003c'),
      }}
    />
  );
}
