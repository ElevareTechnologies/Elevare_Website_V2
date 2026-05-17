'use client'
import { techStack } from '@/lib/data'

const doubled = [...techStack, ...techStack]

export default function TechMarquee() {
  return (
    <section className="py-14 border-y border-white/5 bg-[#0d1628]/50 overflow-hidden">
      <p className="text-center font-mono text-xs text-slate-500 uppercase tracking-widest mb-8">
        Technologies We Work With
      </p>
      <div className="relative marquee-wrap">
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-[#0d1628] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-[#0d1628] to-transparent z-10 pointer-events-none" />
        <div className="marquee-track">
          {doubled.map((t, i) => (
            <div key={i} className="flex items-center gap-3 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0d9488]/60" />
              <span className="font-mono text-sm text-slate-400 whitespace-nowrap hover:text-slate-200 transition-colors cursor-default">
                {t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
