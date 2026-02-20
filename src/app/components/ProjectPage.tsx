import { Calendar, Users } from "lucide-react";
import { ProjectData } from "../data/projects";
import { Hero } from "./Hero";

// --- Components ---

function SectionHeader({ number, title, color }: { number: string; title: string; color: string }) {
  return (
    <div className="flex items-center gap-5 mb-10">
      <span className="font-bold font-['Advent_Pro',sans-serif] text-5xl tracking-wider" style={{ color }}>{number}</span>
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-white font-['Advent_Pro',sans-serif] leading-tight">{title}</h2>
        <div className="h-[2px] w-16 rounded-full" style={{ background: `linear-gradient(to right, ${color}, transparent)` }} />
      </div>
    </div>
  );
}

function SectionDivider({ color }: { color: string }) {
  return (
    <div className="w-full flex items-center gap-4 my-16">
      <div className="h-px flex-1" style={{ background: `linear-gradient(to right, transparent, ${color}20, transparent)` }} />
    </div>
  );
}

// --- Main Component ---

export function ProjectPage({ project }: { project: ProjectData }) {
  const accent = project.accentColor;

  return (
    <div className="relative bg-black text-white w-full min-h-screen font-['Noto_Sans_KR',sans-serif] overflow-hidden pb-20 border-b border-white/5 print:break-after-page">

      {/* 1. Hero Section for this Project */}
      <Hero
        shortTitle={project.shortTitle}
        category={project.category}
        accentColor={accent}
        uiContent={project.uiComponent}
        aspectRatio={project.aspectRatio}
      />

      {/* Static Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] rounded-full blur-[120px]" style={{ backgroundColor: `${accent}0D` }} />
        <div className="absolute top-[50%] left-[-20%] w-[1000px] h-[1000px] bg-blue-900/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-30 max-w-[1200px] mx-auto px-12 -mt-[200px] pb-20">

        {/* Project Summary Grid */}
        <div className="grid grid-cols-12 gap-6 mb-16">
          {/* Summary Text */}
          <div className="col-span-12 lg:col-span-8 bg-[#0A0A0A] p-10 rounded-3xl border border-white/10">
             <div className="mb-6">
                <h3 className="text-xs font-bold tracking-widest mb-2 font-['Advent_Pro',sans-serif]" style={{ color: accent }}>PROJECT {project.number}</h3>
                <h2 className="text-3xl font-bold text-white mb-4">{project.title}</h2>
             </div>
             <p className="text-gray-400 leading-loose">
               {project.summary}
             </p>
          </div>

          {/* Metadata Cards */}
          <div className="col-span-12 lg:col-span-4 grid grid-rows-2 gap-6">
            <div className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/10 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-2">
                <Users className="size-5" style={{ color: accent }} />
                <span className="text-sm font-bold text-gray-500 tracking-widest">TEAM</span>
              </div>
              <p className="text-xl font-bold text-white">{project.role}</p>
              <p className="text-gray-500 text-sm mt-1">{project.roleDetails}</p>
            </div>

            <div className="bg-[#0A0A0A] p-8 rounded-3xl border border-white/10 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-2">
                <Calendar className="size-5" style={{ color: accent }} />
                <span className="text-sm font-bold text-gray-500 tracking-widest">TIMELINE</span>
              </div>
              <p className="text-xl font-bold text-white">{project.timeline}</p>
              <p className="text-gray-500 text-sm mt-1">{project.timelineDetails}</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <SectionDivider color={accent} />

        {/* Section 01: The Challenge */}
        <section>
          <SectionHeader number="01" title="The Challenge" color={accent} />
          <div>
            <h3 className="text-2xl font-bold text-white leading-tight mb-6">
              {project.challenge.title}<br />
              <span className="text-gray-500">{project.challenge.subtitle}</span>
            </h3>
            <div className="text-base text-gray-400 leading-loose font-light space-y-5">
              <p>{project.challenge.description}</p>
              {project.challenge.impact && <p>{project.challenge.impact}</p>}
            </div>
          </div>
        </section>

        {/* Divider */}
        <SectionDivider color={accent} />

        {/* Section 02: The Solution */}
        <section>
          <SectionHeader number="02" title="The Solution" color={accent} />
          <div>
            <h3 className="text-2xl font-bold text-white leading-tight mb-8">
              {project.solution.title}<br />
              <span className="text-gray-500">{project.solution.subtitle}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Items 1 and 2 */}
              {project.solution.items.slice(0, 2).map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <div key={index} className="bg-[#111] p-7 rounded-2xl border border-white/5">
                    <ItemIcon className="size-7 mb-5" style={{ color: accent }} />
                    <h4 className="text-lg font-bold mb-2 text-white">{item.title}</h4>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                );
              })}

              {/* Item 3 (Full Width if exists) */}
              {project.solution.items[2] && (
                <div className="col-span-1 md:col-span-2 bg-[#111] p-7 rounded-2xl border border-white/5">
                  {(() => {
                    const ItemIcon = project.solution.items[2].icon;
                    return <ItemIcon className="size-7 mb-5" style={{ color: accent }} />;
                  })()}
                  <h4 className="text-lg font-bold mb-2 text-white">{project.solution.items[2].title}</h4>
                  <p className="text-gray-400 leading-relaxed text-sm mb-4">
                    {project.solution.items[2].description}
                  </p>
                  {project.solution.items[2].details && (
                    <ul className="space-y-2 text-sm text-gray-500">
                      {project.solution.items[2].details.map((detail, i) => (
                        <li key={i} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                            {detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
