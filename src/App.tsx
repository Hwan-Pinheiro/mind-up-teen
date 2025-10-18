import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Diary from './pages/Diary'
import Timeline from './pages/Timeline'
import Games from './pages/Games'
import Community from './pages/Community'
import Profile from './pages/Profile'
import Help from './pages/Help'
import { getUser } from './lib/storage'
import React from 'react'

function RequireAuth({ children }: { children: JSX.Element }) {
  const user = getUser()
  const location = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export default function App() {
  return (
    <div className="min-h-full">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <RequireAuth>
                <Diary />
              </RequireAuth>
            }
          />
          <Route
            path="/timeline"
            element={
              <RequireAuth>
                <Timeline />
              </RequireAuth>
            }
          />
          <Route
            path="/games"
            element={
              <RequireAuth>
                <Games />
              </RequireAuth>
            }
          />
          <Route
            path="/community"
            element={
              <RequireAuth>
                <Community />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <Profile />
              </RequireAuth>
            }
          />
          <Route path="/ajuda" element={<Help />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}
