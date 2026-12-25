import type { Metadata } from 'next';
import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

export const metadata: Metadata = {
  title: '동영상 가이드',
  description:
    '이지옵스 동영상 가이드. 1분 완성 쇼핑몰 구축부터 블록 구성, 콘텐츠 관리까지 영상으로 쉽게 배워보세요.',
  alternates: { canonical: '/guide' },
};

const GUIDES = [
  {
    title: '1분 완성',
    description: '테마 선택부터 쇼핑몰 오픈까지, 1분 만에 완성되는 과정을 확인하세요.',
    image: '/images/guide_1minute.jpg',
    href: 'https://www.youtube.com/watch?v=iI4EFTnoWdw',
    available: true,
  },
  {
    title: '블록 구성',
    description: '블록을 조합해 메인 페이지를 자유롭게 구성하는 방법을 알아보세요.',
    image: '/images/guide_block.jpg',
    href: 'https://www.youtube.com/watch?v=iI4EFTnoWdw',
    available: true,
  },
  {
    title: '콘텐츠 관리',
    description: '배너, 기획전, 이벤트 콘텐츠를 등록하고 관리하는 방법을 배워보세요.',
    image: '/images/guide_contents.jpg',
    href: 'https://www.youtube.com/watch?v=iI4EFTnoWdw',
    available: true,
  },
  {
    title: '준비중',
    description: '더 많은 가이드 영상이 곧 업데이트될 예정입니다.',
    image: '/images/guide_soon.jpg',
    href: null,
    available: false,
  },
] as const;

export default function GuidePage() {
  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h1 className="mb-4 text-center text-3xl font-bold">동영상 가이드</h1>
          <p className="mb-14 text-center text-base leading-relaxed text-[#4a4a4a]">
            이지옵스 활용법을 영상으로 쉽고 빠르게 배워보세요.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {GUIDES.map((guide, i) => (
            <FadeIn key={guide.title} delay={i * 80}>
              {guide.available && guide.href ? (
                <a
                  href={guide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-[24px] border border-[#eeeeee] transition hover:border-[#101010]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={guide.image}
                      alt={guide.title}
                      width={600}
                      height={340}
                      className="h-auto w-full transition-transform duration-[400ms] group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-[400ms] group-hover:opacity-100">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
                        <svg width="18" height="18" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                          <path d="M4 2.5L11 7L4 11.5V2.5Z" fill="#101010" />
                        </svg>
                      </span>
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-1.5 text-lg font-bold">{guide.title}</h3>
                    <p className="text-sm leading-relaxed text-[#4a4a4a]">
                      {guide.description}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="overflow-hidden rounded-[24px] border border-[#eeeeee] opacity-70">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    width={600}
                    height={340}
                    className="h-auto w-full"
                  />
                  <div className="p-6">
                    <h3 className="mb-1.5 text-lg font-bold">{guide.title}</h3>
                    <p className="text-sm leading-relaxed text-[#4a4a4a]">
                      {guide.description}
                    </p>
                  </div>
                </div>
              )}
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
