import React from 'react'

function StripInfo() {
  return (
<>

 <div className="w-full bg-[#eef4fb] rounded-xl px-4 py-3 shadow-sm mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">

          {[
            ["🤝", "Equal Team Matching", "#2c6fd6"],
            ["⚖️", "Weaker Team Volume Basis", "#2c6fd6"],
            ["🔄", "Daily Automated Bonus", "#3fa96b"],
            ["📦", "Unused Volume Carry Forward", "#3fa96b"],
          ].map(([icon, text, color], i) => (
            <div key={i} className="flex items-center gap-2 min-w-[220px]">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white text-lg"
                style={{ backgroundColor: color }}
              >
                {icon}
              </div>
              <p className="text-[16px] font-semibold text-[#044794]">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>


</>
  )
}

export default StripInfo