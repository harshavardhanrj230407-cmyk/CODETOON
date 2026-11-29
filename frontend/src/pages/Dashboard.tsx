import React from 'react'

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Learner Dashboard</h1>
        <p className="text-sm text-[#B4BED4]">Track execution metrics, practice streaks, and recommended modules.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Traces Replayed', value: '0', change: 'M0 Initialized' },
          { label: 'Current Rank', value: 'Rookie', change: '0 / 100 XP' },
          { label: 'Daily Streak', value: '0 Days', change: 'First day' },
          { label: 'Solved Challenges', value: '0 / 20', change: 'Arena Ready' },
        ].map((stat, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-[#121829] border border-[#263049] space-y-1">
            <div className="text-xs font-mono text-[#B4BED4]">{stat.label}</div>
            <div className="text-2xl font-bold text-[#3DD9C5] font-['Space_Grotesk']">{stat.value}</div>
            <div className="text-[11px] text-[#B3A9FF]">{stat.change}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
