import type { Metadata } from 'next'
import Link from 'next/link'
import { Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot, ArrowUpRight } from 'lucide-react'
import { services } from '@/lib/data'

export const metadata: Metadata = { title: 'Services' }

const iconMap: Record<string, React.ElementType> = {
  Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot,
}

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section className="relative pt-40 pb-20 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0d9488]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative text-center">
          <span className="section-label justify-center flex">What We Do</span>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Our <span className="h-accent italic">Services</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From MVPs to enterprise platforms — we cover the full engineering stack so you don't have to stitch together multiple vendors.
          </p>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((s) => {
              const Icon = iconMap[s.icon]
              return (
                <Link
                  key={s.slug}
                  href={`/service/${s.slug}`}
                  className="card card-lift p-8 group flex gap-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0d9488]/20 transition-all">
                    <Icon size={22} className="text-[#2dd4bf]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h2 className="text-white font-semibold text-xl group-hover:text-[#5eead4] transition-colors">
                        {s.title}
                      </h2>
                      <ArrowUpRight size={18} className="text-slate-600 group-hover:text-[#2dd4bf] transition-colors flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map(t => (
                        <span key={t} className="chip">{t}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0d1628]/50 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-5">Not sure where to start?</h2>
          <p className="text-slate-400 mb-8 text-lg">Book a free 30-minute discovery call and we'll recommend the right approach for your goals.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">Book a Free Call</Link>
        </div>
      </section>
    </>
  )
}
