import type { Metadata } from 'next';
import ThemeGallery from './ThemeGallery';

export const metadata: Metadata = {
  title: '테마',
  description:
    '이지옵스 테마 갤러리. 패션, 잡화, 템플릿 등 업종별 검증된 테마를 골라 1분 만에 쇼핑몰을 시작하세요.',
  alternates: { canonical: '/theme' },
};

export default function ThemePage() {
  return <ThemeGallery />;
}
