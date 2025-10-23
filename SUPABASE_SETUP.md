# Supabase 설정 가이드

이 문서는 더지은복지회 웹사이트에 Supabase를 연동하는 방법을 설명합니다.

## 1. Supabase 프로젝트 생성

1. [Supabase](https://supabase.com) 접속 및 회원가입/로그인
2. "New Project" 클릭
3. 프로젝트 정보 입력:
   - Project Name: `the-jieun`
   - Database Password: 안전한 비밀번호 입력
   - Region: `Northeast Asia (Seoul)` 선택 (가까운 지역 권장)
4. "Create new project" 클릭

## 2. 환경 변수 설정

프로젝트가 생성되면 Settings > API 페이지에서 다음 정보를 확인합니다:

```bash
# 프로젝트 루트에 .env.local 파일 생성
touch .env.local
```

`.env.local` 파일에 다음 내용 입력:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**주의**: `.env.local` 파일은 절대 Git에 커밋하지 마세요! (이미 .gitignore에 포함되어 있습니다)

## 3. 데이터베이스 마이그레이션

Supabase 대시보드에서 SQL Editor를 엽니다:

1. Supabase 대시보드 > SQL Editor
2. "New query" 클릭
3. `supabase/migrations/001_create_gallery_table.sql` 파일의 내용을 복사하여 붙여넣기
4. "Run" 클릭

또는 로컬에서 Supabase CLI를 사용:

```bash
# Supabase CLI 설치 (Mac)
brew install supabase/tap/supabase

# Supabase CLI 설치 (Windows/Linux)
# https://supabase.com/docs/guides/cli

# 프로젝트 링크
supabase link --project-ref your-project-ref

# 마이그레이션 실행
supabase db push
```

## 4. Storage 버킷 생성

1. Supabase 대시보드 > Storage
2. "Create a new bucket" 클릭
3. 버킷 정보 입력:
   - Name: `gallery`
   - Public bucket: ✅ 체크 (공개 접근 허용)
4. "Create bucket" 클릭

### Storage 정책 설정

Storage > gallery 버킷 > Policies로 이동하여 다음 정책들을 추가합니다:

#### 1) 공개 읽기 정책
```sql
-- Policy name: Public read access
-- Allowed operation: SELECT
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
USING (bucket_id = 'gallery');
```

#### 2) 인증된 사용자 업로드 정책
```sql
-- Policy name: Authenticated users can upload
-- Allowed operation: INSERT
CREATE POLICY "Authenticated users can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'gallery');
```

#### 3) 인증된 사용자 삭제 정책
```sql
-- Policy name: Authenticated users can delete
-- Allowed operation: DELETE
CREATE POLICY "Authenticated users can delete"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'gallery');
```

## 5. 관리자 계정 생성

1. Supabase 대시보드 > Authentication > Users
2. "Add user" > "Create new user" 클릭
3. 관리자 계정 정보 입력:
   - Email: `chang1075536234@gmail.com` (또는 원하는 이메일)
   - Password: `147258wl@` (또는 안전한 비밀번호)
   - Auto Confirm User: ✅ 체크
4. "Create user" 클릭

## 6. 테이블 확인

Database > Tables에서 `gallery_images` 테이블이 생성되었는지 확인합니다.

테이블 구조:
- `id` (uuid, primary key)
- `title` (text)
- `image_url` (text)
- `storage_path` (text)
- `display_order` (integer)
- `created_at` (timestamp)
- `updated_at` (timestamp)

## 7. RLS (Row Level Security) 확인

Database > Tables > gallery_images > Policies에서 다음 정책들이 활성화되어 있는지 확인:

- ✅ "Gallery images are viewable by everyone" (SELECT)
- ✅ "Authenticated users can insert gallery images" (INSERT)
- ✅ "Authenticated users can update gallery images" (UPDATE)
- ✅ "Authenticated users can delete gallery images" (DELETE)

## 8. 로컬 개발 서버 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:3000 접속

## 9. 관리자 로그인 테스트

1. 상단 네비게이션 바의 "Admin" 클릭
2. 생성한 관리자 계정으로 로그인
3. 갤러리 관리 페이지에서 이미지 업로드 테스트

## 문제 해결

### 로그인이 안 될 때
- Supabase 대시보드에서 사용자가 제대로 생성되었는지 확인
- Authentication > Users에서 사용자의 "Email Confirmed" 상태 확인

### 이미지 업로드가 안 될 때
- Storage 버킷이 public으로 설정되어 있는지 확인
- Storage 정책들이 올바르게 설정되어 있는지 확인
- 브라우저 콘솔에서 에러 메시지 확인

### 환경 변수 오류
- `.env.local` 파일이 프로젝트 루트에 있는지 확인
- 환경 변수 값에 따옴표가 없는지 확인
- 개발 서버를 재시작했는지 확인

### CORS 에러
- Supabase 대시보드 > Settings > API에서 Site URL 확인
- `http://localhost:3000`이 허용되어 있는지 확인

## 프로덕션 배포

Vercel 배포 시 환경 변수 설정:

1. Vercel 대시보드 > Project > Settings > Environment Variables
2. 다음 환경 변수들을 추가:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

3. Supabase 대시보드 > Settings > API > Site URL에 배포된 도메인 추가

## 추가 보안 설정 (선택사항)

### Rate Limiting
Authentication > Rate Limits에서 요청 제한 설정

### Email Templates
Authentication > Email Templates에서 이메일 템플릿 커스터마이징

### Custom Domain
Settings > Custom Domains에서 커스텀 도메인 설정

## 도움말

- [Supabase 공식 문서](https://supabase.com/docs)
- [Supabase Storage 가이드](https://supabase.com/docs/guides/storage)
- [Next.js + Supabase 가이드](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)

