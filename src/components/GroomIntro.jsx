import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { getImageKitUrl } from '../constants/imageKit'

const GroomIntro = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative overflow-hidden bg-black min-h-screen flex items-center justify-center">
      {/* 별 배경 효과 */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 h-screen w-full">
        {/* 왼쪽 세로 텍스트 - 좌측 최상단 */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-8 left-10 md:left-8 flex flex-col items-start justify-start gap-0 z-20"
        >
          <span 
            className="text-7xl md:text-7xl font-bold tracking-tighter leading-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0.95) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            신
          </span>
          <span 
            className="text-7xl md:text-7xl font-bold tracking-tighter leading-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            랑
          </span>
          <span 
            className="text-7xl md:text-7xl font-bold tracking-tighter leading-none mt-4"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.70) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            김
          </span>
          <span 
            className="text-7xl md:text-7xl font-bold tracking-tighter leading-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.70) 0%, rgba(255,255,255,0.60) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            민
          </span>
          <span 
            className="text-7xl md:text-7xl font-bold tracking-tighter leading-none"
            style={{
              background: 'linear-gradient(to bottom, rgba(255,255,255,0.60) 0%, rgba(255,255,255,0.50) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            수
          </span>
        </motion.div>

        {/* 신랑 이미지 - 중앙 하단에 붙임 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute bottom-0 left-[21%] -translate-x-1/2 w-full max-w-sm z-10"
        >
          <img
            src={getImageKitUrl('/img/thumbnail/man.png', { width: 800, quality: 'auto' })}
            alt="신랑 김민수"
            className="w-full h-auto object-contain"
            loading="lazy"
            decoding="async"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default GroomIntro

