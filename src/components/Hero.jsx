import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart } from 'lucide-react'
import PetalAnimation from './PetalAnimation'
import { getImageKitUrl } from '../constants/imageKit'

const Hero = () => {
  const [displayText, setDisplayText] = useState('')
  const [isTypingComplete, setIsTypingComplete] = useState(false)
  const [showBGMHint, setShowBGMHint] = useState(true)
  const [showPolaroid, setShowPolaroid] = useState(false)
  const [currentPerson, setCurrentPerson] = useState('groom') // 'groom' or 'bride'
  const [isMobile, setIsMobile] = useState(false)
  const fullText = "We are getting married"
  
  // 타이밍 상수들
  const TYPING_SPEED = 100 // ms per character
  const FADE_OUT_DURATION = 500 // 타이핑이 사라지는 애니메이션 시간 (ms)
  const typingDuration = fullText.length * TYPING_SPEED // 타이핑 완료 시간
  const totalTypingTime = typingDuration + FADE_OUT_DURATION // 타이핑이 완전히 사라지는 시간

  useEffect(() => {
    let currentIndex = 0
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(typingInterval)
        setIsTypingComplete(true)
      }
    }, TYPING_SPEED)

    return () => clearInterval(typingInterval)
  }, [])

  // 화면 크기 감지
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // BGM 힌트는 타이핑이 완전히 사라지는 시간과 동일하게 숨기기
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBGMHint(false)
    }, totalTypingTime)
    return () => clearTimeout(timer)
  }, [])

  // 타이핑 완료 후 Polaroid 표시
  useEffect(() => {
    if (isTypingComplete) {
      setShowPolaroid(true)
      setCurrentPerson('groom')
      
      // 모바일에서만 순차적으로 보여주기
      if (isMobile) {
        // 2.5초 후 신부로 전환
        const switchTimer = setTimeout(() => {
          setCurrentPerson('bride')
        }, 2500)
        
        // 5초 후에 Polaroid 숨기기
        const hideTimer = setTimeout(() => {
          setShowPolaroid(false)
        }, 5000)
        
        return () => {
          clearTimeout(switchTimer)
          clearTimeout(hideTimer)
        }
      } else {
        // 데스크톱에서는 5초 후에 Polaroid 숨기기
        const timer = setTimeout(() => {
          setShowPolaroid(false)
        }, 5000)
        return () => clearTimeout(timer)
      }
    }
  }, [isTypingComplete, isMobile])

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-wedding-soft-pink via-wedding-lavender to-wedding-soft-pink">
      {/* 이미지 영역 */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* 배경 이미지 - Polaroid가 사라진 후 나타남 */}
        <AnimatePresence>
          {!showPolaroid && isTypingComplete && (
            <motion.div 
              className="absolute inset-0 bg-cover bg-no-repeat"
              style={{
                backgroundImage: `url(${getImageKitUrl('/img/thumbnail/main.webp', { width: 1920, quality: 'auto' })})`,
                backgroundPosition: 'center top'
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ 
                duration: 1,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <img 
                src={getImageKitUrl('/img/thumbnail/main.webp', { width: 1920, quality: 'auto' })} 
                alt="" 
                className="w-full h-full object-cover"
                fetchPriority="high"
                loading="eager"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* BGM 힌트 */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.9 }}
          animate={{ 
            opacity: showBGMHint ? 1 : 0, 
            x: showBGMHint ? 0 : 30,
            scale: showBGMHint ? 1 : 0.9
          }}
          transition={{ 
            duration: 0.6, 
            delay: showBGMHint ? 0.8 : 0,
            ease: [0.16, 1, 0.3, 1]
          }}
          className="fixed top-16 right-2 md:top-4 md:right-16 z-40 flex items-center gap-1.5 md:gap-2 bg-white/95 backdrop-blur-sm rounded-full px-2.5 py-1.5 md:px-4 md:py-2 shadow-lg text-xs md:text-sm"
          style={{ pointerEvents: showBGMHint ? 'auto' : 'none' }}
        >
          <span className="text-gray-700 font-light whitespace-nowrap">
            배경음악을 켜보세요
          </span>
          <motion.span
            animate={{ 
              y: [0, -3, 0],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              repeatDelay: 0.5
            }}
            className="text-lg"
          >
            🎵
          </motion.span>
        </motion.div>

        {/* 상단 이름 표시 */}
        <motion.div
          className="absolute top-8 md:top-16 left-0 right-0 z-30 text-center px-4"
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ 
            opacity: isTypingComplete ? 1 : 0, 
            y: isTypingComplete ? 0 : -30,
            scale: isTypingComplete ? 1 : 0.95
          }}
          transition={{ 
            duration: 1.2, 
            delay: 0.3,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          <motion.h1 
            className="text-2xl md:text-3xl lg:text-4xl font-light text-gray-800 tracking-wider break-words"
            style={{ fontFamily: "'Caveat', cursive" }}
            initial={{ letterSpacing: '0.1em' }}
            animate={{ letterSpacing: isTypingComplete ? '0.15em' : '0.1em' }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            JIEUN & MINSU
          </motion.h1>
        </motion.div>

        {/* 꽃잎 애니메이션 */}
        <PetalAnimation isVisible={isTypingComplete} />


        {/* We are getting married 타이핑 애니메이션 */}
        <AnimatePresence>
          {!isTypingComplete && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ 
                opacity: 1,
                scale: 1
              }}
              exit={{ 
                opacity: 0,
                scale: 0.95
              }}
              transition={{ 
                duration: FADE_OUT_DURATION / 1000,
                ease: [0.16, 1, 0.3, 1]
              }}
            >
              <motion.div 
                className="text-center"
                animate={{ 
                  y: [0, -10, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <div className="text-3xl md:text-4xl lg:text-5xl font-light text-black mb-4 tracking-wider drop-shadow-lg px-4" style={{ fontFamily: "'Caveat', cursive" }}>
                  {displayText}
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ 
                      duration: 1, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="ml-1 text-wedding-deep-rose"
                  >
                    |
                  </motion.span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Polaroid 스타일 소개 섹션 - 타이핑 완료 후 표시, 5초 후 사라짐 */}
        <AnimatePresence>
          {showPolaroid && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50, scale: 0.95 }}
              transition={{ 
                duration: 1.2,
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1],
                exit: {
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1]
                }
              }}
              className="absolute inset-0 z-30 flex items-center justify-center px-4 md:px-6 py-4 md:py-0"
            >
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 lg:gap-12 py-4">
              {/* 신랑 Polaroid 카드 */}
              <AnimatePresence mode="wait">
                {(!isMobile || currentPerson === 'groom') && (
                  <motion.div
                    key="groom"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ 
                      duration: 0.6,
                      delay: isMobile ? 0 : 0.8,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="flex flex-col items-center md:block"
                  >
                {/* Polaroid 프레임 */}
                <motion.div
                  className="bg-white p-2 md:p-4 shadow-2xl rounded-lg w-full max-w-[200px] md:max-w-none"
                  style={{
                    transform: 'rotate(-2deg)',
                  }}
                  animate={{
                    rotate: [-2, 1, -1.5, -2],
                    x: [0, 2, -1, 0],
                    y: [0, -1, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Polaroid 사진 영역 */}
                  <div className="bg-gray-100 w-full aspect-[3/4] mb-2 md:mb-3 overflow-hidden rounded-sm">
                    <motion.img
                      src={getImageKitUrl('/img/thumbnail/man.png', { width: 800, quality: 'auto' })}
                      alt="신랑 김민수"
                      className="w-full h-full object-contain object-center"
                      style={{ objectPosition: 'center top' }}
                      loading="eager"
                      animate={{
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                  </div>
                  {/* Polaroid 하단 텍스트 */}
                  <div className="text-center px-1 md:px-2 pb-1 md:pb-2">
                    <p className="text-xs md:text-sm text-gray-600 font-light">#신랑</p>
                  </div>
                </motion.div>

                {/* 정보 카드 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8,
                    delay: 1.2,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="mt-3 md:mt-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg w-full max-w-xs"
                >
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">이름:</span>
                      <span className="text-wedding-deep-rose font-semibold">김민수</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">포지션:</span>
                      <span>신랑</span>
                    
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">MBTI:</span>
                      <span>ENTJ</span>  
                    </div>
                  </div>
                </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* 신부 Polaroid 카드 */}
              <AnimatePresence mode="wait">
                {(!isMobile || currentPerson === 'bride') && (
                  <motion.div
                    key="bride"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ 
                      duration: 0.6,
                      delay: isMobile ? 0 : 1.0,
                      ease: [0.16, 1, 0.3, 1]
                    }}
                    className="flex flex-col items-center md:block"
                  >
                {/* Polaroid 프레임 */}
                <motion.div
                  className="bg-white p-2 md:p-4 shadow-2xl rounded-lg w-full max-w-[200px] md:max-w-none"
                  style={{
                    transform: 'rotate(2deg)',
                  }}
                  animate={{
                    rotate: [2, -1, 1.5, 2],
                    x: [0, -2, 1, 0],
                    y: [0, 1, -1, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  {/* Polaroid 사진 영역 */}
                  <div className="bg-gray-100 w-full aspect-[3/4] mb-2 md:mb-3 overflow-hidden rounded-sm">
                    <motion.img
                      src={getImageKitUrl('/img/thumbnail/woman.png', { width: 800, quality: 'auto' })}
                      alt="신부 박지은"
                      className="w-full h-full object-contain object-center"
                      style={{ objectPosition: 'center top' }}
                      loading="eager"
                      animate={{
                        scale: [1, 1.02, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.3
                      }}
                    />
                  </div>
                  {/* Polaroid 하단 텍스트 */}
                  <div className="text-center px-1 md:px-2 pb-1 md:pb-2">
                    <p className="text-xs md:text-sm text-gray-600 font-light">#신부</p>
                  </div>
                </motion.div>

                {/* 정보 카드 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.8,
                    delay: 1.4,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  className="mt-3 md:mt-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg w-full max-w-xs"
                >
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">이름:</span>
                      <span className="text-wedding-deep-rose font-semibold">박지은</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">포지션:</span>
                      <span>신부</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">MBTI:</span>
                      <span>INFJ</span>
                    </div>
                  </div>
                </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 하단 결혼식 정보 */}
      <motion.div
        className="relative z-30 px-4 md:px-8 py-6 md:py-8 bg-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ 
          opacity: isTypingComplete ? 1 : 0, 
          y: isTypingComplete ? 0 : 30
        }}
        transition={{ 
          duration: 1.2, 
          delay: isTypingComplete ? 1.6 : 3.0,
          ease: [0.16, 1, 0.3, 1]
        }}
      >
        <div className="text-center">
          <div className="w-full h-px bg-gray-300 mb-6"></div>
          <div className="space-y-2 text-gray-700">
            <p className="text-base md:text-lg font-light">2025년 05월 15일 토요일 오후 2시</p>
            <p className="text-base md:text-lg font-light">샘플 웨딩홀</p>
            <p className="text-base md:text-lg font-light">그랜드홀</p>
          </div>
          <div className="w-full h-px bg-gray-300 mt-6"></div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
