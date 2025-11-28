import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

// 개발 환경에서는 localhost, 프로덕션에서는 실제 도메인 사용
const APP_URL = import.meta.env.VITE_APP_URL || 'http://localhost:3000'

// 환경변수에서 LOGIN_URL을 가져오거나 동적으로 생성
const LOGIN_URL =
  import.meta.env.VITE_LOGIN_URL ||
  `https://stage-member.etoos.com/login?clientId=b2201f03b9d818440ff9aecbe0ce255a&branchType=eci&callbackUrl=${encodeURIComponent(
    `${APP_URL}/token/login.do`
  )}&returnURL=${encodeURIComponent(`${APP_URL}/home`)}`

export function LoginPage() {
  const navigate = useNavigate()
  const [status, setStatus] = useState('확인 중...')

  useEffect(() => {
    // 이미 로그인되어 있으면 대시보드로 이동
    const token = localStorage.getItem('token')
    
    console.log('로그인 페이지 - 토큰:', token)
    console.log('로그인 URL:', LOGIN_URL)
    
    if (token) {
      setStatus('로그인 확인됨. 대시보드로 이동 중...')
      console.log('토큰이 있음. /home으로 이동')
      setTimeout(() => {
        navigate('/home', { replace: true })
      }, 500)
      return
    }

    // 토큰이 없으면 3초 후 로그인 URL로 리다이렉트
    setStatus('로그인이 필요합니다. 3초 후 로그인 페이지로 이동합니다...')
    console.log('토큰이 없음. ETOOS 로그인으로 리다이렉트')
    
    const timer = setTimeout(() => {
      window.location.href = LOGIN_URL
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md p-8 bg-white rounded-lg shadow-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-900 font-semibold mb-2">{status}</p>
        <p className="text-sm text-gray-500">
          자동으로 이동되지 않으면{' '}
          <a
            href={LOGIN_URL}
            className="text-blue-600 hover:underline"
          >
            여기를 클릭
          </a>
          하세요
        </p>
        <div className="mt-4 p-4 bg-gray-50 rounded text-left text-xs">
          <p className="text-gray-600 mb-1">
            <strong>토큰 상태:</strong>{' '}
            {localStorage.getItem('token') ? '있음' : '없음'}
          </p>
          <p className="text-gray-600">
            <strong>APP_URL:</strong> {APP_URL}
          </p>
        </div>
      </div>
    </div>
  )
}
