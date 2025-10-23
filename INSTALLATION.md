# 설치 및 실행 가이드

이 문서는 더지은복지회 웹사이트를 로컬 환경에서 실행하는 방법을 설명합니다.

## 🚀 빠른 시작

### 1단계: 프로젝트 클론

```bash
# Git 저장소 클론
git clone <repository-url>
cd the-jieun
```

### 2단계: 의존성 설치

```bash
npm install
```

**설치되는 주요 패키지**:
- `next`: Next.js 프레임워크
- `react` & `react-dom`: React 라이브러리
- `@supabase/supabase-js`: Supabase JavaScript 클라이언트
- `@supabase/auth-helpers-nextjs`: Supabase 인증 헬퍼
- `typescript`: TypeScript 언어

### 3단계: Supabase 설정

#### 3-1. Supabase 프로젝트 생성

1. [Supabase](https://supabase.com) 접속 및 회원가입
2. "New Project" 클릭
3. 프로젝트 이름: `the-jieun`
4. 리전: `Northeast Asia (Seoul)` 권장
5. 데이터베이스 비밀번호 설정

**자세한 내용은 [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) 참고**

#### 3-2. 환경 변수 설정

프로젝트 루트에 `.env.local` 파일 생성:

```bash
# .env.local 파일 생성
touch .env.local
```

`.env.local` 파일 내용:

```env
# Supabase 프로젝트 설정 (Settings > API에서 확인)
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

### 4단계: 데이터베이스 설정

Supabase 대시보드에서 SQL Editor를 열고 마이그레이션 실행:

1. `supabase/migrations/001_create_gallery_table.sql` 파일 내용 복사
2. Supabase 대시보드 > SQL Editor > "New query"
3. 복사한 SQL 붙여넣기 및 실행

### 5단계: Storage 설정

1. Supabase 대시보드 > Storage
2. "Create a new bucket" 클릭
3. 이름: `gallery`, Public: ✅
4. Storage 정책 설정 (SUPABASE_SETUP.md 참고)

### 6단계: 관리자 계정 생성

1. Supabase 대시보드 > Authentication > Users
2. "Add user" 클릭
3. 이메일 & 비밀번호 입력
4. "Auto Confirm User" 체크
5. "Create user" 클릭

### 7단계: 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

## ✅ 설치 확인

### 1. 메인 페이지 확인
- http://localhost:3000 접속
- 사업안내, 활동 갤러리, 오시는 길 섹션 확인

### 2. 관리자 로그인 테스트
- 상단 네비게이션의 "Admin" 클릭
- 생성한 관리자 계정으로 로그인

### 3. 갤러리 관리 테스트
- 로그인 후 자동으로 `/admin/gallery` 이동
- "이미지 추가" 버튼으로 이미지 업로드 테스트

## 🛠️ 추가 명령어

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start

# Linting
npm run lint

# TypeScript 타입 체크
npx tsc --noEmit
```

## 🐛 문제 해결

### 문제 1: Supabase 연결 오류

**증상**: "Cannot find module '@supabase/supabase-js'" 오류

**해결**:
```bash
# 의존성 재설치
rm -rf node_modules package-lock.json
npm install
```

### 문제 2: 환경 변수 인식 안 됨

**증상**: Supabase URL/Key 관련 오류

**해결**:
1. `.env.local` 파일이 프로젝트 루트에 있는지 확인
2. 환경 변수 이름이 정확한지 확인 (`NEXT_PUBLIC_` 접두사 필수)
3. 개발 서버 재시작

### 문제 3: 로그인 실패

**증상**: 이메일/비밀번호 오류

**해결**:
1. Supabase 대시보드 > Authentication > Users에서 사용자 확인
2. "Email Confirmed" 상태 확인
3. 비밀번호 재설정 시도

### 문제 4: 이미지 업로드 실패

**증상**: 업로드 버튼 클릭 시 오류

**해결**:
1. Storage 버킷 `gallery`가 생성되었는지 확인
2. 버킷이 Public으로 설정되었는지 확인
3. Storage 정책이 올바르게 설정되었는지 확인
4. 브라우저 개발자 도구의 콘솔에서 에러 메시지 확인

### 문제 5: 포트 충돌

**증상**: "Port 3000 is already in use"

**해결**:
```bash
# 다른 포트로 실행
PORT=3001 npm run dev

# 또는 기존 프로세스 종료 (Mac/Linux)
lsof -ti:3000 | xargs kill -9
```

## 📚 더 알아보기

- [Next.js 문서](https://nextjs.org/docs)
- [Supabase 문서](https://supabase.com/docs)
- [TypeScript 문서](https://www.typescriptlang.org/docs)
- [React 문서](https://react.dev)

## 🆘 지원

문제가 계속되면:
1. GitHub Issues에 문의
2. 에러 메시지와 함께 브라우저 콘솔 로그 첨부
3. 사용 중인 Node.js 버전 명시 (`node -v`)

## 📋 시스템 요구사항

- **Node.js**: 18.0 이상
- **npm**: 9.0 이상
- **브라우저**: Chrome, Firefox, Safari, Edge (최신 버전)
- **운영체제**: Windows, macOS, Linux

