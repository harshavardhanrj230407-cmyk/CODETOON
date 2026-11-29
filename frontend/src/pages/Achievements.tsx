import React from 'react'

export const Achievements: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Achievements & Badges</h1>
        <p className="text-sm text-[#B4BED4]">Track unlocked coding accomplishments, streak milestones, and arena badges.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { title: 'First Run', icon: '🚀', desc: 'Execute your first verified trace.' },
          { title: 'Loop Master', icon: '🔁', desc: 'Step through 1,000 loop iterations.' },
          { title: 'Bug Hunter', icon: '🐛', desc: 'Identify and resolve an error in Detective.' },
        ].map((badge, idx) => (
          <div key={idx} className="p-5 rounded-xl bg-[#121829] border border-[#263049] space-y-2">
            <div className="text-3xl">{badge.icon}</div>
            <div className="text-sm font-semibold text-[#E8ECF6]">{badge.title}</div>
            <div className="text-xs text-[#B4BED4]">{badge.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
