# 이미지 파일 안내

이 폴더에는 웨딩 청첩장에서 사용되는 모든 이미지 파일이 포함되어 있습니다.

## 폴더 구조

```
public/img/
├── thumbnail/          # 썸네일 이미지
│   ├── main.webp       # 메인 배경 이미지
│   ├── second.webp     # 인사말 섹션 이미지
│   ├── man.png         # 신랑 프로필 이미지
│   ├── woman.png       # 신부 프로필 이미지
│   └── movie.webp     # 갤러리 대표 이미지
├── romantic/           # 로맨틱 카테고리 사진들
│   ├── GDH_0039.webp
│   ├── GDH_0058.webp
│   └── ... (기타 사진들)
├── flowers/            # 아름다운 카테고리 사진들
│   ├── GDH_0709.webp
│   ├── GDH_0746.webp
│   └── ... (기타 사진들)
├── 연회장/             # 우아한 카테고리 사진들
│   ├── GDH_2219.webp
│   ├── GDH_2250.webp
│   └── ... (기타 사진들)
├── timeline/           # 타임라인 이미지들
│   ├── first.png       # 첫 만남
│   ├── spring.png      # 봄 데이트
│   ├── summer.png      # 여름 데이트
│   ├── fall.png        # 가을 데이트
│   ├── x-mas.png       # 크리스마스 데이트
│   └── propose.png     # 프로포즈
└── logo/               # 로고 이미지들
    ├── naver-icon.png  # 네이버 로고
    ├── 티맵.png        # 티맵 로고
    └── kakao.png       # 카카오 로고
```

## 샘플 이미지 생성 방법

실제 웨딩 사진 느낌의 샘플 이미지를 얻는 방법:

### 방법 1: 자동 다운로드 스크립트 (권장) ⭐

무료 웨딩 사진을 자동으로 다운로드합니다:

```bash
node scripts/download-wedding-images.js
```

이 스크립트는 Unsplash에서 웨딩 관련 무료 이미지를 자동으로 다운로드합니다.

**더 많은 이미지가 필요한 경우:**
- Unsplash API 키 발급: https://unsplash.com/developers
- `.env` 파일에 `UNSPLASH_ACCESS_KEY=your_key` 추가

### 방법 2: 수동 다운로드 (고품질 이미지)

다음 사이트에서 무료 웨딩 사진을 다운로드하세요:

1. **Unsplash** (고품질, 무료)
   - 웨딩 사진: https://unsplash.com/s/photos/wedding
   - 커플 사진: https://unsplash.com/s/photos/couple
   - 결혼식: https://unsplash.com/s/photos/wedding-ceremony

2. **Pexels** (다양한 주제)
   - 웨딩: https://www.pexels.com/search/wedding/
   - 커플: https://www.pexels.com/search/couple/

3. **Pixabay** (한국어 지원)
   - 웨딩: https://pixabay.com/ko/images/search/%EC%9B%A8%EB%94%A9/

**다운로드 후:**
- 각 이미지를 적절한 폴더에 저장
- 파일명은 기존 경로와 일치하도록 변경

### 방법 3: Placeholder 이미지 생성

간단한 placeholder가 필요한 경우:

```bash
npm run generate:images
```

### 방법 2: 샘플 이미지 생성 스크립트 (Node.js)

프로젝트 루트에 `generate-sample-images.js` 파일을 생성하고 실행:

```javascript
const fs = require('fs');
const path = require('path');

// 샘플 이미지 경로 목록
const imagePaths = [
  'public/img/thumbnail/main.webp',
  'public/img/thumbnail/second.webp',
  'public/img/thumbnail/man.png',
  'public/img/thumbnail/woman.png',
  'public/img/thumbnail/movie.webp',
  // ... 기타 이미지 경로들
];

// 실제로는 이미지를 생성할 수 없으므로, 
// 이 스크립트는 폴더 구조만 생성합니다.
imagePaths.forEach(imgPath => {
  const dir = path.dirname(imgPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  console.log(`폴더 생성: ${dir}`);
});
```

### 방법 3: 수동으로 이미지 추가

각 폴더에 해당하는 이미지 파일을 직접 추가하세요. 
권장 이미지 크기:
- 썸네일: 1200x800px 이상
- 갤러리 사진: 1920x1080px 이상
- 로고: 40x40px

## 참고사항

- Vite 프로젝트에서는 `public` 폴더의 파일들이 루트 경로(`/`)로 제공됩니다.
- 예: `public/img/thumbnail/main.webp` → `/img/thumbnail/main.webp`
- 이미지 형식은 WebP, PNG, JPG 모두 지원됩니다.

