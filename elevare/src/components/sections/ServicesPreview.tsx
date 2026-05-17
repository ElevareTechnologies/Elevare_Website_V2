'use client'
import Link from 'next/link'
import { ArrowUpRight, Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot } from 'lucide-react'
import { services } from '@/lib/data'
import { useReveal } from '@/components/ui/useReveal'

const iconMap: Record<string, React.ElementType> = {
  Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot,
}

export default function ServicesPreview() {
  const ref = useReveal()

  return (
    <section id="services" className="py-28 bg-[#080f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div className="reveal">
            <span className="section-label">What We Do</span>
            <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">
              Services built for <span className="h-accent italic">scale</span>
            </h2>
          </div>
          <div className="reveal">
            <Link href="/services" className="btn-ghost">
              Browse all services <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => {
            const Icon = iconMap[s.icon]
            return (
              <Link
                key={s.slug}
                href={`/service/${s.slug}`}
                className="reveal card card-lift p-6 group block"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center mb-5 group-hover:bg-[#0d9488]/20 transition-all">
                  <Icon size={18} className="text-[#2dd4bf]" />
                </div>
                <h3 className="text-white font-semibold text-base mb-2 group-hover:text-[#5eead4] transition-colors leading-snug">
                  {s.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.short}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.slice(0, 3).map(t => (
                    <span key={t} className="text-xs font-mono text-[#2dd4bf]/60 bg-[#0d9488]/6 border border-[#0d9488]/12 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
