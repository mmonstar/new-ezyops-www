import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

export default function AppSection() {
  return (
    <section id="app" className="scroll-mt-28 py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">모바일 앱</h2>
          <p className="mb-10 text-base leading-relaxed text-[#4a4a4a]">
            쇼핑몰과 함께 제공되는 네이티브 모바일 앱.
            <br className="hidden sm:block" />
            푸시 알림과 앱 전용 혜택으로 단골 고객을 만들어 보세요.
          </p>
        </FadeIn>

        <FadeIn>
          <Image
            src="/images/main_app_content.png"
            alt="이지옵스 모바일 앱"
            width={1200}
            height={680}
            className="h-auto w-full rounded-[24px]"
          />
        </FadeIn>
      </div>
    </section>
  );
}
