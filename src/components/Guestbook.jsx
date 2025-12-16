import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { supabase } from '../lib/supabase'
import { Heart, Send, Loader2, Edit2, Trash2, X, Check } from 'lucide-react'

const Guestbook = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [passwordModal, setPasswordModal] = useState({ isOpen: false, messageId: null, action: null })
  const [passwordInput, setPasswordInput] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    message: '',
    password: ''
  })
  const [editFormData, setEditFormData] = useState({
    name: '',
    message: ''
  })

  // 방명록 메시지 불러오기
  useEffect(() => {
    fetchMessages()
    
    // 실시간 구독 설정
    const channel = supabase
      .channel('guestbook-sample-changes')
      .on('postgres_changes', 
        { event: '*', schema: 'public', table: 'guestbook_sample' },
        () => {
          fetchMessages()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const fetchMessages = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('guestbook_sample')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      if (error) {
        console.error('방명록 불러오기 오류 상세:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        })
        
        // 테이블이 없으면 에러를 던지지 않고 빈 배열로 설정
        if (error.code === '42P01' || (error.message.includes('relation') && error.message.includes('does not exist'))) {
          console.warn('guestbook_sample 테이블이 존재하지 않습니다. 테이블을 생성해주세요.')
          setMessages([])
          return
        }
        
        throw error
      }
      
      setMessages(data || [])
    } catch (error) {
      console.error('방명록 불러오기 오류:', error)
      setMessages([])
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.message.trim() || !formData.password.trim()) {
      alert('이름, 메시지, 비밀번호를 모두 입력해주세요.')
      return
    }

    try {
      setSubmitting(true)
      const { data, error } = await supabase
        .from('guestbook_sample')
        .insert([
          {
            name: formData.name.trim(),
            message: formData.message.trim(),
            password: formData.password.trim()
          }
        ])
        .select()

      if (error) {
        console.error('방명록 작성 오류 상세:', {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code
        })
        
        // 에러 타입에 따른 구체적인 메시지 표시
        let errorMessage = '방명록 작성에 실패했습니다.'
        
        if (error.code === '42P01') {
          errorMessage = '테이블이 존재하지 않습니다. Supabase 대시보드에서 테이블을 생성해주세요.'
        } else if (error.code === '42501' || error.message.includes('permission') || error.message.includes('policy')) {
          errorMessage = '권한 오류가 발생했습니다. RLS 정책을 확인해주세요.'
        } else if (error.message.includes('relation') && error.message.includes('does not exist')) {
          errorMessage = '테이블이 존재하지 않습니다. Supabase 대시보드에서 테이블을 생성해주세요.'
        } else {
          errorMessage = `방명록 작성에 실패했습니다: ${error.message}`
        }
        
        alert(errorMessage)
        return
      }

      // 폼 초기화
      setFormData({
        name: '',
        message: '',
        password: ''
      })

      // 메시지 다시 불러오기
      await fetchMessages()
    } catch (error) {
      console.error('방명록 작성 오류:', error)
      alert(`방명록 작성에 실패했습니다: ${error.message || '알 수 없는 오류'}`)
    } finally {
      setSubmitting(false)
    }
  }

  const handlePasswordCheck = async () => {
    if (!passwordInput.trim()) {
      alert('비밀번호를 입력해주세요.')
      return
    }

    try {
      // 비밀번호 확인을 위해 해당 메시지 조회
      const { data, error } = await supabase
        .from('guestbook_sample')
        .select('password')
        .eq('id', passwordModal.messageId)
        .single()

      if (error) {
        console.error('비밀번호 확인 오류:', error)
        alert('비밀번호 확인에 실패했습니다.')
        return
      }

      // 기존 데이터 중 비밀번호가 빈 문자열인 경우 (마이그레이션된 데이터)
      if (!data.password || data.password === '') {
        alert('이 방명록은 비밀번호가 설정되지 않아 수정/삭제할 수 없습니다.')
        setPasswordInput('')
        closePasswordModal()
        return
      }

      if (data.password !== passwordInput.trim()) {
        alert('비밀번호가 일치하지 않습니다.')
        setPasswordInput('')
        return
      }

      // 비밀번호 일치 시 작업 수행
      if (passwordModal.action === 'edit') {
        const message = messages.find(m => m.id === passwordModal.messageId)
        setEditFormData({
          name: message.name,
          message: message.message
        })
        setEditingId(passwordModal.messageId)
      } else if (passwordModal.action === 'delete') {
        await handleDelete(passwordModal.messageId)
      }

      // 모달 닫기
      setPasswordModal({ isOpen: false, messageId: null, action: null })
      setPasswordInput('')
    } catch (error) {
      console.error('비밀번호 확인 오류:', error)
      alert('비밀번호 확인에 실패했습니다.')
    }
  }

  const handleEdit = async () => {
    if (!editFormData.name.trim() || !editFormData.message.trim()) {
      alert('이름과 메시지를 모두 입력해주세요.')
      return
    }

    try {
      const { error } = await supabase
        .from('guestbook_sample')
        .update({
          name: editFormData.name.trim(),
          message: editFormData.message.trim()
        })
        .eq('id', editingId)

      if (error) {
        console.error('방명록 수정 오류:', error)
        alert('방명록 수정에 실패했습니다.')
        return
      }

      setEditingId(null)
      setEditFormData({ name: '', message: '' })
      await fetchMessages()
    } catch (error) {
      console.error('방명록 수정 오류:', error)
      alert('방명록 수정에 실패했습니다.')
    }
  }

  const handleDelete = async (id) => {
    try {
      const { error } = await supabase
        .from('guestbook_sample')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('방명록 삭제 오류:', error)
        alert('방명록 삭제에 실패했습니다.')
        return
      }

      await fetchMessages()
    } catch (error) {
      console.error('방명록 삭제 오류:', error)
      alert('방명록 삭제에 실패했습니다.')
    }
  }

  const openPasswordModal = (messageId, action) => {
    setPasswordModal({ isOpen: true, messageId, action })
    setPasswordInput('')
  }

  const closePasswordModal = () => {
    setPasswordModal({ isOpen: false, messageId: null, action: null })
    setPasswordInput('')
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}.${month}.${day} ${hours}:${minutes}`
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
            className="text-2xl md:text-3xl font-light text-wedding-rose mb-4"
          >
            방명록
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-700 mb-8 leading-relaxed"
          >
            축하의 마음을 전해주세요 💕
          </motion.p>

          {/* 방명록 작성 폼 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-100"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="이름을 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800 placeholder-gray-400"
                  disabled={submitting}
                />
              </div>
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="축하 메시지를 남겨주세요"
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800 placeholder-gray-400 resize-none"
                  disabled={submitting}
                />
              </div>
              <div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="수정/삭제용 비밀번호를 입력해주세요"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800 placeholder-gray-400"
                  disabled={submitting}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: submitting ? 1 : 1.05 }}
                whileTap={{ scale: submitting ? 1 : 0.95 }}
                disabled={submitting}
                className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-wedding-rose to-pink-400 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>등록 중...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>등록하기</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* 방명록 목록 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="space-y-4"
          >
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-wedding-rose" />
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <Heart className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>아직 방명록이 없습니다.</p>
                <p className="text-sm mt-2">첫 번째 축하 메시지를 남겨주세요!</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-5 border border-pink-100"
                >
                  {editingId === msg.id ? (
                    <div className="space-y-3">
                      <div>
                        <input
                          type="text"
                          value={editFormData.name}
                          onChange={(e) => setEditFormData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800"
                          placeholder="이름"
                        />
                      </div>
                      <div>
                        <textarea
                          value={editFormData.message}
                          onChange={(e) => setEditFormData(prev => ({ ...prev, message: e.target.value }))}
                          rows="4"
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800 resize-none"
                          placeholder="메시지"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <motion.button
                          onClick={handleEdit}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 bg-wedding-rose text-white rounded-xl text-sm font-medium hover:shadow-md transition-all"
                        >
                          <Check className="w-4 h-4" />
                          <span>저장</span>
                        </motion.button>
                        <motion.button
                          onClick={() => {
                            setEditingId(null)
                            setEditFormData({ name: '', message: '' })
                          }}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:shadow-md transition-all"
                        >
                          <X className="w-4 h-4" />
                          <span>취소</span>
                        </motion.button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <Heart className="w-4 h-4 text-wedding-rose fill-wedding-rose" />
                          <span className="font-medium text-gray-800">{msg.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500">
                            {formatDate(msg.created_at)}
                          </span>
                          <motion.button
                            onClick={() => openPasswordModal(msg.id, 'edit')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1.5 text-gray-500 hover:text-wedding-rose transition-colors"
                            title="수정"
                          >
                            <Edit2 className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            onClick={() => openPasswordModal(msg.id, 'delete')}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-1.5 text-gray-500 hover:text-red-500 transition-colors"
                            title="삭제"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </div>
                      <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </>
                  )}
                </motion.div>
              ))
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* 비밀번호 확인 모달 */}
      {passwordModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              비밀번호 확인
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              {passwordModal.action === 'edit' ? '수정' : '삭제'}을 위해 비밀번호를 입력해주세요.
            </p>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handlePasswordCheck()
                }
              }}
              placeholder="비밀번호"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-wedding-rose focus:border-transparent text-gray-800 mb-4"
              autoFocus
            />
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handlePasswordCheck}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-2 bg-wedding-rose text-white rounded-xl font-medium hover:shadow-md transition-all"
              >
                확인
              </motion.button>
              <motion.button
                onClick={closePasswordModal}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl font-medium hover:shadow-md transition-all"
              >
                취소
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  )
}

export default Guestbook

