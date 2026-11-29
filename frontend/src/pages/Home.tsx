import React from 'react'
import { Link } from 'react-router-dom'

export const Home: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      <div className="rounded-2xl p-8 bg-gradient-to-br from-[#121829] via-[#1A2236] to-[#121829] border border-[#263049] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#3DD9C5]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[#3DD9C5]/10 text-[#3DD9C5] border border-[#3DD9C5]/30">
            <span>✨</span> Next-Gen Code Visualization
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#E8ECF6] font-['Space_Grotesk']">
            Turn real execution traces into <span className="text-[#3DD9C5]">Anime 3D worlds</span>.
          </h1>
          <p className="text-base text-[#B4BED4] max-w-2xl leading-relaxed">
            CODETOON captures verified bytecode events and renders your variables, loops, recursion, and data structures as expressive anime characters in real time.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/studio"
              className="px-5 py-2.5 rounded-lg bg-[#3DD9C5] text-[#0A0E1A] font-semibold text-sm hover:bg-[#34c4b2] transition-colors shadow-lg shadow-[#3DD9C5]/20"
            >
              Launch Studio 🎬
            </Link>
            <Link
              to="/arena"
              className="px-5 py-2.5 rounded-lg bg-[#1A2236] text-[#E8ECF6] border border-[#263049] font-medium text-sm hover:border-[#3DD9C5]/50 transition-colors"
            >
              Practice Arena ⚔️
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 rounded-xl bg-[#121829] border border-[#263049] space-y-2">
          <div className="text-2xl">🎬</div>
          <h3 className="text-base font-semibold text-[#E8ECF6] font-['Space_Grotesk']">
            Interactive Studio
          </h3>
          <p className="text-xs text-[#B4BED4]">
            Monaco editor paired with 3D playback controls, timeline scrubbing, and variable memory inspector.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#121829] border border-[#263049] space-y-2">
          <div className="text-2xl">🔍</div>
          <h3 className="text-base font-semibold text-[#E8ECF6] font-['Space_Grotesk']">
            Visual Detective
          </h3>
          <p className="text-xs text-[#B4BED4]">
            Character error reactions, memory snapshots prior to failure, and deterministic fix proposals.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-[#121829] border border-[#263049] space-y-2">
          <div className="text-2xl">⚔️</div>
          <h3 className="text-base font-semibold text-[#E8ECF6] font-['Space_Grotesk']">
            Gamified Arena
          </h3>
          <p className="text-xs text-[#B4BED4]">
            20+ curated challenges with public & hidden test suites, XP progression, ranks, and badges.
          </p>
        </div>
      </div>
    </div>
  )
}
