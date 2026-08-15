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
    page.tsx              # 홈 (13개 섹션 조합)
    layout.tsx            # root layout, SEO metadata, Pretendard font
    plan/page.tsx         # 서비스 플랜
    theme/page.tsx        # 테마 갤러리
    reference/page.tsx    # 레퍼런스
    guide/page.tsx        # 영상 가이드
    support/page.tsx      # 쇼핑몰 이전 지원
    policy/page.tsx       # 이용약관 / 개인정보처리방침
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

**Vercel Git 연동이 없다.** GitHub에 push해도 배포되지 않으므로, 배포는 반드시 CLI로 직접 해야 한다.

```bash
git add . && git commit -m "..." && git push   # 코드 이력만 남음 — 배포 안 됨
vercel --prod --yes                            # 실제 프로덕션 배포
vercel ls                                      # 배포 상태 확인 (● Ready)
```

- GitHub: `mmonstar/new-ezyops-www` (private) — 코드 보관용, 배포 트리거 아님
- Vercel project: `mmonstar-s-projects/new-ezyops-www`
- Production: `https://www.ezyops.co.kr` (apex `ezyops.co.kr`는 www로 308 리다이렉트)
  - Vercel 별칭: `new-ezyops-www.vercel.app`
- **계정 주의**: gh / vercel 모두 `mmonstar` 계정이어야 한다. `minsuhya` 계정이면
  `git push`는 403, `vercel` 명령은 Not authorized로 실패한다.
  전환: `gh auth switch --user mmonstar`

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
