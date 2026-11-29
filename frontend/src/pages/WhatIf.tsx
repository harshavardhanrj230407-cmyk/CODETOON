import React from 'react'

export const WhatIf: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">What If Comparison</h1>
        <p className="text-sm text-[#B4BED4]">
          Run two programs concurrently, render dual 3D scenes, and compare step efficiency side-by-side (M8).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#121829] border border-[#263049] text-center text-xs text-[#B4BED4] py-16">
          Solution A (e.g. Iterative O(N))
        </div>
        <div className="p-4 rounded-xl bg-[#121829] border border-[#263049] text-center text-xs text-[#B4BED4] py-16">
          Solution B (e.g. Recursive O(2^N))
        </div>
      </div>
    </div>
  )
}
