import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { Dashboard } from './pages/Dashboard'
import { Studio } from './pages/Studio'
import { Detective } from './pages/Detective'
import { Arena } from './pages/Arena'
import { Mentor } from './pages/Mentor'
import { WhatIf } from './pages/WhatIf'
import { Achievements } from './pages/Achievements'
import { Profile } from './pages/Profile'
import { Settings } from './pages/Settings'

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="studio" element={<Studio />} />
          <Route path="detective" element={<Detective />} />
          <Route path="arena" element={<Arena />} />
          <Route path="mentor" element={<Mentor />} />
          <Route path="whatif" element={<WhatIf />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
