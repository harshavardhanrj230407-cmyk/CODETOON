import React from 'react'

export const Mentor: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">AI Mentor</h1>
        <p className="text-sm text-[#B4BED4]">
          Trace-grounded explanations, progressive hints, and multi-language support (English, Hindi, Kannada) (M8).
        </p>
      </div>

      <div className="p-6 rounded-xl bg-[#121829] border border-[#263049] space-y-4">
        <div className="text-xs font-mono text-[#3DD9C5]">Grounding Engine Status: Enforced</div>
        <p className="text-xs text-[#B4BED4] leading-relaxed">
          The AI Mentor never executes user code and is strictly prohibited from inventing values. All responses cite exact execution steps from the verified trace. Offline deterministic fallback is supported.
        </p>
      </div>
    </div>
  )
}
