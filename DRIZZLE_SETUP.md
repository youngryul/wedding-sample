# Drizzle 마이그레이션 가이드

Drizzle을 사용하여 스키마 변경사항을 Supabase 데이터베이스에 반영하는 방법입니다.

## 1. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 중 하나의 방법으로 설정하세요:

### 방법 A: DATABASE_URL 직접 설정 (권장)

```env
DATABASE_URL=postgresql://postgres:[비밀번호]@[프로젝트_REF].supabase.co:5432/postgres
```

### 방법 B: Supabase 환경 변수로 구성

```env
VITE_SUPABASE_URL=https://[프로젝트_REF].supabase.co
SUPABASE_DB_PASSWORD=[데이터베이스_비밀번호]
SUPABASE_PROJECT_REF=[프로젝트_REF]
```

## 2. Supabase 정보 찾기

### 데이터베이스 비밀번호 찾기:
1. Supabase 대시보드 접속
2. 좌측 메뉴에서 **Settings** (설정) 클릭
3. **Database** 섹션으로 이동
4. **Connection string** 섹션에서 **URI** 또는 **Connection pooling** 선택
5. 비밀번호 부분을 복사하거나, **Reset database password**로 새 비밀번호 설정

### 프로젝트 REF 찾기:
- Supabase 대시보드 URL에서 확인: `https://[프로젝트_REF].supabase.co`
- 또는 Settings > General에서 확인

## 3. Drizzle 실행 방법

### 방법 1: 직접 푸시 (개발용, 빠름)

스키마를 직접 데이터베이스에 푸시합니다. 기존 테이블과 충돌하면 오류가 발생할 수 있습니다.

```bash
npm run db:push
```

**주의**: 기존 테이블이 있으면 컬럼 추가/삭제 시 주의가 필요합니다. 데이터 손실 가능성이 있습니다.

### 방법 2: 마이그레이션 생성 및 실행 (프로덕션 권장)

마이그레이션 파일을 생성하고 실행합니다. 더 안전하고 추적 가능합니다.

```bash
# 1. 마이그레이션 파일 생성
npm run db:generate

# 2. 마이그레이션 실행
npm run db:migrate
```

## 4. 현재 상황 (password 컬럼 추가)

현재 `src/db/schema.ts`에 `password` 컬럼이 추가되어 있습니다.

### 기존 테이블이 있는 경우:

**옵션 1: 수동 SQL 실행 (권장)**
- `SUPABASE_SETUP.md`의 "5. 기존 테이블 마이그레이션" 섹션의 SQL을 Supabase 대시보드에서 직접 실행
- 더 안전하고 기존 데이터 보호 가능

**옵션 2: Drizzle 사용**
```bash
# 환경 변수 설정 후
npm run db:push
```
⚠️ 주의: 기존 데이터가 있으면 NOT NULL 제약 조건 때문에 오류가 발생할 수 있습니다.

### 새 테이블인 경우:

```bash
# 환경 변수 설정 후
npm run db:push
```

## 5. 기타 유용한 명령어

```bash
# 스키마 변경사항 확인
npm run db:check

# Drizzle Studio 실행 (데이터베이스 브라우저)
npm run db:studio

# 마이그레이션 상태 확인
npm run db:migrate
```

## 6. 문제 해결

### "DATABASE_URL 또는 Supabase 연결 정보가 필요합니다" 오류
- `.env` 파일이 프로젝트 루트에 있는지 확인
- 환경 변수가 올바르게 설정되었는지 확인

### "password column cannot be null" 오류
- 기존 데이터가 있는 경우, 먼저 `SUPABASE_SETUP.md`의 마이그레이션 SQL을 수동으로 실행
- 또는 컬럼을 NULL 허용으로 추가한 후 데이터 업데이트

### 연결 오류
- Supabase 대시보드에서 데이터베이스가 활성화되어 있는지 확인
- 방화벽 설정 확인 (Supabase는 기본적으로 모든 IP 허용)
- 비밀번호가 올바른지 확인

