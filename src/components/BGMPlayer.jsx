import React, { useState, useRef, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { motion } from 'framer-motion'

const BGMPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    // 로컬 스토리지에서 이전 재생 상태 불러오기
    const savedState = localStorage.getItem('bgmPlaying')
    if (savedState === 'true') {
      setIsPlaying(true)
      if (audioRef.current) {
        audioRef.current.play().catch(err => {
          console.log('자동 재생이 차단되었습니다:', err)
        })
      }
    }
  }, [])

  const toggleBGM = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
        localStorage.setItem('bgmPlaying', 'false')
      } else {
        audioRef.current.play().catch(err => {
          console.log('재생 실패:', err)
        })
        setIsPlaying(true)
        localStorage.setItem('bgmPlaying', 'true')
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src="/bgm/Machi-cut.mp3"
        loop
        preload="auto"
      />
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleBGM}
        className="fixed top-4 right-4 z-50 bg-white/80 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white/90 transition-colors"
        aria-label={isPlaying ? 'BGM 끄기' : 'BGM 켜기'}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-wedding-deep-rose" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-500" />
        )}
      </motion.button>
    </>
  )
}

export default BGMPlayer

