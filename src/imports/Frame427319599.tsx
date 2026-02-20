import imgImage186 from "figma:asset/4af14aa81466f5f277d3a11f844b7fbdcde13b7e.png";
import img472ShotsSo1 from "figma:asset/3d688f40cf6eebad5bd1e5e11cd3871b71cca928.png";

function GlassButton() {
  return (
    <div className="bg-gradient-to-b from-[#1d1b1c] h-[62px] relative rounded-[74px] to-[#252120] to-[96.354%] via-[#191718] via-[81.191%] w-[239px]" data-name="glass button">
      <div className="content-stretch flex items-center justify-center overflow-clip p-[10px] relative rounded-[inherit] size-full">
        <p className="font-['Afacad:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-white tracking-[0.96px]">UI/UX Case Study</p>
      </div>
      <div className="absolute inset-[-0.5px] pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0.25px_1.25px_#262524,inset_3px_5px_2px_-4.75px_white,inset_1.25px_1.5px_0px_0px_rgba(0,0,0,0.75),inset_0px_4.75px_0.25px_-2.5px_#fbfbfb,inset_1px_1px_3px_3px_#1a1818,inset_0px_-3px_1px_0px_rgba(0,0,0,0.5),inset_2.5px_-2px_3px_0px_rgba(124,108,94,0.75),inset_0px_-3px_3px_1px_rgba(255,245,221,0.1)]" />
      <div aria-hidden="true" className="absolute border-[#918f90] border-[0.5px] border-solid inset-[-0.5px] pointer-events-none rounded-[74.5px]" />
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-black relative size-full">
      <div className="absolute flex h-[1071px] items-center justify-center left-[-317px] top-[-156px] w-[1902.938px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <div className="h-[1902.938px] opacity-50 relative w-[1071px]" data-name="image 186">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage186} />
          </div>
        </div>
      </div>
      <p className="absolute bg-clip-text bg-gradient-to-t font-['Advent_Pro:Bold',sans-serif] font-bold from-[3.71%] from-[rgba(1,0,0,0)] leading-[normal] left-[calc(50%-595px)] opacity-10 text-[237px] to-[45.053%] to-[rgba(255,255,255,0.81)] top-[5px] tracking-[9.48px]" style={{ fontVariationSettings: "\'wdth\' 100", WebkitTextFillColor: "transparent" }}>
        B2B PORTAL
      </p>
      <div className="-translate-x-1/2 absolute h-[697px] left-[calc(50%+0.5px)] top-[132px] w-[1168.769px]" data-name="472shots_so 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[125.76%] left-0 max-w-none top-[-15.02%] w-full" src={img472ShotsSo1} />
        </div>
      </div>
      <div className="absolute flex h-[90.612px] items-center justify-center left-[1091px] top-[494px] w-[244.767px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "21" } as React.CSSProperties}>
        <div className="flex-none rotate-[-6.99deg]">
          <GlassButton />
        </div>
      </div>
    </div>
  );
}