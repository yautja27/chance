import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { useAuthStore } from '@/store/authStore'
import AuthPage from '@/pages/AuthPage'
import HomePage from '@/pages/HomePage'
import JarPage from '@/pages/JarPage'
import MemoriesPage from '@/pages/MemoriesPage'
import Layout from '@/components/Layout'

function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  const fetchMe = useAuthStore((s) => s.fetchMe)

  useEffect(() => { fetchMe() }, [fetchMe])

  return (
    <BrowserRouter>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#111116',
            color: '#f0ece4',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: '"Times New Roman", Times, serif',
            fontSize: '0.82rem',
            letterSpacing: '0.03em',
            borderRadius: '2px',
          },
          success: { iconTheme: { primary: '#d4a843', secondary: '#050506' } },
        }}
      />
      <Routes>
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route
          path="/"
          element={
            <RequireAuth>
              <Layout />
            </RequireAuth>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="jar/:jarId" element={<JarPage />} />
          <Route path="memories" element={<MemoriesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
