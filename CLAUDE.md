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
| `CONTACT_EMAIL_TO` | 견적 수신 이메일 (기본: mmonstar@mmonstar.co.kr) |
| `CONTACT_EMAIL_FROM` | 발신 주소 (테스트: onboarding@resend.dev) |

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

```bash
# 코드 변경 → GitHub push → Vercel 배포
git add . && git commit -m "..." && git push
vercel --prod
```

- GitHub: `mmonstar/new-ezyops-www` (private)
- Vercel project: `mmonstar-s-projects/new-ezyops-www`
- Production URL: Vercel 대시보드에서 확인

## Key Conventions

- **이미지**: `next/image` 미사용, `<img>` 직접 사용 (공개 마케팅 이미지)
- **스타일**: Tailwind CSS v4 (PostCSS 기반), 커스텀 색상은 `globals.css`에서 CSS 변수로 관리
- **폰트**: Pretendard (CDN), `layout.tsx`의 `<link>` 태그로 로드
- **연락처 모달**: `useContactModal` 훅으로 어디서든 open 가능
- **theme_preview 이미지**: 원본이 1920×10000px+ 이므로 PC=1200px, mobile=400px로 압축됨

## Contact API

`POST /api/contact` — 견적 요청 이메일 발송

필수 필드: `name`, `phone`, `email`  
선택 필드: `inquiryType`, `mallType`, `ideation`, `company`

RESEND_API_KEY 없으면 500 반환 (로컬 테스트 시 키 필요).
