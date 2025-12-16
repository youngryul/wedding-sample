/**
 * 샘플 이미지 생성 스크립트
 * 
 * 이 스크립트는 Canvas API를 사용하여 간단한 샘플 이미지를 생성합니다.
 * Node.js 환경에서 실행하려면 'canvas' 패키지가 필요합니다.
 * 
 * 설치: npm install canvas
 * 실행: node scripts/create-sample-images.js
 */

const fs = require('fs');
const path = require('path');

// 샘플 이미지 설정
const imageConfigs = [
  // 썸네일 이미지
  { path: 'public/img/thumbnail/main.webp', width: 1920, height: 1080, color: '#FDF2F8', text: '메인 배경' },
  { path: 'public/img/thumbnail/second.webp', width: 1200, height: 800, color: '#FCE7F3', text: '인사말 섹션' },
  { path: 'public/img/thumbnail/man.png', width: 800, height: 1200, color: '#E0E7FF', text: '신랑 프로필' },
  { path: 'public/img/thumbnail/woman.png', width: 800, height: 1200, color: '#F3E8FF', text: '신부 프로필' },
  { path: 'public/img/thumbnail/movie.webp', width: 1200, height: 800, color: '#FDF2F8', text: '갤러리 대표' },
  
  // 타임라인 이미지
  { path: 'public/img/timeline/first.png', width: 600, height: 400, color: '#FFE5F1', text: '첫 만남' },
  { path: 'public/img/timeline/spring.png', width: 600, height: 400, color: '#E8F5E9', text: '봄 데이트' },
  { path: 'public/img/timeline/summer.png', width: 600, height: 400, color: '#E3F2FD', text: '여름 데이트' },
  { path: 'public/img/timeline/fall.png', width: 600, height: 400, color: '#FFF3E0', text: '가을 데이트' },
  { path: 'public/img/timeline/x-mas.png', width: 600, height: 400, color: '#FCE4EC', text: '크리스마스' },
  { path: 'public/img/timeline/propose.png', width: 600, height: 400, color: '#F3E5F5', text: '프로포즈' },
];

// 폴더 생성
function createDirectories() {
  const dirs = [
    'public/img/thumbnail',
    'public/img/romantic',
    'public/img/flowers',
    'public/img/연회장',
    'public/img/timeline',
    'public/img/logo',
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      console.log(`✓ 폴더 생성: ${dir}`);
    }
  });
}

// Canvas를 사용할 수 있는지 확인
function checkCanvas() {
  try {
    require('canvas');
    return true;
  } catch (e) {
    console.log('\n⚠ Canvas 패키지가 설치되지 않았습니다.');
    console.log('다음 명령어로 설치하세요: npm install canvas');
    console.log('\n또는 generate-sample-images.html 파일을 브라우저에서 열어 샘플 이미지를 생성할 수 있습니다.\n');
    return false;
  }
}

// 이미지 생성
function createImage(config) {
  try {
    const { createCanvas } = require('canvas');
    const canvas = createCanvas(config.width, config.height);
    const ctx = canvas.getContext('2d');

    // 배경색
    ctx.fillStyle = config.color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 텍스트
    ctx.fillStyle = '#666';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(config.text, canvas.width / 2, canvas.height / 2);

    // 작은 텍스트
    ctx.font = '24px Arial';
    ctx.fillText(`${config.width} x ${config.height}`, canvas.width / 2, canvas.height / 2 + 60);

    // 파일 저장
    // canvas 패키지의 WebP 지원이 불안정할 수 있으므로, 모든 이미지를 PNG로 저장
    // 실제 사용 시에는 WebP 형식으로 변환하거나 원본 이미지를 사용하세요
    let buffer;
    let actualPath = config.path;
    
    if (config.path.endsWith('.png')) {
      buffer = canvas.toBuffer('image/png');
    } else if (config.path.endsWith('.webp')) {
      // WebP 형식 시도
      try {
        buffer = canvas.toBuffer('image/webp', { quality: 0.9 });
        // buffer가 undefined이거나 비어있으면 PNG로 fallback
        if (!buffer || buffer.length === 0) {
          throw new Error('WebP not supported');
        }
      } catch (webpError) {
        // WebP가 지원되지 않으면 PNG로 저장
        console.warn(`⚠ WebP 저장 실패 (${config.path}), PNG로 저장합니다.`);
        buffer = canvas.toBuffer('image/png');
        // 파일 확장자를 .png로 변경하여 저장
        actualPath = config.path.replace('.webp', '.png');
      }
    } else {
      // 기본값: PNG
      buffer = canvas.toBuffer('image/png');
    }
    
    if (!buffer || buffer.length === 0) {
      throw new Error('Buffer is empty or undefined');
    }
    
    fs.writeFileSync(actualPath, buffer);
    console.log(`✓ 생성 완료: ${actualPath}`);
    
    // WebP를 PNG로 저장한 경우 안내
    if (config.path.endsWith('.webp') && actualPath.endsWith('.png')) {
      console.log(`  → 참고: WebP 형식이 지원되지 않아 PNG로 저장되었습니다.`);
      console.log(`  → 실제 사용 시에는 WebP 형식의 이미지를 ${config.path}에 추가하세요.`);
    }
  } catch (error) {
    console.error(`✗ 생성 실패: ${config.path}`, error.message);
  }
}

// 메인 실행
function main() {
  console.log('샘플 이미지 생성 시작...\n');
  
  createDirectories();
  
  if (!checkCanvas()) {
    return;
  }

  console.log('\n이미지 생성 중...\n');
  imageConfigs.forEach(createImage);
  
  console.log('\n✅ 샘플 이미지 생성 완료!');
  console.log('\n참고: 실제 사용 시에는 본인의 사진으로 교체하세요.');
}

main();

