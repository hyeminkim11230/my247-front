import { Routes, Route, Navigate } from 'react-router-dom'

import { HomePage } from '@pages/home'
import { LoginPage } from '@pages/login'
import { LoginCallbackPage } from '@pages/login-callback'

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/token/login.do" element={<LoginCallbackPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/index.do" element={<HomePage />} />
    </Routes>
  )
}
