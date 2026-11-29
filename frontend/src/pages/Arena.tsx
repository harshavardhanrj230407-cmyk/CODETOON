import React from 'react'

export const Arena: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Coding Arena</h1>
          <p className="text-sm text-[#B4BED4]">
            LeetCode-style algorithmic challenges with automatic evaluation & "Visualize Solution" replay (M9).
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full text-xs font-mono bg-[#1A2236] text-[#FFB547] border border-[#263049]">
            Rank: Rookie
          </div>
          <div className="px-3 py-1 rounded-full text-xs font-mono bg-[#1A2236] text-[#3DD9C5] border border-[#263049]">
            0 XP
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: '1. Two Sum in 3D', difficulty: 'Easy', topic: 'Arrays & Hash Maps' },
          { title: '2. Reverse Linked List', difficulty: 'Easy', topic: 'Pointers & References' },
          { title: '3. Valid Parentheses Stack', difficulty: 'Medium', topic: 'Stack Visualizer' },
          { title: '4. Binary Search Steps', difficulty: 'Medium', topic: 'Searching' },
        ].map((item, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-[#121829] border border-[#263049] flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[#E8ECF6]">{item.title}</div>
              <div className="text-xs text-[#B4BED4]">{item.topic}</div>
            </div>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#1A2236] text-[#3DD9C5] border border-[#263049]">
              {item.difficulty}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
