'use client'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'

export default function CTABanner() {
  return (
    <section className="py-28 bg-[#080f1e] relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#0d9488]/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative text-center">
        <span className="section-label justify-center flex">Let's build together</span>
        <h2 className="font-display text-4xl md:text-6xl text-white mb-6 leading-tight">
          Ready to start your <span className="h-accent italic">project?</span>
        </h2>
        <p className="text-slate-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          Book a free 30-minute discovery call. No commitment, no pressure — just a conversation about what you're building and how we can help.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
            Book a Free Call <Calendar size={16} />
          </Link>
          <Link href="/contact" className="btn-ghost text-base px-7 py-3.5">
            Get a Free Estimate <ArrowRight size={16} />
          </Link>
        </div>
        <p className="text-slate-500 text-sm mt-6 font-mono">
          No commitment required · Reply within 24 hours · 24/7 support after launch
        </p>
      </div>
    </section>
  )
}
