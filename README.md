# 모바일 청첩장 (업데이트)

React + Tailwind CSS로 제작된 반응형 모바일 청첩장입니다. [toourguest.com](https://toourguest.com/cards/thlsyj) 스타일을 참고하여 카카오톡 공유 기능과 세련된 디자인을 적용했습니다.

## 🎯 주요 기능

- **반응형 모바일 전용 디자인**: 세로 스크롤 기반의 모바일 최적화 UI
- **웨딩 감성 디자인**: 따뜻한 파스텔톤 색상과 Noto Serif KR 폰트
- **섹션별 애니메이션**: framer-motion을 활용한 fade-in 효과
- **인터랙티브 갤러리**: 캐러셀 슬라이드로 사진 갤러리
- **실용적 기능**: 전화/문자/카톡 연락, RSVP 참석 여부 확인
- **카카오톡 공유**: 카카오톡으로 청첩장 공유 기능
- **주소 복사**: 청첩장 주소 복사 기능

## 📱 섹션 구성

1. **Hero 섹션**: 신랑신부 이름, 결혼 날짜/시간/장소 + 카카오톡 공유 버튼
2. **인사말 섹션**: 초대 문구
3. **신랑 & 신부 소개**: 프로필 사진과 간단한 소개
4. **갤러리 섹션**: 사진 슬라이드쇼
5. **오시는 길**: 지도와 교통 안내
6. **연락하기**: 전화/문자/카톡 바로가기
7. **RSVP**: 참석 여부 확인 폼

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

### 빌드

```bash
npm run build
```

## 🎨 커스터마이징

### 카카오톡 공유 설정
1. [카카오 개발자 센터](https://developers.kakao.com/)에서 앱 등록
2. `index.html`에서 `YOUR_KAKAO_APP_KEY`를 실제 앱 키로 변경

```html
<script>
  Kakao.init('YOUR_KAKAO_APP_KEY'); // 실제 앱 키로 변경 필요
</script>
```

### 색상 테마 변경
`tailwind.config.js`에서 wedding 색상 팔레트를 수정하세요:

```javascript
colors: {
  'wedding': {
    'pink': '#F8E8E8',
    'rose': '#F5C6C6',
    'cream': '#FFF8F0',
    'beige': '#F5F0E8',
    'gold': '#D4AF37',
    'sage': '#9CAF88',
    'soft-pink': '#FDF2F8',
    'warm-pink': '#FCE7F3',
    'deep-rose': '#E879F9',
    'lavender': '#E0E7FF',
    'soft-purple': '#F3E8FF',
  }
}
```

### 내용 수정
각 컴포넌트 파일에서 다음 정보를 수정하세요:
- 신랑/신부 이름
- 결혼 날짜, 시간, 장소
- 연락처 번호
- 프로필 사진 URL
- 갤러리 사진 URL
- 지도 위치 (Google Maps embed URL)

### 이미지 교체
이 프로젝트는 로컬 이미지 파일을 사용합니다. 이미지를 교체하려면:

1. `public/img/` 폴더에 다음 구조로 이미지 파일을 추가하세요:
   - `public/img/thumbnail/main.webp` - 메인 배경 이미지
   - `public/img/thumbnail/second.webp` - 인사말 섹션 이미지
   - `public/img/thumbnail/man.png` - 신랑 프로필 이미지
   - `public/img/thumbnail/woman.png` - 신부 프로필 이미지
   - `public/img/thumbnail/movie.webp` - 갤러리 대표 이미지
   - `public/img/romantic/` - 로맨틱 카테고리 사진들
   - `public/img/flowers/` - 아름다운 카테고리 사진들
   - `public/img/연회장/` - 우아한 카테고리 사진들
   - `public/img/timeline/` - 타임라인 이미지들
   - `public/img/logo/` - 로고 이미지들

2. 샘플 이미지 생성:
   - **권장**: `npm run download:images` - 무료 웨딩 사진을 자동으로 다운로드합니다.
   - 또는 `generate-sample-images.html` 파일을 브라우저에서 열어 간단한 placeholder 이미지를 생성할 수 있습니다.
   - 또는 `public/img/README.md` 파일을 참고하여 무료 스톡 사진 사이트에서 수동으로 다운로드하세요.

**참고**: Vite 프로젝트에서는 `public` 폴더의 파일들이 루트 경로(`/`)로 제공됩니다.
예: `public/img/thumbnail/main.webp` → `/img/thumbnail/main.webp`

### Google Form 연동
RSVP 섹션에서 Google Form ID를 실제 값으로 변경하세요:

```javascript
href="https://forms.gle/your-google-form-id"
```

## 📦 사용된 기술

- **React 18**: UI 라이브러리
- **Tailwind CSS**: 스타일링
- **Framer Motion**: 애니메이션
- **Lucide React**: 아이콘
- **Vite**: 빌드 도구
- **Kakao SDK**: 카카오톡 공유

## 📱 모바일 최적화

- 모바일 우선 반응형 디자인
- 터치 친화적 인터페이스
- 빠른 로딩을 위한 이미지 최적화
- 스크롤 기반 네비게이션
- 카카오톡 공유 최적화

## 🎉 배포

정적 파일로 빌드되어 GitHub Pages, Netlify, Vercel 등에 배포할 수 있습니다.

```bash
npm run build
```

생성된 `dist` 폴더를 배포 서비스에 업로드하세요.

## 🔧 추가 기능

### 카카오톡 공유
- 카카오톡 앱이 설치된 경우: 카카오톡으로 공유
- 카카오톡 앱이 없는 경우: URL 복사 기능으로 대체

### 주소 복사
- 클립보드 API 사용
- 폴백으로 텍스트 선택 방식 제공

### 반응형 디자인
- 모바일 우선 설계
- 다양한 화면 크기 지원
- 터치 제스처 최적화