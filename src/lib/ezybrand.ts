export const EZYBRAND_URL = 'https://brand.ezyops.co.kr';

/** '' on brand.ezyops.co.kr, '/brand' on previews and localhost. See next.config.ts. */
const BASE = process.env.NEXT_PUBLIC_EZYBRAND_BASE ?? '/brand';

export const ezybrandHome = BASE || '/';
export const ezybrandContact = `${BASE}/contact`;

export const KAKAO_CHAT_URL = 'http://pf.kakao.com/_xeFxaxen/chat';
export const INSTAGRAM_URL = 'https://www.instagram.com/ezybrand_official/';

export const NAV_ITEMS = [
  { id: 'service-section', label: '서비스 소개' },
  { id: 'process-section', label: '프로세스' },
  { id: 'reference-section', label: '제작 사례' },
  { id: 'plan-section', label: '요금제' },
  { id: 'review-section', label: '고객후기' },
  { id: 'faq-section', label: '자주묻는질문' },
];

export const INQUIRY_SERVICES = [
  '홈페이지 제작',
  'SNS 이미지 게시물 제작',
  '영상(릴스/쇼츠) 제작',
  '홈페이지 + SNS 콘텐츠 제작',
];
