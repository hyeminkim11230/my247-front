import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

export function LoginCallbackPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [status, setStatus] = useState('로그인 처리 중...')

  useEffect(() => {
    console.log('콜백 페이지 - 전체 URL:', window.location.href)
    console.log('콜백 페이지 - Query Params:', Object.fromEntries(searchParams))

    // URL에서 토큰이나 인증 정보 추출
    const token = searchParams.get('token')
    const accessToken = searchParams.get('accessToken')
    const code = searchParams.get('code')

    console.log('토큰 정보:', { token, accessToken, code })

    // 토큰이 있으면 저장하고 홈으로 이동
    if (token || accessToken) {
      const authToken = token || accessToken || ''
      console.log('토큰 저장:', authToken)
      localStorage.setItem('token', authToken)
      setStatus('로그인 성공! 대시보드로 이동합니다...')
      
      setTimeout(() => {
        navigate('/home', { replace: true })
      }, 1000)
    } else if (code) {
      console.log('인증 코드 발견:', code)
      // code가 있으면 서버에서 토큰 교환 로직 추가 가능
      // 임시로 code를 토큰으로 사용
      localStorage.setItem('token', code)
      setStatus('인증 성공! 대시보드로 이동합니다...')
      
      setTimeout(() => {
        navigate('/home', { replace: true })
      }, 1000)
    } else {
      console.error('토큰을 찾을 수 없음')
      setStatus('로그인 정보를 찾을 수 없습니다. 다시 로그인해주세요.')
      
      setTimeout(() => {
        navigate('/', { replace: true })
      }, 2000)
    }
  }, [navigate, searchParams])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8 bg-white rounded-lg shadow-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
        <p className="text-gray-900 font-semibold mb-4">{status}</p>
        <div className="mt-4 p-4 bg-gray-50 rounded text-left text-xs">
          <p className="text-gray-600 mb-1">
            <strong>현재 URL:</strong>
          </p>
          <p className="text-gray-500 break-all mb-2">{window.location.href}</p>
          <p className="text-gray-600 mb-1">
            <strong>받은 파라미터:</strong>
          </p>
          <pre className="text-gray-500 overflow-auto">
            {JSON.stringify(Object.fromEntries(searchParams), null, 2)}
          </pre>
        </div>
      </div>
    </div>
  )
}
