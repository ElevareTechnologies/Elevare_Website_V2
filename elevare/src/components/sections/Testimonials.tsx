'use client'
import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const t = testimonials[active]

  return (
    <section className="py-28 bg-[#080f1e] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#0d9488]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="text-center mb-16">
          <span className="section-label">Client Stories</span>
          <h2 className="font-display text-4xl md:text-5xl text-white">
            What our clients <span className="h-accent italic">say</span>
          </h2>
        </div>

        <div className="g-border rounded-2xl p-10 md:p-14 relative bg-[#0d1628]">
          <Quote size={44} className="text-[#0d9488]/15 absolute top-8 left-8" />

          <div className="flex gap-1 mb-7">
            {Array(t.rating).fill(0).map((_, i) => (
              <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
            ))}
          </div>

          <p className="text-slate-200 text-xl md:text-2xl leading-relaxed font-light mb-10 italic">
            "{t.review}"
          </p>

          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0d9488] to-[#2dd4bf] flex items-center justify-center font-display font-bold text-white text-lg flex-shrink-0">
                {t.name[0]}
              </div>
              <div>
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-slate-400 text-sm">{t.role}, {t.company}</p>
              </div>
              <span className="chip hidden md:flex">{t.vertical}</span>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setActive(a => (a === 0 ? testimonials.length - 1 : a - 1))}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#0d9488]/40 transition-all">
                <ChevronLeft size={16} />
              </button>
              <span className="font-mono text-xs text-slate-500">{active + 1} / {testimonials.length}</span>
              <button onClick={() => setActive(a => (a === testimonials.length - 1 ? 0 : a + 1))}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-[#0d9488]/40 transition-all">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`h-1 rounded-full transition-all ${i === active ? 'w-8 bg-[#0d9488]' : 'w-2 bg-slate-600 hover:bg-slate-400'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
