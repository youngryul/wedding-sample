import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Copy, Check } from 'lucide-react'

const Account = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [copiedIndex, setCopiedIndex] = useState(null)

  const accounts = {
    groom: [
      { name: '김철수', bank: '농협은행', account: '123-45-678901' },
      { name: '김민수', bank: '국민은행', account: '123456-78-901234' }
    ],
    bride: [
      { name: '최수진', bank: '카카오뱅크', account: '3333-11-1111111' },
      { name: '박지은', bank: '카카오뱅크', account: '3333-22-2222222' }
    ]
  }

  const handleCopy = async (accountInfo, index) => {
    const textToCopy = accountInfo.account.replace(/-/g, '') + ' ' + accountInfo.bank
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy)
      } else {
        // 폴백: 텍스트 선택 방식
        const textArea = document.createElement('textarea')
        textArea.value = textToCopy
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }
      
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      alert('복사에 실패했습니다.')
    }
  }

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
            className="text-2xl md:text-3xl font-light text-wedding-rose mb-12"
          >
            마음 전하실 곳
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-700 mb-12 leading-relaxed text-sm"
          >
            참석이 어려우신 분들을 위해<br />
            계좌번호를 기재하였습니다.<br />
            너그러운 마음으로 양해 부탁드립니다.
          </motion.p>

          {/* 신랑측 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8"
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4">신랑측</h3>
            <div className="space-y-3">
              {accounts.groom.map((account, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-4 border border-gray-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-left">
                      <p className="font-medium text-gray-900 mb-1">{account.name}</p>
                      <p className="text-sm text-gray-600">{account.bank} {account.account}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopy(account, `groom-${index}`)}
                      className="ml-4 p-2 rounded-full bg-wedding-rose text-white hover:bg-wedding-rose/80 transition-colors flex-shrink-0"
                    >
                      {copiedIndex === `groom-${index}` ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 신부측 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h3 className="text-lg font-medium text-gray-800 mb-4">신부측</h3>
            <div className="space-y-3">
              {accounts.bride.map((account, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-4 border border-gray-100"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 text-left">
                      <p className="font-medium text-gray-900 mb-1">{account.name}</p>
                      <p className="text-sm text-gray-600">{account.bank} {account.account}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleCopy(account, `bride-${index}`)}
                      className="ml-4 p-2 rounded-full bg-wedding-rose text-white hover:bg-wedding-rose/80 transition-colors flex-shrink-0"
                    >
                      {copiedIndex === `bride-${index}` ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Account

