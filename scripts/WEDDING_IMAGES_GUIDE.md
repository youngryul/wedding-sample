# 웨딩 사진 샘플 이미지 가이드

실제 웨딩 사진 느낌의 샘플 이미지를 얻는 방법입니다.

## 🚀 빠른 시작

### 방법 1: 자동 다운로드 (API 키 필요)

1. **Unsplash API 키 발급** (무료)
   - https://unsplash.com/developers 접속
   - "Your apps" → "New Application" 클릭
   - 앱 이름 입력 후 생성
   - Access Key 복사

2. **환경 변수 설정**
   - 프로젝트 루트에 `.env` 파일 생성 (없으면)
   - 다음 내용 추가:
     ```
     UNSPLASH_ACCESS_KEY=your_access_key_here
     ```

3. **다운로드 실행**
   ```bash
   npm run download:images
   ```

### 방법 2: 수동 다운로드 (API 키 불필요) ⭐

API 키 없이도 사용할 수 있습니다. 스크립트를 실행하면 각 이미지에 대한 다운로드 링크가 제공됩니다.

```bash
npm run download:images
```

스크립트가 각 이미지에 대한 Unsplash 검색 링크를 제공하므로, 직접 사이트에서 다운로드할 수 있습니다.

## 📸 무료 웨딩 사진 사이트

### 1. Unsplash (고품질, 무료)
- **웨딩 사진**: https://unsplash.com/s/photos/wedding
- **커플 사진**: https://unsplash.com/s/photos/couple
- **결혼식**: https://unsplash.com/s/photos/wedding-ceremony
- **신랑**: https://unsplash.com/s/photos/groom
- **신부**: https://unsplash.com/s/photos/bride

### 2. Pexels (다양한 주제)
- **웨딩**: https://www.pexels.com/search/wedding/
- **커플**: https://www.pexels.com/search/couple/
- **결혼식**: https://www.pexels.com/search/wedding-ceremony/

### 3. Pixabay (한국어 지원)
- **웨딩**: https://pixabay.com/ko/images/search/%EC%9B%A8%EB%94%A9/
- **커플**: https://pixabay.com/ko/images/search/%EC%BB%A4%ED%94%8C/

## 📁 필요한 이미지 목록

### 썸네일 이미지 (`public/img/thumbnail/`)
- `main.webp` (1920x1080) - 메인 배경 이미지
- `second.webp` (1200x800) - 인사말 섹션 이미지
- `man.png` (800x1200) - 신랑 프로필 이미지
- `woman.png` (800x1200) - 신부 프로필 이미지
- `movie.webp` (1200x800) - 갤러리 대표 이미지

### 타임라인 이미지 (`public/img/timeline/`)
- `first.png` (600x400) - 첫 만남
- `spring.png` (600x400) - 봄 데이트
- `summer.png` (600x400) - 여름 데이트
- `fall.png` (600x400) - 가을 데이트
- `x-mas.png` (600x400) - 크리스마스
- `propose.png` (600x400) - 프로포즈

### 갤러리 이미지
- `public/img/romantic/` - 로맨틱 카테고리 (여러 장)
- `public/img/flowers/` - 아름다운 카테고리 (여러 장)
- `public/img/연회장/` - 우아한 카테고리 (여러 장)

## 💡 팁

1. **이미지 크기**: 권장 크기보다 큰 이미지를 다운로드한 후 필요에 따라 리사이즈하세요.
2. **파일 형식**: WebP가 최적이지만, PNG나 JPG도 사용 가능합니다.
3. **저작권**: 위 사이트들은 모두 무료로 사용 가능하지만, 각 이미지의 라이선스를 확인하세요.
4. **최적화**: 큰 이미지는 온라인 도구로 압축하여 사용하세요.
   - https://tinypng.com/
   - https://squoosh.app/

## ⚠️ 주의사항

- 다운로드한 이미지는 **샘플**입니다.
- 실제 사용 시에는 **본인의 웨딩 사진**으로 교체하세요.
- 상업적 사용 시 각 이미지의 라이선스를 확인하세요.

