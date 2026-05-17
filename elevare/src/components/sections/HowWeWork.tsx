'use client'
import { Search, Paintbrush, Code2, TestTube, Rocket, HeartHandshake } from 'lucide-react'
import { useReveal } from '@/components/ui/useReveal'

const steps = [
  { icon: Search, n: '01', title: 'Discovery', desc: 'We deep-dive into your goals, constraints, and existing systems. Every engagement starts with understanding — not assumptions.' },
  { icon: Paintbrush, n: '02', title: 'Design', desc: 'UI/UX wireframes, system architecture, and data models are defined before a single line of code is written.' },
  { icon: Code2, n: '03', title: 'Development', desc: 'Agile sprints with weekly demos. Clean, documented, production-grade code — no shortcuts, no black boxes.' },
  { icon: TestTube, n: '04', title: 'QA & Testing', desc: 'Automated tests, load testing, and security audits. We ship only when it is genuinely ready for production.' },
  { icon: Rocket, n: '05', title: 'Deployment', desc: 'CI/CD pipelines, zero-downtime deploys, and full cloud infrastructure setup — we own the entire launch.' },
  { icon: HeartHandshake, n: '06', title: 'Support', desc: '24/7 post-launch monitoring and iterative improvements. We do not disappear after go-live.' },
]

export default function HowWeWork() {
  const ref = useReveal()
  return (
    <section className="py-28 bg-[#0d1628]/40">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="text-center mb-16 reveal">
          <span className="section-label">Our Process</span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
            How we <span className="h-accent italic">work</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A transparent, structured process — so you always know exactly where your project stands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" ref={ref}>
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={s.n} className="reveal card p-7 relative overflow-hidden group"
                style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="absolute top-5 right-6 font-display text-6xl font-bold text-white/[0.03] select-none leading-none">
                  {s.n}
                </span>
                <div className="w-11 h-11 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center mb-5 group-hover:bg-[#0d9488]/20 transition-all">
                  <Icon size={20} className="text-[#2dd4bf]" />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-[#0d9488] font-semibold">{s.n}</span>
                  <h3 className="text-white font-semibold text-lg">{s.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
