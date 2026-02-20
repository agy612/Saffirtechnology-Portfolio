interface HeroProps {
  category: string;
  shortTitle: string;
  accentColor?: string;
  uiContent?: React.ReactNode;
  aspectRatio?: string;
}

function GlassBadge({ text, color }: { text: string; color: string }) {
  return (
    <div className="bg-gradient-to-b from-[#1d1b1c] h-[62px] relative rounded-[74px] to-[#252120] to-[96.354%] via-[#191718] via-[81.191%] min-w-[239px] px-8">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[10px] relative rounded-[inherit] size-full">
        <p className="font-['Afacad',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-white tracking-[0.96px] whitespace-nowrap">
          {text}
        </p>
      </div>
      <div
        className="absolute inset-[-0.5px] pointer-events-none rounded-[inherit]"
        style={{
          boxShadow: `inset 0px 0px 0.25px 1.25px #262524, inset 3px 5px 2px -4.75px ${color}44, inset 1.25px 1.5px 0px 0px rgba(0,0,0,0.75), inset 0px 4.75px 0.25px -2.5px ${color}33, inset 1px 1px 3px 3px #1a1818, inset 0px -3px 1px 0px rgba(0,0,0,0.5), inset 2.5px -2px 3px 0px ${color}55, inset 0px -3px 3px 1px ${color}18`
        }}
      />
      <div aria-hidden="true" className="absolute border-[#918f90] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[74.5px]" />
    </div>
  );
}

// Reusable Tablet UI Component (Default if no specific UI passed)
function DefaultTabletUI() {
  return (
    <div className="w-full h-full bg-[#0F0F0F] flex font-['Noto_Sans_KR',sans-serif]">

      {/* Sidebar */}
      <div className="w-[80px] h-full border-r border-white/5 flex flex-col items-center py-8 gap-8 bg-[#111]">
          <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold text-lg">P</div>
          <div className="flex flex-col gap-6 w-full items-center">
              <div className="w-6 h-6 rounded bg-white/20" />
              <div className="w-6 h-6 rounded bg-white/5" />
              <div className="w-6 h-6 rounded bg-white/5" />
              <div className="w-6 h-6 rounded bg-white/5" />
          </div>
          <div className="mt-auto w-8 h-8 rounded-full bg-white/10" />
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-2">
              <div>
              <h3 className="text-white text-xl font-bold">Overview</h3>
              <p className="text-gray-500 text-xs">Project Dashboard</p>
              </div>
              <div className="flex gap-3">
                  <div className="w-32 h-9 bg-white/5 rounded-lg border border-white/5" />
                  <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center text-white text-xs">+</div>
              </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-[#181818] p-4 rounded-xl border border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-white/5 mb-3" />
                  <div className="h-2 w-16 bg-white/10 rounded-full mb-2" />
                  <div className="h-6 w-24 bg-white/20 rounded-full" />
              </div>
              ))}
          </div>

          {/* Main Chart Area */}
          <div className="flex-1 grid grid-cols-3 gap-4">
              <div className="col-span-2 bg-[#181818] rounded-2xl border border-white/5 p-5">
                  <div className="flex justify-between mb-6">
                  <div className="h-4 w-32 bg-white/10 rounded-full" />
                  <div className="h-4 w-16 bg-white/5 rounded-full" />
                  </div>
                  <div className="flex items-end gap-3 h-[180px]">
                  {[40, 65, 45, 80, 55, 70, 40, 60, 75, 50, 65, 85].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-orange-500/20 to-orange-500 rounded-t-sm" style={{ height: `${h}%` }} />
                  ))}
                  </div>
              </div>
              <div className="col-span-1 bg-[#181818] rounded-2xl border border-white/5 p-5 flex flex-col gap-3">
                  <div className="h-4 w-24 bg-white/10 rounded-full mb-2" />
                  {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                      <div className="w-8 h-8 rounded bg-white/10" />
                      <div className="flex-1">
                          <div className="h-2 w-16 bg-white/10 rounded-full mb-1" />
                          <div className="h-2 w-10 bg-white/5 rounded-full" />
                      </div>
                  </div>
                  ))}
              </div>
          </div>
      </div>
    </div>
  );
}

export function Hero({ category = "UI/UX Case Study", shortTitle = "PORTFOLIO", accentColor = "#f97316", uiContent, aspectRatio = "aspect-[16/12]" }: HeroProps) {
  return (
    <div className="bg-black relative w-full h-[998px] overflow-hidden shrink-0 print:break-inside-avoid">

      {/* Background — Pure CSS gradients replacing image assets */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: [
            `radial-gradient(ellipse 90% 50% at 50% 0%, ${accentColor}18 0%, transparent 60%)`,
            `radial-gradient(ellipse 70% 60% at 50% 35%, ${accentColor}14 0%, transparent 65%)`,
            `radial-gradient(circle at 20% 80%, ${accentColor}08 0%, transparent 40%)`,
            `radial-gradient(circle at 80% 70%, ${accentColor}08 0%, transparent 40%)`,
            `linear-gradient(to bottom, ${accentColor}0A 0%, transparent 40%, transparent 75%, black 100%)`
          ].join(', ')
        }}
      />

      {/* Noise texture overlay — CSS-only grain */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '128px 128px'
        }}
      />

      {/* Large Text */}
      <div className="absolute inset-x-0 top-[5px] flex justify-center overflow-hidden">
        <p
          className="bg-clip-text font-['Advent_Pro',sans-serif] font-bold leading-[normal] opacity-15 text-[237px] tracking-[9.48px] whitespace-nowrap"
          style={{
            fontVariationSettings: "'wdth' 100",
            WebkitTextFillColor: "transparent",
            backgroundImage: `linear-gradient(to top, rgba(1,0,0,0) 3.71%, ${accentColor} 55%)`
          }}
        >
          {shortTitle}
        </p>
      </div>

      {/* Accent Glow behind Tablet */}
      <div
        className="absolute left-1/2 top-[200px] -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[150px] opacity-20 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      {/* Tablet UI */}
      <div className="-translate-x-1/2 absolute left-[calc(50%+0.5px)] top-[132px] w-[1168.769px] flex justify-center">
        <div className={`relative w-[900px] ${aspectRatio} bg-[#050505] rounded-[2.5rem] border-[14px] border-[#1a1a1a] overflow-hidden scale-90 origin-top`}
          style={{
            boxShadow: `0 0 0 2px #333, 0 20px 50px -10px rgba(0,0,0,0.5), 0 0 80px -20px ${accentColor}25`
          }}
        >
            {uiContent || <DefaultTabletUI />}
            <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none mix-blend-overlay" />
        </div>
      </div>

      {/* Glass Badge */}
      <div className="absolute flex h-[90.612px] items-center justify-center left-[70%] top-[494px]">
        <div className="flex-none rotate-[-6.99deg]">
          <GlassBadge text={category} color={accentColor} />
        </div>
      </div>

      {/* Bottom blur — CSS gradient replacing blur overlay image */}
      <div
        className="absolute left-0 right-0 bottom-0 h-[450px] pointer-events-none z-10"
        style={{
          background: `linear-gradient(to top, black 0%, black 15%, ${accentColor}08 50%, transparent 100%)`
        }}
      />

    </div>
  );
}
