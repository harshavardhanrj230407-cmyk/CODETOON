import React from 'react'

export const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#E8ECF6] font-['Space_Grotesk']">Settings</h1>
        <p className="text-sm text-[#B4BED4]">Customize accessibility, graphics, and playback options.</p>
      </div>

      <div className="space-y-4">
        {[
          { title: 'Performance Mode', desc: 'Disable soft shadows and complex bloom for higher FPS on laptops.' },
          { title: 'Reduced Motion', desc: 'Replace camera transitions with instant viewports.' },
          { title: 'Color-Blind-Safe Metaphors', desc: 'Supplement color states with distinct icon patterns.' },
        ].map((pref, idx) => (
          <div key={idx} className="p-4 rounded-xl bg-[#121829] border border-[#263049] flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-[#E8ECF6]">{pref.title}</div>
              <div className="text-xs text-[#B4BED4]">{pref.desc}</div>
            </div>
            <div className="w-10 h-6 bg-[#263049] rounded-full relative cursor-pointer">
              <div className="w-4 h-4 bg-[#B4BED4] rounded-full absolute top-1 left-1"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
