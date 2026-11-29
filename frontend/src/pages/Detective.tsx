import React from 'react'

export const Detective: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono bg-[#FF6B6B]/10 text-[#FF6B6B] border border-[#FF6B6B]/30 mb-2">
          Diagnostic Engine
        </div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Detective (Error Visualizer)</h1>
        <p className="text-sm text-[#B4BED4]">
          Inspect failing lines, variable states prior to error, and visualize character error walls (M6).
        </p>
      </div>

      <div className="p-6 rounded-xl bg-[#121829] border border-[#263049] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[#E8ECF6]">Error Analysis Pipeline</span>
          <span className="text-xs font-mono text-[#FFB547]">M6 Scheduled</span>
        </div>
        <p className="text-xs text-[#B4BED4] leading-relaxed">
          When execution encounters an exception (e.g. IndexError, ZeroDivisionError), Detective halts playback at the exact failing step, renders character stress animations, displays memory state snapshots, and suggests targeted code fixes.
        </p>
      </div>
    </div>
  )
}
