# EzyOps Homepage — Claude Code Guide

## Project Overview

EzyOps 마케팅 홈페이지. Next.js 16 + Tailwind CSS v4 기반, Vercel 배포.
인증/로그인 없음. 문의는 이메일 전송(Resend API)만 처리.

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # ESLint
vercel --prod    # Vercel 프로덕션 배포
```

## Architecture

```
src/
  app/
    (ezyops)/             # 이지옵스 본 사이트 (자체 root layout)
      page.tsx              # 홈 (13개 섹션 조합)
      layout.tsx            # root layout, SEO metadata, Pretendard font
      plan/page.tsx         # 서비스 플랜
      theme/page.tsx        # 테마 갤러리
      reference/page.tsx    # 레퍼런스
      guide/page.tsx        # 영상 가이드
      support/page.tsx      # 쇼핑몰 이전 지원
      policy/page.tsx       # 이용약관 / 개인정보처리방침
    (ezybrand)/           # 이지브랜드, brand.ezyops.co.kr (자체 root layout, ezybrand.css)
      brand/page.tsx, brand/contact/page.tsx
    api/ezybrand-contact/route.ts  # POST: 이지브랜드 문의 이메일 발송 (Resend)
    api/contact/route.ts  # POST: 견적 요청 이메일 발송 (Resend)
  components/
    home/                 # 홈 섹션 컴포넌트 (HeroSection, ServiceSection 등)
    layout/               # Header, Footer, FloatingSidebar
    ui/                   # ContactModal, Carousel, FadeIn, QuoteButton
  hooks/
    useContactModal.tsx   # 견적 모달 open/close 전역 상태
    useInView.ts          # IntersectionObserver 기반 fade-in 트리거
public/
  images/                 # 사이트 이미지 (theme_preview_* 는 압축됨)
  videos/                 # ezyops_main.mp4 / .webm
  files/                  # 제안서 PDF
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Resend API 키 (필수, 로컬은 `.env.local`) |
| `CONTACT_EMAIL_TO` | 견적 수신 이메일 (운영: `mmonstar@mmonstar.co.kr`) |
| `CONTACT_EMAIL_FROM` | 발신 주소 (운영: `EzyOps <noreply@mmonstar.co.kr>`) |

Resend에서 검증된 도메인은 `mmonstar.co.kr` 뿐이다. `ezyops.co.kr`은 미검증이므로
발신 주소로 쓰면 전송이 실패한다.

로컬 개발:
```bash
cp .env.example .env.local
# .env.local에 RESEND_API_KEY 입력
```

Vercel 환경변수 관리:
```bash
vercel env ls
vercel env add RESEND_API_KEY production
vercel env rm RESEND_API_KEY production
```

## Deployment

`main`에 push하면 Vercel이 프로덕션에 자동 배포한다. 다른 브랜치는 미리보기로만 배포된다.
실사이트에 바로 나가므로 `main`에 push하기 전에 `npm run lint`와 `npm run build`를 확인한다.

- GitHub: `mmonstar/new-ezyops-www` (public) — `main`이 프로덕션 배포 브랜치
- Vercel project: `mmonstar-s-projects/new-ezyops-www`
- Production: `https://www.ezyops.co.kr` (apex `ezyops.co.kr`는 www로 308 리다이렉트)
  - Vercel 별칭: `new-ezyops-www.vercel.app`
- **계정 주의**: gh / vercel 모두 `mmonstar` 계정이어야 한다. `minsuhya` 계정이면
  `git push`는 403, `vercel` 명령은 Not authorized로 실패한다.
  전환: `gh auth switch --user mmonstar`

## 이지브랜드 (brand.ezyops.co.kr)

같은 Vercel 프로젝트가 두 사이트를 서비스한다. `next.config.ts`의 host rewrite가
`brand.ezyops.co.kr/*`를 `/brand/*`로 연결하고, 프로덕션의 다른 호스트에서 `/brand`로 오면
brand.ezyops.co.kr로 보낸다. 로컬과 프리뷰에서는 `/brand`로 연다.

- 내부 링크는 `src/lib/ezybrand.ts`의 `ezybrandHome`, `ezybrandContact`를 쓴다 (`/brand` 유무가 환경마다 다름)
- 두 사이트는 root layout과 CSS가 분리돼 있다. 글자 크기 `type-*`, 화면 폭 `tablet/desktop/wide`는 `ezybrand.css`에만 있다
- `public/images/ezybrand/function-{2,3,6,7}.webp`는 움직이는 이미지라 `unoptimized`로 둔다

## Key Conventions

- **이미지**: `next/image`의 `<Image>` 사용 (홈 섹션·갤러리·Carousel 등 전반). 날 `<img>`는 쓰지 않음
- **스타일**: Tailwind CSS v4 (PostCSS 기반), 커스텀 색상은 `globals.css`에서 CSS 변수로 관리
- **폰트**: Pretendard (CDN), `layout.tsx`의 `<link>` 태그로 로드
- **연락처 모달**: `useContactModal` 훅으로 어디서든 open 가능
- **theme_preview 이미지**: 원본이 1920×10000px+ 이므로 PC=1200px, mobile=400px로 압축됨

## Contact API

`POST /api/contact` — 견적 요청 이메일 발송

필수 필드: `name`, `phone`, `email`  
선택 필드: `inquiryType`, `mallType`, `ideation`, `company`

RESEND_API_KEY 없으면 500 반환 (로컬 테스트 시 키 필요).
