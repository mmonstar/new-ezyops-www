import Image from 'next/image';
import Link from 'next/link';
import { ezybrandContact } from '@/lib/ezybrand';

export default function CtaSection() {
  return (
    <section
      id="cta-section"
      className="bg-white px-5 pb-10 tablet:px-[30px] tablet:pb-[30px] desktop:px-10 desktop:pb-10"
    >
      <div className="relative overflow-hidden rounded-3xl px-[42px] py-20 text-center text-white tablet:py-[130px] desktop:py-[140px]">
        <Image
          src="/images/ezybrand/cta-background.webp"
          alt=""
          fill
          sizes="(min-width: 810px) 100vw, 1300px"
          className="object-cover object-top"
        />
        <div className="relative">
          <h2 className="type-title">
            이지브랜드를 <br className="tablet:hidden" />
            시작할 준비가 되셨나요?
          </h2>
          <p className="type-lead mt-4 tablet:mt-5">
            브랜드 성장의 파트너 <br className="tablet:hidden" />
            Ezy Brand와 함께하세요.
          </p>
          <Link
            href={ezybrandContact}
            className="type-body-lg mt-[52px] inline-block rounded-full bg-ink px-8 py-4 tablet:mt-[42px]"
          >
            제작 문의하기
          </Link>
        </div>
      </div>
    </section>
  );
}
