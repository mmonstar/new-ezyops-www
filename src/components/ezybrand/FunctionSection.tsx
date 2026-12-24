import Image from 'next/image';
import FadeIn from '@/components/ui/FadeIn';
import SectionTitle from './SectionTitle';

interface FunctionCard {
  title: string;
  text: string;
  color: string;
  image: string;
  /** Animated images keep their own ratio; still ones cover the card. */
  animated?: boolean;
  short?: boolean;
}

const CARDS: FunctionCard[] = [
  {
    title: 'PC, 태블릿, 모바일까지\n어떤 화면에서도 완성도 유지',
    text: '다양한 디바이스 화면 크기에 따라 자동으로 레이아웃이 최적화되며, 모바일 환경에서도 가독성과 조작 편의성을 보장합니다. 별도 앱 없이도 전 채널에서 일관된 사용자 경험을 제공합니다.',
    color: 'rgb(78, 172, 212)',
    image: 'function-2',
    animated: true,
  },
  {
    title: '홈페이지 오픈에 필요한 서비스\nOne-Stop 제공',
    text: '도메인 설정부터 웹 브라우저 설정에 필요한 파비콘. 외부 공유 환경(SNS, 메신저 등)에서의 웹프리뷰. 네이버/구글/다음 검색 시 홈페이지 최상위 노출을 위한 SEO 최적화를 제공합니다.',
    color: 'rgb(199, 204, 100)',
    image: 'function-3',
    animated: true,
  },
  {
    title: '팔리는 콘텐츠를 위한\n비주얼 게시물 제작',
    text: '스크롤을 멈추게 할 디자인, 매출로 연결되는 컨셉을 담아 제작합니다. 브랜드를 소개하는 비주얼 콘텐츠는 매력적인 피드로 연결됩니다.',
    color: 'rgb(168, 91, 201)',
    image: 'function-4',
  },
  {
    title: '주목도 높은 릴스/쇼츠\n영상 기획부터 제작까지',
    text: '브랜드에 맞는 콘텐츠 기획과 마케팅 전략. 짧지만 강렬한 영상으로 브랜드의 메시지를 임팩트 있게 전달합니다. 숏폼으로 브랜드 인지도와 반응률을 높여보세요.',
    color: 'rgb(114, 149, 247)',
    image: 'function-5',
  },
  {
    title: '손이 많이 가는 SNS 운영,\nEzy Brand가 대신합니다.',
    text: '브랜드 운영에 집중하세요. 콘텐츠 제작과 업로드는 저희가 전담합니다. 팔로워가 신뢰할 수 있는 계정 세팅부터 운영까지 체계적으로 관리합니다.',
    color: 'rgb(112, 100, 222)',
    image: 'function-6',
    animated: true,
    short: true,
  },
  {
    title: '홈페이지 + SNS 콘텐츠\n한번에 브랜드 런칭 완료!',
    text: '이지브랜드로 별도 기획 없이도 브랜드 오픈 준비가 끝납니다. 디자인, 기술, 광고까지 이지브랜드로 한 번에 해결하세요.',
    color: 'rgb(222, 75, 156)',
    image: 'function-7',
    animated: true,
    short: true,
  },
];

function CardText({ title, text }: Pick<FunctionCard, 'title' | 'text'>) {
  return (
    <div className="mt-8 px-3">
      <h3 className="type-subheading whitespace-pre-line">{title}</h3>
      <p className="type-body mt-3 text-on-dark-muted">{text}</p>
    </div>
  );
}

export default function FunctionSection() {
  return (
    <section className="section-x section-top section-bottom bg-ink text-white">
      <SectionTitle
        mobile={
          <>
            기업을 알리려면
            <br />
            홈페이지와 SNS 콘텐츠가
            <br />
            ‘함께’ 움직여야 합니다.
          </>
        }
      >
        기업을 알리려면 홈페이지와
        <br />
        SNS 콘텐츠가 ‘함께’ 움직여야 합니다.
      </SectionTitle>

      <div className="mx-auto mt-10 max-w-[1360px] tablet:mt-[60px] desktop:mt-20">
        <FadeIn>
          <div className="relative h-[350px] overflow-hidden rounded-[32px] bg-[rgb(247,135,74)] tablet:h-[300px] desktop:h-[450px] wide:h-[600px]">
            <Image
              src="/images/ezybrand/function-1.webp"
              alt=""
              fill
              sizes="(min-width: 1920px) 1360px, 100vw"
              className="hidden object-cover tablet:block"
            />
            <Image
              src="/images/ezybrand/function-1-mobile.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover tablet:hidden"
            />
          </div>
          <CardText
            title={'단순한 웹사이트가 아닌,\n기업 이미지에 맞는 디자인 구성'}
            text="기업 이미지에 딱 맞는 디자인 구성으로 핵심 메시지를 담은 콘텐츠와 이미지 큐레이션을 제공합니다."
          />
        </FadeIn>

        <div className="mt-[60px] grid gap-x-10 gap-y-[50px] tablet:grid-cols-2 tablet:gap-y-[60px] desktop:mt-20 desktop:gap-y-20 wide:gap-x-20">
          {CARDS.map(({ title, text, color, image, animated, short }) => (
            <FadeIn key={image}>
              <div
                style={{ backgroundColor: color }}
                className={`relative h-[350px] overflow-hidden rounded-[32px] tablet:h-[300px] wide:h-[550px] ${
                  short ? 'desktop:h-[400px]' : 'desktop:h-[450px]'
                }`}
              >
                <Image
                  src={`/images/ezybrand/${image}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 810px) 50vw, 100vw"
                  // The optimizer would flatten animated images to one frame.
                  unoptimized={animated}
                  className={animated ? 'object-contain' : 'object-cover'}
                />
              </div>
              <CardText title={title} text={text} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
