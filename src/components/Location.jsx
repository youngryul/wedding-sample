import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect } from 'react'
import { MapPin, Clock, Calendar } from 'lucide-react'
import { getImageKitUrl } from '../constants/imageKit'

const Location = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const mapContainerRef = useRef(null)

  useEffect(() => {
    const address = '서울시 강남구 테헤란로 123 샘플 웨딩홀'

    const init = () => {
      if (!mapContainerRef.current) return
      if (!window.kakao || !window.kakao.maps) return
      window.kakao.maps.load(() => {
        if (!mapContainerRef.current) return
        if (typeof window.kakao.maps.LatLng !== 'function') return
        const defaultCenter = new window.kakao.maps.LatLng(37.5666103, 126.9783882)
        const map = new window.kakao.maps.Map(mapContainerRef.current, {
          center: defaultCenter,
          level: 4 // 숫자가 작을수록 확대
        })

        const geocoder = new window.kakao.maps.services.Geocoder()
        geocoder.addressSearch(address, (result, status) => {
          if (status !== window.kakao.maps.services.Status.OK || !result?.length) {
            return
          }
          const { x, y } = result[0]
          const position = new window.kakao.maps.LatLng(parseFloat(y), parseFloat(x))
          map.setCenter(position)

          const marker = new window.kakao.maps.Marker({
            position,
            map
          })

          const infowindow = new window.kakao.maps.InfoWindow({
            content: `<div style="padding:8px 10px; font-size:12px;">샘플 웨딩홀<br/>${address}</div>`
          })
          window.kakao.maps.event.addListener(marker, 'click', () => {
            infowindow.open(map, marker)
          })
          infowindow.open(map, marker)
        })
      })
    }

    // 스크립트 로드 타이밍 이슈 대비: 즉시 시도 + 지연 재시도
    let retryTimerId = null
    let retryCount = 0
    const tryInit = () => {
      if (window.kakao && window.kakao.maps) {
        init()
        return true
      }
      return false
    }

    const scheduleRetry = () => {
      if (retryCount >= 20) return // 최대 약 10초(500ms*20) 대기
      retryCount += 1
      retryTimerId = setTimeout(() => {
        if (!tryInit()) {
          scheduleRetry()
        }
      }, 500)
    }

    if (!tryInit()) {
      if (document.readyState !== 'complete') {
        window.addEventListener('load', () => {
          if (!tryInit()) scheduleRetry()
        }, { once: true })
      } else {
        scheduleRetry()
      }
    }

    return () => {
      if (retryTimerId) clearTimeout(retryTimerId)
    }
  }, [])

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-mobile">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl md:text-3xl font-light text-black mb-12"
          >
            오시는 길
          </motion.h2>

          {/* 결혼식 정보 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-50 rounded-2xl p-6 mb-8 space-y-4 border border-gray-100"
          >

            
            <div className="flex items-center justify-center space-x-3">
              <span className="text-gray-700">서울시 강남구 테헤란로 123 샘플 웨딩홀</span>
            </div>

            <div className="flex items-center justify-center space-x-3">
              <span className="text-gray-700">서울시 강남구 역삼동 123-45</span>
            </div>
          </motion.div>

          {/* 지도 (풀블리드) */}
          <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative w-screen h-64 overflow-hidden shadow-lg mb-6"
            >
              <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
            </motion.div>
          </div>

          {/* 지도 앱 바로가기 버튼 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mb-8"
          >
            <div className="flex flex-wrap justify-center gap-3">
              {/* 네이버지도 */}
              <motion.a
                href="https://map.naver.com/v5/search/샘플웨딩홀"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-[#03C75A] text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:bg-[#02B350] transition-all"
              >
                <img src={getImageKitUrl('/img/logo/naver-icon.png', { width: 40, quality: 'auto' })} alt="네이버 로고" className="w-5 h-5" />
                <span>네이버</span>
              </motion.a>

              {/* 티맵 */}
              <motion.a
                href={`https://tmapapi.sktelecom.com/main/mobile/web/search.html?searchKeyword=${encodeURIComponent('샘플웨딩홀')}`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <div className="bg-white/30 backdrop-blur-sm rounded-lg p-1 shadow-sm">
                  <img src={getImageKitUrl('/img/logo/티맵.png', { width: 40, quality: 'auto' })} alt="티맵 로고" className="w-5 h-5 drop-shadow-md" />
                </div>
                <span>티맵</span>
              </motion.a>

              {/* 카카오지도 */}
              <motion.a
                href="https://map.kakao.com/link/search/샘플웨딩홀"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-[#FEE500] text-[#3C1E1E] px-4 py-2 rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:bg-[#FDD835] transition-all"
              >
                <img src={getImageKitUrl('/img/logo/kakao.png', { width: 40, quality: 'auto' })} alt="카카오 로고" className="w-5 h-5" />
                <span>카카오</span>
              </motion.a>
            </div>
          </motion.div>

          {/* 교통 안내 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-gray-50 rounded-xl p-6 text-left border border-gray-100"
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4 text-center">교통 안내</h3>
            
            <div className="space-y-3 text-sm text-gray-700">
              <div>
                <span className="font-medium text-gray-900">셔틀버스</span>
                <p className="mt-1 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-pink-500 flex-shrink-0"></span>
                  <span>2호선 강남역 3번 출구<br/>셔틀버스 15분마다 운영</span>
                </p>
              </div>

              <div>
                <span className="font-medium text-gray-900">버스 · 문정로데오거리 하차</span>
                <p className="mt-1 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500 flex-shrink-0"></span>
                  <span>일반버스: 30, 32, 100, 119</span>
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500 flex-shrink-0"></span>
                  <span>간선버스: 302, 303, 320, 333, 350, 360, 562</span>
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0"></span>
                  <span>광역·좌석: 9403, 9500-1, 1009, 1112, 1117, 1650</span>
                </p>
              </div>

              <div>
                <span className="font-medium text-gray-900">자가용</span>
                <p className="mt-1">샘플 웨딩홀 지하 1~2층 주차가능</p>
                <p className="mt-1">주차 2시간 무료</p>
              </div>

              <div>
                <span className="font-medium text-gray-900">울산(대절버스 안내)</span>
                <p className="mt-1">샘플역 9시 - 샘플로터리 9시10분<br/> - 샘플로터리 9시20분</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Location
