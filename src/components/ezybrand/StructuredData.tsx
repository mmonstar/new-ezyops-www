import { EZYBRAND_URL, INSTAGRAM_URL } from '@/lib/ezybrand';
import { FAQS } from './faqs';

const ORGANIZATION_ID = `${EZYBRAND_URL}/#organization`;

// Keep the prices in step with PlanSection.
const OFFERS = [
  { name: '베이직형 홈페이지', price: 39900, monthly: true },
  { name: '프로형 홈페이지', price: 69900, monthly: true },
  { name: 'SNS 이미지 게시물', price: 39900, monthly: false },
  { name: '영상 (쇼츠/릴스)', price: 79900, monthly: false },
];

const GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': ORGANIZATION_ID,
      name: '이지브랜드',
      alternateName: 'EzyBrand',
      legalName: '(주)엠몬스타',
      url: `${EZYBRAND_URL}/`,
      image: `${EZYBRAND_URL}/images/ezybrand/og.png`,
      logo: `${EZYBRAND_URL}/images/ezybrand/favicon.png`,
      description:
        '기업 홈페이지 제작과 SNS 이미지 게시물, 쇼츠·릴스 영상 제작을 함께 제공하는 서비스',
      email: 'mmonstar@mmonstar.co.kr',
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'KR',
        addressRegion: '경기도',
        addressLocality: '성남시 수정구',
        streetAddress: '금토동 422-1 판교이노베이션랩 603~604호',
      },
      areaServed: 'KR',
      sameAs: [INSTAGRAM_URL],
      makesOffer: OFFERS.map(({ name, price, monthly }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency: 'KRW',
          valueAddedTaxIncluded: false,
          unitText: monthly ? '월' : '개',
        },
      })),
    },
    {
      '@type': 'WebSite',
      name: '이지브랜드',
      alternateName: 'EzyBrand',
      url: `${EZYBRAND_URL}/`,
      inLanguage: 'ko',
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

/** Facts about 이지브랜드 for search engines and AI answers. Nothing is shown on screen. */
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
