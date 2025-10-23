# 더지은 복지회 홈페이지

더지은복지회 공식 홈페이지 - Next.js 프로젝트

## 프로젝트 개요

거리에서 소외된 이웃들을 위한 복지 서비스를 제공하는 더지은복지회의 공식 웹사이트입니다.

## 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules
- **Runtime**: React 18
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage
- **Authentication**: Supabase Auth

## 주요 기능

- 📱 반응형 디자인 (모바일, 태블릿, 데스크톱)
- 🎨 모던한 UI/UX
- 🔐 Supabase 기반 관리자 인증 시스템
- 🖼️ 실시간 활동 갤러리 (Supabase Storage 연동)
- ⚡️ 이미지 업로드/삭제 관리 기능
- 📋 후원 계좌 복사 기능
- 🗺️ 오시는 길 안내
- 🛡️ Row Level Security (RLS) 적용

## 시작하기

### 사전 요구사항

- Node.js 18.0 이상
- npm 또는 yarn
- Supabase 계정 ([supabase.com](https://supabase.com))

### 설치

```bash
# 1. 의존성 설치
npm install

# 2. Supabase 설정
# SUPABASE_SETUP.md 파일을 참고하여 Supabase 프로젝트 생성 및 설정

# 3. 환경 변수 설정
# .env.local 파일 생성 후 Supabase 정보 입력
cp .env.example .env.local
# 그 다음 .env.local 파일을 열어 Supabase 정보 입력
```

**중요**: Supabase 설정이 필요합니다. 자세한 내용은 [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)를 참고하세요.

### 개발 서버 실행

```bash
npm run dev
# 또는
yarn dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인하세요.

### 빌드

```bash
npm run build
# 또는
yarn build
```

### 프로덕션 서버 실행

```bash
npm run start
# 또는
yarn start
```

## 프로젝트 구조

```
the-jieun/
├── app/                         # Next.js App Router
│   ├── layout.tsx              # 루트 레이아웃
│   ├── page.tsx                # 메인 페이지
│   ├── globals.css             # 전역 스타일
│   └── admin/                  # 관리자 페이지
│       ├── page.tsx            # 로그인 페이지
│       ├── layout.tsx          # 관리자 레이아웃
│       └── gallery/            # 갤러리 관리
│           └── page.tsx        # 갤러리 관리 페이지
├── components/                  # React 컴포넌트
│   ├── Navbar.tsx              # 네비게이션 바
│   ├── Hero.tsx                # 히어로 섹션
│   ├── Business.tsx            # 사업안내 섹션
│   ├── Gallery.tsx             # 활동 갤러리 섹션 (Supabase 연동)
│   ├── Location.tsx            # 오시는 길 섹션
│   ├── Footer.tsx              # 푸터
│   └── *.module.css            # 컴포넌트별 CSS 모듈
├── lib/                        # 유틸리티 & 라이브러리
│   └── supabase/
│       ├── client.ts           # Supabase 클라이언트 (클라이언트 사이드)
│       └── server.ts           # Supabase 클라이언트 (서버 사이드)
├── types/                      # TypeScript 타입 정의
│   └── database.types.ts       # Supabase 데이터베이스 타입
├── supabase/                   # Supabase 설정
│   └── migrations/             # 데이터베이스 마이그레이션
│       └── 001_create_gallery_table.sql
├── middleware.ts               # Next.js 미들웨어 (인증)
├── package.json                # 프로젝트 설정
├── tsconfig.json               # TypeScript 설정
├── next.config.js              # Next.js 설정
├── .env.local                  # 환경 변수 (gitignore됨)
├── SUPABASE_SETUP.md          # Supabase 설정 가이드
└── README.md                   # 프로젝트 문서
```

## 주요 섹션

### 1. 네비게이션 바
- 사업안내, 활동 갤러리, 오시는 길 링크
- 관리자 로그인 버튼
- 모바일 햄버거 메뉴

### 2. 히어로 섹션
- 메인 배너 이미지
- 후원 계좌 정보
- 계좌번호 복사 기능

### 3. 사업안내
- 3개의 주요 사업 소개 카드
- 호버 효과

### 4. 활동 갤러리
- Supabase 실시간 데이터 연동
- 이미지 슬라이더
- `/admin/gallery`에서 이미지 관리

### 5. 오시는 길
- 지도 이미지
- 주소, 연락처, 운영시간 정보

## 관리자 기능

### 관리자 로그인
1. 네비게이션 바의 "Admin" 버튼 클릭
2. `/admin` 페이지에서 로그인
3. Supabase Auth로 인증

### 갤러리 관리 (`/admin/gallery`)
관리자로 로그인하면 다음 기능을 사용할 수 있습니다:
- ✅ 활동 갤러리 이미지 업로드 (Supabase Storage)
- ✅ 활동 갤러리 이미지 삭제
- ✅ 업로드된 이미지 목록 실시간 조회
- ✅ 자동 순서 정렬

**보안**: 
- `/admin/gallery` 경로는 미들웨어로 보호됩니다
- Row Level Security (RLS)로 데이터베이스 접근 제어
- Storage 버킷 정책으로 파일 접근 제어

## 반응형 디자인

- **Desktop**: 1200px 이상
- **Tablet**: 768px ~ 1024px
- **Mobile**: 768px 이하

## 배포

### Vercel (권장)

1. GitHub에 프로젝트 푸시
2. [Vercel](https://vercel.com)에서 프로젝트 임포트
3. 환경 변수 설정:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
4. 배포 완료 후 Supabase 대시보드에서 Site URL 업데이트

### 기타 플랫폼

Next.js는 다양한 플랫폼에 배포 가능합니다:
- Netlify
- AWS Amplify
- Docker

**주의**: 모든 플랫폼에서 환경 변수를 설정해야 합니다.

## 라이선스

© 2025 더지은복지회. All rights reserved.

## 문의

- 주소: (우 06308) 서울 강남구 개포로24길 21 더지은복지회
- 전화: 02-535-1866
- 후원계좌: 국민은행 342301-04-153988 (사단법인 더지은복지)

