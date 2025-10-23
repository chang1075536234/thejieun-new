# 환경 변수 설정 가이드

## `.env.local` 파일 생성하기

프로젝트 루트 디렉토리에 `.env.local` 파일을 생성하고 아래 내용을 복사하세요.

## 📋 `.env.local` 파일 샘플

```env
# ============================================
# Supabase 설정
# ============================================
# Supabase 대시보드: https://supabase.com/dashboard
# 프로젝트 선택 > Settings > API
# ============================================

# 1. Supabase 프로젝트 URL
# 어디서 찾나요? Settings > API > Project URL
# 예시: https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co

# 2. Supabase Anon (공개) Key
# 어디서 찾나요? Settings > API > Project API keys > anon public
# 예시: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYyMzI0NjQwMCwiZXhwIjoxOTM4ODIyNDAwfQ.xxx
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# 3. Supabase Service Role Key (⚠️ 절대 공개하지 마세요!)
# 어디서 찾나요? Settings > API > Project API keys > service_role secret
# 주의: 이 키는 모든 권한을 가지고 있으므로 절대 Git에 커밋하거나 공유하지 마세요!
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🔍 Supabase에서 값 찾는 방법

### 1단계: Supabase 대시보드 접속
- https://supabase.com/dashboard 접속
- 로그인 후 프로젝트 선택

### 2단계: API 설정 페이지로 이동
```
프로젝트 대시보드
└── Settings (왼쪽 사이드바 하단)
    └── API
```

### 3단계: 각 값 복사

#### ① Project URL
```
Configuration > Project URL
예: https://xyzabcdefghijklm.supabase.co
```
→ `NEXT_PUBLIC_SUPABASE_URL`에 붙여넣기

#### ② anon public key
```
Project API keys > anon public
[Reveal] 버튼 클릭하면 전체 키가 표시됩니다
예: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSI...
```
→ `NEXT_PUBLIC_SUPABASE_ANON_KEY`에 붙여넣기

#### ③ service_role secret key
```
Project API keys > service_role secret
[Reveal] 버튼 클릭하면 전체 키가 표시됩니다
⚠️ WARNING: 이 키는 절대 공개하지 마세요!
예: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSI...
```
→ `SUPABASE_SERVICE_ROLE_KEY`에 붙여넣기

## 📝 실제 예시 (가상 데이터)

```env
# 실제로는 이런 형식으로 보입니다:
NEXT_PUBLIC_SUPABASE_URL=https://xyzabcdefg123456.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZmcxMjM0NTYiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY5MDAwMDAwMCwiZXhwIjoxOTk5OTk5OTk5fQ.abcdefghijklmnopqrstuvwxyz1234567890
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZmcxMjM0NTYiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjkwMDAwMDAwLCJleHAiOjE5OTk5OTk5OTl9.zyxwvutsrqponmlkjihgfedcba0987654321
```

## 🚀 빠른 설정 방법

### Mac / Linux
```bash
# 프로젝트 루트에서 실행
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
EOF

# 그 다음 nano나 vim으로 편집
nano .env.local
```

### Windows (PowerShell)
```powershell
# 프로젝트 루트에서 실행
@"
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
"@ | Out-File -FilePath .env.local -Encoding UTF8

# 그 다음 메모장으로 편집
notepad .env.local
```

### 수동 생성
1. 프로젝트 루트에 `.env.local` 파일 생성
2. 위의 샘플 내용 복사
3. Supabase 대시보드에서 실제 값으로 변경

## ✅ 설정 확인

`.env.local` 파일을 저장한 후:

```bash
# 개발 서버 시작
npm run dev

# 브라우저에서 http://localhost:3000 접속
# Console에 에러가 없으면 성공!
```

## ⚠️ 주의사항

### DO ✅
- ✅ `.env.local` 파일은 프로젝트 루트에 생성
- ✅ 환경 변수 값에 따옴표 없이 입력
- ✅ 각 줄마다 하나의 변수만 입력
- ✅ 변경 후 개발 서버 재시작

### DON'T ❌
- ❌ `.env.local` 파일을 Git에 커밋하지 마세요
- ❌ Service Role Key를 절대 공개하지 마세요
- ❌ 환경 변수 값에 따옴표를 넣지 마세요
- ❌ 환경 변수 앞뒤에 공백을 넣지 마세요

## 🐛 문제 해결

### 문제: "NEXT_PUBLIC_SUPABASE_URL is not defined"
**원인**: 환경 변수가 인식되지 않음

**해결**:
1. `.env.local` 파일이 프로젝트 **루트**에 있는지 확인
2. 파일 이름이 정확히 `.env.local`인지 확인 (`.env.local.txt` 아님)
3. 개발 서버 재시작 (`npm run dev`)

### 문제: 키를 복사했는데도 인증 오류
**원인**: 키가 잘못 복사되었거나 공백이 포함됨

**해결**:
1. Supabase 대시보드에서 키를 다시 확인
2. [Reveal] 버튼을 클릭하여 전체 키 표시
3. 복사 버튼으로 정확히 복사
4. 붙여넣기 후 앞뒤 공백 제거 확인

### 문제: 파일을 수정했는데 반영이 안 됨
**원인**: Next.js가 환경 변수를 캐싱함

**해결**:
```bash
# 개발 서버 종료 (Ctrl + C)
# 다시 시작
npm run dev
```

## 📚 더 알아보기

- [Next.js 환경 변수 문서](https://nextjs.org/docs/basic-features/environment-variables)
- [Supabase 설정 가이드](./SUPABASE_SETUP.md)
- [프로젝트 설치 가이드](./INSTALLATION.md)

## 🆘 여전히 문제가 있나요?

1. `.env.local` 파일 내용을 확인 (키 값은 제외하고)
2. `node -v`로 Node.js 버전 확인 (18.0 이상 필요)
3. GitHub Issues에 문의

