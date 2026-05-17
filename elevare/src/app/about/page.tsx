import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Users, Target, Heart } from 'lucide-react'
import { team, stats } from '@/lib/data'

export const metadata: Metadata = { title: 'About Us' }

const values = [
  { icon: Target, title: 'Ownership', desc: 'We treat every project like it is our own product. That means thinking beyond the ticket — about growth, scale, and long-term quality.' },
  { icon: Users, title: 'Transparency', desc: 'No black boxes. Weekly demos, shared roadmaps, and direct access to the engineers building your product.' },
  { icon: Heart, title: 'Craftsmanship', desc: 'We take pride in clean code, thoughtful architecture, and interfaces that feel effortless to use. Quality is non-negotiable.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative pt-40 pb-24 bg-grid overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#0d9488]/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-5xl mx-auto px-6 relative">
          <span className="section-label">Our Story</span>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-8 leading-tight">
            A small team. <br />
            <span className="h-accent italic">Senior engineers.</span>
          </h1>
          <p className="text-slate-300 text-xl leading-relaxed max-w-3xl">
            Elevare Technology was founded with a simple belief: great software is built by small, focused teams who care deeply about what they ship — not by sprawling agencies with layers of management between you and the people writing your code.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-[#0d1628]/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {stats.map(s => (
              <div key={s.label} className="py-10 px-8 text-center">
                <p className="font-display text-4xl text-white mb-1.5">
                  {s.value}{s.suffix}
                </p>
                <p className="text-slate-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-[#080f1e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="section-label">Our Mission</span>
              <h2 className="font-display text-4xl text-white mb-6 leading-tight">
                Engineering excellence, <span className="h-accent italic">without the overhead</span>
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Most software agencies are too big. You get assigned a junior team, a project manager who doesn't code, and a process that prioritises billable hours over outcomes.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                We do the opposite. Every client works directly with the engineers building their product. Our team covers the full stack — web, AI, cloud, ERP — so you get a unified, thoughtful approach rather than a patchwork of specialists who don't talk to each other.
              </p>
              <ul className="space-y-3">
                {[
                  'Senior engineers on every engagement',
                  'Direct communication — no account managers in between',
                  'Fixed-price MVPs and transparent retainer pricing',
                  '24/7 support included after launch',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                    <CheckCircle2 size={16} className="text-[#0d9488] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual block */}
            <div className="g-border rounded-2xl p-8 bg-[#0d1628]">
              <p className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6">Our Expertise</p>
              {[
                { label: 'Full-Stack Development', pct: 95 },
                { label: 'AI & ML Engineering', pct: 88 },
                { label: 'Cloud & DevOps', pct: 90 },
                { label: 'ERP & SAP Integration', pct: 92 },
                { label: 'UI/UX Design', pct: 85 },
              ].map(({ label, pct }) => (
                <div key={label} className="mb-5 last:mb-0">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-300">{label}</span>
                    <span className="font-mono text-[#2dd4bf]">{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0f766e] to-[#2dd4bf] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#0d1628]/40 border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-label justify-center flex">The Team</span>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              Who you will <span className="h-accent italic">work with</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="card p-8 text-center group">
                {/* Avatar */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0f766e] to-[#2dd4bf] flex items-center justify-center mx-auto mb-5 text-2xl font-display font-bold text-white shadow-glow-sm group-hover:shadow-glow transition-all">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-white font-semibold text-lg mb-1 leading-snug">{member.name}</h3>
                <p className="font-mono text-xs text-[#2dd4bf] mb-4">{member.role}</p>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{member.bio}</p>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {member.skills.map(skill => (
                    <span key={skill} className="chip">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#080f1e]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="section-label justify-center flex">What Drives Us</span>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              Our <span className="h-accent italic">values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(v => {
              const Icon = v.icon
              return (
                <div key={v.title} className="card p-8">
                  <div className="w-11 h-11 rounded-xl bg-[#0d9488]/10 border border-[#0d9488]/20 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-[#2dd4bf]" />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-3">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0d1628]/50 border-t border-white/5">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-5">Let's build something together</h2>
          <p className="text-slate-400 mb-8 text-lg">Book a free discovery call and meet the team before you commit to anything.</p>
          <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
            Book a Free Call <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
