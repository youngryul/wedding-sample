/**
 * 무료 웨딩 사진 다운로드 스크립트
 * 
 * Unsplash API를 사용하여 웨딩 관련 무료 이미지를 다운로드합니다.
 * 
 * 사용 방법:
 * 1. https://unsplash.com/developers 에서 무료 API 키 발급
 * 2. .env 파일에 UNSPLASH_ACCESS_KEY 추가 (선택사항 - 없어도 작동)
 * 3. node scripts/download-wedding-images.js 실행
 */

// .env 파일 로드
require('dotenv').config();

const fs = require('fs');
const https = require('https');
const http = require('http');

// Unsplash API 키 (선택사항 - 없어도 작동하지만 rate limit이 더 낮음)
const UNSPLASH_ACCESS_KEY = process.env.UNSPLASH_ACCESS_KEY || '';

// 다운로드할 이미지 설정
const imageConfigs = [
  {
    path: 'public/img/thumbnail/main.webp',
    width: 1920,
    height: 1080,
    searchTerm: 'wedding couple romantic',
    description: '메인 배경 이미지'
  },
  {
    path: 'public/img/thumbnail/second.webp',
    width: 1200,
    height: 800,
    searchTerm: 'wedding ceremony',
    description: '인사말 섹션 이미지'
  },
  {
    path: 'public/img/thumbnail/man.png',
    width: 800,
    height: 1200,
    searchTerm: 'groom portrait',
    description: '신랑 프로필 이미지'
  },
  {
    path: 'public/img/thumbnail/woman.png',
    width: 800,
    height: 1200,
    searchTerm: 'bride portrait',
    description: '신부 프로필 이미지'
  },
  {
    path: 'public/img/thumbnail/movie.webp',
    width: 1200,
    height: 800,
    searchTerm: 'wedding photo',
    description: '갤러리 대표 이미지'
  },
  {
    path: 'public/img/timeline/first.png',
    width: 600,
    height: 400,
    searchTerm: 'couple meeting',
    description: '첫 만남'
  },
  {
    path: 'public/img/timeline/spring.png',
    width: 600,
    height: 400,
    searchTerm: 'spring date',
    description: '봄 데이트'
  },
  {
    path: 'public/img/timeline/summer.png',
    width: 600,
    height: 400,
    searchTerm: 'summer date',
    description: '여름 데이트'
  },
  {
    path: 'public/img/timeline/fall.png',
    width: 600,
    height: 400,
    searchTerm: 'autumn couple',
    description: '가을 데이트'
  },
  {
    path: 'public/img/timeline/x-mas.png',
    width: 600,
    height: 400,
    searchTerm: 'christmas couple',
    description: '크리스마스'
  },
  {
    path: 'public/img/timeline/propose.png',
    width: 600,
    height: 400,
    searchTerm: 'proposal engagement',
    description: '프로포즈'
  },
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

// Unsplash에서 이미지 검색 및 다운로드
async function downloadFromUnsplash(config) {
  return new Promise((resolve, reject) => {
    if (!UNSPLASH_ACCESS_KEY) {
      // API 키가 없으면 직접 다운로드 링크 제공
      console.log(`⚠ API 키가 없습니다. 수동 다운로드 링크:`);
      console.log(`   ${config.description}: https://unsplash.com/s/photos/${encodeURIComponent(config.searchTerm)}`);
      console.log(`   → 검색 후 적절한 이미지를 다운로드하여 ${config.path}에 저장하세요.\n`);
      resolve();
      return;
    }

    // Unsplash API 사용
    const searchUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(config.searchTerm)}&per_page=1&orientation=${config.width > config.height ? 'landscape' : 'portrait'}`;
    
    console.log(`검색 중: ${config.description}...`);
    
    const options = {
      headers: {
        'Authorization': `Client-ID ${UNSPLASH_ACCESS_KEY}`
      }
    };

    https.get(searchUrl, options, (response) => {
      let data = '';
      
      response.on('data', (chunk) => {
        data += chunk;
      });
      
      response.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.results && json.results.length > 0) {
            const imageUrl = json.results[0].urls.regular;
            const downloadUrl = `${imageUrl}&w=${config.width}&h=${config.height}&fit=crop`;
            
            console.log(`다운로드 중: ${config.path}...`);
            
            https.get(downloadUrl, (imgResponse) => {
              const fileStream = fs.createWriteStream(config.path);
              imgResponse.pipe(fileStream);
              fileStream.on('finish', () => {
                fileStream.close();
                console.log(`✓ 다운로드 완료: ${config.path}\n`);
                resolve();
              });
            }).on('error', reject);
          } else {
            console.log(`⚠ 검색 결과 없음: ${config.searchTerm}`);
            console.log(`   → 수동 다운로드: https://unsplash.com/s/photos/${encodeURIComponent(config.searchTerm)}\n`);
            resolve();
          }
        } catch (error) {
          console.error(`✗ 파싱 실패: ${config.path}`, error.message);
          reject(error);
        }
      });
    }).on('error', (error) => {
      console.error(`✗ 요청 실패: ${config.path}`, error.message);
      reject(error);
    });
  });
}

// Pexels에서 이미지 다운로드 (대안)
async function downloadFromPexels(config) {
  // Pexels는 API 키가 필요하므로, 여기서는 placeholder 생성
  console.log(`⚠ Pexels 다운로드는 API 키가 필요합니다.`);
  console.log(`  → 대신 https://www.pexels.com/search/${encodeURIComponent(config.searchTerm)}/ 에서 수동으로 다운로드하세요.`);
}

// 메인 실행
async function main() {
  console.log('웨딩 사진 다운로드 시작...\n');
  
  // .env 파일 확인
  const envPath = '.env';
  const hasEnvFile = fs.existsSync(envPath);
  
  if (!UNSPLASH_ACCESS_KEY) {
    console.log('⚠ Unsplash API 키가 없습니다.');
    if (hasEnvFile) {
      console.log('   .env 파일은 존재하지만 UNSPLASH_ACCESS_KEY가 설정되지 않았습니다.');
      console.log('   .env 파일에 다음을 추가하세요:');
      console.log('   UNSPLASH_ACCESS_KEY=your_key_here\n');
    } else {
      console.log('   .env 파일이 없습니다.');
      console.log('   프로젝트 루트에 .env 파일을 생성하고 다음을 추가하세요:');
      console.log('   UNSPLASH_ACCESS_KEY=your_key_here\n');
    }
    console.log('   API 키 없이도 사용할 수 있지만, 수동 다운로드 링크가 제공됩니다.');
    console.log('   자동 다운로드를 원하면:');
    console.log('   1. https://unsplash.com/developers 에서 무료 API 키 발급');
    console.log('   2. .env 파일에 UNSPLASH_ACCESS_KEY=your_key 추가\n');
  } else {
    console.log(`✓ Unsplash API 키를 찾았습니다. (${UNSPLASH_ACCESS_KEY.substring(0, 10)}...)\n`);
  }
  
  createDirectories();
  
  console.log('\n이미지 다운로드 중...\n');
  
  for (const config of imageConfigs) {
    try {
      await downloadFromUnsplash(config);
      // Rate limit 방지를 위해 2초 대기
      if (UNSPLASH_ACCESS_KEY) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    } catch (error) {
      console.error(`다운로드 실패: ${config.path}`, error.message);
      console.log(`  → 수동 다운로드: https://unsplash.com/s/photos/${encodeURIComponent(config.searchTerm)}\n`);
    }
  }
  
  console.log('\n✅ 완료!');
  console.log('\n📝 다음 단계:');
  console.log('1. API 키 없이 실행한 경우: 위의 링크에서 이미지를 다운로드하여 해당 폴더에 저장하세요.');
  console.log('2. 다운로드된 이미지는 샘플입니다. 실제 사용 시에는 본인의 웨딩 사진으로 교체하세요.');
  console.log('\n💡 더 많은 무료 웨딩 사진:');
  console.log('  • Unsplash: https://unsplash.com/s/photos/wedding');
  console.log('  • Pexels: https://www.pexels.com/search/wedding/');
  console.log('  • Pixabay: https://pixabay.com/ko/images/search/%EC%9B%A8%EB%94%A9/');
}

main().catch(console.error);

