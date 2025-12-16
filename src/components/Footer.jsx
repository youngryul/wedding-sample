import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Code } from 'lucide-react'

const Footer = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <footer ref={ref} className="py-12 bg-wedding-cream">
      <div className="container-mobile">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* 상단 구분선 */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-24 h-px bg-wedding-rose mx-auto mb-8"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center space-y-4"
          >
            {/* Made with love */}
            <div className="flex items-center justify-center space-x-2 text-gray-500">
              <Code className="w-4 h-4 text-wedding-deep-rose" />
              <span className="text-sm font-light">Made with</span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
              >
                <Heart className="w-4 h-4 text-wedding-deep-rose fill-wedding-deep-rose" />
              </motion.div>
              <span className="text-sm font-light">by</span>
            </div>
            
            {/* 이름 */}
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg font-medium text-wedding-deep-rose">민수</span>
              <span className="text-gray-300">·</span>
              <span className="text-lg font-medium text-wedding-deep-rose">지은</span>
            </div>
            
            {/* 부부개발단 */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-2"
            >
              <span className="text-xs text-gray-400 font-light tracking-wider">(부부개발단)</span>
            </motion.div>
          </motion.div>

          {/* 하단 구분선 */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="w-24 h-px bg-wedding-rose mx-auto mt-8"
          />
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

