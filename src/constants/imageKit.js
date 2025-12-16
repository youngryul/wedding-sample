/**
 * 로컬 이미지 경로 유틸리티
 * Vite에서는 public 폴더의 파일들이 루트 경로로 제공됩니다.
 */

/**
 * 로컬 이미지 경로 반환
 * @param {string} imagePath - 이미지 경로 (예: '/img/thumbnail/main.webp')
 * @param {Object} options - 옵션 (호환성을 위해 유지, 실제로는 사용하지 않음)
 * @returns {string} 로컬 이미지 경로
 */
export const getImageKitUrl = (imagePath, options = {}) => {
  // 경로가 이미 '/'로 시작하면 그대로 반환, 아니면 '/' 추가
  const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  return cleanPath
}

/**
 * 반응형 이미지를 위한 srcSet 생성 (로컬 이미지용)
 * @param {string} imagePath - 이미지 경로
 * @returns {string} srcSet 문자열 (로컬 이미지는 동일한 이미지 사용)
 */
export const getImageKitSrcSet = (imagePath) => {
  const url = getImageKitUrl(imagePath)
  // 로컬 이미지는 동일한 이미지를 사용하므로 하나만 반환
  return `${url} 1200w`
}

/**
 * 기본 이미지 URL 생성
 * @param {string} imagePath - 이미지 경로
 * @returns {string} 로컬 이미지 경로
 */
export const getImageKitSrc = (imagePath) => {
  return getImageKitUrl(imagePath)
}

