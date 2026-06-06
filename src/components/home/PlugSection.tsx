import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';

const PAYMENT_PARTNERS = [
  'tosspayments',
  'nhnkcp',
  'danal',
  'sauce',
  'omnious',
  'vreview',
  'easycheck',
  'nicepay',
  'kginnisis',
  'payzoa',
  'eyeonsecurity',
  'danalinfralab',
  'cloocus',
  'mts',
  'goodsflow',
];

const PLATFORM_PARTNERS = [
  '11st',
  'gmarket',
  'auction',
  'lotteon',
  'ssg',
  'gsshop',
  'lfmall',
  'shinsegaemall',
  'hmall',
  'coupang',
  'musinsa',
  'zigzag',
  'halfclub',
  'boribori',
  'ohou',
  'mustit',
  'benepia',
  'ezwel',
  'smartstore',
  'kakaotalkstore',
  'nsmall',
  'lottedepartmentstore',
  'shinsegaedepartmentstore',
  'hyundaidepartmentstore',
  'emartmall',
  'traders',
  'cjonstyle',
];

function MarqueeRow({
  partners,
  reverse = false,
}: {
  partners: string[];
  reverse?: boolean;
}) {
  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max items-center gap-6 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {[...partners, ...partners].map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex h-16 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#eeeeee] bg-white"
          >
            <Image
              src={`/images/logo_${name}.jpg`}
              alt={name}
              width={144}
              height={64}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PlugSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto mb-10 max-w-[1200px] px-5">
        <FadeIn>
          <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
            함께하는 파트너
          </h2>
          <p className="text-base leading-relaxed text-[#4a4a4a]">
            결제·물류·마케팅 파트너부터 국내 주요 판매 채널까지,
            <br className="hidden sm:block" />
            이지옵스는 이미 검증된 파트너들과 연결되어 있습니다.
          </p>
        </FadeIn>
      </div>

      <FadeIn>
        <div className="flex flex-col gap-5">
          <MarqueeRow partners={PAYMENT_PARTNERS} />
          <MarqueeRow partners={PLATFORM_PARTNERS} reverse />
        </div>
      </FadeIn>
    </section>
  );
}
