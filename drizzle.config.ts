import { defineConfig } from 'drizzle-kit'
import * as dotenv from 'dotenv'

// 환경 변수 로드
dotenv.config()

// Supabase 데이터베이스 URL 구성
// Supabase의 경우 직접 PostgreSQL 연결 URL이 필요합니다
// 형식: postgresql://postgres:[PASSWORD]@[PROJECT_REF].supabase.co:5432/postgres
const getDatabaseUrl = () => {
  // 직접 DATABASE_URL이 있으면 사용
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL
  }
  
  // Supabase 환경 변수로부터 구성
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
  const supabaseDbPassword = process.env.SUPABASE_DB_PASSWORD
  const supabaseProjectRef = process.env.SUPABASE_PROJECT_REF
  
  if (supabaseUrl && supabaseDbPassword && supabaseProjectRef) {
    return `postgresql://postgres:${supabaseDbPassword}@${supabaseProjectRef}.supabase.co:5432/postgres`
  }
  
  // 로컬 Supabase 사용 시
  if (process.env.SUPABASE_LOCAL_DB_URL) {
    return process.env.SUPABASE_LOCAL_DB_URL
  }
  
  throw new Error('DATABASE_URL 또는 Supabase 연결 정보가 필요합니다.')
}

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: getDatabaseUrl(),
  },
})

