import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { projects } from '@/lib/data'

export const metadata: Metadata = { title: 'Portfolio' }

export default function PortfolioPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-20 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[#0d9488]/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative text-center">
          <span className="section-label justify-center flex">Our Work</span>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Featured <span className="h-accent italic">Projects</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            A selection of products, platforms, and systems we have built for clients across industries.
          </p>
        </div>
      </section>

      {/* Projects grid */}
      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <div key={p.title} className="card card-lift group overflow-hidden">
                {/* Coloured banner */}
                <div className={`h-52 bg-gradient-to-br ${p.color} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-white/10 text-8xl font-bold select-none leading-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#080f1e]/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-sm font-medium border border-white/30 px-5 py-2 rounded-full">
                      View Case Study
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <p className="font-mono text-xs text-[#2dd4bf] mb-2">{p.category}</p>
                  <h2 className="font-display text-white text-2xl font-semibold mb-3 group-hover:text-[#5eead4] transition-colors">
                    {p.title}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map(t => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0d1628]/50 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-5">Want to be our next case study?</h2>
          <p className="text-slate-400 mb-8 text-lg">Let's talk about what you're building and how we can help you ship it.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
