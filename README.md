# EzyOps Homepage

EzyOps 공식 홈페이지 — 쇼핑몰 솔루션 마케팅 사이트

**Stack**: Next.js 16 · React 19 · Tailwind CSS v4 · TypeScript · Vercel

---

## 시작하기

```bash
# 의존성 설치
npm install

# 환경변수 설정
cp .env.example .env.local
# .env.local에 RESEND_API_KEY 입력

# 개발 서버 실행
npm run dev
```

→ http://localhost:3000

---

## 페이지 구성

| 경로 | 내용 |
|------|------|
| `/` | 홈 — 히어로, 서비스 소개, 기능 등 13개 섹션 |
| `/plan` | 서비스 플랜 및 기술 스택 |
| `/theme` | 테마 갤러리 |
| `/reference` | 레퍼런스 (구축 사례) |
| `/guide` | 영상 가이드 |
| `/support` | 쇼핑몰 이전 지원 |
| `/policy` | 이용약관 / 개인정보처리방침 |

---

## 견적 요청

홈 우측 플로팅 버튼 또는 헤더 CTA → 모달 → `POST /api/contact` → Resend 경유 이메일 발송

로컬 테스트 시 `.env.local`에 유효한 `RESEND_API_KEY` 필요.  
Resend 무료 플랜 사용 시 발신 주소는 `onboarding@resend.dev` 사용 가능.

---

## 배포

```bash
# 프로덕션 배포 (main에 push하면 자동 배포)
git push origin main

# 환경변수 추가
vercel env add RESEND_API_KEY production
```

- Vercel project: `mmonstar-s-projects/new-ezyops-www`
- GitHub: `mmonstar/new-ezyops-www`

---

## 환경변수

| 변수 | 필수 | 설명 |
|------|------|------|
| `RESEND_API_KEY` | ✅ | Resend API 키 |
| `CONTACT_EMAIL_TO` | — | 견적 수신 이메일 (기본값 있음) |
| `CONTACT_EMAIL_FROM` | — | 발신 주소 (기본값 있음) |

`.env.example` 참고.
