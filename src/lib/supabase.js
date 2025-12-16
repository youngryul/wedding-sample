import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase 환경 변수가 설정되지 않았습니다. VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY를 설정해주세요.')
}

export const supabase = createClient(
  supabaseUrl || '',
  supabaseAnonKey || ''
)

// 서비스 키가 있으면 관리자 클라이언트 생성 (테이블 생성용)
export const supabaseAdmin = supabaseServiceKey 
  ? createClient(supabaseUrl || '', supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })
  : null

/**
 * 테이블 존재 여부 확인
 */
export const checkTableExists = async (tableName) => {
  try {
    const { error } = await supabase
      .from(tableName)
      .select('id')
      .limit(1)
    
    // 테이블이 존재하면 에러가 없음
    return !error
  } catch (error) {
    // 테이블이 없거나 접근할 수 없으면 false
    return false
  }
}

/**
 * guestbook 테이블 생성
 * Supabase Database Functions (저장 프로시저)를 사용하여 테이블 생성
 */
export const createGuestbookTable = async () => {
  try {
    // 먼저 저장 프로시저를 호출하여 테이블 생성 시도
    // 저장 프로시저가 없으면 에러가 발생하므로, 이를 처리합니다.
    const { data, error } = await supabase.rpc('create_guestbook_table_if_not_exists')

    if (error) {
      // 저장 프로시저가 없거나 실행 실패
      if (error.code === '42883' || error.message.includes('function') || error.message.includes('does not exist')) {
        console.warn('저장 프로시저가 없습니다. Supabase 대시보드에서 저장 프로시저를 먼저 생성해주세요.')
        showStoredProcedureSQL()
        return false
      }
      
      console.error('테이블 생성 중 오류:', error)
      return false
    }

    console.log('guestbook 테이블이 성공적으로 생성되었습니다.')
    return true
  } catch (error) {
    console.error('테이블 생성 중 오류:', error)
    showStoredProcedureSQL()
    return false
  }
}

/**
 * 저장 프로시저 생성 SQL 표시
 */
const showStoredProcedureSQL = () => {
  const sql = `
-- Supabase 대시보드의 SQL Editor에서 다음 저장 프로시저를 먼저 생성하세요:

CREATE OR REPLACE FUNCTION create_guestbook_table_if_not_exists()
RETURNS void AS $$
BEGIN
  -- 테이블이 없으면 생성
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'guestbook'
  ) THEN
    -- 방명록 테이블 생성
    CREATE TABLE guestbook (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      password TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    -- 인덱스 생성
    CREATE INDEX idx_guestbook_created_at ON guestbook(created_at DESC);

    -- Row Level Security (RLS) 정책 설정
    ALTER TABLE guestbook ENABLE ROW LEVEL SECURITY;

    -- 모든 사용자가 방명록을 읽을 수 있도록 설정
    CREATE POLICY "모든 사용자가 방명록을 읽을 수 있음"
      ON guestbook FOR SELECT
      USING (true);

    -- 모든 사용자가 방명록을 작성할 수 있도록 설정
    CREATE POLICY "모든 사용자가 방명록을 작성할 수 있음"
      ON guestbook FOR INSERT
      WITH CHECK (true);

    -- 모든 사용자가 방명록을 수정할 수 있도록 설정 (비밀번호 확인은 클라이언트에서 처리)
    CREATE POLICY "모든 사용자가 방명록을 수정할 수 있음"
      ON guestbook FOR UPDATE
      USING (true)
      WITH CHECK (true);

    -- 모든 사용자가 방명록을 삭제할 수 있도록 설정 (비밀번호 확인은 클라이언트에서 처리)
    CREATE POLICY "모든 사용자가 방명록을 삭제할 수 있음"
      ON guestbook FOR DELETE
      USING (true);
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 또는 테이블을 직접 생성하려면 다음 SQL을 실행하세요:

CREATE TABLE IF NOT EXISTS guestbook (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  password TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guestbook_created_at ON guestbook(created_at DESC);

ALTER TABLE guestbook ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "모든 사용자가 방명록을 읽을 수 있음" ON guestbook;
DROP POLICY IF EXISTS "모든 사용자가 방명록을 작성할 수 있음" ON guestbook;

CREATE POLICY "모든 사용자가 방명록을 읽을 수 있음"
  ON guestbook FOR SELECT
  USING (true);

CREATE POLICY "모든 사용자가 방명록을 작성할 수 있음"
  ON guestbook FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "모든 사용자가 방명록을 수정할 수 있음" ON guestbook;
DROP POLICY IF EXISTS "모든 사용자가 방명록을 삭제할 수 있음" ON guestbook;

CREATE POLICY "모든 사용자가 방명록을 수정할 수 있음"
  ON guestbook FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "모든 사용자가 방명록을 삭제할 수 있음"
  ON guestbook FOR DELETE
  USING (true);
  `.trim()
  
  console.warn('저장 프로시저 생성 SQL:')
  console.warn(sql)
}

/**
 * guestbook_sample 테이블 생성
 */
export const createGuestbookSampleTable = async () => {
  try {
    const { data, error } = await supabase.rpc('create_guestbook_sample_table_if_not_exists')

    if (error) {
      if (error.code === '42883' || error.message.includes('function') || error.message.includes('does not exist')) {
        console.warn('저장 프로시저가 없습니다. Supabase 대시보드에서 저장 프로시저를 먼저 생성해주세요.')
        showStoredProcedureSQLForSample()
        return false
      }
      
      console.error('테이블 생성 중 오류:', error)
      return false
    }

    console.log('guestbook_sample 테이블이 성공적으로 생성되었습니다.')
    return true
  } catch (error) {
    console.error('테이블 생성 중 오류:', error)
    showStoredProcedureSQLForSample()
    return false
  }
}

/**
 * 저장 프로시저 생성 SQL 표시 (샘플 테이블용)
 */
const showStoredProcedureSQLForSample = () => {
  const sql = `
-- Supabase 대시보드의 SQL Editor에서 다음 저장 프로시저를 먼저 생성하세요:

CREATE OR REPLACE FUNCTION create_guestbook_sample_table_if_not_exists()
RETURNS void AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables 
    WHERE table_schema = 'public' 
    AND table_name = 'guestbook_sample'
  ) THEN
    CREATE TABLE guestbook_sample (
      id BIGSERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      password TEXT,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    );

    CREATE INDEX idx_guestbook_sample_created_at ON guestbook_sample(created_at DESC);

    ALTER TABLE guestbook_sample ENABLE ROW LEVEL SECURITY;

    CREATE POLICY "모든 사용자가 샘플 방명록을 읽을 수 있음"
      ON guestbook_sample FOR SELECT
      USING (true);

    CREATE POLICY "모든 사용자가 샘플 방명록을 작성할 수 있음"
      ON guestbook_sample FOR INSERT
      WITH CHECK (true);

    CREATE POLICY "모든 사용자가 샘플 방명록을 수정할 수 있음"
      ON guestbook_sample FOR UPDATE
      USING (true)
      WITH CHECK (true);

    CREATE POLICY "모든 사용자가 샘플 방명록을 삭제할 수 있음"
      ON guestbook_sample FOR DELETE
      USING (true);
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
  `.trim()
  
  console.warn('샘플 테이블 저장 프로시저 생성 SQL:')
  console.warn(sql)
}

/**
 * 테이블 초기화 (존재 여부 확인 후 없으면 생성)
 */
export const initializeTables = async () => {
  try {
    // 기존 guestbook 테이블은 초기화하지 않음
    // 새 guestbook_sample 테이블만 초기화
    const tableExists = await checkTableExists('guestbook_sample')
    
    if (!tableExists) {
      console.log('guestbook_sample 테이블이 없습니다. 생성 시도 중...')
      await createGuestbookSampleTable()
    }
  } catch (error) {
    console.error('테이블 초기화 중 오류:', error)
  }
}

