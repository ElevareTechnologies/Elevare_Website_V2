'use client'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'

/* ─── Chat data ─────────────────────────────────────────── */
type ChatMsg =
  | { id: number; type: 'client' | 'us'; text: string; delay: number }
  | { id: number; type: 'system'; label: string; pill: string; delay: number }
  | { id: number; type: 'feedback'; stars: number; text: string; delay: number }
  | { id: number; type: 'review'; stars: number; text: string; delay: number }
  | { id: number; type: 'signoff'; title: string; text: string; delay: number }

const chatMessages: ChatMsg[] = [
  { id: 1,  type: 'client',   text: 'We need a full-stack finance dashboard with AI anomaly detection. Can you build this?', delay: 400 },
  { id: 2,  type: 'us',       text: 'Absolutely! Next.js + TypeScript, Python ML pipeline, AWS infra. 2 sprints. Kicking off now 🚀', delay: 1200 },
  { id: 3,  type: 'client',   text: "Budget approved ✓ Let's go!", delay: 2000 },
  { id: 4,  type: 'system',   label: 'Sprint 1 · Core UI & data layer', pill: 'blue', delay: 2700 },
  { id: 5,  type: 'us',       text: 'Sprint 1 demo ready! Dashboard, auth flow, live data feeds & ML anomaly alerts. Preview → demo1.finscale.elevare.tech', delay: 3400 },
  { id: 6,  type: 'feedback', stars: 4, text: 'Looks great! Move filters to sidebar, add CSV export & dark mode?', delay: 4300 },
  { id: 7,  type: 'system',   label: 'Sprint 2 · Revisions & final delivery', pill: 'green', delay: 5200 },
  { id: 8,  type: 'us',       text: '🎉 All done! Sidebar filters ✓  CSV export ✓  Dark mode ✓  Full test coverage. Repo + docs handed over.', delay: 5900 },
  { id: 9,  type: 'signoff',  title: '✓ Project signed off', text: 'Everything delivered as promised. Exactly what we envisioned.', delay: 6800 },
  { id: 10, type: 'review',   stars: 5, text: '"Elevare nailed every sprint. Fast, communicative, exceeded expectations. Already planning our next project."', delay: 7500 },
]

// const CHAT_DURATION = 7500
// const FADE_AFTER    = 3000
// const LOOP_DELAY    = 800

const chips = ['AI / ML', 'Cloud Native', 'Full-Stack', 'ERP / SAP', 'LLM Automation', 'Data Analytics']

/* ─── Pill colours ──────────────────────────────────────── */
const pillStyles: Record<string, string> = {
  blue:   'bg-blue-500/10 text-blue-400',
  amber:  'bg-amber-500/10 text-amber-400',
  green:  'bg-green-500/10 text-green-400',
  purple: 'bg-[#818cf8]/10 text-[#818cf8]',
}

/* ═══════════════════════════════════════════════════════════
   CHAT WIDGET
═══════════════════════════════════════════════════════════ */
function Stars({ count, max = 5 }: { count: number; max?: number }) {
  return (
    <span className="text-amber-400 text-xs tracking-wide">
      {Array.from({ length: max }).map((_, i) => (i < count ? '★' : '☆'))}
    </span>
  )
}

function ChatWidget({ desktop = false }: { desktop?: boolean }) {
  const [visibleIds, setVisibleIds] = useState<number[]>([])
  const [fading, setFading]         = useState(false)
  const timers                      = useRef<ReturnType<typeof setTimeout>[]>([])

  const runLoop = () => {
    setVisibleIds([])
    setFading(false)

    chatMessages.forEach(msg => {
      const t = setTimeout(() => {
        setVisibleIds(v => [...v, msg.id])
      }, msg.delay)
      timers.current.push(t)
    })

    // const fadeTimer = setTimeout(() => setFading(true), CHAT_DURATION + FADE_AFTER)
    // timers.current.push(fadeTimer)

    // const loopTimer = setTimeout(() => runLoop(), CHAT_DURATION + FADE_AFTER + LOOP_DELAY)
    // timers.current.push(loopTimer)
  }

  useEffect(() => {
    runLoop()
    return () => timers.current.forEach(clearTimeout)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="g-border rounded-2xl overflow-hidden shadow-2xl"
      style={{ transition: 'opacity 0.8s ease', opacity: fading ? 0 : 1 }}
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 px-4 py-3 bg-[#0d1628] border-b border-white/5">
        <div className="w-7 h-7 rounded-full bg-[#818cf8]/20 flex items-center justify-center text-[10px] font-semibold text-[#818cf8] flex-shrink-0">
          AK
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white leading-none">Arjun K.</p>
          <p className="text-[10px] text-slate-500 mt-0.5">FinScale Inc.</p>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 font-medium flex-shrink-0">
          ● Active
        </span>
      </div>

      {/* Messages — no maxHeight/overflow; container grows naturally so messages always visible from top */}
      <div className={`flex flex-col gap-2 p-3 bg-[#0a1220] ${desktop ? 'min-h-[340px]' : 'min-h-[300px]'}`}>
        {chatMessages.map(msg => {
          const show = visibleIds.includes(msg.id)
          const base = 'transition-all duration-300 ease-out'
          const vis  = show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1.5'

          if (msg.type === 'system') {
            return (
              <div key={msg.id} className={`flex justify-center ${base} ${vis}`}>
                <span className={`text-[10px] px-3 py-1 rounded-full font-medium ${pillStyles[(msg as any).pill]}`}>
                  — {(msg as any).label} —
                </span>
              </div>
            )
          }

          if (msg.type === 'client') {
            return (
              <div key={msg.id} className={`flex gap-1.5 items-end ${base} ${vis}`}>
                <div className="w-5 h-5 rounded-full bg-[#818cf8]/20 flex items-center justify-center text-[8px] font-semibold text-[#818cf8] flex-shrink-0">AK</div>
                <div className="max-w-[80%] px-3 py-2 rounded-2xl rounded-bl-sm bg-[#0d1628] text-slate-300 text-[11px] leading-relaxed border border-white/5">
                  {msg.text}
                </div>
              </div>
            )
          }

          if (msg.type === 'us') {
            return (
              <div key={msg.id} className={`flex gap-1.5 items-end flex-row-reverse ${base} ${vis}`}>
                <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center text-[8px] font-semibold text-green-400 flex-shrink-0">EL</div>
                <div className="max-w-[80%] px-3 py-2 rounded-2xl rounded-br-sm bg-[#818cf8]/10 text-[#c7c4f8] text-[11px] leading-relaxed border border-[#818cf8]/10">
                  {msg.text}
                </div>
              </div>
            )
          }

          if (msg.type === 'feedback') {
            return (
              <div key={msg.id} className={`flex gap-1.5 items-end ${base} ${vis}`}>
                <div className="w-5 h-5 rounded-full bg-[#818cf8]/20 flex items-center justify-center text-[8px] font-semibold text-[#818cf8] flex-shrink-0">AK</div>
                <div className="max-w-[80%] px-3 py-2 rounded-2xl rounded-bl-sm bg-[#0d1628] text-[11px] leading-relaxed border border-white/5">
                  <Stars count={(msg as any).stars} />
                  <p className="text-slate-400 mt-0.5">{msg.text}</p>
                </div>
              </div>
            )
          }

          if (msg.type === 'signoff') {
            return (
              <div key={msg.id} className={`flex gap-1.5 items-end ${base} ${vis}`}>
                <div className="w-5 h-5 rounded-full bg-[#818cf8]/20 flex items-center justify-center text-[8px] font-semibold text-[#818cf8] flex-shrink-0">AK</div>
                <div className="max-w-[80%] px-3 py-2 rounded-2xl rounded-bl-sm bg-green-500/5 text-[11px] leading-relaxed border border-green-500/10">
                  <p className="text-green-400 font-medium text-[10px]">{(msg as any).title}</p>
                  <p className="text-slate-400 mt-0.5">{msg.text}</p>
                </div>
              </div>
            )
          }

          if (msg.type === 'review') {
            return (
              <div key={msg.id} className={`flex gap-1.5 items-end ${base} ${vis}`}>
                <div className="w-5 h-5 rounded-full bg-[#818cf8]/20 flex items-center justify-center text-[8px] font-semibold text-[#818cf8] flex-shrink-0">AK</div>
                <div className="max-w-[80%] px-3 py-2 rounded-2xl rounded-bl-sm bg-amber-500/5 text-[11px] leading-relaxed border border-amber-500/10">
                  <Stars count={(msg as any).stars} />
                  <p className="text-amber-200/70 mt-0.5 italic">{msg.text}</p>
                </div>
              </div>
            )
          }

          return null
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 px-3 py-2.5 bg-[#0d1628] border-t border-white/5">
        <div className="flex-1 rounded-full bg-[#0a1220] border border-white/5 px-3 py-1.5 text-[11px] text-slate-600">
          Message Elevare…
        </div>
        <div className="w-6 h-6 rounded-full bg-[#818cf8] flex items-center justify-center flex-shrink-0">
          <svg width="10" height="10" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
      </div>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════
   HERO SECTION
═══════════════════════════════════════════════════════════ */
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-grid overflow-hidden pt-24">
      {/* Glow blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[480px] bg-[#6366f1]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#6366f1]/6 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 items-center py-5">

        {/* Left */}
        <div>
          <div className="chip mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#818cf8] animate-pulse" />
            Available for new projects
          </div>

          <h1 className="font-display text-5xl lg:text-6xl xl:text-[68px] text-white leading-[1.07] mb-6">
            We build software<br />
            <span className="h-accent italic">that scales.</span>
          </h1>

          <p className="text-slate-400 text-lg leading-relaxed mb-8 max-w-lg">
            Full-stack products, AI systems, cloud infrastructure, and enterprise integrations — engineered for businesses that cannot afford to stand still.
          </p>

          <div className="flex flex-wrap gap-2 mb-10">
            {chips.map(c => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">
              Book a Free Call <ArrowRight size={15} />
            </Link>
            <Link href="/portfolio" className="btn-ghost">
              <Play size={13} /> See Our Work
            </Link>
          </div>
        </div>

        {/* Right — Chat widget on all screen sizes */}
        <div className="relative">

          {/* Desktop: larger chat with floating stat cards */}
          <div className="hidden lg:block">
            <div className="relative float">
              <ChatWidget desktop />
              {/* <div className="absolute -bottom-5 -left-6 g-border px-4 py-3 rounded-xl bg-[#0d1628] shadow-lg">
                <p className="font-display text-2xl font-bold text-white">50+</p>
                <p className="text-xs text-slate-400 mt-0.5">Projects Delivered</p>
              </div>
              <div className="absolute -top-4 -right-4 g-border px-4 py-3 rounded-xl bg-[#0d1628] shadow-lg">
                <p className="font-display text-2xl font-bold text-[#818cf8]">100%</p>
                <p className="text-xs text-slate-400 mt-0.5">Client Satisfaction</p>
              </div> */}
            </div>
          </div>

          {/* Mobile: compact chat with inline stat cards below */}
          <div className="block lg:hidden">
            <ChatWidget />
            <div className="flex gap-3 mt-4">
              {/* <div className="flex-1 g-border px-4 py-3 rounded-xl bg-[#0d1628]">
                <p className="font-display text-xl font-bold text-white">50+</p>
                <p className="text-xs text-slate-400 mt-0.5">Projects Delivered</p>
              </div>
              <div className="flex-1 g-border px-4 py-3 rounded-xl bg-[#0d1628]">
                <p className="font-display text-xl font-bold text-[#818cf8]">100%</p>
                <p className="text-xs text-slate-400 mt-0.5">Client Satisfaction</p>
              </div> */}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}