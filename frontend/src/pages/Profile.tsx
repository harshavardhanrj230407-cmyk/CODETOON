import React from 'react'

export const Profile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">User Profile</h1>
        <p className="text-sm text-[#B4BED4]">Manage your developer profile and stats.</p>
      </div>

      <div className="p-6 rounded-xl bg-[#121829] border border-[#263049] flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#3DD9C5] to-[#B3A9FF] flex items-center justify-center text-2xl font-bold text-[#0A0E1A]">
          CT
        </div>
        <div>
          <div className="text-base font-bold text-[#E8ECF6]">Codetoon Developer</div>
          <div className="text-xs text-[#3DD9C5] font-mono">Rank: Rookie • 0 XP</div>
          <div className="text-xs text-[#B4BED4] mt-1">Local Profile Session</div>
        </div>
      </div>
    </div>
  )
}
