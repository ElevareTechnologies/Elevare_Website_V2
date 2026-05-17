import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react'
import { services } from '@/lib/data'

const iconMap: Record<string, React.ElementType> = {
  Code2, Brain, Cloud, Database, BarChart3, Palette, Rocket, Bot,
}

export function generateStaticParams() {
  return services.map(s => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find(s => s.slug === params.slug)
  if (!service) return { title: 'Service Not Found' }
  return { title: service.title, description: service.description }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find(s => s.slug === params.slug)
  if (!service) notFound()

  const Icon = iconMap[service.icon]
  const currentIndex = services.findIndex(s => s.slug === params.slug)
  const prev = services[currentIndex - 1]
  const next = services[currentIndex + 1]
  const related = services.filter(s => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#0d9488]/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 relative">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-10">
            <ArrowLeft size={15} /> All Services
          </Link>

          <div className="flex items-start gap-6 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#0d9488]/10 border border-[#0d9488]/25 flex items-center justify-center flex-shrink-0">
              <Icon size={30} className="text-[#2dd4bf]" />
            </div>
            <div>
              <span className="section-label">Service</span>
              <h1 className="font-display text-4xl md:text-5xl text-white leading-tight">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="text-slate-300 text-xl leading-relaxed max-w-3xl mb-10">
            {service.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {service.tags.map(t => <span key={t} className="chip">{t}</span>)}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
              Get a Free Estimate <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn-ghost text-base px-7 py-3.5">
              Book a Discovery Call
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display text-3xl text-white mb-10">What's included</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map(f => (
              <div key={f} className="card p-5 flex items-start gap-4">
                <CheckCircle2 size={18} className="text-[#0d9488] flex-shrink-0 mt-0.5" />
                <span className="text-slate-200 text-sm leading-relaxed">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us for this */}
      <section className="py-20 bg-[#0d1628]/50 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Senior Engineers Only', desc: 'Every project is handled by our core team — no juniors, no outsourcing.' },
              { title: 'Transparent Process', desc: 'Weekly demos, shared roadmap, and a client portal so you are never left guessing.' },
              { title: '24/7 Post-Launch Support', desc: 'We stay on after go-live. Monitoring, fixes, and iterations included at no extra cost.' },
            ].map(item => (
              <div key={item.title} className="card p-7">
                <h3 className="text-white font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="py-20 bg-[#080f1e]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="font-display text-3xl text-white mb-10">Related Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map(s => {
              const RelIcon = iconMap[s.icon]
              return (
                <Link key={s.slug} href={`/service/${s.slug}`} className="card card-lift p-6 group">
                  <div className="w-10 h-10 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center mb-4 group-hover:bg-[#0d9488]/20 transition-all">
                    <RelIcon size={18} className="text-[#2dd4bf]" />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2 group-hover:text-[#5eead4] transition-colors">{s.title}</h3>
                  <p className="text-slate-400 text-sm">{s.short}</p>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Prev / Next navigation */}
      <section className="py-12 border-t border-white/5 bg-[#0d1628]/30">
        <div className="max-w-5xl mx-auto px-6 flex justify-between gap-4">
          {prev ? (
            <Link href={`/service/${prev.slug}`} className="btn-ghost flex items-center gap-2">
              <ArrowLeft size={15} /> {prev.title}
            </Link>
          ) : <div />}
          {next ? (
            <Link href={`/service/${next.slug}`} className="btn-ghost flex items-center gap-2">
              {next.title} <ArrowRight size={15} />
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#080f1e] border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-5">Ready to get started?</h2>
          <p className="text-slate-400 mb-8 text-lg">Book a free call and let's talk about your {service.title.toLowerCase()} requirements.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">Book a Free Call <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
