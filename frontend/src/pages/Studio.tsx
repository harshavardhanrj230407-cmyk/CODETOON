import React from 'react'

export const Studio: React.FC = () => {
  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-[#263049]">
        <div>
          <h1 className="text-xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Execution Studio</h1>
          <p className="text-xs text-[#B4BED4]">Monaco code editor with 3D Anime trace replay (M4-M5)</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 text-xs font-mono rounded bg-[#1A2236] text-[#3DD9C5] border border-[#263049]">
            Python 3
          </span>
          <button className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-[#3DD9C5] text-[#0A0E1A] hover:bg-[#34c4b2]">
            Run Code ▶
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 min-h-[480px]">
        {/* Editor Placeholder */}
        <div className="lg:col-span-5 rounded-xl bg-[#121829] border border-[#263049] p-4 flex flex-col justify-between">
          <div className="text-xs font-mono text-[#B4BED4] pb-2 border-b border-[#263049]">
            Editor (Monaco Integration in M4)
          </div>
          <div className="font-mono text-xs text-[#B4BED4] py-8 text-center">
            <code>x = 10<br />y = 20<br />total = x + y</code>
          </div>
          <div className="text-[11px] text-[#B4BED4] border-t border-[#263049] pt-2">
            Status: Ready
          </div>
        </div>

        {/* 3D Scene Viewport Placeholder */}
        <div className="lg:col-span-4 rounded-xl bg-[#121829] border border-[#263049] p-4 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="text-4xl mb-2 animate-bounce">🤖✨</div>
          <div className="text-sm font-semibold text-[#E8ECF6] font-['Space_Grotesk']">
            3D Anime Canvas (M5)
          </div>
          <p className="text-xs text-[#B4BED4] text-center max-w-xs mt-1">
            Procedural toon characters representing variables, scopes, and memory allocations.
          </p>
        </div>

        {/* Variable Inspector Placeholder */}
        <div className="lg:col-span-3 rounded-xl bg-[#121829] border border-[#263049] p-4 flex flex-col">
          <div className="text-xs font-mono text-[#B4BED4] pb-2 border-b border-[#263049]">
            Inspector & Memory
          </div>
          <div className="flex-1 flex items-center justify-center text-xs text-[#B4BED4]">
            No active trace loaded
          </div>
        </div>
      </div>
    </div>
  )
}
