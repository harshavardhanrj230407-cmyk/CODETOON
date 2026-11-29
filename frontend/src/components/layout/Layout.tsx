import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

interface NavItem {
  name: string
  path: string
  icon: string
  badge?: string
}

const navItems: NavItem[] = [
  { name: 'Home', path: '/', icon: '🏠' },
  { name: 'Dashboard', path: '/dashboard', icon: '📊' },
  { name: 'Studio', path: '/studio', icon: '🎬', badge: '3D' },
  { name: 'Detective', path: '/detective', icon: '🔍', badge: 'Debug' },
  { name: 'Arena', path: '/arena', icon: '⚔️', badge: 'XP' },
  { name: 'AI Mentor', path: '/mentor', icon: '✨' },
  { name: 'What If', path: '/whatif', icon: '🔀' },
  { name: 'Achievements', path: '/achievements', icon: '🏆' },
  { name: 'Profile', path: '/profile', icon: '👤' },
  { name: 'Settings', path: '/settings', icon: '⚙️' },
]

export const Layout: React.FC = () => {
  return (
    <div className="flex h-screen bg-[#0A0E1A] text-[#E8ECF6] font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 flex flex-col bg-[#121829] border-r border-[#263049] select-none">
        {/* Brand Header */}
        <div className="p-5 border-b border-[#263049] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3DD9C5] to-[#B3A9FF] flex items-center justify-center font-bold text-[#0A0E1A] text-lg shadow-md">
              CT
            </div>
            <div>
              <div className="text-lg font-bold tracking-tight text-[#E8ECF6] font-['Space_Grotesk']">
                CODETOON
              </div>
              <div className="text-xs text-[#3DD9C5] font-mono font-medium">
                Anime 3D Runtime
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#1A2236] text-[#3DD9C5] border border-[#263049] shadow-sm'
                    : 'text-[#B4BED4] hover:text-[#E8ECF6] hover:bg-[#1A2236]/60'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#263049] text-[#B3A9FF]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer Status */}
        <div className="p-3 border-t border-[#263049] bg-[#0E1424]">
          <div className="flex items-center justify-between text-xs text-[#B4BED4]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#3DD9C5] animate-pulse"></span>
              <span>Engine v0.1</span>
            </span>
            <span className="font-mono text-[11px] text-[#FFB547]">M0 Ready</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#0A0E1A]">
        {/* Top Header */}
        <header className="h-14 border-b border-[#263049] bg-[#121829]/70 backdrop-blur px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-[#B4BED4]">
              Workspace /
            </span>
            <span className="text-sm font-medium text-[#E8ECF6]">Active Session</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-3 py-1 rounded-full text-xs font-mono bg-[#1A2236] border border-[#263049] text-[#3DD9C5]">
              Python 3.13 Tracer
            </div>
            <div className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#263049] text-[#E8ECF6]">
              Develop Branch
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
