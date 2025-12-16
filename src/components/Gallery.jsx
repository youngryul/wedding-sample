import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { getImageKitSrcSet, getImageKitSrc, getImageKitUrl } from '../constants/imageKit'

const Gallery = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false) // 자동 재생 상태 (비활성화됨)
  const thumbnailScrollRef = useRef(null)
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const [imagesLoaded, setImagesLoaded] = useState(new Set()) // 로드된 이미지 인덱스 추적
  const [imageLoadTimes, setImageLoadTimes] = useState(new Map()) // 이미지 로드 시간 추적

  // 대표 사진
  const mainImage = getImageKitUrl('/img/thumbnail/movie.webp', { width: 1200, quality: 'auto' })

  // 카테고리별 사진 데이터
  const categories = [
    {
      id: 'romantic',
      name: '로맨틱한',
      thumbnail: '/img/romantic/GDH_0282.webp',
      images: [
        '/img/romantic/GDH_0039.webp',
        '/img/romantic/GDH_0058.webp',
        '/img/romantic/GDH_0067.webp',
        '/img/romantic/GDH_0081.webp',
        '/img/romantic/GDH_0084.webp',
        '/img/romantic/GDH_0097.webp',
        '/img/romantic/GDH_0109.webp',
        '/img/romantic/GDH_0129.webp',
        '/img/romantic/GDH_0148.webp',
        '/img/romantic/GDH_0165.webp',
        '/img/romantic/GDH_0192.webp',
        '/img/romantic/GDH_0208.webp',
        '/img/romantic/GDH_0220.webp',
        '/img/romantic/GDH_0272.webp',
        '/img/romantic/GDH_0282.webp',
        '/img/romantic/GDH_0299.webp',
        '/img/romantic/GDH_0326.webp',
      ]
    },
    {
      id: 'flowers',
      name: '아름다운',
      thumbnail: '/img/flowers/GDH_0709.webp',
      images: [
        '/img/flowers/GDH_0709.webp',
        '/img/flowers/GDH_0746.webp',
        '/img/flowers/GDH_0756.webp',
        '/img/flowers/GDH_0776.webp',
        '/img/flowers/GDH_0789.webp',
        '/img/flowers/GDH_0795.webp',
        '/img/flowers/GDH_0829.webp',
        '/img/flowers/GDH_0835.webp',
        '/img/flowers/GDH_0838.webp',
        '/img/flowers/GDH_0863.webp',
        '/img/flowers/GDH_0872.webp',
        '/img/flowers/GDH_0888.webp',
        '/img/flowers/GDH_1544.webp',
        '/img/flowers/GDH_1564.webp',
        '/img/flowers/GDH_1582.webp',
        '/img/flowers/GDH_1599.webp',
        '/img/flowers/GDH_1620.webp',
        '/img/flowers/GDH_1628.webp',
        '/img/flowers/GDH_1643.webp',
        '/img/flowers/GDH_1657.webp',
        '/img/flowers/GDH_1704.webp',
        '/img/flowers/GDH_1714.webp',
        '/img/flowers/GDH_1731.webp',
      ]
    },
    {
      id: 'banquet',
      name: '우아한',
      thumbnail: '/img/연회장/GDH_2415.webp',
      images: [
        '/img/연회장/GDH_2219.webp',
        '/img/연회장/GDH_2250.webp',
        '/img/연회장/GDH_2303.webp',
        '/img/연회장/GDH_2348.webp',
        '/img/연회장/GDH_2356.webp',
        '/img/연회장/GDH_2360.webp',
        '/img/연회장/GDH_2367.webp',
        '/img/연회장/GDH_2377.webp',
        '/img/연회장/GDH_2380.webp',
        '/img/연회장/GDH_2415.webp',
        '/img/연회장/GDH_2419.webp',
        '/img/연회장/GDH_2422.webp',
        '/img/연회장/GDH_2425.webp',
        '/img/연회장/GDH_2429.webp',
        '/img/연회장/GDH_2443.webp',
        '/img/연회장/GDH_2460.webp',
        '/img/연회장/GDH_2473.webp',
        '/img/연회장/GDH_2476.webp',
        '/img/연회장/GDH_2490.webp',
        '/img/연회장/GDH_2493.webp',
        '/img/연회장/GDH_2522.webp',
        '/img/연회장/GDH_2533.webp',
        '/img/연회장/GDH_2546.webp',
      ]
    },
    {
      id: 'propose',
      name: '설레는',
      thumbnail: '/img/propose/GDH_1428.webp',
      images: [
        '/img/propose/GDH_1419.webp',
        '/img/propose/GDH_1428.webp',
        '/img/propose/GDH_1466.webp',
        '/img/propose/GDH_1483.webp',
        '/img/propose/GDH_1490.webp',
        '/img/propose/GDH_1521.webp',
      ]
    },
    {
      id: 'road',
      name: '행복한',
      thumbnail: '/img/road/GDH_3418.webp',
      images: [
        '/img/road/GDH_2891.webp',
        '/img/road/GDH_2907.webp',
        '/img/road/GDH_2919.webp',
        '/img/road/GDH_2923.webp',
        '/img/road/GDH_2935.webp',
        '/img/road/GDH_2967.webp',
        '/img/road/GDH_2970.webp',
        '/img/road/GDH_2977.webp',
        '/img/road/GDH_2980.webp',
        '/img/road/GDH_2984.webp',
        '/img/road/GDH_2987.webp',
        '/img/road/GDH_2989.webp',
        '/img/road/GDH_2994.webp',
        '/img/road/GDH_3021.webp',
        '/img/road/GDH_3024.webp',
        '/img/road/GDH_3027.webp',
        '/img/road/GDH_3030.webp',
        '/img/road/GDH_3044.webp',
        '/img/road/GDH_3051.webp',
        '/img/road/GDH_3065.webp',
        '/img/road/GDH_3071.webp',
        '/img/road/GDH_3080.webp',
        '/img/road/GDH_3102.webp',
        '/img/road/GDH_3107.webp',
        '/img/road/GDH_3109.webp',
        '/img/road/GDH_3112.webp',
        '/img/road/GDH_3141.webp',
        '/img/road/GDH_3152.webp',
        '/img/road/GDH_3161.webp',
        '/img/road/GDH_3174.webp',
        '/img/road/GDH_3176.webp',
        '/img/road/GDH_3198.webp',
        '/img/road/GDH_3207.webp',
        '/img/road/GDH_3216.webp',
        '/img/road/GDH_3242.webp',
        '/img/road/GDH_3249.webp',
        '/img/road/GDH_3256.webp',
        '/img/road/GDH_3258.webp',
        '/img/road/GDH_3266.webp',
        '/img/road/GDH_3271.webp',
        '/img/road/GDH_3279.webp',
        '/img/road/GDH_3283.webp',
        '/img/road/GDH_3306.webp',
        '/img/road/GDH_3315.webp',
        '/img/road/GDH_3345.webp',
        '/img/road/GDH_3349.webp',
        '/img/road/GDH_3350.webp',
        '/img/road/GDH_3352.webp',
        '/img/road/GDH_3356.webp',
        '/img/road/GDH_3358.webp',
        '/img/road/GDH_3360.webp',
        '/img/road/GDH_3367.webp',
        '/img/road/GDH_3373.webp',
        '/img/road/GDH_3387.webp',
        '/img/road/GDH_3390.webp',
        '/img/road/GDH_3418.webp',
        '/img/road/GDH_3455.webp',
        '/img/road/GDH_3459.webp',
      ]
    },
    {
      id: 'personality',
      name: '즐거운',
      thumbnail: '/img/unique/GDH_2660.webp',
      images: [
        '/img/unique/GDH_1748.webp',
        '/img/unique/GDH_1754.webp',
        '/img/unique/GDH_1764.webp',
        '/img/unique/GDH_1771.webp',
        '/img/unique/GDH_1780.webp',
        '/img/unique/GDH_1785.webp',
        '/img/unique/GDH_1791.webp',
        '/img/unique/GDH_1798.webp',
        '/img/unique/GDH_1802.webp',
        '/img/unique/GDH_1815.webp',
        '/img/unique/GDH_1826.webp',
        '/img/unique/GDH_1849.webp',
        '/img/unique/GDH_1859.webp',
        '/img/unique/GDH_1866.webp',
        '/img/unique/GDH_1869.webp',
        '/img/unique/GDH_1904.webp',
        '/img/unique/GDH_1978.webp',
        '/img/unique/GDH_1995.webp',
        '/img/unique/GDH_2002.webp',
        '/img/unique/GDH_2095.webp',
        '/img/unique/GDH_2193.webp',
        '/img/unique/GDH_2570.webp',
        '/img/unique/GDH_2578.webp',
        '/img/unique/GDH_2593.webp',
        '/img/unique/GDH_2608.webp',
        '/img/unique/GDH_2614.webp',
        '/img/unique/GDH_2616.webp',
        '/img/unique/GDH_2645.webp',
        '/img/unique/GDH_2660.webp',
        '/img/unique/GDH_2670.webp',
        '/img/unique/GDH_2682.webp',
        '/img/unique/GDH_2691.webp',
        '/img/unique/GDH_2702.webp',
        '/img/unique/GDH_2705.webp',
        '/img/unique/GDH_2711.webp',
        '/img/unique/GDH_2714.webp',
      ]
    },
  ]

  // 위성 위치 계산 (상단부터 6시 방향까지)
  const getSatellitePosition = (index, total) => {
    const radius = 250 // 띠의 반지름과 일치
    const startAngle = -Math.PI / 2 - Math.PI / 12 // 위성 시작지점
    const endAngle = Math.PI / 2 // 위성 종료지점 (6시 방향)
    const angleStep = (endAngle - startAngle) / (total - 1) // 원형 띠를 따라 배치
    const angle = startAngle + (angleStep * index)
    
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    }
  }

  const handleCategoryClick = (category) => {
    // 이미 사이트 접속 시 모든 이미지가 프리로드되었으므로
    // 카테고리 클릭 시 추가 로드 없이 바로 팝업 열기
    setSelectedCategory(category)
    setCurrentImageIndex(0)
    setIsPlaying(false) // 자동 재생 비활성화
    setImagesLoaded(new Set()) // 로딩 상태 초기화
    setImageLoadTimes(new Map()) // 로드 시간 초기화
  }

  // 현재 선택된 썸네일이 보이도록 스크롤
  useEffect(() => {
    if (thumbnailScrollRef.current && selectedCategory && selectedCategory.images.length > 5) {
      const thumbnailWidth = 48 + 8 // w-12 (48px) + gap-2 (8px)
      const scrollPosition = currentImageIndex * thumbnailWidth - (thumbnailScrollRef.current.clientWidth / 2) + (thumbnailWidth / 2)
      thumbnailScrollRef.current.scrollTo({
        left: Math.max(0, scrollPosition),
        behavior: 'smooth'
      })
    }
  }, [currentImageIndex, selectedCategory])

  const closeGallery = () => {
    setSelectedCategory(null)
    setCurrentImageIndex(0)
    setIsPlaying(false) // 팝업 닫을 때 재생 상태 리셋
    setImagesLoaded(new Set()) // 로딩 상태 초기화
  }

  // 갤러리 섹션이 뷰포트에 들어오면 모든 이미지 즉시 로드 시작
  useEffect(() => {
    if (!isInView) return

    // 화면 크기에 맞는 이미지 크기 결정
    const getOptimalSize = () => {
      const width = window.innerWidth
      if (width <= 800) return 'small'
      if (width <= 1200) return 'medium'
      return 'large'
    }

    const optimalSize = getOptimalSize()
    const maxConcurrent = 8 // 동시에 최대 8개까지 로드
    let totalLoaded = 0
    let currentBatch = 0
    const allImages = []

    // 모든 카테고리의 모든 이미지 수집
    categories.forEach((category) => {
      category.images.forEach((imagePath) => {
        // ImageKit URL 사용 (optimalSize에 맞는 크기)
        const width = optimalSize === 'small' ? 800 : optimalSize === 'medium' ? 1200 : 1920
        const src = getImageKitUrl(imagePath, { width, quality: 'auto' })
        allImages.push(src)
      })
    })

    // 배치 단위로 로드 (쉬지 않고 계속)
    const loadBatch = () => {
      const batch = allImages.slice(currentBatch * maxConcurrent, (currentBatch + 1) * maxConcurrent)
      
      if (batch.length === 0) {
        return
      }

      batch.forEach((src, batchIndex) => {
        setTimeout(() => {
          const img = new Image()
          img.onload = () => {
            totalLoaded++
          }
          img.src = src
        }, batchIndex * 30) // 배치 내 30ms 간격
      })

      currentBatch++
      
      // 다음 배치는 150ms 후 자동 시작
      setTimeout(() => {
        loadBatch()
      }, 150)
    }

    // 즉시 시작
    loadBatch()
  }, [isInView])

  // 갤러리 팝업 열릴 때 - 이미 사이트 접속 시 로드된 이미지만 사용 (추가 로드 없음)
  useEffect(() => {
    if (!selectedCategory) return
    // 이미 사이트 접속 시 모든 이미지가 프리로드되었으므로
    // 팝업에서는 이미 로드된 이미지만 사용
  }, [selectedCategory])

  // 자동 슬라이드쇼 제거됨

  const nextImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev === selectedCategory.images.length - 1 ? 0 : prev + 1
      )
    }
  }

  const prevImage = () => {
    if (selectedCategory) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedCategory.images.length - 1 : prev - 1
      )
    }
  }

  // 터치 이벤트 핸들러
  const minSwipeDistance = 50

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      nextImage()
    }
    if (isRightSwipe) {
      prevImage()
    }
  }

  return (
    <section ref={ref} className="section-padding bg-white relative overflow-hidden">
      <div className="container-mobile">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 1.0 }}
          className="text-center mb-0"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-light text-wedding-rose"
          >
            갤러리
          </motion.h2>
          
          {/* 갤러리 안내 문구 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-sm md:text-base text-gray-500 font-light mt-3 md:mt-4"
          >
            💫 카테고리를 선택하면 더 많은 사진을 볼 수 있어요
          </motion.p>
        </motion.div>

        {/* 메인 갤러리 영역 */}
        <div className="relative h-[500px] flex items-center">
          {/* 좌측 원형 대표 사진 (일부 잘림) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -left-20 top-1/2 -translate-y-1/2 w-[320px] h-[320px] rounded-full overflow-hidden shadow-2xl z-10"
          >
            <div className="w-full h-full relative">
              <img
                src={mainImage}
                alt="대표 사진"
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/20"></div>
            </div>
          </motion.div>

          {/* 원형 띠 SVG */}
          <svg 
            className="absolute top-0 left-0 w-full h-full pointer-events-none z-15"
            style={{ overflow: 'visible' }}
          >
            <motion.circle
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              cx={100}
              cy={400}
              r={250}
              stroke="url(#gradient)"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(245, 198, 198)" stopOpacity="0.3" />
                <stop offset="50%" stopColor="rgb(245, 198, 198)" stopOpacity="0.6" />
                <stop offset="100%" stopColor="rgb(245, 198, 198)" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>

          {/* 띠처럼 둘러싼 위성형 카테고리 버튼들 */}
          {categories.map((category, index) => {
            const position = getSatellitePosition(index, categories.length)
            const centerX = 60 // 띠의 중심 X 좌표
            const centerY = 420 // 띠의 중심 Y 좌표
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { 
                  opacity: 1, 
                  scale: 1
                } : { opacity: 0, scale: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.6 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                  damping: 20
                }}
                onClick={() => handleCategoryClick(category)}
                className="absolute group z-20"
                style={{
                  left: `${centerX + position.x}px`,
                  top: `${centerY + position.y-60}px`,
                  transform: 'translate(-50%, -50%)'
                }}
              >

                {/* 카테고리 버튼 */}
                <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-white shadow-lg bg-white group-hover:scale-110 transition-transform duration-300">
                  <img
                    src={getImageKitUrl(category.thumbnail, { width: 160, quality: 'auto' })}
                    alt={category.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* 카테고리 이름 */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                  <span className="text-xs font-medium text-gray-700">
                    {category.name}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>

      {/* 타임라인 섹션 */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-64 md:mt-80"
      >
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-2xl md:text-3xl font-light text-wedding-rose text-center mb-12"
        >
          💕 우리의 이야기 💕
        </motion.h2>

        <div className="container-mobile">
          <div className="relative flex flex-col gap-12 max-w-4xl mx-auto">
            {/* 중앙 연결선 */}
            <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-pink-300 via-rose-300 to-pink-300 -translate-x-1/2" />

            {/* 첫 만남 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="relative flex flex-row items-center gap-3 md:gap-6"
            >
              {/* 이미지 */}
              <div className="w-1/2">
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                  <img 
                    src="/img/timeline/first.png"
                    alt="첫 만남"
                    className="w-full h-48 md:h-80 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              {/* 텍스트 */}
              <div className="w-1/2 relative z-10">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <div className="relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-3xl shadow-lg bg-pink-200 flex-shrink-0">
                    💑
                  </div>
                  <div className="font-bold text-sm md:text-xl text-pink-600">
                    첫 만남
                  </div>
                </div>
                <div className="text-xs md:text-base text-gray-600 bg-white/90 rounded-lg md:rounded-xl p-2 md:p-5 shadow-sm">
                  2021년 겨울, 회사 동기로 시작된 우리의 이야기. 우리가 어떻게 이렇게 가까워질 수 있었을까요? 🌸
                </div>
              </div>
            </motion.div>

            {/* 데이트 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="relative flex flex-row-reverse items-center gap-3 md:gap-6"
            >
              {/* 이미지 */}
              <div className="w-1/2">
              <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                    <img 
                      src="/img/timeline/spring.png"
                      alt="봄 데이트"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                    <img 
                      src="/img/timeline/summer.png"
                      alt="여름 데이트"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                    <img 
                      src="/img/timeline/fall.png"
                      alt="가을 데이트"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
                  <div className="relative flex-1 overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                    <img 
                      src="/img/timeline/x-mas.png"
                      alt="크리스마스 데이트"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  </div>
              </div>
              {/* 텍스트 */}
              <div className="w-1/2 relative z-10">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3 justify-end md:justify-start">
                  <div className="font-bold text-sm md:text-xl text-rose-600">
                    데이트
                  </div>
                  <div className="relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-3xl shadow-lg bg-rose-200 flex-shrink-0">
                    🌹
                  </div>
                </div>
                <div className="text-xs md:text-base text-gray-600 bg-white/90 rounded-lg md:rounded-xl p-2 md:p-5 shadow-sm">
                  회사 일로 힘들고 일어날 용기가 없을 때 묵묵히 옆을 지켜준 규민이 덕분에 다시 웃음을 되찾을 수 있게 되었어요 ❤️
                  <br/> 2번의 사계절을 지나며 많은 일이 있었지만 둘이 있으면 웃음이 끊이지 않았어요 ✨
                </div>
              </div>
            </motion.div>

            {/* 프로포즈 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="relative flex flex-row items-center gap-3 md:gap-6"
            >
              {/* 이미지 */}
              <div className="w-1/2">
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                  <img 
                    src="/img/timeline/propose.png"
                    alt="프로포즈"
                    className="w-full h-48 md:h-80 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              {/* 텍스트 */}
              <div className="w-1/2 relative z-10">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                  <div className="relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-3xl shadow-lg bg-blue-200 flex-shrink-0">
                    💍
                  </div>
                  <div className="font-bold text-sm md:text-xl text-blue-600">
                    프로포즈
                  </div>
                </div>
                <div className="text-xs md:text-base text-gray-600 bg-white/90 rounded-lg md:rounded-xl p-2 md:p-5 shadow-sm">
                  2025년 가을, 영화를 보러가자며 내 손을 이끌던 규민이. 그가 준비한건 평범한 영화가 아니었어요. 💕
                </div>
              </div>
            </motion.div>

            {/* 결혼 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="relative flex flex-row-reverse items-center gap-3 md:gap-6"
            >
              {/* 이미지 */}
              <div className="w-1/2">
                <div className="relative overflow-hidden rounded-xl md:rounded-2xl shadow-lg">
                  <img 
                    src={getImageKitUrl('/img/flowers/GDH_0709.webp', { width: 1200, quality: 'auto' })}
                    alt="결혼"
                    className="w-full h-48 md:h-80 object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
              </div>
              {/* 텍스트 */}
              <div className="w-1/2 relative z-10">
                <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3 justify-end md:justify-start">
                  <div className="font-bold text-sm md:text-xl text-purple-600">
                    결혼
                  </div>
                  <div className="relative z-10 w-10 h-10 md:w-16 md:h-16 rounded-full flex items-center justify-center text-xl md:text-3xl shadow-lg bg-purple-200 flex-shrink-0">
                    💒
                  </div>
                </div>
                <div className="text-xs md:text-base text-gray-600 bg-white/90 rounded-lg md:rounded-xl p-2 md:p-5 shadow-sm">
                  세상 사람들이 뭐라 그래도 둘이 함께라면 잘 살아가겠다는 확신이 들었어요! 행복하게 잘 살아갈거랍니다 🎉
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* 카테고리 갤러리 팝업 */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={closeGallery}
          >
            <div
              className="relative w-full h-full bg-white overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* 닫기 버튼 */}
              <button
                onClick={closeGallery}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-600 hover:text-gray-800 transition-all shadow-lg z-20"
              >
                <X className="w-5 h-5" />
              </button>


              {/* 이미지 갤러리 */}
              <div className="relative bg-gray-50 overflow-hidden">
                <div 
                  className="relative h-[calc(100vh-120px)] flex items-center justify-center overflow-hidden"
                  onTouchStart={onTouchStart}
                  onTouchMove={onTouchMove}
                  onTouchEnd={onTouchEnd}
                >
                  {/* 슬라이드 컨테이너 - 모든 이미지를 한 줄로 배치 */}
                  <div className="relative w-full h-full overflow-hidden">
                    <motion.div
                      className="flex h-full"
                      animate={{
                        x: `-${currentImageIndex * 100}%`
                      }}
                      transition={{ 
                        duration: 0.3,
                        ease: "easeInOut" 
                      }}
                    >
                      {/* 모든 이미지를 한 줄로 렌더링 */}
                      {selectedCategory.images.map((imagePath, index) => (
                        <div key={index} className="flex-shrink-0 w-full h-full">
                          <img
                            src={getImageKitSrc(imagePath)}
                            srcSet={getImageKitSrcSet(imagePath)}
                            sizes="100vw"
                            alt={`${selectedCategory.name} ${index + 1}`}
                            className="w-full h-full object-contain"
                            loading={index <= currentImageIndex + 2 ? "eager" : "lazy"}
                            decoding="async"
                            fetchPriority={index === currentImageIndex ? "high" : "auto"}
                            onLoad={() => {
                              setImagesLoaded(prev => new Set(prev).add(index))
                            }}
                          />
                        </div>
                      ))}
                    </motion.div>
                  </div>

                  {/* 네비게이션 버튼 */}
                  {selectedCategory.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white md:text-black hover:text-gray-200 md:hover:text-gray-700 transition-all z-10"
                      >
                        <ChevronLeft className="w-6 h-6 drop-shadow-lg" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-white md:text-black hover:text-gray-200 md:hover:text-gray-700 transition-all z-10"
                      >
                        <ChevronRight className="w-6 h-6 drop-shadow-lg" />
                      </button>
                    </>
                  )}
                </div>

                  {/* 하단 정보 바 */}
                  <div className="bg-white border-t border-gray-100 px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex-shrink-0">
                    <h3 className="text-lg font-medium text-gray-800">
                      {selectedCategory.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {currentImageIndex + 1} / {selectedCategory.images.length}
                    </p>
                  </div>

                  {/* 썸네일 인디케이터 */}
                  {selectedCategory.images.length > 1 && (
                    <div 
                      ref={thumbnailScrollRef}
                      className={`flex gap-2 flex-1 min-w-0 ${
                        selectedCategory.images.length > 5 
                          ? 'overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing' 
                          : 'justify-end'
                      }`}
                      style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        WebkitOverflowScrolling: 'touch'
                      }}
                      onMouseDown={(e) => {
                        if (selectedCategory.images.length > 5) {
                          const startX = e.pageX - thumbnailScrollRef.current.offsetLeft
                          const scrollLeft = thumbnailScrollRef.current.scrollLeft
                          
                          const onMouseMove = (e) => {
                            e.preventDefault()
                            const x = e.pageX - thumbnailScrollRef.current.offsetLeft
                            const walk = (x - startX) * 2
                            thumbnailScrollRef.current.scrollLeft = scrollLeft - walk
                          }
                          
                          const onMouseUp = () => {
                            document.removeEventListener('mousemove', onMouseMove)
                            document.removeEventListener('mouseup', onMouseUp)
                          }
                          
                          document.addEventListener('mousemove', onMouseMove)
                          document.addEventListener('mouseup', onMouseUp)
                        }
                      }}
                      onTouchStart={(e) => {
                        if (selectedCategory.images.length > 5) {
                          const startX = e.touches[0].pageX - thumbnailScrollRef.current.offsetLeft
                          const scrollLeft = thumbnailScrollRef.current.scrollLeft
                          
                          const onTouchMove = (e) => {
                            e.preventDefault()
                            const x = e.touches[0].pageX - thumbnailScrollRef.current.offsetLeft
                            const walk = (x - startX) * 2
                            thumbnailScrollRef.current.scrollLeft = scrollLeft - walk
                          }
                          
                          const onTouchEnd = () => {
                            document.removeEventListener('touchmove', onTouchMove)
                            document.removeEventListener('touchend', onTouchEnd)
                          }
                          
                          document.addEventListener('touchmove', onTouchMove)
                          document.addEventListener('touchend', onTouchEnd)
                        }
                      }}
                    >
                      {selectedCategory.images.map((img, index) => {
                        return (
                          <button
                            key={index}
                            onClick={() => {
                              if (index !== currentImageIndex) {
                                setCurrentImageIndex(index)
                              }
                            }}
                            className={`flex-shrink-0 w-12 h-12 rounded-md overflow-hidden border-2 transition-all ${
                              index === currentImageIndex
                                ? 'border-wedding-rose scale-105 shadow-md'
                                : 'border-gray-200 opacity-50 hover:opacity-100 hover:border-gray-300'
                            }`}
                          >
                          <img
                            src={getImageKitUrl(img, { width: 96, quality: 'auto' })}
                            alt={`${selectedCategory.name} 썸네일 ${index + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                          />
                        </button>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Gallery
