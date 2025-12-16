# Supabase 방명록 설정 가이드

## 1. Supabase 프로젝트 생성

1. [Supabase](https://supabase.com)에 가입하고 로그인
2. 새 프로젝트 생성
3. 프로젝트가 생성될 때까지 대기 (약 2분)

## 2. 데이터베이스 테이블 생성

### 2-1. 샘플 방명록 테이블 생성 (현재 사용 중)

**이 프로젝트는 `guestbook_sample` 테이블을 사용합니다.** Supabase 대시보드에서 SQL Editor로 이동하여 다음 SQL을 실행하세요:

```sql
-- 샘플 방명록 테이블 생성
CREATE TABLE IF NOT EXISTS guestbook_sample (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  password TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스 생성 (조회 성능 향상)
CREATE INDEX IF NOT EXISTS idx_guestbook_sample_created_at ON guestbook_sample(created_at DESC);

-- Row Level Security (RLS) 정책 설정
ALTER TABLE guestbook_sample ENABLE ROW LEVEL SECURITY;

-- 기존 정책 삭제 (있다면)
DROP POLICY IF EXISTS "모든 사용자가 샘플 방명록을 읽을 수 있음" ON guestbook_sample;
DROP POLICY IF EXISTS "모든 사용자가 샘플 방명록을 작성할 수 있음" ON guestbook_sample;
DROP POLICY IF EXISTS "모든 사용자가 샘플 방명록을 수정할 수 있음" ON guestbook_sample;
DROP POLICY IF EXISTS "모든 사용자가 샘플 방명록을 삭제할 수 있음" ON guestbook_sample;

-- 모든 사용자가 샘플 방명록을 읽을 수 있도록 설정
CREATE POLICY "모든 사용자가 샘플 방명록을 읽을 수 있음"
  ON guestbook_sample FOR SELECT
  USING (true);

-- 모든 사용자가 샘플 방명록을 작성할 수 있도록 설정
CREATE POLICY "모든 사용자가 샘플 방명록을 작성할 수 있음"
  ON guestbook_sample FOR INSERT
  WITH CHECK (true);

-- 모든 사용자가 샘플 방명록을 수정할 수 있도록 설정 (비밀번호 확인은 클라이언트에서 처리)
CREATE POLICY "모든 사용자가 샘플 방명록을 수정할 수 있음"
  ON guestbook_sample FOR UPDATE
  USING (true)
  WITH CHECK (true);

-- 모든 사용자가 샘플 방명록을 삭제할 수 있도록 설정 (비밀번호 확인은 클라이언트에서 처리)
CREATE POLICY "모든 사용자가 샘플 방명록을 삭제할 수 있음"
  ON guestbook_sample FOR DELETE
  USING (true);
```

### 2-2. 기존 방명록 테이블 (참고용, 현재 사용하지 않음)

기존 `guestbook` 테이블은 현재 사용하지 않습니다. 참고용으로만 남겨둡니다:

```sql
-- 기존 방명록 테이블 생성 (참고용)
CREATE TABLE IF NOT EXISTS guestbook (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  password TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 인덱스 생성 (조회 성능 향상)
CREATE INDEX IF NOT EXISTS idx_guestbook_created_at ON guestbook(created_at DESC);

-- Row Level Security (RLS) 정책 설정
ALTER TABLE guestbook ENABLE ROW LEVEL SECURITY;

CREATE POLICY "모든 사용자가 방명록을 읽을 수 있음"
  ON guestbook FOR SELECT
  USING (true);

CREATE POLICY "모든 사용자가 방명록을 작성할 수 있음"
  ON guestbook FOR INSERT
  WITH CHECK (true);

CREATE POLICY "모든 사용자가 방명록을 수정할 수 있음"
  ON guestbook FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "모든 사용자가 방명록을 삭제할 수 있음"
  ON guestbook FOR DELETE
  USING (true);
```

## 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Supabase URL과 Key 찾는 방법:

1. Supabase 대시보드에서 프로젝트 선택
2. 좌측 메뉴에서 **Settings** (설정) 클릭
3. **API** 섹션으로 이동
4. **Project URL**을 `VITE_SUPABASE_URL`에 복사
5. **anon public** 키를 `VITE_SUPABASE_ANON_KEY`에 복사

## 4. 개발 서버 재시작

환경 변수를 추가한 후 개발 서버를 재시작하세요:

```bash
npm run dev
```

## 5. 기존 테이블 마이그레이션 (이미 테이블이 있는 경우)

기존에 `guestbook` 테이블이 있다면, 다음 SQL을 실행하여 `password` 컬럼을 추가하세요:

```sql
-- password 컬럼 추가 (NULL 허용)
ALTER TABLE guestbook ADD COLUMN IF NOT EXISTS password TEXT;

-- 수정 및 삭제 정책 추가
DROP POLICY IF EXISTS "모든 사용자가 방명록을 수정할 수 있음" ON guestbook;
DROP POLICY IF EXISTS "모든 사용자가 방명록을 삭제할 수 있음" ON guestbook;

CREATE POLICY "모든 사용자가 방명록을 수정할 수 있음"
  ON guestbook FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "모든 사용자가 방명록을 삭제할 수 있음"
  ON guestbook FOR DELETE
  USING (true);
```

## 6. 테스트

방명록 섹션에서 이름, 메시지, 비밀번호를 입력하고 등록 버튼을 클릭하여 테스트하세요.
방명록 작성 후 수정/삭제 버튼을 클릭하여 비밀번호 확인 기능을 테스트할 수 있습니다.

## 문제 해결

### 방명록이 표시되지 않는 경우:
- Supabase 프로젝트의 URL과 Key가 올바르게 설정되었는지 확인
- 브라우저 콘솔에서 오류 메시지 확인
- Supabase 대시보드의 Table Editor에서 데이터가 저장되었는지 확인

### 권한 오류가 발생하는 경우:
- Supabase 대시보드에서 RLS 정책이 올바르게 설정되었는지 확인
- SQL Editor에서 위의 RLS 정책을 다시 실행

